const express=require('express')

const app=express()


//middleware
app.use(express.json())


//data
let users=[]



//Create
app.post("/create",(req,res)=>{
  users.push(req.body)
  res.send("User Added Succesfully")
})

//Read
app.get("/users",(req,res)=>{
  res.send(users)
})

//Update
app.put("/update/:id",(req,res)=>{
  const {id}=req.params
 let userdata=users.map((val)=>val.id===id?{id,name:"Changed",age:90}:val)
users=userdata
res.send("User data changed",userdata)
})

//Delete
app.delete("/delete/:id",(req,res)=>{
const {id}=req.params
let newUserA=users.filter((val)=>val.id!==id)
users=newUserA
res.send("User Deleted Succesfully")

})




app.listen(3000,()=>{
  console.log("Server Running On 3000");
})
