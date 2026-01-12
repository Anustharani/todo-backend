const bcrypt=require("bcrypt");

const jwt =require("jsonwebtoken");
const user = require("../models/auth");
const auth = require("../models/auth")
require("dotenv").config();

exports.signup=async(req,res)=>{
    try{
         //get data
         const{name,email,password,role}=req.body;
         //check if user already exist
         let existingUser=await user.findOne({email});
         if(existingUser){
            return res.status(400).json({
                success:false,
                message:"User already Exists",
            });
         }
         //secure password
         let hashedPassword;
         
            hashedPassword=await bcrypt.hash(password,10);

        
        //created entry for user
        const newUser=await user.create({
            name,email,password:hashedPassword,role
        })

        res.status(200).json({
            success:true,
            message:"User Created Successfully",
        });
    }

    catch(error){
              console.error(error);
              return res.status(500).json({
                success:false,
                message:`User cannot be registered,please try again`,
              });
    }
};
exports.login=async(req,res)=>{
  try{
      const{email,password}=req.body;
      if(!email||!password){
          return res.json({
                
                message:`Please fill all the details carefully`,
          });
      }

      let new1User =await auth.findOne({email});
      if(!new1User){
        return res.status(400).json({
                success:false,
                message:`User is not registered`,
        });
      }
      const payload={
        email:new1User.email,
        id:new1User._id,
        role:new1User.role,
      };

      //verify password and generaate a JWT token
      if(await bcrypt.compare(password,new1User.password)){
                const token=jwt.sign(payload,
                       process.env.JWT_SECRET,
                      {
                         expiresIn:"2h",
                });
                new1User=new1User.toObject();
                new1User.token=token;
                new1User.password=undefined;
                const options={
                       expires:new Date(Date.now()+3*24*60*1000),
                }    
                res.cookie("token",token,options).status(200).json({
                          success:true,
                          token,
                          user:new1User,
                          message:'User logged in successfully',
                });
                 // without cookies
                // res.status(200).json({
                //         success:true,
                //         token,
                //           user:new1User,
                //           message:'User logged in successfully',
                // });
                
                

                
      }
      
        return res.status(403).json({
                success:false,
                message:`Password incorrect`,
        });
      

  }
  catch(error){
     console.log(error);
     return res.json({
         success:false,
         message:`login failure`,
     });

  }
};