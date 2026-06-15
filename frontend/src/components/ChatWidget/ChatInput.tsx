import { useState } from "react";
import { Send } from "lucide-react";

export default function ChatInput({
  onSend,
}: any) {
  const [text, setText] =
    useState("");

  const submit = () => {
    if (!text.trim()) return;

    onSend(text);
    setText("");
  };

  return (
    <div className="chat-input">
      <input
        value={text}
        onChange={(e) =>
          setText(e.target.value)
        }
        placeholder="Type your message..."
      />

      <button onClick={submit}>
        <Send size={18} />
      </button>
    </div>
  );
}