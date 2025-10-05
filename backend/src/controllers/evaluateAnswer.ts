import groq from "../grok";

export const evaluateAnswer = async (question: string, answer: string) => {
  try {
    const prompt = `
            you are senior developer and you have to evaluate following question of react/node.js developer interview questions, evaluate answer based on question and return a number between 0 to 10. Belo is the question and answer:
            Question: ${question}
            Answer: ${answer}
            strictly follow rule return a number between 0 to 10 in object format as {"score": number}
        `;
    const result = await groq.chat.completions.create({
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      model: "compound-beta-mini",
    });
    const responseText = result.choices[0]?.message?.content || '{"score":0}';
    const res = JSON.parse(responseText);
    return res;
  } catch (error) {
    console.error("Error evaluating answer:", error);
    return { score: 0 };
  }
};
