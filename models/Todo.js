const mongoose= require('mongoose');

//You’re using Mongoose (an ODM for MongoDB) to define a schema called todoSchema.
//This schema tells MongoDB: “Every todo document should have these fields, with these rules.”


const todoSchema=new mongoose.Schema(
    {
        title:{
            type:String,
            required:true,
            maxLength:50,
        },
        description:{
            type:String,
            required:true,
            maxLength:50,
        },
        createdAt:{
            type:Date,
            required:true,
            default:Date.now(),
        },
        updatedAt:{
            type:Date,
            required:true,
            default:Date.now(),
        }
    }
);

module.exports=mongoose.model("Todo",todoSchema);


// Creates a model called "Todo" using the rules from todoSchema.

// A model is the class you’ll actually use to interact with the database (e.g., .find(), .save(), .updateOne() etc.).

// In MongoDB, Mongoose will automatically look for a collection called todos (it pluralizes the model name).