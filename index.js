const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");

const Chat = require("./models/chat");

// view engine
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// middleware
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));

// mongodb connection
main()
  .then(() => console.log("DB Connected"))
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
}

// routes
app.get("/", (req, res) => {
  res.send("Working");
});

// show all chats
app.get("/chat", async (req, res) => {
  let chats = await Chat.find();
  res.render("index.ejs", { chats });
});

// form page
app.get("/chat/new", (req, res) => {
  res.render("new.ejs");
});

// create chat
app.post("/chat", async (req, res) => {
  let { from, to, message } = req.body;

  let newChat = new Chat({
    from,
    to,
    message,
    created_at: new Date(),
  });

  await newChat.save();
  res.redirect("/chat");
});

// server
app.listen(8080, () => {
  console.log("Server running on port 8080");
});

app.post("/chat/:id/delete", async (req, res) => {
    let { id } = req.params;

    await Chat.findByIdAndDelete(id);

    res.redirect("/chat");
});