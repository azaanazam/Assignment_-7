import Student from "../models/Student.js";

export const getStudents = async (req, res) => {
  const data = await Student.find();
  res.json(data);
};

export const createStudent = async (req, res) => {
  const data = await Student.create(req.body);
  res.json(data);
};

export const updateStudent = async (req, res) => {
  const { id, ...updateData } = req.body;

  const updated = await Student.findByIdAndUpdate(id, updateData, { new: true });
  res.json(updated);
};

export const deleteStudent = async (req, res) => {
  const { id } = req.body;

  await Student.findByIdAndDelete(id);
  res.json({ msg: "Deleted successfully" });
};