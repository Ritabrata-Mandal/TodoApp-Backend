const mongoose=require('mongoose');


//whatever you have defined in environment(.env) will be loaded into the process object
require("dotenv").config();

//When you call dbConnect(), it tries to connect to MongoDB using Mongoose.

//mongoose.connect(...) returns a promise
const dbConnect=()=>{
    mongoose.connect(process.env.DATABASE_URL)
    .then(()=>{
        console.log("DB connection is successful")
    })
    .catch((error) => {
        console.log("Error in db connection");
        console.log(error.message);
        process.exit(1);
    });
};

module.exports=dbConnect;

// Why module.exports = dbConnect;?
// This exports the function so you can use it in other files (like server.js)