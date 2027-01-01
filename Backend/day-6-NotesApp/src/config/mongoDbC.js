const mongoose=require('mongoose')





const connectDb=async()=>{
  try {
    await mongoose.connect(process.env.Monogodb_Uri)
    console.log("MongoDb Connected");
  } catch (error) {
    console.log("Mongo Db Connection Error->",error);

  }
}


module.exports=connectDb
