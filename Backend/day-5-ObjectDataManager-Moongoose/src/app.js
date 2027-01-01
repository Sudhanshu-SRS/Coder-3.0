const express=require('express')
const mongodbConnect=require('./config/dbConnect')

const app=express()



mongodbConnect()


app.get("/",(req,res)=>{
  res.send("Mai Chalu Hu API")
})



module.exports=app
