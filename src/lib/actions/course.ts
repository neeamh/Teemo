"use server";

import { generateCourseJson } from "@/lib/openai";
import { auth } from "@/auth";
import UserModel from "@/models/User";
import { getUser } from "./auth";
import CourseModel from "@/models/Course";
import { dbConnect } from "@/lib/mongoose";
import { Course } from "@/types/course";
import { enrichCourseWithRealLinks } from "@/lib/google-search";
import { forbidden, redirect } from "next/navigation";
import { cache } from "react";
import {
  revalidatePath,
  revalidateTag,
  unstable_cache as nextCache,
} from "next/cache";
import { User } from "@/types/user";

interface FormState {
  success: boolean;
  message: string;
}

export async function storeCourse(
  prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  try {
    const topic = formData.get("topic")?.toString().trim();
    const experience = formData.get("experience")?.toString().trim();
    const notes = formData.get("notes")?.toString().trim();

    if (!topic || !experience) {
      return {
        success: false,
        message: "Topic and experience are required.",
      };
    }

    const session = await auth();
    if (!session?.user?.email) {
      return {
        success: false,
        message: "You must be logged in to generate a course.",
      };
    }

    await dbConnect();
    const user = await UserModel.findOne({ email: session.user.email });
    if (!user) {
      return {
        success: false,
        message: "User not found in database.",
      };
    }

    let rawCourse;
    try {
      rawCourse = await generateCourseJson(topic, experience, notes);
    } catch (err) {
      console.error("OpenAI course generation failed:", err);
      return {
        success: false,
        message: "Failed to generate course.",
      };
    }

    const enrichedCourse = await enrichCourseWithRealLinks(rawCourse);

    const createdCourse = await CourseModel.create({
      course: enrichedCourse,
      user: user._id,
    });

    revalidateTag("courses");
    revalidatePath("/courses");
    redirect(`/courses/${createdCourse._id}`);
  } catch (err) {
    console.error("Unexpected error in storeCourse:", err);
    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
}

export const getCourses = nextCache(
  cache(async function getCourses(): Promise<Course[]> {
    try {
      const session = await auth();
      if (!session?.user?.email) return [];

      await dbConnect();

      const user: User | null = await UserModel.findOne({
        email: session.user.email,
      });
      if (!user) return [];

      const courseDocs = await CourseModel.find({ user: user.id });

      return courseDocs.map((doc) => {
        const obj = doc.toObject();
        return {
          ...obj,
          _id: obj._id.toString(),
          user: obj.user.toString(),
        };
      }) as Course[];
    } catch (err) {
      console.error("Error fetching courses:", err);
      return [];
    }
  }),
);

export const getCourseById = cache(async function getCourseById(
  courseId: string,
): Promise<Course | null> {
  try {
    const currentUser = await getUser();
    if (!currentUser?.email) return null;

    await dbConnect();

    const user = await UserModel.findOne({ email: currentUser.email });
    if (!user) return null;

    const course = await CourseModel.findOne({ _id: courseId, user: user.id });
    if (!course) return null;

    if (course.user !== user.id) {
      forbidden();
    }

    const obj = course.toObject();

    return {
      ...obj,
      _id: obj._id.toString(),
      user: obj.user.toString(),
    } as Course;
  } catch (err) {
    console.error(`Error fetching course ${courseId}:`, err);
    return null;
  }
});

export async function getTotalCoursesCount(): Promise<number> {
  try {
    const session = await auth();
    if (!session?.user?.email) return 0;

    await dbConnect();

    const user: User | null = await UserModel.findOne({
      email: session.user.email,
    });
    if (!user) return 0;

    return await CourseModel.countDocuments({ user: user.id });
  } catch {
    return 0;
  }
}

export async function getCoursesSlice(
  start: number,
  end: number,
): Promise<Course[]> {
  try {
    const session = await auth();
    if (!session?.user?.email) return [];

    await dbConnect();

    const currentUser: User | null = await UserModel.findOne({
      email: session.user.email,
    });

    if (!currentUser) {
      console.warn(`No user found for email: ${session.user.email}`);
      return [];
    }

    const limit = end - start;
    const courses = await CourseModel.find({ user: currentUser.id })
      .skip(start)
      .limit(limit)
      .sort({ createdAt: -1 });

    return courses.map((doc) => {
      const obj = doc.toObject();
      return {
        ...obj,
        _id: obj._id.toString(),
        user: obj.user.toString(),
      };
    }) as Course[];
  } catch (err) {
    console.error("Error in getCoursesSlice:", err);
    return [];
  }
}
