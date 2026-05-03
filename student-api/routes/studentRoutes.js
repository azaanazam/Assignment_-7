import express from "express";
import auth from "../middlewares/authMiddleware.js";

import {
  getStudents,
  createStudent,
  updateStudent,
  deleteStudent
} from "../controllers/studentController.js";

const router = express.Router();

router.get("/", auth, getStudents);
router.post("/", auth, createStudent);
router.put("/", auth, updateStudent);
router.delete("/", auth, deleteStudent);

export default router;