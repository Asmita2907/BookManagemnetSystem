const express=require("express");
const dbConnect=require("./database");
const router = require("./routes/bookRoute");
require("dotenv").config();

const port=8000;

dbConnect();
const app=express();
//Creates your server

app.use(express.json());
//Middleware that converts incoming JSON into JavaScript object.



app.get("/",(req,res)=>{
    res.send("Book Mamagement backend is working")
})

app.use("/book",router);
//add,delete,update
//Any request starting with /book will go to bookRoute.js
///book/add goes to bookRoute.js.

app.listen(port,()=>{
    console.log(`Server is listening on port ${port}`)
})


