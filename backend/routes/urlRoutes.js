
const express = require("express");
const { nanoid } = require("nanoid");
const router = express.Router();

const urlDB = {};

router.post("/shorten", (req, res) => {
  const { longUrl } = req.body;
  const shortId = nanoid(6);
  urlDB[shortId] = { longUrl, clicks: 0 };
  res.json({ shortUrl: `http://localhost:5000/api/${shortId}` });
});

router.get("/:id", (req, res) => {
  const data = urlDB[req.params.id];
  if (data) {
    data.clicks++;
    res.redirect(data.longUrl);
  } else {
    res.status(404).send("URL not found");
  }
});

router.get("/stats", (req, res) => {
  res.json(urlDB);
});

module.exports = router;
