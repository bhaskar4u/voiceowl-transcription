import mongoose from "mongoose";
import { createApp } from "./app";
import { PORT, MONGO_URI } from "./config";

const app = createApp();

async function start() {
  try {
    if (MONGO_URI) {
      await mongoose.connect(MONGO_URI);
      console.log("Connected to MongoDB:", MONGO_URI);
    } else {
      // fallback to in-memory mongo for convenience
      const { MongoMemoryServer } = await import("mongodb-memory-server");
      const mongod = await MongoMemoryServer.create();
      const uri = mongod.getUri();
      await mongoose.connect(uri);
      console.log("Connected to in-memory MongoDB for dev/testing");
      // optional: keep mongod reference alive; in production you'd not use this.
      (global as any).__MONGOD__ = mongod;
    }

    app.listen(PORT, () => {
      console.log(`Server listening on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
}

start();
