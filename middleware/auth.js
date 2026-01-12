const jwt=require("jsonwebtoken");
require("dotenv").config();
   
exports.auth=(req,res,next)=>{
    try{
        console.log("cookie",req.cookies.token);
        console.log("body",req.body.token);
        console.log("header",req.header("Authorization"));

        
        const token=req.body.token||req.cookies.token||req.header("Authorization").replace("Bearer", "");

        if(!token){
            return res.json({
                success:false,
                message:`token misiing`,

            });

        }
        //verify the token
        try{
            const payload=jwt.verify(token,process.env.JWT_SECRET);
            console.log(payload);
            

            req.user=payload;


        }catch(error){
            return res.json({
            uccess:false,
                message:`token invalid`,
             });

        }
        next();
    }
    catch(error){
        return res.json({
            success:false,
                message:`Something went wrong ,while verifying the token`,
        });
    }
}


exports.isStudent=(req,res,next)=>{
    try{
        if(req.user.role!="Student"){
            return res.json({
                success:true,
                message:"This is a protected route for student",
            });
        }
        next();
    }
    catch(error){
             return res.json({
                success:false,
                message:"User role is not matching",
             })
    }
}


exports.isAdmin=(req,res,next)=>{
    try{
        if(req.user.role!="Admin"){
            return res.json({
                success:true,
                message:"This is a protected route for Admin",
            });
        }
        next();
    }
    catch(error){
             return res.json({
                success:false,
                message:"User role is not matching",
             })
    }
}