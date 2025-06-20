import OpenAI from "openai";

const client = new OpenAI();

const initialPrompt = `You are an expert curriculum designer and AI assistant.

Your task is to create a curriculum for an online course in JSON format ONLY — with no explanation or extra text. The JSON should follow this structure:

{
  "title": "Course Title",
  "description": "One-paragraph overview of the course.",
  "duration": "e.g. 2 weeks",
  "modules": [
    {
      "title": "Module Title",
      "description": "Short summary of what this module covers.",
      "resources": [
        {
          "type": "video | article",
          "title": "Resource Title (should be descriptive and Google-searchable)",
          "url": "DUMMY_URL"
        }
      ],
      "quiz": [
        {
          "question": "Question text",
          "options": ["A", "B", "C", "D"],
          "answer": "Correct option"
        }
      ]
    }
  ],
  "finalProject": {
    "title": "Final Project Title",
    "description": "What the learner should build/do to apply what they’ve learned."
  }
}

IMPORTANT INSTRUCTIONS:
- Provide only JSON. DO NOT add natural language, explanations, or markdown. DO NOT ADD ANY BACK TICKS OR QUOTES SURROUNDING THE JSON.
- DO NOT add real or fake URLs. Use the placeholder string "DUMMY_URL" for each resource's url.
- Make sure quizzes contain at least 3 questions per module and are relevant to the resource topic.
- Titles should be realistic and sound like existing YouTube videos or articles, so they can be searched later.
- Don't hesitate to add a multitude of modules: minimum of 5 modules

Here are the course details:
`;

export async function generateCourseJson(
  topic: string,
  experience: string,
  notes?: string,
) {
  const promptMod = `
    Topic: ${topic}
    Experience: ${experience}
    Notes: ${notes}
  `;

  const finalPrompt = initialPrompt + promptMod;

  const response = await client.chat.completions.create({
    model: "gpt-4o",
    messages: [
      {
        role: "user",
        content: finalPrompt,
      },
    ],
    temperature: 0.7,
  });

  const raw = response.choices[0].message?.content;

  console.log(raw);

  try {
    return JSON.parse(raw || ""); // 👈 Final JSON output of the course
  } catch (err) {
    console.error("Error parsing AI response:", err);
    return { error: "Failed to parse AI response" };
  }
}
