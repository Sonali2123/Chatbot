import { Router, Request, Response } from "express";
import { getAIResponse } from "../services/aiService";
import { pool } from "../services/db";
import {getVectorStore} from '../services/vectorStore'

const router = Router();

router.post(
  "/",
  async (req: Request, res: Response): Promise<void> => {
    try {
      const { question, sessionId } = req.body;

      if (!question?.trim()) {
        res.status(400).json({
          success: false,
          message: "Question is required",
        });
        return;
      }

      // Save current user question
      await pool.query(
        `
        INSERT INTO messages(role, content,session_id)
        VALUES($1, $2, $3)
        `,
        ["user", question, sessionId]
      );


      // Get latest conversation history
      const historyResult = await pool.query(
        `
        SELECT role, content
        FROM messages
        WHERE session_id = $1
        ORDER BY created_at DESC
        LIMIT 10
        `,
        [sessionId]
      );

      const history = historyResult.rows
        .reverse()
        .map((row) => ({
          role: row.role,
          content: row.content,
        }));

      // console.log(
      //   "Conversation History:",
      //   JSON.stringify(history, null, 2)
      // );

      const answer = await getAIResponse(history,
        question,
        sessionId);

      await pool.query(
        `
        INSERT INTO messages(role, content,session_id)
        VALUES($1, $2,$3)
        `,
        ["assistant", answer, sessionId]
      );

      res.json({
        success: true,
        answer,
      });

    } catch (error: any) {
      console.error("FULL ERROR:")
      console.error(error);

      res.status(500).json({
        success: false,
        error: error.message,
      });
    }
  }
);
router.get("/test", async (_, res) => {
  const vectorStore = getVectorStore();

  const docs =
    await vectorStore.similaritySearch(
      "hello",
      5
    );

  res.json(docs);
});

export default router;