import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  email: { type: String, unique: true },
  password: String,
  age: Number,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Student", studentSchema);