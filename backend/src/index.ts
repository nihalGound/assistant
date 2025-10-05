import express from "express";
import router from "./routes/resumeParse";
import aiRouter from "./routes/ai";
import saveInterviewRouter from "./routes/saveInterview";
import connectToDB from "./db";
import cors from "cors";
import "dotenv/config";
const app = express();
const port = process.env.PORT || 3000;

app.use(
  cors({
    origin: process.env.FRONTEND_URL!,
  })
);

connectToDB()
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((error) => {
    console.error("Failed to connect to MongoDB:", error);
    process.exit(1);
  });

app.use(express.json());
app.use("/api", router);
app.use("/api", aiRouter);
app.use("/api", saveInterviewRouter);

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
