import mammoth from "mammoth";
import { pdf } from "pdf-parse";

export const pdfParser = async (buffer: Buffer) => {
  try {
    const data = await pdf(buffer);
    const textResult = data.text;

    const emailMatch = textResult.match(
      /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}/
    );
    const phoneMatch = textResult.match(/\d{10}/);
    const nameMatch = textResult.match(/^[A-Za-z]+\s?[A-Za-z]*/m); // crude name guess

    return {
      name: nameMatch ? nameMatch[0] : null,
      email: emailMatch ? emailMatch[0] : null,
      phone: phoneMatch ? phoneMatch[0] : null,
    };
  } catch (error) {
    console.error("PDF parse error:", error);
    return null;
  }
};

export const docParser = async (file: Express.Multer.File) => {
  try {
    const { value } = await mammoth.extractRawText(file);
    const textResult = value;

    const emailMatch = textResult.match(
      /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}/
    );
    const phoneMatch = textResult.match(/\b\d{10}\b/);
    const nameMatch = textResult.match(/[A-Z][a-z]+\s[A-Z][a-z]+/);

    return {
      name: nameMatch ? nameMatch[0] : null,
      email: emailMatch ? emailMatch[0] : null,
      phone: phoneMatch ? phoneMatch[0] : null,
    };
  } catch (error) {
    console.error("Doc parse error:", error);
    return null;
  }
};
