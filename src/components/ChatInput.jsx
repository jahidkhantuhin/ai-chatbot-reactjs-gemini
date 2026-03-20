import { useState } from "react";
import { Chatbot } from "supersimpledev";
import "./ChatInput.css";

import geminiFunction from "../utills/gemini";

export function ChatInput({
  chatMessages,
  setChatMessages,
  isLoading,
  setIsLoading,
}) {
  const [inputText, setInputText] = useState("");

  function saveInputText(event) {
    setInputText(event.target.value);
  }

  async function sendMessage() {
    if (inputText === "") return;
    const newChatMessages = [
      ...chatMessages,
      {
        message: inputText,
        sender: "user",
        id: crypto.randomUUID(),
      },
    ];

    setChatMessages(newChatMessages);
    setInputText("");
    setIsLoading(true);

    await geminiFunction(
      inputText,
      newChatMessages,
      setIsLoading,
      setChatMessages,
    );
  }

  return (
    <div className="chat-input-container">
      <input
        placeholder="Send a message to Chatbot"
        size="30"
        onChange={saveInputText}
        value={inputText}
        className="chat-input"
      />
      <button onClick={sendMessage} className="send-button">
        Send
      </button>
    </div>
  );
}
