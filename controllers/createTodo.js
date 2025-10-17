//import the model
const Todo=require("../models/Todo");

// define route handler
// This lets you plug it into Express routes, e.g.,
// router.post("/createTodo", createTodo);
exports.createTodo= async (req,res)=>{
    try{
        //extract title and description from request body
        const{title,description}=req.body; 
        //create a new object and insert into the DB
        const response =await Todo.create({title,description});
        //send a json response with a success flag
        res.status(200).json(
            {
                success:true,
                data:response,
                message:'Entry Created Successfully'
            }
        )
    }

    catch(err){
        console.error(err); 
        console.log(err);
        res.status(500).json({
            success:false,
            data:"intenal server error",
            message:err.message,
        })
    }
}

//200 , 500 etc are http status code

// 2xx (here 200)-> Success (e.g., 200 OK, 201 Created).
// 4xx -> Client error (e.g., 400 Bad Request, 404 Not Found).
// 5xx (here 500)-> Server error (e.g., 500 Internal Server Error, 503 Service Unavailable).




//This function is the "Create" part of a CRUD API: it listens for a client request, validates data via your schema, stores it in MongoDB, and replies with JSON indicating success or failure.

//Todo.create(...) does two things:

// Creates a new document (object) that matches your schema.

// Saves it into MongoDB.

// After saving, Mongoose gives you back the full document from the database — not just {title, description}, but also:

// _id (MongoDB’s unique identifier)

// createdAt / updatedAt (if you defined them or used timestamps)

// Anything else your schema or MongoDB adds automatically.

// Example

// Say you send this in your request body:

// {
//   "title": "Buy groceries",
//   "description": "Milk, eggs, bread"
// }


// After Todo.create(...), the response you get might look like:

// {
//   "_id": "66dfe1284f1f92a1c9b12345",
//   "title": "Buy groceries",
//   "description": "Milk, eggs, bread",
//   "createdAt": "2025-08-25T15:30:10.123Z",
//   "updatedAt": "2025-08-25T15:30:10.123Z",
//   "__v": 0
// }


// That object is what you’re returning to the client in res.status(200).json(...