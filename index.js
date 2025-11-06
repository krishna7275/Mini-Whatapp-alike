const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path =  require("path");
const Chat = require("./models/chat.js");
const methodOverride = require("method-override");

app.set("views", path.join(__dirname,"views"));
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({ extended: true}));
app.use(methodOverride("_method"));


main().then(() =>
     {console.log("connection sucessfull ji...")}
)
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

// let chat1 = new chat({
//   from : "aman",
//   to : "ansdhu",
//   msg : "helloo kesa hai re bhai tu!!",
//   created_at : new Date()
// });

// chat1.save().then(res => {console.log(res)}
// );


// edit route
app.get("/chats/:id/edit", async (req, res) => {
  try {
    let { id } = req.params;
    // find the chat by id
    let chatDoc = await Chat.findById(id);
    if (!chatDoc) return res.status(404).send("Chat not found");
    res.render("edit.ejs", { chat: chatDoc });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

app.get("/chats/new", (req,res) => {
 // console.log("GET /chats/new called");
  res.render("new.ejs");
});

//update route
app.put("/chats/:id",async(req,res) => {
let { id } = req.params;
let {msg : newMsg} = req.body;
let updatedChat = await Chat.findByIdAndUpdate(
id,
{msg : newMsg},
{ runValidators : true, new : true }
);
res.redirect("/chats");
})

//delete route
app.delete("/chats/:id", async(req,res) => {
let { id } = req.params;
let deleteChat = await Chat.findByIdAndDelete(id);
res.redirect("/chats");
});

app.post("/chats", async (req, res) => {
  let { from, to, msg } = req.body;
  let newChat = new Chat({
    from: from,
    to: to,
    msg: msg,
    created_at: new Date(),
  });
  try {
    await newChat.save();
    console.log("chat was created");
    return res.redirect("/chats");
  } catch (err) {
    console.error(err);
    return res.status(500).send("Error creating chat");
  }
});

app.get("/chats", async (req, res) => {
  try {
    let chats = await Chat.find();
    res.render("index.ejs", { chats });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});



app.get("/", (req,res) => {
    res.send("root is working jiii...");
})

app.listen(8080, () => {
 console.log("server is listening on port 8080");
});