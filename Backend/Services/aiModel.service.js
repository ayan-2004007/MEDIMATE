import axios from "axios";

const extractSymptoms=async(prompt)=>{
    try{
        const response=await axios.post(`${process.env.MODEL_API_OFFLINE}`,{prompt})
        return response.data
    }catch(error){
        console.log("Error calling AI Model API : ",error)
        throw new Error('Failed to extract symptoms from AI model')
    }
}

export default extractSymptoms