import mongoose from "mongoose";

async function connectToDb() {
  try {
    const MongoDbUrl =
      process.env.MONGODB_URL || "mongodb://localhost:27017/todo";
    await mongoose.connect(MongoDbUrl);
    console.log("Database Connected Successfully...");
  } catch (err) {
    console.log("ERROR : ", err.message);
  }
}
connectToDb();
export default connectToDb;
