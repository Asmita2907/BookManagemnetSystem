const handleBookController = require("../controller/bookController");
const express=require("express");
//Route → connects URL to controller

const router=express.Router();

router.get("/",(req,res)=>{
    res.send("Routing on book route page");
})

router.post("/add",handleBookController);

module.exports=router;
