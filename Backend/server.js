import express from "express"
import cors from "cors"
import "dotenv/config"
import connectDb from "./config/Dbconfig.js"
import bookRoute from "./routes/bookRoute.js"

let app = express()
let PORT = process.env.PORT

app.use(cors())
app.use(express.json())

connectDb();

app.get("/",(req,res)=>{
    return res.json({
        "message":"Healt Api"
    })
})


app.use("/api",bookRoute)



app.listen(PORT, ()=>{
    console.log("Server is running on 5500")
})