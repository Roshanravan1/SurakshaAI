import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const getSecurityAdvice = async (startupProfile: any, risks: any[]) => {
  const prompt = `
    You are an expert AI Security Consultant specializing in the Indian startup ecosystem and the DPDP Act 2023.
    
    Startup Profile:
    - Sector: ${startupProfile.sector}
    - AI Use Case: ${startupProfile.useCase}
    - Data Sensitivity: ${startupProfile.dataSensitivity}
    
    Identified Risks:
    ${risks.map(r => `- ${r.title}: ${r.description}`).join('\n')}
    
    Provide a concise, actionable security roadmap for this startup. 
    Include:
    1. Top 3 immediate actions.
    2. Specific DPDP Act compliance requirements for their use case.
    3. Recommended security tools or frameworks (e.g., OWASP Top 10 for LLMs).
    
    Format the response in clear Markdown.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error fetching AI advice:", error);
    return "Unable to fetch AI advice at this moment. Please review the manual checklist.";
  }
};
