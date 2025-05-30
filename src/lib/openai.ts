import OpenAI from "openai";

const client = new OpenAI();

const initialPrompt = `You are an expert curriculum designer and AI assistant.

The course should be structured in JSON format only — with no explanation or surrounding text. The JSON should follow this structure:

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
          "title": "Resource Title",
          "url": "https://..."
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

You need to scrape the web to find resources that are appropriate for the modules, and then add that url. Make sure the resource exists.
Make the quizzes a minimum of three questions that pertain to the video.

Respond ONLY with VALID JSON that can be parsed by JavaScript. DO NOT include any markdown, code blocks, or natural language outside the JSON.

Here are the course details:


`

export async function generateCourseJson(topic: string, experience: string, notes?: string) {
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