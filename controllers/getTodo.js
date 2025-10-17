//import the model
const Todo=require("../models/Todo");

//define route handler
// This lets you plug it into Express routes, e.g.,
exports.getTodo= async(req,res)=>{
    try
    {
        //fetch all todo items from database
        const todos= await Todo.find({});
        //.find({}) → Mongoose method to fetch documents.
       // Passing {} as the filter means “no conditions, give me everything.”
      //await → waits for the query to finish (since MongoDB calls are asynchronous).

        //response
        res.status(200).json({
            success: true,
            data: todos,//all the todo items
            message: "Entire todo data is fetched"
        });
    }
    catch(err){
        console.error(err);
        res.status(500).json({
            success: false,
            erreor:err.message,
            message: "Server error"
        });
    }
}

exports.getTodobyId= async(req,res)=>{
    try
    {
        //fetch todo based on id
        const id=req.params.id; // or, const {id}=req.params;
        const todo= await Todo.findById({_id: id});
        

        //data for given id not found
        if(!todo)
        {
            return res.status(404).json({
            success: false,
            message: "No data found for given id"
            });
        }

        //data for given id FOUND
        res.status(200).json({
            success: true,
            data: todo,
            message: `Todo ${id} data found successfully`
        });

    }
    catch(err){
        console.error(err);
        res.status(500).json({
            success: false,
            erreor:err.message,
            message: "Server error"
        });
    }
}
