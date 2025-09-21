const mongoose = require("mongoose");

const urlSchema = new mongoose.Schema({
  originalUrl: {
    type: String,
    required: true,
  },
  shortcode: {
    type: String,
    required: true,
    unique: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  expiresAt: {
    type: Date,
    required: true,
  },
  clicks: [
    {
      timestamp: {
        type: Date,
        default: Date.now,
      },
      source: {
        type: String,
      },
      location: {
        type: String,
      },
    },
  ],
});

const Url = mongoose.model("Url", urlSchema);
module.exports = Url;
