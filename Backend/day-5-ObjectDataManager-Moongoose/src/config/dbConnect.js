const mongoose=require('mongoose')



const mongodbConnect=async()=>{
try {
  await mongoose.connect("mongodb+srv://sudhanshusakhare808_db_user:5slqzm6wEj0q3v8e@backendcluster.oeolkw2.mongodb.net/")
console.log("Mango Db Connected");
} catch (error) {
 console.log("Mango Db Error->",error);
}
}


module.exports=mongodbConnect
