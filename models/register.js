const mongoose = require('mongoose')

const registerSchema = new mongoose.Schema({
    fullname : {
        type : String,
        required : true,
    },
    email : {
        type : String,
        required : true,
        unique :true,
    },
    phone : {
        type : String,
        required : true,
        unique : true,
    },
    password : {
        type : String,
        required : true,  
    },
    conformPassword : {
        type: String,
        required :true
    },
    date : {
        type : Date,
        default : Date.now
    }
})
module.exports=mongoose.model("Register",registerSchema,"register") 