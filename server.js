import express from "express";

const app = express();

app.get("/health", (req, res) => {
  res.json({ status: 200, message: "Ok" });
});

app.get("/greet", (req, res) => {
  res.json({ status: 200, message: "Hello, FlyRank!" });
});

app.listen(5000, () => {
  console.log("Server is running on port 5000");
});
