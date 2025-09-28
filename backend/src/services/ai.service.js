import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
dotenv.config(); 

const client = new GoogleGenAI({
  vertexai: false, // Set to true if using Vertex AI
  apiKey: process.env.GEMINI_API_KEY,
});
export async function generateContent(prompt) {
     try {

    const response = await client.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text;
    
  } catch (error) {
    console.error('Error generating content:', error);
    return "Error occured in getting the response"
  }
}

