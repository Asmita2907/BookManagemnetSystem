const express=require("express");
const dbConnect=require("./database");
const router = require("./routes/bookRoute");
require("dotenv").config();
const cors = require("cors");

const port=8000;
const app=express();

dbConnect();

app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000', 'http://localhost:8080', 'http://localhost:8081', 'http://127.0.0.1:63858', 'http://127.0.0.1:49366', 'http://127.0.0.1:61829', 'http://127.0.0.1:62312'],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type']
}));

app.use(express.json());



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


