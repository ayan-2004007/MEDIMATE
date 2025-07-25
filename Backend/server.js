import express from "express"
import cors from "cors"

import connectDiseaseDB from "./DB/diseaseDB.js"
import DiseaseModel from "./Models/disease.model.js"
import chatbotRoutes from "./Routes/chatbot.routes.js"

const app =express()
app.use(express.json())
app.use(cors({
    origin: true,
    credentials: true 
  }))
app.use("/api/chat",chatbotRoutes)

connectDiseaseDB()
.then(()=>{
    const port =process.env.PORT || 5000
    app.listen(port,()=>{
        console.log(`Server is running att http://localhost:${port}`)
    })
})
.catch((error)=>{
    console.log("Connection Failed | ", error)
})

app.get('/', (req, res) => {
    res.send("Hello world")
})

app.get("/all-data",async(req,res)=>{
    try{
        const diseases=await DiseaseModel.find()
        res.json(diseases)
    }catch(error){
        console.log("Error while fetching data : ",error)
        res.status(500).json({Error:error.message})
    }
})


