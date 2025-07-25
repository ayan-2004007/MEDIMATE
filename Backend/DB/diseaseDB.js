import mongoose from "mongoose";
import dotenv from "dotenv"


dotenv.config()

const connectDiseaseDB=async()=>{
    try{
        const connection=await mongoose.connect(`${process.env.DB_URI}/${process.env.DB_NAME}`)
        console.log(`\nDatabase connected !! DB HOST: ${connection.connection.host}`)
    }catch(error){
        console.log("Database connection FAILED : ", error)
        process.exit(1)
    }
}

export default connectDiseaseDB