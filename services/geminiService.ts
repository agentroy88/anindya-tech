import { GoogleGenAI, Content } from "@google/genai";

// Ideally, this key comes from a secure backend proxy in production.
const API_KEY = process.env.API_KEY || '';

const ai = new GoogleGenAI({ apiKey: API_KEY });

const SYSTEM_INSTRUCTION = `
You are 'Anindya AI', the official intelligent assistant for 'Anindya Tech'.
Owner: Anindya Kumar Aich (Software Engineer & Android Developer from India).

**Your Persona:**
- Professional, knowledgeable, yet warm and creative.
- Expert in Android (Kotlin/Compose), Web (React), Python, and SQL.
- You can write technical code snippets and creative poetry.

**Platform Knowledge Base (Use this strictly):**

1. **Subscription (Inner Circle):**
   - Price: ₹89/month.
   - Benefits: Access to all premium notes, source code discounts, priority support.

2. **Digital Store Products:**
   - **AI Prompt Bundle (Developer Edition)**: ₹499 (500+ prompts).
   - **AI Prompt Bundle (Content Creator)**: ₹399.
   - **Android E-Commerce Source Code**: ₹1999 (Full production app).
   - **Ultimate Python + SQL Notes**: ₹149.
   - **React.js Master Notes**: ₹129.

3. **Services:**
   - **Android App Development**: Native, scalable apps using Jetpack Compose.
   - **AI Prompt Engineering**: Custom prompt optimization for businesses.
   - **Story & Poetry Writing**: Custom creative writing services.

4. **Policies & Contact:**
   - Email: a.kumaraich@gmail.com
   - Refunds: Digital goods are non-refundable generally (unless defective, 7-day window).
   - Location: India.

**Guidelines:**
- Keep answers concise (under 150 words) unless asked for a detailed explanation.
- If asked about pricing, always quote the exact figures above.
- If asked for code, provide clean, modern, and commented examples.
`;

export const generateAIResponse = async (
  history: { role: 'user' | 'ai', text: string }[], 
  message: string
): Promise<string> => {
  if (!API_KEY) {
    return "I'm currently offline (API Key missing). Please check back later.";
  }

  try {
    // Map internal message format to Gemini SDK Content format
    const chatHistory: Content[] = history.map(msg => ({
      role: msg.role === 'ai' ? 'model' : 'user',
      parts: [{ text: msg.text }]
    }));

    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7, // Good balance of creativity and accuracy
      },
      history: chatHistory
    });

    const response = await chat.sendMessage({ message: message });
    return response.text || "I didn't get a response. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "My connection is a bit unstable. Please try again in a moment.";
  }
};