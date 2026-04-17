const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connect
mongoose.connect("mongodb://127.0.0.1:27017/time-tracker")
  .then(() => console.log("MongoDB Connected"));

// Schema
const Track = mongoose.model("Track", {
  site: String,
  timeSpent: Number,
  date: { type: Date, default: Date.now }
});

// Save data
app.post("/track", async (req, res) => {
  const { site, timeSpent } = req.body;

  await Track.create({ site, timeSpent });

  console.log("Saved:", site, timeSpent);

  res.send("Saved");
});

// Report
app.get("/report", async (req, res) => {
  const data = await Track.aggregate([
    {
      $group: {
        _id: "$site",
        totalTime: { $sum: "$timeSpent" }
      }
    }
  ]);

  res.json(data);
});

app.listen(4000, () => {
  console.log("Server running on port 4000");
});