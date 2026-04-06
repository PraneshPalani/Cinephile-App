const express = require("express")
const router = express.Router();
const bcrypt = require("bcrypt")
const jwt = require('jsonwebtoken')
const Super = require("../models/register")
router.post('/register',async (req,res)=>{
    try {
        const{userName,lastName,email,password} = req.body;
        if(!userName || !lastName ||!email ||!password){
            return res.json({message:"Enter all details correctly"})
        }
        const hashedPassword = await bcrypt.hash(password,10);
        Comer = new Super({
            userName,
            lastName,
            email,
            password:hashedPassword,
        }) 
        await Comer.save();
        const token = await jwt.sign({userId:Comer._id},process.env.JWT_KEY)
        res.json({message:"registered Successfully",token:token})
        
    } catch (error) {
        console.log(error)
    }
})
router.get('/all', async (req,res)=>{
    try {
        const users = await Super.find({});
        res.json(users);
    } catch (error) {
        console.log(error)
    }

})
module.exports = router