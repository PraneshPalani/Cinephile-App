const mongoose = require('mongoose')
const superSchema = new mongoose.Schema({
    userName:{
        type: String,
        required:true
    },
    lastName:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    }
})
module.exports = mongoose.model("Super",superSchema)