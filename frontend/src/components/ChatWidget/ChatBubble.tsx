interface Props {
  role: string;
  content: string;
}

export default function ChatBubble({
  role,
  content,
}: Props) {
  return (
    <div
      className={`message ${role}`}
    >
      {content}
    </div>
  );
}