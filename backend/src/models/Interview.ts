import mongoose, { Schema } from "mongoose";

const InterviewSchema = new Schema({
  name: String,
  email: String,
  phone: String,
  responses: [
    {
      question: String,
      answer: String,
      score: Number,
    },
  ],
  score: Number,
});

export const Interview = mongoose.model("interviews", InterviewSchema);
