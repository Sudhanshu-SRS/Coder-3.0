let http=require('http');
console.log(http);
let server=http.createServer((req,res)=>{
  res.end("Helllo I am Server")

})

server.listen(3000,()=>{
  console.log("Server IS Running ");
})
