const express = require("express");
const app = express()
app.use(express.json())
const users = [
    {id:1,name:"user1",age:20},
    {id:2,name:"user2",age:25},
    {id:3,name:"user3",age:30},
]
app.post('/addUser',(req,res)=>{
    const {name,age}=req.body
    users.push({id:users.length +1,name,age})
    res.status(201).send({message:"user created succesfuly",count:users.length})
})

app.get("/",(req,res)=>{
    res.send("hello from my express app ")
})

const PORT =4700
app.listen(PORT,()=>{
    console.log('server running ...')
})