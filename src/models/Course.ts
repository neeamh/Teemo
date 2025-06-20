import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
  _id: String,
  course: Object,
  user: String,
});

const CourseModel =
  mongoose.models?.Courses || mongoose.model("Courses", courseSchema);

export default CourseModel;
