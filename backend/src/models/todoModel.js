import mongoose from "mongoose";

const todoSchema = new mongoose.Schema(
  {
    task: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["Pending", "In-Progress", "Completed"],
      default: "Pending",
    },
    deadlind: {
      type: Date,
      required: true,
    },
  },
  { timestamps: true },
);

const todoModel = mongoose.model("todo", todoSchema);
export default todoModel;
