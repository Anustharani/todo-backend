const express=require("express");
const app=express();


require(`dotenv`).config();
const PORT=process.env.PORT||5000

const cookieParser=require("cookie-parser");
app.use(cookieParser());


app.use(express.json());
app.use(express.urlencoded({ extended: true }));

require("./config/database").dbconnect();

const todoRoutes=require("./route/Todo");
app.use("/api/v1",todoRoutes);


const authRoutes=require("./route/Auth");
app.use("/api/v1",authRoutes);


app.listen(PORT,()=>{
    console.log(`Server run on the port no ${PORT}`);
});