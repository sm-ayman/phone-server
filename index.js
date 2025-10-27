const express = require("express");
const phones = require("./phones.json");
const app = express();
const port = 5000;
const cors = require("cors");

app.use(cors());

app.get("/", (req, res) => {
  res.send("My Phone Server Is Running...");
});

app.get("/data", (req, res) => {
  res.send("Phone Data is Coming Soon...");
});

app.get("/phones", (req, res) => {
  res.send(phones);
});

app.get("/phones/:id", (req, res) => {
  const id = parseInt(req.params.id);
  console.log("I need data for id", id);

  const phone = phones.find((p) => p.id === id); // ✅ FIXED

  if (phone) {
    res.send(phone);
  } else {
    res.status(404).send({ message: "Phone not found" });
  }
});

app.listen(port, () => {
  console.log(`My Phone Server is Running on Port Number: ${port}`);
});
