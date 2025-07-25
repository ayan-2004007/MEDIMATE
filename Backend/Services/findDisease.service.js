import DiseaseModel from "../Models/disease.model.js";

const normalize = (text) => text.toLowerCase().trim();

const findDiseaseData = async (extractedSymptoms) => {
    try {
        const allDiseases = await DiseaseModel.find({}).lean();
        const userSymptoms = extractedSymptoms.map(normalize);

        const scoredDiseases = allDiseases.map((disease) => {
            let score=0
            let totalPossible=0
            disease.symptoms.forEach((sym)=>{
                const symName=normalize(sym.name)
                totalPossible+=sym.weight
                if(userSymptoms.includes(symName)){
                    score+=sym.weight
                }
            })
            return{
                disease,
                score,
                matcheRatio:score/totalPossible
            }
        }).filter(d=>d.score>0)

        if (scoredDiseases.length === 0) return [];
        scoredDiseases.sort((a, b) => {
            if (b.score === a.score) {
                return b.disease.commonality - a.disease.commonality;
            }
            return b.score - a.score;
        });

        return scoredDiseases.map(d=>d.disease)

    } catch (error) {
        console.error('Error searching diseases:', error);
        throw new Error('Failed to find diseases by symptoms');
    }
};

export default findDiseaseData;
