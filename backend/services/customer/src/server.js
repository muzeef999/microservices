import express from "express";
const app = express();
app.use(express.json());

app.get("/api/customers", (req, res) => {
  res.json([{ id: 1, name: "Muzeef" }]);
});

app.listen(4001, () => {
  console.log("Customer Service running on http://localhost:4001");
});
