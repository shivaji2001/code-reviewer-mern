import { generateContent } from "../services/ai.service.js";
export async function getReview(req,res) {
    const prompt=req.query.prompt;
    if(!prompt)
    {
        return res.status(400).send('Prompt is required')
    }
    console.log(`Our prompt is ${prompt}`);
    const response=await generateContent(prompt);
    res.send(response)
}