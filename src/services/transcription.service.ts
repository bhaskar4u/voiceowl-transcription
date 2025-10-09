import { Transcription, ITranscription } from "../models/Transcription";
import { maybeMockDownload } from "./downloader";

/**
 * In a real system you'd call an ASR provider (Whisper, Google, etc.)
 * Here we mock transcription result.
 */
export async function transcribeAudioFromUrl(audioUrl: string): Promise<ITranscription> {
  // attempt "download"
  const data = await maybeMockDownload(audioUrl);

  // mock transcription logic - in reality you'd pass `data` to an ASR model
  const transcriptionText = `transcribed text for ${audioUrl}`; // deterministic dummy

  const doc = new Transcription({
    audioUrl,
    transcription: transcriptionText,
    createdAt: new Date()
  });

  await doc.save();
  return doc;
}

export async function listTranscriptions(limit = 50) {
  return Transcription.find().sort({ createdAt: -1 }).limit(limit).lean();
}
