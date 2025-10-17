const express=require('express');
const app=express();

//load config from env file
require('dotenv').config();//this adds the configurations of the .env file to process.env
const PORT= process.env.PORT || 4000;


//middleware to parse json request body previously we used to use body-parser
app.use(express.json());


//import routes for TODO API
const todoRoutes=require('./routes/todos');
//mount the TODO API routes
app.use("/api/v1",todoRoutes);  //http://localhost:..../api/v1/...(todoRoutes path)

//start server
app.listen(PORT, ()=>{
    console.log(`Server started at ${PORT}`);
})

//server trying to connect to the database
const dbConnect=require("./config/database");
dbConnect();

//default Route
app.get("/",(req,res)=>{
    res.send(`<h1> This is HOMEPAGE </h1>`);
})
