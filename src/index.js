import express from "express";
import dbConecction from "./config/mongo.config.js";

const app = express();
const PORT = 3100;

dbConecction();

app.get(`/health`, (req, res) => {
  res.json({ path: `/health`, msg: `Welcome` });
});

app.use(express.json());

app.listen(PORT, () => {
  console.log(`Server runnig on http://localhost:${PORT}`);
});

console.log("Taller 4");
