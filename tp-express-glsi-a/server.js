const express = require('express')
const app = express()

//middelware parsing body 
app.use(express.json())

const users = [{
    id:1,name:"ahmed",email:"ahmed@example.com",age:30,
},{
    id:2,name:"sara",email:"sara@example.com",age:25,  
},{
    id:3,name:"mohamed",email:"mohamed@example.com",age:28,
}]

app.post('/addUser',(req,res)=>{
    const {name,email,age}=req.body
    const data = users.push({id:users.length++,name,email,age})
    res.send({message:'user created successufly',data})
})
app.get('/health',(req,res)=>{
    res.send('<h1>Hello from my express app</h1>')
})

const PORT = 4700;
app.listen(PORT,()=>{
    console.log('server running ...')
}
)