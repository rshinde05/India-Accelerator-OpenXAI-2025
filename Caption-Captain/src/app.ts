import express from "express";
import cors from "cors";

const app = express();
app.use(cors()); // ✅ allows frontend to call backend
app.use(express.json());

// Just to test root
app.get("/", (req, res) => {
  res.send("Caption-Captain backend is running 🚀");
});

// Main route for your caption
app.post("/improve-caption", (req, res) => {
  const { caption, style } = req.body;

  if (!caption) {
    return res.status(400).json({ error: "Caption required" });
  }

  // Example response (replace with AI logic later)
  res.json({
    improvedCaption: `✨ Improved in [${style}] style: ${caption}`,
  });
});

app.listen(5001, () => {
  console.log("Caption-Captain server running on http://localhost:5001");
});

