import { Request, Response } from "express";
import { transcribeAudioFromUrl, listTranscriptions } from "../services/transcription.service";

export async function createTranscription(req: Request, res: Response) {
  try {
    const { audioUrl } = req.body as { audioUrl?: string };
    if (!audioUrl || typeof audioUrl !== "string") {
      return res.status(400).json({ error: "audioUrl is required and must be a string" });
    }

    const doc = await transcribeAudioFromUrl(audioUrl);
    return res.status(201).json({ id: doc._id });
  } catch (err: any) {
    console.error("createTranscription error:", err?.message || err);
    return res.status(500).json({ error: "Failed to transcribe" });
  }
}

export async function getTranscriptions(_req: Request, res: Response) {
  try {
    const docs = await listTranscriptions();
    return res.status(200).json(docs);
  } catch (err: any) {
    console.error("getTranscriptions error:", err?.message || err);
    return res.status(500).json({ error: "Failed to list transcriptions" });
  }
}
