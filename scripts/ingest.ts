import { Document } from "@langchain/core/documents";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import * as dotenv from "dotenv";
import * as fs from "fs";
import * as path from "path";
import { VectorEntry } from "../lib/rag/vectorStore";
import { createAIService } from "../lib/services/factory";

dotenv.config({ path: ".env.local" });

async function main() {
  const sourcePath = path.join(process.cwd(), "data", "knowledge.md");
  const outputPath = path.join(process.cwd(), "public", "vectors.json");

  if (!fs.existsSync(sourcePath)) {
    console.error(`❌ Knowledge source not found at ${sourcePath}`);
    console.error("   Place your markdown at data/knowledge.md and try again.");
    process.exit(1);
  }

  const provider = process.env.LLM_PROVIDER || "google";

  if (!process.env.GOOGLE_API_KEY && provider === "google") {
    console.error("❌ GOOGLE_API_KEY not set in .env.local");
    process.exit(1);
  }

  const embeddingModel = process.env.EMBEDDING_MODEL;
  if (!embeddingModel) {
    console.error("❌ EMBEDDING_MODEL not set in .env.local");
    process.exit(1);
  }

  console.log("🚀 Loading markdown knowledge source...");

  const content = fs.readFileSync(sourcePath, "utf-8");
  const docs = [
    new Document({
      pageContent: content,
      metadata: { source: "knowledge.md" },
    }),
  ];
  console.log(`   Loaded ${sourcePath}`);

  console.log("✂️  Chunking text...");

  const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: 800, // bigger chunks to keep Q&A pairs together
    chunkOverlap: 100,
    separators: ["###", "---", "\n\n", "\n"], // split on headings first
  });
  const chunks = await splitter.splitDocuments(docs);
  console.log(`   Created ${chunks.length} chunks`);

  const texts = chunks.map((c) => c.pageContent);

  console.log(`🔮 Embedding ${texts.length} chunks with ${embeddingModel}...`);
  const service = createAIService(provider);
  service.setEmbeddingModel(embeddingModel);
  const embeddings = await service.embedBatch(texts);

  console.log("💾 Saving to public/vectors.json...");
  const vectors: VectorEntry[] = texts.map((text, i) => ({
    text,
    embedding: embeddings[i],
    metadata: {
      chunkIndex: i,
    },
  }));

  fs.writeFileSync(outputPath, JSON.stringify(vectors, null, 2));
  console.log(
    `✅ Done! Saved ${vectors.length} vectors to public/vectors.json`,
  );
}

main().catch((error) => {
  console.error("❌ Ingest failed:", error.message);
  process.exit(1);
});
