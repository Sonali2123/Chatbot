import { Minus, X } from "lucide-react";

interface Props {
  onClose: () => void;
  onMinimize: () => void;
}

export default function ChatHeader({
  onClose,
  onMinimize,
}: Props) {
  return (
    <div className="chat-header">
      <div>
        <h3>Multiplied AI</h3>
        <span className="online">
          ● Online
        </span>
      </div>

      <div className="actions">
        <Minus onClick={onMinimize} />
        <X onClick={onClose} />
      </div>
    </div>
  );
}