import express from "express";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// -------------------- DATABASE ------------------------
mongoose
  .connect("mongodb://localhost:27017/smartquiz")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// -------------------- USER SCHEMA ---------------------
const UserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
});
const User = mongoose.model("User", UserSchema);

// -------------------- OPENAI SETUP --------------------
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// -------------------- REGISTER ------------------------
app.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  const exists = await User.findOne({ email });
  if (exists) return res.status(400).json({ msg: "Email already used" });

  const hashed = await bcrypt.hash(password, 10);
  await User.create({ name, email, password: hashed });

  res.json({ msg: "Registered successfully" });
});

// -------------------- LOGIN ---------------------------
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ msg: "Invalid email or password" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(400).json({ msg: "Invalid email or password" });

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

  res.json({
    token,
    user: { name: user.name, email: user.email },
  });
});

// -------------------- AI QUIZ -------------------------
app.post("/generate-quiz", async (req, res) => {
  const { topic } = req.body;

  try {
    const result = await openai.chat.completions.create({
      model: "gpt-4.1-mini",
      messages: [
        {
          role: "user",
          content: `Create 5 multiple-choice questions about ${topic}.
          Format:
          [
            {
              "question":"...",
              "options":["A","B","C","D"],
              "answer":"A"
            }
          ]`,
        },
      ],
    });

    const quiz = JSON.parse(result.choices[0].message.content);
    res.json(quiz);
  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "AI generation failed" });
  }
});

// -------------------- RUN SERVER ----------------------
app.listen(5000, () => console.log("http://localhost:5000"));
