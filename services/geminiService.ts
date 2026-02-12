
import { GenerationRequest } from "../types";

export const generateSpeech = async (request: GenerationRequest): Promise<string> => {
  try {
    // Send request to our own backend proxy instead of Google directly
    const response = await fetch('/api/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `请求失败 (${response.status})`);
    }

    const data = await response.json();
    return data.text;

  } catch (error: any) {
    console.error("Generation Error:", error);
    throw new Error(error.message || "网络连接似乎有点问题，请稍后再试。");
  }
};
