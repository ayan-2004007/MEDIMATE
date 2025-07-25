import mongoose from "mongoose";
const DiseaseSchema=new mongoose.Schema({
    diseaseName:{type:String, required:true,},
    symptoms:[
        {
            name:{type:String, required:true},
            weight:{type: Number, required:true,min:1, max:5},
            type:{type:String, required:true, enum:["primary","secondary"]}
        }
    ],
    commonality:{
        type:Number,
        required:true,
        min:1,
        max:10,
    },
    description:{type:String, required:true,},
    treatments:{type:String, required:true,},
    prevention:{type:String, required:true,}
})

const DiseaseModel = mongoose.model("Disease",DiseaseSchema,"knowledge_disease");
export default DiseaseModel