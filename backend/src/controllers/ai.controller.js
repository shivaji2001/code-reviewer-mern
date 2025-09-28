import { generateContent } from "../services/ai.service.js";
export async function getReview(req,res) {
    const code=req.body.code;
    if(!code)
    {
        return res.status(400).send('Code is required')
    }
    console.log(`Our prompt is ${code}`);
    const response=await generateContent(code);
    res.send(response)
}

