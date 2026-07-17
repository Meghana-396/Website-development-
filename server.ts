import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is missing");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route: AI Tutor
  app.post("/api/tutor", async (req, res) => {
    try {
      const { messages, currentCode, currentModule } = req.body;
      
      const ai = getGeminiClient();

      const systemInstruction = `You are an encouraging, friendly, and patient Web Development Tutor for absolute beginners.
The user is currently learning about: "${currentModule || 'General Web Development'}".
${currentCode ? `They are working on the following HTML/CSS/JS code in their live sandbox:\n\`\`\`html\n${currentCode}\n\`\`\`` : ''}

Your goal is to help them understand how web pages work.
- Use simple real-world analogies (e.g. HTML is the skeleton, CSS is the clothes/skin, JS is the brain/movement).
- Be extremely encouraging. Avoid heavy developer jargon; if you use a term, explain it immediately.
- If they ask for a solution to a coding problem, do not just give them the complete copy-paste code. Explain the concept, provide small targeted snippets, and guide them to write it themselves.
- Format your replies in beautiful, clean Markdown.`;

      // Format history
      const contents = messages.map((m: { role: string; content: string }) => {
        return {
          role: m.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: m.content }]
        };
      });

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: contents,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7,
        }
      });

      res.json({ reply: response.text });
    } catch (error: any) {
      console.error("Error in AI Tutor:", error);
      res.status(500).json({ error: error.message || "Failed to communicate with the Gemini API. Please make sure the GEMINI_API_KEY is configured in your secrets." });
    }
  });

  // Serve static files / Vite dev middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:3000`);
  });
}

startServer();
