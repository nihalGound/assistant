import grok from "../grok";

export const generateQuestion = async () => {
  try {
    const prompt = `
      Generate 6 React/Node.js developer interview questions:
      - 2 easy
      - 2 medium
      - 2 hard
      Format response as JSON array with fields: 
      { "level": "easy|medium|hard", "question": "..." }
    `;
    const result = await grok.chat.completions.create({
      messages: [{ role: "user", content: prompt }],
      model: "compound-beta-mini",
    });

    const responseText = result.choices[0]?.message?.content || "";

    // --- clean out extra text around JSON ---
    const jsonMatch = responseText.match(/\[[\s\S]*\]/); // find JSON array
    let questions;

    if (jsonMatch) {
      try {
        questions = JSON.parse(jsonMatch[0]);
      } catch (err) {
        console.warn("Failed to parse JSON, returning raw text");
        questions = responseText;
      }
    } else {
      questions = responseText;
    }
    return questions;
  } catch (error) {
    console.error("Error generating questions:", error);
    return null;
  }
};
