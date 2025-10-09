# VoiceOwl - Minimal Transcription API (Node.js + TypeScript)

## What it does
- POST `/api/transcription` accepts `{ audioUrl: string }`.
- Mock-downloads the audio (supports `mock` URLs), returns a dummy transcription, saves `{ audioUrl, transcription, createdAt }` to MongoDB, and returns the created `_id`.
- GET `/api/transcriptions` lists saved transcriptions.

## Tech
- Node.js + TypeScript
- Express
- Mongoose (supports local Mongo or in-memory Mongo for convenience)
- dotenv
- Jest + mongodb-memory-server for tests

## Run locally
1. `git clone ... && cd voiceowl-transcription`
2. `cp .env.example .env` and edit `MONGO_URI` if you want a real MongoDB (optional)
3. `npm install`
4. `npm run dev`
5. POST example:
   ```bash
   curl -X POST http://localhost:4000/api/transcription \
     -H "Content-Type: application/json" \
     -d '{"audioUrl":"https://example.com/mock-sample.mp3"}'
