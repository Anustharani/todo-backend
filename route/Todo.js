const express=require("express");
const router=express.Router();


const{createTodo,deleteTodo,updateTodo,getTodo,getTodoById}=require("../controller/Todoperform");

router.post("/createtodo",createTodo);
router.delete("/deletetodo/:id",deleteTodo);
router.put("/updatetodo/:id",updateTodo);
router.get("/gettodo/:id",getTodoById);
router.get("/gettodo",getTodo);

 




module.exports=router;


