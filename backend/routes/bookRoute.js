const {handleBookController,handleBookListController, handleBookFindController, handleBookDeleteController, handleBookUpdateController} = require("../controller/bookController");


const express=require("express");
//Route → connects URL to controller

const router=express.Router();

router.get("/",(req,res)=>{
    res.send("Routing on book route page");
})

router.post("/add",handleBookController);
//get all books
router.get("/getbook",handleBookListController);
//get one
router.post("/findbook",handleBookFindController);
//delete book
router.delete("/deletebook",handleBookDeleteController);
//update
router.put("/update", handleBookUpdateController);

module.exports=router;
