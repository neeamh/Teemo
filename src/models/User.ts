import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  name: String,
  image: String,
});

const UserModel = mongoose.models?.User || mongoose.model("User", userSchema);

export default UserModel;