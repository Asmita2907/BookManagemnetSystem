const mongoose=require("mongoose");

const dbConnect=async()=>{
    
       await mongoose.connect("mongodb+srv://asmitajadhav0729_db_user:zDtAtEWON7jmLUGH@internship.3fmdujp.mongodb.net/?appName=Internship")
       .then(()=>{
            console.log("database connected");
       })
       .catch((err)=>{
        console.log(err);
       })
    }

module.exports=dbConnect;