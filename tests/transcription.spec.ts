import request from "supertest";
import mongoose from "mongoose";
import { createApp } from "../src/app";
import { MongoMemoryServer } from "mongodb-memory-server";

let mongod: MongoMemoryServer;
let app: any;

beforeAll(async () => {
  mongod = await MongoMemoryServer.create();
  const uri = mongod.getUri();
  await mongoose.connect(uri);
  app = createApp();
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongod.stop();
});

afterEach(async () => {
  // cleanup collections
  const collections = await mongoose.connection.db.collections();
  for (const coll of collections) {
    await coll.deleteMany({});
  }
});

test("POST /api/transcription stores record and returns id", async () => {
  const res = await request(app)
    .post("/api/transcription")
    .send({ audioUrl: "https://example.com/mock-sample.mp3" })
    .expect(201);

  expect(res.body).toHaveProperty("id");
  const id = res.body.id;
  // verify saved doc exists
  const docs = await mongoose.connection.db.collection("transcriptions").find({ _id: new mongoose.Types.ObjectId(id) }).toArray();
  expect(docs.length).toBe(1);
  expect(docs[0].audioUrl).toContain("mock-sample");
});
