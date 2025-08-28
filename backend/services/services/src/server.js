import express from "express";
const app = express();
app.use(express.json());

app.get("/api/services", (req, res) => {
  res.json([{ id: 101, name: "Web Development" }]);
});

app.listen(4003, () => {
  console.log("Services Service running on http://localhost:4003");
});
