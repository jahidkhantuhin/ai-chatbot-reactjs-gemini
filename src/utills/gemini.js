import { GoogleGenAI } from "@google/genai";

const geminiFunction = async function (
  inputText,
  newChatMessages,
  setIsLoading,
  setChatMessages,
) {
  const api_key = import.meta.env.VITE_API_KEY;

  const ai = new GoogleGenAI({ apiKey: api_key });

  async function main(inputText, newChatMessages) {
    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-lite-preview",
      contents: inputText,
    });
    setIsLoading(false);

    setChatMessages([
      ...newChatMessages,
      {
        message: response.text,
        sender: "robot",
        id: crypto.randomUUID(),
      },
    ]);
  }

  await main(inputText, newChatMessages, setIsLoading);
};

export default geminiFunction;
