const express=require("express")
const path=require("path")

const app=express()

const imageRouter=require("./src/routes/image.route")

app.use("/uploads",express.static(path.join(__dirname,"uplodes")))
app.use("/api",imageRouter)

module.exports=app