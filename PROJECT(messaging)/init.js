const mongoose = require('mongoose');
const Chat = require("./models/chats.js");
//for mongoose
main()
.then(()=>{
    console.log("Connection successful");
})
.catch((err)=>{
    console.log(err);
});

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/fakewhatsapp');
}

let allChats = [
    {
    from:"neha",
    to:"priya",
    msg:"Hello priya",
    created_at: new Date(),//creates a random date  
    },
    {
    from:"captain",
    to:"bruce",
    msg:"get angry",
    created_at: new Date(),
    },
    {
    from:"tony",
    to:"bruce",
    msg:"hey hulk",
    created_at: new Date(),
    },
    {
    from:"captain",
    to:"black widow",
    msg:"i love u",
    created_at: new Date(),
    },
    {
    from:"dr strange",
    to:"wife",
    msg:"marry me",
    created_at: new Date(),
    },
];

Chat.insertMany(allChats);