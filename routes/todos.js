const express= require('express');
const router=express.Router();//creating router object

//import controller

//it’s saying “pick the property named createTodo out of the object.”
const {createTodo}=require("../controllers/createTodo");

const {getTodo,getTodobyId}=require("../controllers/getTodo");

const {updateTodo}=require("../controllers/updateTodo");

const {deleteTodo}=require("../controllers/deleteTodo");



//define API routes
//it is a post type request
router.post("/createTodo",createTodo);//the path /createTodo is mapped to the controller createTodo
//it is get type request
router.get("/getTodos",getTodo);

router.get("/getTodos/:id",getTodobyId);

router.put("/updateTodo/:id",updateTodo);

router.delete("/deleteTodo/:id",deleteTodo);

module.exports=router;