const Todo=require("../models/todo");

exports.createTodo=async(req,res)=>{
    try{
        const{title,description}= req.body;
    
    const response = await Todo.create({title,description});
   
    res.json(
        {
            success:true,
            data:response,
            message:"Entry Created Successfully",


        }
    );

    }
    
    catch(err){
        console.error(err);
        console.log(err);
        res.status(500)
        .json({
            success:false,
            data :`internal server error`,
            message:err.message,
        })

    }
},
    

exports.deleteTodo=async(req,res)=>{
    try{
        const{id}=req.params;
    
     await Todo.findByIdAndDelete(id);
   
    res.json(
        {
            success:true,
        
            message:"Server deleted successfully",


        }
    );

    }
    
    catch(err){
        console.error(err);
        console.log(err);
        res.status(500)
        .json({
            success:false,
            data :`internal server error`,
            message:err.message,
        })

    }
},
exports.updateTodo=async(req,res)=>{
    try{
      const{id}=req.params;
      const{title,description}=req.body;

    const update=await Todo.findByIdAndUpdate(
        {_id:id},
        {title,description,UpdatedAt:Date.now()}
    )
    res.json({
        success:true,
        data:update,
        message:"updated successfully"
    });
    }
    catch(err){
         console.error(err);
        console.log(err);
        res.status(500)
        .json({
            success:false,
            data :`internal server error`,
            message:err.message,
        })

    }
    
},
exports.getTodo=async(req,res)=>{
    try{
        

        const finddata=await Todo.find({});


        res.json({
        success:true,
        data:finddata,
        message:"data fetched successfully"
    });



    }
    catch(err){
        console.error(err);
        console.log(err)
        res.status(500)
        .json({
            success:false,
            data :`internal server error`,
            message:err.message,
        })
    }
},
exports.getTodoById = async(req,res) =>{
    try{
    
    const id = req.params.id;
    const todo = await Todo.findById({_id:id})
     
     if(!todo){
        return res.json({
            sucess:false,
            message:"No Data Found with Given Id",
        })
     }
     
     res.status(200).json({
        sucess:true,
        data:todo,
        message:"Todo ${id} data successfully fetched",
     })
    }
    
    catch(err){
        console.error(err);
        res.status(500)
        .json({
            success:false,
            error:err.message,
            data :"internal server error",
        
    });
}
}

    