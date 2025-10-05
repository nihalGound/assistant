import express, { Request, Response } from "express";
import { generateQuestion } from "../controllers/generateQuestions";
import { evaluateAnswer } from "../controllers/evaluateAnswer";
const router = express.Router();

router.get("/generate-questions", async (req: Request, res: Response) => {
  try {
    const questions = await generateQuestion();
    res.json(questions);
  } catch (error) {
    console.error("Error generating questions:", error);
    res.status(500).json({ error: "Failed to generate questions" });
  }
});

router.post("/evaluate-answer", async (req: Request, res: Response) => {
  try {
    const { question, answer } = req.body;
    const result: { score: number } = await evaluateAnswer(question, answer);
    res.json(result);
  } catch (error) {
    console.error("Error evaluating answer:", error);
    res.status(500).json({ error: "Failed to evaluate answer" });
  }
});

export default router;
