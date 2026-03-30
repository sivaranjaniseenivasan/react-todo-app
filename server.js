//using express
const express=require('express')
const mongoose=require('mongoose')
const cors=require('cors')

//create an instance of express
const App=express()

//middleware
App.use(express.json())
App.use(cors())

mongoose.connect('mongodb://localhost:27017/mern-app')
.then(()=>{
    console.log("DB Connected");
    
})
.catch((err)=>{
    console.log(err);

})

const todoschema=new mongoose.Schema({
    title:{
        required:true,
        type : String
    },
    description:String 
})

//creating model
const todomodel=mongoose.model('todo',todoschema)  

//create new todo item
App.post('/todos',async(req,res)=>{
    const {title,description}=req.body;
    try{
        const newtodo=new todomodel({title,description})
    await newtodo.save()

    res.status(201).json({newtodo,message:"Todo created successfully"})

    }
    catch(error){
        console.log(error);
        res.status(500).json({message:error.message})  
    }
})

App.get('/todos',async(req,res)=>{
    try {
        const todos=await todomodel.find()
        res.json({todos,message:" getting all data"})
        
    } catch (error) {
         console.log(error);
        res.status(500).json({message:error.message})
        
    }
    
})

//update a todo item

App.put("/todos/:id",async(req,res)=>{
    try {
    const {title,description}=req.body
    const id=req.params.id
    const updatedTodo= await todomodel.findByIdAndUpdate(
        id,
        {title,description},
        {new: true}
    )
    if(!updatedTodo){
        return res.status(404).json({Message:"Todo not found"})
    }   
    res.json(updatedTodo)
    }

     catch (error) {
        console.log(error);
        res.status(500).json({message:error.message})
        
    }

}
)

//Delete a todo item

App.delete('/todos/:id',async(req,res)=>{
    try {
        const id=req.params.id
     const deletedtodo= await todomodel.findByIdAndDelete(id)
     if(!deletedtodo){
        res.status(404).end()
    }
    } catch (error) {
        console.log(error);
        res.status(500).json({message:error.message})

        
    }
})


//start the server
const port=8000 
App.listen(port,()=>{
    console.log("server is listening to port "+ port); 
}) 


