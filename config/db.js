const mongoose = require('mongoose');

const connectDB = async ()=>{
    try{
        await mongoose.connect('mongodb://localhost:27017/myCrud');
        console.log("MonogoDB Connected !!!!!")
    }
    catch(err){
        console.log("MonogoDB eror !!!!",err)

    }
}

module.exports = connectDB;