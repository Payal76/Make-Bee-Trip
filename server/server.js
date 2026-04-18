const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

// Flight API
app.get("/api/flights", (req, res) => {
  const cities = ["Delhi", "Mumbai", "Goa", "Jaipur","agra","noida","meerut"];
  
  const data = Array.from({ length: 5 }, () => ({
    from: cities[Math.floor(Math.random() * cities.length)],
    to: cities[Math.floor(Math.random() * cities.length)],
    price: Math.floor(Math.random() * 5000) + 1000
  }));

  res.json(data);
});

// Bus API
app.get("/api/buses", (req, res) => {
  const cities = ["Delhi", "Mumbai", "Goa", "Jaipur","agra","noida","meerut"];
  
  const data = Array.from({ length: 5 }, () => ({
    from: cities[Math.floor(Math.random() * cities.length)],
    to: cities[Math.floor(Math.random() * cities.length)],
    price: Math.floor(Math.random() * 1000) + 100
  }));

  res.json(data);
});

// Train API
app.get("/api/trains", (req, res) => {
  const cities = ["Delhi", "Mumbai", "Goa", "Jaipur","agra","noida","meerut"];
  
  const data = Array.from({ length: 5 }, () => ({
    from: cities[Math.floor(Math.random() * cities.length)],
    to: cities[Math.floor(Math.random() * cities.length)],
    price: Math.floor(Math.random() * 1000) + 100
  }));

  res.json(data);
});

app.listen(5000, () => console.log("Server running on port 5000"));