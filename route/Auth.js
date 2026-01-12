const express=require("express");
const router=express.Router();

const{login,signup}=require("../controller/Auth");
const{auth,isStudent,isAdmin}=require("../middleware/auth");



router.post("/signup",signup);
router.post("/login",login);

router.get("/admin",auth,isAdmin,(req,res)=>{
    res.json({
        success:true,
        message:"Welcome to the protected route for Admin",

     });
     });

 router.get("/test",auth,(req,res)=>{
    res.json({
        success:true,
        message:"welcome to the protected route for test"
    });
 }) ;   

router.get("/Student",auth,isStudent,(req,res)=>{
    res.json({
        success:true,
        message:"welcome to the protected route for Student"
    });
 }) ;   




module.exports=router;


