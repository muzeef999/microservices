import express from "express";
const app = express();
app.use(express.json());

app.post("/api/payments", (req, res) => {
  res.json({ success: true, data: req.body });
});

app.listen(4002, () => {
  console.log("Payment Service running on http://localhost:4002");
});
