require('dotenv').config()

const app=require('./src/app')



const port=process.env.Port||4000





app.listen(port,()=>{
  console.log(`Server is Running On ${port}`);
})
