import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
  course: Object,
  user: String,
});

const CourseModel = mongoose.models?.Courses || mongoose.model("Courses", courseSchema);

export default CourseModel;