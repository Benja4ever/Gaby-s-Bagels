import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import path from "path";
import { fileURLToPath } from "url";

// Fix __dirname in ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Schemas 
import userSchema from "./schemas/usuario.js";
import donativoSchema from "./schemas/donativo.js";

const app = express();
const puerto = 8080;

// MongoDB Connection
try {
  await mongoose.connect("mongodb://localhost:27017/NeoDigital");
  console.log("Connected to MongoDB");
} catch (error) {
  console.error("MongoDB connection error:", error);
}

// Models
const Usuario = mongoose.model("Usuario", userSchema);
const Donativo = mongoose.model("Donativo", donativoSchema);

// Middleware
app.use(express.json());
app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// Routes (keep your existing route logic)
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// ... (rest of your routes remain unchanged)

app.listen(puerto, () => {
  console.log(`Server running on port ${puerto}`);
});