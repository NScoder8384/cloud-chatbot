const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const PORT = 3000;

app.post("/chat", (req, res) => {
  const msg = req.body.message.toLowerCase();
  let reply = "🤖 Hmm… I am still learning. Try saying *help* or *hiie* 😄";

  if (msg.includes("hi") || msg.includes("hello") || msg.includes("hiie")) {
    reply = "✅ Yes! I’m here 😄 How can I help you today?";
  } 
  else if (msg.includes("help")) {
    reply = "🛠️ I can help with cloud, chatbot, Node.js, and technical queries!";
  } 
  else if (msg.includes("cloud")) {
    reply = "☁️ Cloud computing provides scalable, on-demand resources over the internet.";
  }
  else if (msg.includes("name")) {
    reply = "🤖 I am TechBot – your colorful cloud assistant!";
  }
  else if (msg.includes("bye")) {
    reply = "👋 Bye! Keep learning & coding 🚀";
  }

  res.json({ reply });
});

app.listen(PORT, () => {
  console.log(`Chatbot running on http://localhost:${PORT}`);
});

