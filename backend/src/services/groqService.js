const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const generateIncidentSummary = async (updates) => {

  const formattedUpdates = updates
    .map((update) => `- ${update.message}`)
    .join("\n");

  const prompt = `
  Summarize this production incident briefly.

  Incident Updates:
  ${formattedUpdates}

  Provide:
  - concise incident summary
  - likely impact
  - current situation

  Keep response under 100 words.
  `;

  const response = await groq.chat.completions.create({
    model: "llama3-8b-8192",
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
  });

  return response.choices[0].message.content;
};

module.exports = generateIncidentSummary;