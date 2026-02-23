import { db } from "./server/db";
import { summaries } from "./shared/schema";

async function seed() {
  const existing = await db.select().from(summaries);
  if (existing.length === 0) {
    await db.insert(summaries).values([
      {
        originalText: "Artificial intelligence (AI) is intelligence demonstrated by machines, as opposed to intelligence of humans and other animals. Example tasks in which this is done include speech recognition, computer vision, translation between (natural) languages, as well as other mappings of inputs. AI applications include advanced web search engines (e.g., Google Search), recommendation systems (used by YouTube, Amazon, and Netflix), understanding human speech (such as Siri and Alexa), self-driving cars (e.g., Waymo), generative or creative tools (ChatGPT and AI art), automated decision-making, and competing at the highest level in strategic game systems (such as chess and Go).",
        summaryText: "Artificial intelligence (AI) involves machines performing tasks that typically require human intelligence, such as speech recognition and decision-making.",
        keyPoints: [
          "AI is machine intelligence as opposed to human intelligence.",
          "Common applications include search engines, recommendation systems, and self-driving cars.",
          "Generative tools and strategic game systems are prominent AI use cases."
        ]
      }
    ]);
    console.log("Seeded database with initial summary.");
  } else {
    console.log("Database already has summaries.");
  }
}

seed().catch(console.error).finally(() => process.exit(0));
