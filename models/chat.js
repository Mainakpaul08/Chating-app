const mongoose = require("mongoose");

const chatSchema = new mongoose.Schema({
  from: String,
  to: String,
  message: String,
  created_at: Date,
});

const Chat = mongoose.model("Chat", chatSchema);

module.exports = Chat;