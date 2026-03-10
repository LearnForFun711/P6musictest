import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const generateMusicQuestion = async (topic: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `你是一個專業的音樂老師。請為小學六年級學生生成一個關於「${topic}」的樂理選擇題。
    題目必須是繁體中文。
    如果是關於旋律或節奏，請提供 ABC notation 格式的樂譜代碼。
    
    請以 JSON 格式返回：
    {
      "question": "題目內容",
      "options": ["選項A", "選項B", "選項C", "選項D"],
      "answer": 0, // 正確選項的索引
      "explanation": "解釋為什麼這是正確答案",
      "abc": "如果是樂譜題，請提供 ABC 代碼，否則為空字符串"
    }`,
    config: {
      responseMimeType: "application/json",
    },
  });

  try {
    return JSON.parse(response.text);
  } catch (e) {
    console.error("Failed to parse AI response", e);
    return null;
  }
};
