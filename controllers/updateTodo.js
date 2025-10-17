//import the model
const Todo=require("../models/Todo");

// define route handler
// This lets you plug it into Express routes, e.g.,
exports.updateTodo= async (req,res)=>{
    try{

        const {id}=req.params;
        const {title,description}=req.body;

        const todo=await Todo.findByIdAndUpdate({_id: id},
            {title,description,updatedAt: Date.now()},
            { new: true }
        );

    //{ new: true } = “Give me the document after you apply the changes.”
    //Without it, you’d have to run another query to see the updated values.
    //First arg { _id: id } → filter: which doc to update.
   // Second arg { title, description, updatedAt } → new values to set.

        if (!todo) {
            return res.status(404).json({
                success: false,
                message: "No data found for given id"
            });
        }
        
        res.status(200).json(
            {
                success:true,
                data: todo,
                message:'Updated Successfully'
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
