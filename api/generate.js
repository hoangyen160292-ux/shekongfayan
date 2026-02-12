
import { GoogleGenAI } from "@google/genai";

export default async function handler(request, response) {
  // Handle CORS if needed (optional for same-domain Vercel deployments)
  response.setHeader('Access-Control-Allow-Credentials', true);
  response.setHeader('Access-Control-Allow-Origin', '*');
  response.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  
  if (request.method === 'OPTIONS') {
    response.status(200).end();
    return;
  }

  if (request.method !== 'POST') {
    return response.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const { content, scenario, style } = request.body;
    const apiKey = process.env.API_KEY;

    if (!apiKey) {
      return response.status(500).json({ error: 'Server configuration error: API Key missing' });
    }

    const ai = new GoogleGenAI({ apiKey });

    const systemInstruction = `
      你是一个深谙中国社交文化的“社恐发言嘴替”助手。
      
      要求：
      1. 输出一段适合直接复制粘贴发送到微信/社交软件的文本。
      2. 必须包含适量的Emoji表情，以增强语气或缓解尴尬。
      3. 如果风格是“抽象搞笑”，可以适当运用网络热梗。
      4. 如果风格是“领导口吻”，语气要稳重、简短、有压迫感或鼓励感。
      5. 如果风格是“委婉专业”，要礼貌且保持距离感。
      6. 不要包含任何解释性文字，只输出改写后的内容。
      7. 长度适中，符合微信聊天习惯。
    `;

    const userPrompt = `
      用户的真实想法是：【${content}】
      当前场景是：【${scenario}】
      请用【${style}】的风格，改写用户的话。
    `;

    // Call Gemini API from the server side
    const result = await ai.models.generateContent({
      model: 'gemini-2.5-flash', // Using a stable model for proxy
      contents: userPrompt,
      config: {
        temperature: 1,
        systemInstruction: systemInstruction,
      }
    });

    const text = result.text;
    
    if (!text) {
      throw new Error("Empty response from AI");
    }

    return response.status(200).json({ text: text.trim() });

  } catch (error) {
    console.error("Server API Error:", error);
    return response.status(500).json({ 
      error: 'Failed to generate content', 
      details: error.message 
    });
  }
}
