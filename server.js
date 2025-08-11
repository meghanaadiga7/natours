const mongoose=require("mongoose");
const dotenv=require("dotenv");
dotenv.config({path:"./config.env"});
const app=require("./app");

process.on("uncaughtException",err=>{
    console.log("UNCAUGHT EXCEPTION.Shutting down...");
    console.log(err.name,err.message);
    process.exit(1);
})


const DB=process.env.DB.replace("<password>",process.env.PASSWORD);

mongoose.connect(DB,{
    useUnifiedTopology:true,
    useCreateIndex:true,
    useNewUrlParser:true
}).then(()=>console.log("Connected to DB"));



const port=process.env.PORT||8000;

const server=app.listen(port,()=>{
    console.log(`Listening on port ${port}`);
})

process.on("unhandledRejection",err=>{
    console.log("UNHANDLED REJECTION.Shutting down...");
    console.log(err.name,err.message);
    server.close(()=>{
        process.exit(1);
    })
})

