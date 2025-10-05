import express, { Request, Response } from "express";
import { Interview } from "../models/Interview";
const router = express.Router();

router.post("/save-interview", async (req: Request, res: Response) => {
  try {
    const { name, email, phone, responses, score } = req.body;
    if (!name || !email || !phone || !responses || !score) {
      return res.status(400).json({ message: "All fields are required" });
    }
    if (!Array.isArray(responses)) {
      return res.status(400).json({ message: "Responses must be an array" });
    }
    const interview = new Interview({
      name,
      email,
      phone,
      responses,
      score,
    });
    await interview.save();
    return res.status(200).json({ message: "Interview saved successfully" });
  } catch (error) {
    console.error("Error saving interview:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

router.get("/all-interviews", async (req: Request, res: Response) => {
  try {
    const interviews = await Interview.find();
    return res.status(200).json(interviews);
  } catch (error) {
    console.error("Error fetching interviews:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});
export default router;
