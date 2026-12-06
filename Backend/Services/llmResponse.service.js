import axios from "axios";

const generateResponse = async (prompt, symptoms, disease) => {
    console.log(disease.diseaseName)
    try {
        const llmPrompt = `
You are a helpful and friendly medical assistant.

The user's confirmed disease is: ${disease.diseaseName}  
Description:${disease.description}  
Treatments: ${disease.treatments}
Prevention: ${disease.prevention}

Generate a clear, empathetic, and **concise** response (3-4 lines) for the user based strictly on the confirmed disease.
Use plain, conversational English. Keep the tone friendly and reassuring. Avoid bullet points, excessive details, or newlines. Make it suitable to show in a chatbot UI. Start the response with "You may have..." and highlight the Disease name.

Include:
- A simple explanation of the disease
- Suggestions for common treatments
- Prevention tips (if applicable)

Do not guess or mention unrelated diseases. Do not say "I don't have enough information".
`;
        const response = await axios.post(
            `${process.env.MIS_API_URL}`,
            {
                model: "openai/gpt-oss-120b",
                messages: [
                    { role: "system", content: "You are a helpful and empathetic medical assistant." },
                    { role: "user", content: llmPrompt }
                ],
                temperature: 0.1,
                max_tokens: 1024,
                reasoning_effort: "low"
            },
            {
                headers: {
                    Authorization: `Bearer ${process.env.MIS_API_KEY_1}`,
                    "Content-Type": "application/json"
                }
            }
        );

        return response.data.choices[0].message.content;

    } catch (error) {
        console.error("Error occurred during response generation:", error.response?.data || error.message);
        throw new Error("Failed to generate response!");
    }
};

export default generateResponse;
