import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

// 🔑 PUT YOUR OPENROUTER API KEY HERE
const API_KEY = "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";


// ✅ EXPLAIN ROUTE
app.post("/explain", async (req, res) => {
  try {
    const { topic } = req.body;

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "openai/gpt-3.5-turbo",
        messages: [
          {
            role: "user",
            content: `Explain ${topic} in simple terms with a real-life analogy and one example.`
          }
        ]
      })
    });

    const data = await response.json();
    const text = data.choices?.[0]?.message?.content;

    res.json({ result: text || "No response" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error in explain" });
  }
});


// ✅ DOUBT ROUTE
app.post("/doubt", async (req, res) => {
  try {
    const { doubt } = req.body;

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "openai/gpt-3.5-turbo",
        messages: [
          {
            role: "user",
            content: `Answer this doubt clearly with an example: ${doubt}`
          }
        ]
      })
    });

    const data = await response.json();
    const text = data.choices?.[0]?.message?.content;

    res.json({ result: text || "No response" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error in doubt" });
  }
});


app.listen(3000, () => {
  console.log("Server running on port 3000");
});

