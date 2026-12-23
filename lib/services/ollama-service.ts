import { ChatOllama } from "@langchain/ollama";
import { OllamaEmbeddings } from "@langchain/ollama";
import { createAgent, HumanMessage } from "langchain";
import { AIService } from "./types";

export class OllamaService extends AIService {
  private generationModel: string = "";
  private embeddingModel: string = "";

  setGenerationModel(model: string): void {
    this.generationModel = model;
  }

  setEmbeddingModel(model: string): void {
    this.embeddingModel = model;
  }

  async generateText(
    systemPrompt: string,
    context: string[],
    userMessage: string,
  ): Promise<string> {
    const contextBlock = context.length
      ? `Here is relevant information from my portfolio:\n${context.join("\n\n")}`
      : "";

    const fullMessage = contextBlock
      ? `${contextBlock}\n\nUser question: ${userMessage}`
      : userMessage;

    const llm = new ChatOllama({
      model: this.generationModel,
      temperature: 0,
    });

    const agent = createAgent({
      model: llm,
      systemPrompt,
    });

    const response = await agent.invoke({
      messages: [new HumanMessage(fullMessage)],
    });

    const lastMessage = response.messages[response.messages.length - 1];
    return this.normalizeContent(lastMessage?.content);
  }

  private normalizeContent(content: unknown): string {
    if (typeof content === "string") return content;
    if (Array.isArray(content)) {
      return content
        .map((part) => {
          if (typeof part === "string") return part;
          if (part && typeof part === "object" && "text" in part) {
            const text = (part as { text?: unknown }).text;
            return typeof text === "string" ? text : "";
          }
          return "";
        })
        .join("")
        .trim();
    }
    if (content == null) return "";
    return String(content);
  }

  async embedText(text: string): Promise<number[]> {
    const embeddings = new OllamaEmbeddings({
      model: this.embeddingModel,
    });
    return embeddings.embedQuery(text);
  }

  async embedBatch(texts: string[]): Promise<number[][]> {
    const embeddings = new OllamaEmbeddings({
      model: this.embeddingModel,
    });
    return embeddings.embedDocuments(texts);
  }
}
