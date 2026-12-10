import express from "express"
import dotenv  from "dotenv"
import helmet from 'helmet'
import morgan from "morgan"
import mongoose from "mongoose"
import { router as productRouter } from "./routes/product.route.js"
import cors from 'cors'
dotenv.config(
    
)
const app=express()
const allowedOrigins=["http://localhost:5173","https://fullstack-eight-sooty.vercel.app"]

// ,middlewares
 app.use(cors({origin:allowedOrigins}))
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(helmet())
app.use(morgan("dev"))

app.use("/api/v1/products",productRouter)



const PORT=process.env.PORT ||5000
app.get("/",(req,res)=>{
    res.json({
        message:"welcome to mongodb with expressjs"
    })
})

// export default async function handler(req,res){
//     try {
//         if( mongoose.connection.readyState !==1){
//             await mongoose.connect(process.env.MONGO_URI)
//         }
//         return app(req,res)
//     } catch (error) {
//         console.error("database error:",error.message)
//         return res.status(500).json({
//             message:"database connection failed"
//         })

//     }
// }


// mongoose.connect(process.env.MONGO_URI).then(()=>{
//     console.log ("connected to database")
// //     app.listen(PORT,()=>{
// //     console.log(`server is running on: http://localhost:${PORT}`)
// // })
// }).catch((error)=>{
//     console.error(error.message ||"failed to connect to the database")
// })
// export default app