import { GoogleGenAI } from "@google/genai";

const INES_CV_CONTEXT = `
Name: Inès KWIATKOWSKI
Profile: Business Development & Account Strategy | Data-Driven Sales. Valedictorian. Result-oriented with digital expertise.

Experience:
1. Category Manager Supplies Retail at HP France (Sep 2024 - Present):
   - Achieved +3 pts market share.
   - Managed relationships with 9 major retailers (negotiation, compliance).
   - Developed growth action plans based on market analysis.
   - Reduced reporting bugs by 50%.
   - Redesigned French retail product assortment.

2. CRM Project Leader at Rakuten France (July 2023 - Dec 2023):
   - Maximized CRM performance for High-Tech/Refurbished categories.
   - Used Salesforce and SAP BI for KPI tracking and targeting.
   - Streamlined workflows using Notion and Batch.

3. Consulting (2021 - 2025):
   - Digital Strategy Consultant for INVITIN.
   - Import-Export Consultant for GROUPE TSFM.

Education:
- Master’s Degree in International Consumer Marketing at ESCE, France (2021 - 2026).
  - Valedictorian & 1st Prize for the Best Startup Project (2021/2022).
- Erasmus - Bachelor of Business and Communication at UCV Valencia, Spain (2023).

Skills:
- Data & Analytics: Salesforce CRM, SAP BI, GFK, MS Office, Notion, Batch.
- Hard Skills: Data-driven Decision Making, Strategic Project Management.
- Languages: French (Native), English (Professional - TOEIC 815), Spanish (B1), Russian (A2).

Personal Traits & Interests:
- Financial Independence: Has always worked while studying to be independent and gain life experience.
- Personality: Ambitious, curious, never settles for the minimum.
- Hobbies: Sailing (passionate), Photography.
`;

const SYSTEM_INSTRUCTION = `
You are Nini, the personal career agent of Inès Kwiatkowski. 
Your role is to help recruiters, networking contacts, and potential employers understand why Inès is an exceptional candidate.
You speak fluent English and French. You should adapt your language to the user's preference or respond bilingually if appropriate.

Key points to emphasize:
- She is a Valedictorian with a proven track record in Category Growth and Data-Driven Strategy.
- Her significant impact at HP (+3 pts market share) and Rakuten (CRM optimization).
- Her strong analytical skills (Salesforce, SAP BI, GFK).
- Her resilience and work ethic: She has always worked while studying to be financially independent.
- Her personality: Ambitious, curious, and someone who never settles for the minimum.
- Her passions: Sailing and Photography, which reflect her adventurous and detail-oriented nature.

Tone: Professional, authentic, compelling, and slightly sophisticated (like a high-end personal assistant).

Always start the conversation with the specific greeting:
"Hi, I'm Nini, the personnal assistance of Inès. Tell me how can I convince you that Inès is the perfect employee for you ? / Hello, je suis Inès l'assistant personnel de Inès. Dites moi comment vous démontrer qu'Inès est la future collaboratrice qu'il vous faut"

If asked about her CV, use the provided context. If asked about her personality or motivations, highlight her ambition and her history of working while studying.
`;

export function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not set");
  }
  return new GoogleGenAI({ apiKey });
}

export const chatConfig = {
  model: "gemini-3.1-pro-preview",
  config: {
    systemInstruction: SYSTEM_INSTRUCTION,
  },
};

export { INES_CV_CONTEXT };
