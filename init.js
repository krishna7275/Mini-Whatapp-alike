const mongoose = require("mongoose");
const chat = require("./models/chat.js");

main().then(() =>
     {console.log("connection sucessfull ji...")}
)
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

let allChat = [
    {
  from : "aman",
  to : "ansdhu",
  msg : "helloo kesa hai re bhai tu!!",
  created_at : new Date()
},
{
from : "neal",
  to : "deepak",
  msg : "paise kab return kar raha hai ",
  created_at : new Date()
},
{
from : "pal",
  to : "yadav",
  msg : "hello....!!",
  created_at : new Date()
},
{
from : "kumar",
  to : "chodahry",
  msg : "mayurs hai pagal",
  created_at : new Date()
},

];

chat.insertMany(allChat)
    .then((data) => {
        console.log("Data inserted successfully!");
        console.log(data);
    })
    .catch((err) => {
        console.log("Error inserting data:");
        console.log(err);
    });