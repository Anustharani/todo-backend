const mongoose=require("mongoose");

const AuthSchema=new mongoose.Schema({
    name:{
            type:String,
            require:true,
            trim:true,
        },
        email:{
            type:String,
            require:true,
            trim:true
        },
        password:{
            type:String,
            required:true,
        },
        role:{
            type:String,
            enum:["Admin","Student","auth","visitor"]
        }
    
        
        
    });
    
    module.exports=mongoose.model("auth",AuthSchema);