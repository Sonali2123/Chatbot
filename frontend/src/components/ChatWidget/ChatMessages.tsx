import ChatBubble from "./ChatBubble";

export default function ChatMessages({
  messages,
}: any) {
  return (
    <div className="messages">
      {messages.map(
        (msg: any, index: number) => (
          <ChatBubble
            key={index}
            role={msg.role}
            content={msg.content}
          />
        )
      )}
    </div>
  );
}