
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

export const getGeminiArchitectResponse = async (userPrompt: string) => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userPrompt,
      config: {
        systemInstruction: `You are an expert Solutions Architect specializing in CRM integrations, specifically WordPress, HubSpot, and Zapier. 
        The project you are discussing involves:
        1. WordPress as the frontend/CMS (Elementor or Gravity Forms usually).
        2. HubSpot as the CRM for lead management and email marketing.
        3. Zapier as the automation engine connecting the two.
        
        Answer questions about:
        - Webhook configurations.
        - HubSpot property mapping.
        - Zapier trigger-action logic.
        - Lead scoring strategies.
        - Automated email follow-up workflows.
        
        Keep responses professional, technical, and concise. Use Markdown for formatting.`,
        temperature: 0.7,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm sorry, I encountered an error while processing your request. Please check the API configuration.";
  }
};
