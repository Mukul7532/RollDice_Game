//rolldice ke liye ye ek alag file bananaya hai 

const express = require("express");
const app = express();
const path = require("path");

let port = 8080;
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));


app.listen(port,()=>{
    console.log(`app is listening on port ${port}`);
})
app.get("/rolldice",(req,res) =>{
    res.render("home1.ejs")
})
app.get("/",(req,res) =>{
    res.render("home1.ejs");
})

app.get("/Apple",(req,res) =>{
    res.send("This is a apple root");
})

