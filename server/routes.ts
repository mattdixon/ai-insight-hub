import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get(api.summaries.list.path, async (req, res) => {
    try {
      const allSummaries = await storage.getSummaries();
      res.json(allSummaries);
    } catch (error) {
      console.error("Error fetching summaries:", error);
      res.status(500).json({ message: "Failed to fetch summaries" });
    }
  });

  app.post(api.summaries.create.path, async (req, res) => {
    try {
      const input = api.summaries.create.input.parse(req.body);
      
      const response = await openai.chat.completions.create({
        model: "gpt-5.2",
        messages: [
          {
            role: "system",
            content: "You are a helpful assistant that summarizes text and extracts key points. Always output JSON in this exact format: {\"summaryText\": \"concise summary here\", \"keyPoints\": [\"point 1\", \"point 2\"]}"
          },
          { role: "user", content: `Please summarize the following text:\n\n${input.originalText}` }
        ],
        response_format: { type: "json_object" },
      });

      const responseContent = response.choices[0]?.message?.content || "{\"summaryText\": \"\", \"keyPoints\": []}";
      const aiResponse = JSON.parse(responseContent);
      
      const summary = await storage.createSummary({
        originalText: input.originalText,
        summaryText: aiResponse.summaryText || "No summary generated.",
        keyPoints: Array.isArray(aiResponse.keyPoints) ? aiResponse.keyPoints : []
      });
      
      res.status(201).json(summary);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0]?.message || "Validation error",
          field: err.errors[0]?.path.join('.'),
        });
      }
      console.error("Error creating summary:", err);
      res.status(500).json({ message: "Failed to generate summary" });
    }
  });

  return httpServer;
}
