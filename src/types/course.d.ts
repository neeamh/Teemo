// types/course.ts

export interface Resource {
  type: string;
  title: string;
  url: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  answer: string;
}

export interface Module {
  title: string;
  description: string;
  resources: Resource[];
  quiz: QuizQuestion[];
}

export interface FinalProject {
  title: string;
  description: string;
}

export interface CourseContent {
  title: string;
  description: string;
  duration: string;
  modules: Module[];
  finalProject: FinalProject;
}

export interface Course {
  _id: string;
  user: string;
  course: CourseContent;
}
