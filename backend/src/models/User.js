const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  username: {
    type: String,
    unique: true,
    required: true
  },
  online: {
    type: Boolean,
    default: false
  },
  lastSeen: {
    type: Date
  }
});

module.exports = mongoose.model("User", UserSchema);
