import express from "express";

const app = express();
const PORT = Number(process.env.PORT) || 3002;

app.get("/", (_req, res) => {
  res.send("Hello from Express + TypeScript!");
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
