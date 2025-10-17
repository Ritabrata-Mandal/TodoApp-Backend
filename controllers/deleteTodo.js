//import the model
const Todo=require("../models/Todo");

// define route handler
// This lets you plug it into Express routes, e.g.,
exports.deleteTodo= async (req,res)=>{
    try{
        const {id}=req.params;
        
        const todo = await Todo.findByIdAndDelete(id);

        if (!todo) {
        return res.status(404).json({
            success: false,
            message: "No data found for given id"
        });
        }

        res.status(200).json(
            {
                success:true,
                message:'Deleted Successfully'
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
