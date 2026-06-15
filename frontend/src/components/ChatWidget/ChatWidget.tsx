import Draggable from "react-draggable";

import { useState } from "react";

import ChatHeader from "./ChatHeader";
import ChatMessages from "./ChatMessages";
import ChatInput from "./ChatInput";
import FloatingButton from "./FloatingButton";

import { useChat } from "../../hooks/useChat";

export default function ChatWidget() {
  const [open, setOpen] =
    useState(false);

  const [minimized, setMinimized] =
    useState(false);

  const {
    messages,
    askQuestion,
  } = useChat();

  if (!open)
    return (
      <FloatingButton
        onClick={() => setOpen(true)}
      />
    );

  return (
    <Draggable>
      <div className="widget">
        <ChatHeader
          onClose={() =>
            setOpen(false)
          }
          onMinimize={() =>
            setMinimized(
              !minimized
            )
          }
        />

        {!minimized && (
          <>
            <ChatMessages
              messages={messages}
            />

            <ChatInput
              onSend={
                askQuestion
              }
            />
          </>
        )}

        {minimized && (
          <ChatInput
            onSend={askQuestion}
          />
        )}
      </div>
    </Draggable>
  );
}