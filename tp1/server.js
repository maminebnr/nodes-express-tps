const e = require('express')
const express = require('express')
const app = express()
app.use(express.json())
const users  = [
    {id:1,name:"John",age:30,email:"john@example.com",password:"password123"},
    {id:2,name:"Jane",age:25,email:"jane@example.com",password:"password123"},
    {id:3,name:"Bob",age:35,email:"bob@example.com",password:"password123"}
]
app.get("/health",(req,res)=>{
    res.send('hello to our training ')
})

app.post("/register",(req,res)=>{
    const {name,age,email,password} = req.body
    const newUser = {
        id: users.length + 1,
        name,
        age,
        email,
        password
    }
    users.push(newUser)
    res.send({"message":"user registered successfully",data:users})
})

app.post("/login",(req,res)=>{
    const {email,password} = req.body
    const user = users.find(u => u.email === email && u.password === password)
    if(user){
        res.send({"message":"login successful",data:user})
    }else{
        res.status(401).send({"message":"invalid email or password"})
    }
})

app.get("/:x/:y/:operation",(req,res)=>{
     const x = req.params.x
     const y = req.params.y
     switch(req.params.operation){
        case "add" : op = "+"; break;
        case "subtract" : op = "-"; break;
        case "multiply" : op = "*"; break;
        case "divide" : op = "/"; break;
     }
     const result = parseInt(x) + op + parseInt(y) + " = " + eval(x + op + y)

    res.send(result)                        
})

const PORT = 4005
app.listen(PORT,()=>{
    console.log('server running at http://localhost:4005')
})