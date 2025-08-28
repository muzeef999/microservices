import express from "express";
import axios from "axios";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// Microservice endpoints
const CUSTOMER_SERVICE = "http://localhost:4001";
const PAYMENT_SERVICE = "http://localhost:4002";
const SERVICES_SERVICE = "http://localhost:4003";

// Customer routes
app.get("/api/customers", async (req, res) => {
  try {
    const response = await axios.get(`${CUSTOMER_SERVICE}/customers`);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: "Customer service unavailable" });
  }
});

// Payment routes
app.get("/api/payment", async (req, res) => {
  try {
    const response = await axios.get(`${PAYMENT_SERVICE}/payment`);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: "Payment service unavailable" });
  }
});

// Services routes
app.get("/api/services", async (req, res) => {
  try {
    const response = await axios.get(`${SERVICES_SERVICE}/services`);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: "Services service unavailable" });
  }
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`API Gateway running at http://localhost:${PORT}`);
});
