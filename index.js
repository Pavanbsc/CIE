const express=require('express')
const app=express()

app.get("/",(req,res)=>{
  res.send("helo from git + docker integration")
})

app.listen(3000,()=>{
  console.log("server is running in 3000")
})
