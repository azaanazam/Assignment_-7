import express from "express";

const app = express();

app.use(express.json());

import authRoutes from "./routes/authRoutes.js";
import studentRoutes from "./routes/studentRoutes.js";

app.use("/api/auth", authRoutes);
app.use("/api/students", studentRoutes);

export default app;