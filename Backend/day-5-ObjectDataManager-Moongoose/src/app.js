const express=require('express')
const mongodbConnect=require('./config/dbConnect')
const NotesModel = require('./models/notes.model')

const app=express()
app.use(express.json())


mongodbConnect()


app.get("/",(req,res)=>{
  res.send("Mai Chalu Hu API")
})

app.post("/create",async (req,res)=>{
  let {title,discription}=req.body

  const NewNotes= await NotesModel.create({
    title,
    discription
  })



  res.send({
    success:true,
    message:"Notes Created Succesfully",
    data:NewNotes
  })
})

module.exports=app
