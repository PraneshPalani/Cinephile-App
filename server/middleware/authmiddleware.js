const express = require('express')
const jwt = require('jsonwebtoken')
const verifyToken = (req,res,next)=>{
    try {
        const token = req.headers("Authorization")
        if(!token){
            return res.json({message:"unauthorized user"})
        }
        const decode = jwt.verify(token,process.env.JWT_KEY)
        req.body.userId = decode.userId;
        next();

    } catch (error) {
        console.log(error)
    }
}
module.exports = verifyToken