<p align="center">
  <img src="https://img.shields.io/badge/Project-VoiceOwl-blueviolet?style=for-the-badge&logo=nestjs&logoColor=white" alt="VoiceOwl Badge" />
  <img src="https://img.shields.io/badge/Node.js-v18.x-green?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js Badge" />
  <img src="https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript Badge" />
  <img src="https://img.shields.io/badge/Express.js-4.x-black?style=for-the-badge&logo=express&logoColor=white" alt="Express Badge" />
  <img src="https://img.shields.io/badge/MongoDB-6.x-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB Badge" />
  <img src="https://img.shields.io/badge/Build-Passing-success?style=for-the-badge&logo=githubactions&logoColor=white" alt="Build Status" />
  <img src="https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge&logo=open-source-initiative&logoColor=white" alt="License" />
</p>

<h1 align="center">🎙️ VoiceOwl — Minimal Transcription API</h1>
<h3 align="center">🧠 Node.js + TypeScript + MongoDB + Express.js</h3>

<p align="center">
  A lightweight, testable, and production-ready backend for audio transcription APIs.
</p>

---

## 🧩 **What it Does**
- **POST** `/api/transcription` → accepts  
  ```json
  { "audioUrl": "https://example.com/sample.mp3" }
  ```
  📥 Mocks an audio download,  
  ✍️ Returns a dummy transcription,  
  🗄 Saves `{ audioUrl, transcription, createdAt }` in MongoDB,  
  ✅ Returns the created record’s `_id`.

- **GET** `/api/transcriptions` → lists all saved transcriptions with their timestamps.

---

## ⚙️ **Tech Stack**
| Component | Technology | Purpose |
|------------|-------------|----------|
| 🧠 Core | **Node.js + TypeScript** | Type-safe backend logic |
| 🚏 Framework | **Express.js** | REST API routing |
| 🗄 Database | **MongoDB + Mongoose** | Data storage and schema mapping |
| ⚗️ Env Config | **dotenv** | Manage environment variables |
| 🧪 Testing | **Jest + mongodb-memory-server** | Fast, isolated tests |

---

## 🧰 **Run Locally**
1️⃣ **Clone the Repo**
```bash
git clone https://github.com/bhaskar4u/voiceowl-transcription.git
cd voiceowl-transcription
```

2️⃣ **Setup Environment**
```bash
cp .env.example .env
```
Edit `.env` if you’re using a real MongoDB instance:
```
MONGO_URI=mongodb://localhost:27017/voiceowl
PORT=4000
```

3️⃣ **Install Dependencies**
```bash
npm install
```

4️⃣ **Run the App**
```bash
npm run dev
```
Your server will be running on 👉 **http://localhost:4000**

---

## 🔥 **Example Usage**

### 🧾 POST `/api/transcription`
```bash
curl -X POST http://localhost:4000/api/transcription \
  -H "Content-Type: application/json" \
  -d '{"audioUrl":"https://example.com/mock-sample.mp3"}'
```

**Response:**
```json
{
  "_id": "6523f47aa9d34c3be12f23c1",
  "audioUrl": "https://example.com/mock-sample.mp3",
  "transcription": "transcribed text",
  "createdAt": "2025-10-09T05:11:34.500Z"
}
```

---

### 📜 GET `/api/transcriptions`
```bash
curl http://localhost:4000/api/transcriptions
```

**Response:**
```json
[
  {
    "_id": "6523f47aa9d34c3be12f23c1",
    "audioUrl": "https://example.com/mock-sample.mp3",
    "transcription": "transcribed text",
    "createdAt": "2025-10-09T05:11:34.500Z"
  }
]
```

---

## 🧪 **Run Tests**
Run Jest tests using an in-memory MongoDB instance:
```bash
npm test
```

---

## 🐳 **Optional: Run via Docker**
If you have Docker installed:
```bash
docker-compose up
```
This will spin up:
- 🗄 MongoDB  
- 🧠 Node.js Transcription API  

---

## 💡 **Highlights**
- 💬 Mock-based transcription (no real audio processing)
- 🧩 Simple, modular structure
- 🧠 TypeScript type safety
- 🚀 Ready for real integration (e.g., speech-to-text APIs)
- 🧪 Includes Jest setup for easy testing

---

## 👨‍💻 **Author**
**Bhaskar Kumar (Bhaskar4u)**  
🧠 Node.js | 🐇 RabbitMQ | ⚡ Redis | 🧰 Docker | ☸️ Kubernetes  
📬 GitHub: [https://github.com/bhaskar4u](https://github.com/bhaskar4u)

---

✅ *VoiceOwl* — Clean, testable, and extensible backend for transcription microservices.  
⚙️ Built with simplicity. Designed for scalability. 🚀