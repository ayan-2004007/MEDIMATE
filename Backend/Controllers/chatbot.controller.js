import ApiResponse from "../Utilities/ApiResponse.js";
import ApiError from "../Utilities/ApiError.js";
import extractSymptoms from "../Services/aiModel.service.js";
import findDiseaseData from "../Services/findDisease.service.js";
import chooseDisease from "../Services/chooseDisease.service.js";
import generateResponse from "../Services/llmResponse.service.js";

const processUserPrompt = async (req, res) => {
    try {
        const { prompt } = req.body;

        if (!prompt) {
            return res.status(400).json(
                new ApiError(400, "Please provide a brief description of what you're experiencing — even just a few symptoms will help me assist you better.")
            );
        }

        const aiResponse = await extractSymptoms(prompt);
        console.log("AI Extracted Symptoms:", aiResponse);

        const extractedSymptoms = aiResponse.extracted_symptoms;

        if (!Array.isArray(extractedSymptoms) || extractedSymptoms.length === 0) {
            return res.status(404).json(
                new ApiError(404, "I'm having trouble understanding the symptoms from your message. Could you rephrase it with a bit more detail? Mention things like pain, tiredness, fever, or anything unusual you're feeling.")
            );
        }

        const diseaseData = await findDiseaseData(extractedSymptoms);
        // console.log("Disease Found : ",diseaseData)

        if (!Array.isArray(diseaseData) || diseaseData.length === 0) {
            return res.status(404).json(
                new ApiError(404, "I couldn't find a condition that matches your symptoms. Try rephrasing your symptoms or adding more detail.")
            );
        }

        const bestDisease = chooseDisease(diseaseData, extractedSymptoms);
        console.log("Final disease : ",bestDisease)
        if (!bestDisease) {
            return res.status(404).json(
                new ApiError(404, "I couldn't confidently match your symptoms to a known condition. Try rephrasing or describing more symptoms if possible.")
            );
        }

        const completeResponse = await generateResponse(prompt, extractedSymptoms, bestDisease);

        return res.status(200).json(
            new ApiResponse(200, {
                extractedSymptoms,
                bestDisease,
                response: completeResponse
            }, "Patient Disease Found")
        );

    } catch (error) {
        console.error("Error in processUserPrompt:", error);
        return res.status(500).json(
            new ApiError(500, "Something went wrong on our end. We're working to fix it. Please try again shortly.")
        );
    }
};

export default processUserPrompt;
