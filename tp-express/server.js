const express = require('express');
const app = express();

//middelware parsing body 
app.use(express.json())
const data = [
    {id:1, name:'sara', age: 20},
    {id:2, name:'mohamed', age: 30},
    {id:3, name:'yasmine', age: 25},
    {id:4, name:'ahmed', age: 35},
]

app.post('/addUser',(req,res)=>{
    const {name,age}=req.body
    data.push({id:data.length++,name,age})
    res.send({message:"user added succesufly",count:data.length})
})

app.get('/user/:id',(req,res)=>{
    const id =parseInt(req.params.id);
    console.log(id)
    const user = data.find(element=>
       
        element.id === id
    )
    if(!user){
        return res.status(404).send('User Not Found !')
    }
    return res.status(200).send(user);

})
app.get('/',(req,res)=>{
    res.send('<h1>hello to my app express</h1>')
})

const PORT = 4700 
app.listen(PORT,()=>{
    console.log("server running ...")
})






