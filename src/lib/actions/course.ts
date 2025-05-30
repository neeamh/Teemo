'use server';

import { generateCourseJson } from "@/lib/openai";
import { auth } from "@/auth";
import UserModel from "@/models/User";
import CourseModel from "@/models/Course";
import { dbConnect } from "@/lib/mongoose";
import { Course } from "@/types/course";
import {enrichCourseWithRealLinks} from "@/lib/google-search";

interface FormState {
  success: boolean;
  message: string;
}

// 🟩 1. Store Course
export async function storeCourse(prevState: FormState, formData: FormData): Promise<FormState> {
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
  try{
    rawCourse = await generateCourseJson(topic, experience, notes);
  } catch (err) {
    return {
      success: false,
      message: "Failed to generate course.",
    };
  }
  
  const enrichedCourse = await enrichCourseWithRealLinks(rawCourse);

// Now enrichedCourse has real, accurate URLs from Google
  console.log(JSON.stringify(enrichedCourse, null, 2));

  
  await CourseModel.create({
    course: enrichedCourse,
    user: user._id,
  });
  
  return {
    success: true,
    message: "Course generated and saved successfully!",
  };
}

// 🟦 2. Get All Courses for Authenticated User
export async function getCourses(): Promise<Course[]> {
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
}

// 🟨 3. Get Course by ID
export async function getCourseById(courseId: string): Promise<Course | null> {
  await dbConnect();
  
  const doc = await CourseModel.findById(courseId);
  if (!doc) return null;
  
  const obj = doc.toObject();
  
  return {
    ...obj,
    _id: obj._id.toString(),
    user: obj.user.toString(),
  } as Course;
}
