import express from "express";
import {
  addTask,
  getAllTask,
  updateTask,
  deleteTask,
} from "../controllers/todosControllers.js";
const router = express.Router();

router.post("/add-task", addTask);
router.get("/all-tasks", getAllTask);
router.put("/update-task/:id", updateTask);
router.delete("/delete-task/:id", deleteTask);

export default router;
