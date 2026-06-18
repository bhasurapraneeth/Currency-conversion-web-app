const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();

//middlewares
app.use(express.json());
app.use(cors());

app.get("/api/convert", async (req, res) => {
  const { date, from, to, amount } = req.query;

  if (!date || !from || !to || !amount) {
    return res.status(400).json({ error: "date, from, to and amount are required" });
  }

  const parsedAmount = parseFloat(amount);
  if (Number.isNaN(parsedAmount)) {
    return res.status(400).json({ error: "amount must be a valid number" });
  }

  try {
    // First try Frankfurter for historical rates
    const historicEndpoint = `https://api.frankfurter.app/${encodeURIComponent(date)}?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`;
    const historicResponse = await axios.get(historicEndpoint);
    const historicData = historicResponse.data;

    if (historicData && historicData.rates && historicData.rates[to]) {
      const rate = historicData.rates[to];
      return res.json({
        convertedAmount: parsedAmount * rate,
        rate,
        date: historicData.date,
        provider: "frankfurter"
      });
    }
  } catch (error) {
    // Ignore Frankfurter failures and fall back to Open ER API for unsupported pairs like LKR
  }

  try {
    const fallbackEndpoint = `https://open.er-api.com/v6/latest/${encodeURIComponent(from)}`;
    const fallbackResponse = await axios.get(fallbackEndpoint);
    const fallbackData = fallbackResponse.data;

    if (fallbackData?.result !== "success" || !fallbackData?.rates?.[to]) {
      throw new Error("Fallback provider does not support this currency pair.");
    }

    const rate = fallbackData.rates[to];
    return res.json({
      convertedAmount: parsedAmount * rate,
      rate,
      date: fallbackData.time_last_update_utc,
      provider: "open-er-api",
      note: "Date-specific historical data is unavailable for this pair, using latest available rate."
    });
  } catch (error) {
    return res.status(500).json({ error: error.message || "Conversion failed" });
  }
});

//listen to a port
app.listen(5000,()=>{
    console.log("SERVER STARTED");
})
