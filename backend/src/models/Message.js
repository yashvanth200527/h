const mongoose = require("mongoose");

const MessageSchema = new mongoose.Schema({
  sender: String,
  receiver: String,
  content: String,
  status: {
    type: String,
    enum: ["SENT", "DELIVERED", "READ"],
    default: "SENT"
  },
  timestamp: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Message", MessageSchema);
