const express = require("express");
const mongoose = require("mongoose");
const cors = require('cors');
require("dotenv").config();
mongoose.connect(process.env.MONGODB_URL).then(()=>{
    console.log("connected to DB")
}).catch((error)=>{
    console.log(error)
    console.log("error connecting DB")
})
const app = express();
app.use(cors())
app.use(express.json())
const registerRoute = require('./routes/register')
const port = 4000;
app.get('/',(req,res)=>{
    res.json({message:"This is the home page"})
})
app.use('/user',registerRoute);
app.listen(port,()=>{
    console.log(`listening to the port ${port}`)
})