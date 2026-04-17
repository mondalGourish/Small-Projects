//require express
const express = require ("express");
const app = express();

//require mongoose
const mongoose = require('mongoose');

//reuire path(required for views folder)
const path = require("path");

//to get the schema chat
const Chat = require("./models/chats.js");
//using method-override
const methodOverride = require("method-override");
//using expressError
const ExpressError = require("./ExpressError");

//for views
app.set("views", path.join(__dirname, "views"));
app.set("view engine","ejs");
//for using public file
app.use(express.static(path.join(__dirname,"public")));
//the data we are getting we have to parse the data so we have to write this
app.use(express.urlencoded({extended:true}));
//using method-override
app.use(methodOverride("_method"));



//for mongoose
main()
.then((res)=>{
    console.log(res);
})
.catch((err)=>{
    console.log(err);
});

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/fakewhatsapp');
}

function asyncWrap(fn){
    return function(req,res,next){
        fn(req,res,next).catch((err)=>next(err));
    }
} 

//index route(we needed the await so we used the async function)
app.get("/chats", asyncWrap(async (req,res,next)=>{
    
    let chats = await Chat.find();
    //console.log(chats);
    res.render("index.ejs",{chats});
    
    
}));

//new route(for the creation of new chat)
app.get("/chats/new",(req,res)=>{
    //throw new ExpressError(404,"Page not found");
    res.render("new.ejs");
});

//create route(basically it adds the request from the GET route and adds in the chats page)
app.post("/chats", asyncWrap(async(req,res,next)=>{
    
        let {from,to,msg} = req.body;
        let newChat = new Chat({
        from: from,
        to: to,
        msg: msg,
        created_at: new Date(),
    });
    await newChat.save()
    res.redirect("/chats");
    
    
}));

//NEW-show route(handling async errors)
app.get("/chats/:id",asyncWrap( async(req,res,next)=>{
    
    let {id} = req.params;
    let chat = await Chat.findById(id);
    if(!chat){
        //when we are using async function then we can not just only do throw new ExpressError, because it does not explicitly call the next. so we have to pass the error inside next.
        next(new ExpressError(404,"chat not found"));
    }
    res.render("edit.ejs",{chat});
    
    
}));

//edit route
app.get("/chats/:id/edit",asyncWrap(async (req,res,next)=>{
    
    let {id} = req.params;
    let chat = await Chat.findById(id);
    res.render("edit.ejs",{chat});
    
}));

//update route
app.put("/chats/:id", asyncWrap(async (req,res,next)=>{
    
    let {id} = req.params;
    let {msg : newMsg} = req.body;
    let updatedChat = await Chat.findByIdAndUpdate(
        id, 
        {msg:newMsg},
        {runValidators:true, new:true},
    );
    console.log(updatedChat);
    res.redirect("/chats");
    
    
}));

//delete route
app.delete("/chats/:id",asyncWrap(async (req,res,next)=>{
    
    let {id} = req.params;
    let chatDelete = await Chat.findByIdAndDelete(id);
    console.log(chatDelete);
    res.redirect("/chats");
    
    
}));


//for home page
app.get("/",(req,res)=>{
    res.send("Home working");
});

//to handle specific type of error we can crate functions

const handleValidationErr = (err)=>{
    console.log("This is a Validation error");
    console.dir(err.message);
    return err;
};
app.use((err,req,res,next)=>{
    console.log(err.name);
    if(err.name === "ValidationError"){
        err = handleValidationErr(err);
    }
    next(err);
});

//error handling middleware(normal error)
app.use((err,req,res,next)=>{
    let {status=500, message="Some Error"} = err;
    res.status(status).send(message);
});


//for setting the connection
app.listen(8080, ()=>{
    console.log("Listening to port 8080");
})