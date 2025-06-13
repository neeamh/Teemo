"use server";

import { generateCourseJson } from "@/lib/openai";
import { auth } from "@/auth";
import UserModel from "@/models/User";
import CourseModel from "@/models/Course";
import { dbConnect } from "@/lib/mongoose";
import { Course } from "@/types/course";
import { enrichCourseWithRealLinks } from "@/lib/google-search";
import { redirect } from "next/navigation";
import { cache } from "react";
import { revalidatePath, unstable_cache as nextCache } from "next/cache";

interface FormState {
  success: boolean;
  message: string;
}

export async function storeCourse(
  prevState: FormState,
  formData: FormData,
): Promise<FormState> {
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
  } catch {
    return {
      success: false,
      message: "Failed to generate course.",
    };
  }

  const enrichedCourse = await enrichCourseWithRealLinks(rawCourse);

  console.log(JSON.stringify(enrichedCourse, null, 2));

  const createdCourse = await CourseModel.create({
    course: enrichedCourse,
    user: user._id,
  });

  revalidatePath("/courses");
  redirect(`/dashboard/${createdCourse._id}`);
}

export const getCourses = nextCache(
  cache(async function getCourses(): Promise<Course[]> {
    const session = await auth();
    if (!session?.user?.email) return [];

    await dbConnect();

    const user = await UserModel.findOne({ email: session.user.email });
    if (!user) return [];

    const courseDocs = await CourseModel.find({ user: user._id });

    const courses = courseDocs.map((doc) => {
      const obj = doc.toObject();
      return {
        ...obj,
        _id: obj._id.toString(),
        user: obj.user.toString(),
      };
    });

    return courses as Course[];
  }),
);

export const getCourseById = nextCache(
  cache(async function getCourseById(courseId: string): Promise<Course | null> {
    await dbConnect();

    const doc = await CourseModel.findById(courseId);
    if (!doc) return null;

    const obj = doc.toObject();

    return {
      ...obj,
      _id: obj._id.toString(),
      user: obj.user.toString(),
    } as Course;
  }),
);

export const getCoursesSlice = nextCache(
  cache(async function getCoursesSlice(start: number, end: number) {
    await dbConnect();

    const limit = end - start;
    const courses = await CourseModel.find()
      .skip(start)
      .limit(limit)
      .sort({ createdAt: -1 }); // optional: sort newest first

    return courses.map((doc) => {
      const obj = doc.toObject();
      return {
        ...obj,
        _id: obj._id.toString(),
        user: obj.user.toString(),
      };
    }) as Course[];
  }),
);
