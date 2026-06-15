import { MessageCircle } from "lucide-react";

interface Props {
  onClick: () => void;
}

export default function FloatingButton({
  onClick,
}: Props) {
  return (
    <button
      className="chat-launcher"
      onClick={onClick}
    >
      <MessageCircle />
    </button>
  );
}