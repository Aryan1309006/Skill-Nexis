const app=require("./app");
const dotenv=require("dotenv");
dotenv.config();

const PORT=process.env.PORT||8000;
const connectServer=()=>{
    app.listen(PORT,()=>{
        console.log("Server running on port 8000")
    })
}

connectServer()