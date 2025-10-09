import express from "express";
import cors from "cors";
import transcriptionRoutes from "./routes/transcription.routes";

export function createApp() {
  const app = express();
  app.use(cors());
  app.use(express.json({ limit: "10mb" }));

  app.use("/api", transcriptionRoutes);

  app.get("/", (_req, res) => res.send("VoiceOwl Transcription API"));

  // basic error handler
  app.use((err: any, _req: express.Request, res: express.Response, _next: any) => {
    console.error("Unhandled error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  });

  return app;
}
