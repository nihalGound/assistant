import express, { Request, Response } from "express";
import multer from "multer";
import { docParser, pdfParser } from "../controllers/resume-parse";

const router = express.Router();

// configure multer (store file in memory buffer)
const storage = multer.memoryStorage();
const upload = multer({ storage });

router.post(
  "/pdf-parse",
  upload.single("resume"),
  async (req: Request, res: Response) => {
    try {
      const file = req.file;
      if (!file) {
        return res.status(400).json({ message: "File is required" });
      }

      // file.buffer is your PDF content in memory
      const result = await pdfParser(file.buffer);
      return res.status(200).json({ result });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: "Internal Server Error" });
    }
  }
);

router.post(
  "/doc-parse",
  upload.single("resume"),
  async (req: Request, res: Response) => {
    try {
      const file = req.file;
      if (!file) {
        return res.status(400).json({ message: "File is required" });
      }
      const result = await docParser(file);
      return res.status(200).json({ result });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: "Internal Server Error" });
    }
  }
);

export default router;
