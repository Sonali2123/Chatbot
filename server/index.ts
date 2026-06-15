import express, { Application } from "express";
import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import {initVectorStore} from "./services/vectorStore";
import {getAIResponse} from "./services/aiService";
import {pool} from "./services/db";

import chatRoutes from "./routes/chat";
import path from 'path';
import "./services/db";

const app: Application = express();

app.use(cors());
app.use(express.json());

app.use("/api/chat", chatRoutes);
app.use('/health', (req, res) => {
  res.status(200).json({ status: "ok" });
});

const PORT: number = Number(process.env.PORT) || 3000;

async function startServer() {
  try {
    console.log("Initializing Chroma...");

    await initVectorStore();

    console.log("Chroma initialized");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error(
      "Failed to initialize vector store:",
      error
    );
  }
}

startServer();

if (process.env.NODE_ENV === 'production') {
  const root = path.join(__dirname, '..', 'frontend', 'dist');
  app.use(express.static(root));
  app.get('*', (req, res) => {
    res.sendFile(path.join(root, 'index.html'));
  });
}