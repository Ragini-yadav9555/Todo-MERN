import express from "express";
import dotenv from "dotenv";
dotenv.config();
import connectToDB from "./config/db/connectToDB.js";
import todoRoutes from "./routes/todoRoutes.js";

connectToDB();

// import todoModel from "./models/todoModel.js";

const app = express();
app.use(express.json());
app.get("/", (req, res) => {
  res.send({
    success: true,
    message: "Server is Running...",
  });
});

app.use("/api/v1/task", todoRoutes);

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`Server is Running on port ${PORT}...`);
});
