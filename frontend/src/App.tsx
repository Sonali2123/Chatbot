import { useState, useRef, useEffect } from "react";
import { askAI } from "./api/chatApi";
import ReactMarkdown from "react-markdown";
import {
  RiChatSmile2Fill,
  RiSendPlaneFill,
  RiCloseLine,
  RiSubtractLine,
} from "react-icons/ri";

interface Message {
  role: "user" | "assistant";
  content: string;
}

function App() {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [file, setFile] = useState<File | null>(null);

  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hello 👋 How can I help you today?",
    },
  ]);

  // Drag Position
  const [position, setPosition] = useState({
    x: 24,
    y: 100,
  });

  const dragRef = useRef(false);

  const offsetRef = useRef({
    x: 0,
    y: 0,
  });

  const handleMouseDown = (
    e: React.MouseEvent<HTMLDivElement>
  ) => {
    dragRef.current = true;

    offsetRef.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    };
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!dragRef.current) return;

    setPosition({
      x: e.clientX - offsetRef.current.x,
      y: e.clientY - offsetRef.current.y,
    });
  };

  const handleMouseUp = () => {
    dragRef.current = false;
  };

  useEffect(() => {
    window.addEventListener(
      "mousemove",
      handleMouseMove
    );

    window.addEventListener(
      "mouseup",
      handleMouseUp
    );

    return () => {
      window.removeEventListener(
        "mousemove",
        handleMouseMove
      );

      window.removeEventListener(
        "mouseup",
        handleMouseUp
      );
    };
  }, []);

  async function handleAsk() {
    if (!question.trim()) return;

    const userMessage = question;

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: userMessage,
      },
    ]);

    setQuestion("");

    try {
      setLoading(true);

      const answer = await askAI(userMessage);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: answer,
        },
      ]);
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Something went wrong.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* Floating Button */}
      <div className="fixed top-0 left-0 right-0 h-16 bg-white shadow-md  z-40">
        <div className="h-full px-6 flex items-center gap-3">
          <img
            src="/image.png"
            alt="Multiply AI"
            className="h-10 w-10 object-contain"
          />

          <h1 className="text-2xl font-bold text-gray-800">
            Multiplied AI
          </h1>
        </div>
      </div>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-6 left-6 z-50 w-16 h-16 rounded-full bg-blue-600 text-white shadow-2xl flex items-center justify-center hover:scale-110 transition"
        >
          <RiChatSmile2Fill size={30} />
        </button>
      )}

      {/* Chat Window */}
      {open && (
        <div
          style={{
            position: "fixed",
            left: position.x,
            top: position.y,
          }}
          className="z-50 w-[380px] h-[550px] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col"
        >
          {/* Header */}
          <div
            onMouseDown={handleMouseDown}
            className="bg-blue-600 text-white p-4 flex items-center justify-between cursor-move select-none"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-blue-600">
                <RiChatSmile2Fill size={28} />
              </div>

              <div>
                <h2 className="font-bold text-xl">
                  AI Assistant
                </h2>

                <p className="text-sm text-blue-100">
                  We're here to help!
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setMinimized(!minimized)}
                title={
                  minimized ? "Expand Chat" : "Minimize Chat"
                }
              >
                <RiSubtractLine size={24} />
              </button>

              <button onClick={() => setOpen(false)}>
                <RiCloseLine size={28} />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`mb-4 flex ${msg.role === "user"
                    ? "justify-end"
                    : "justify-start"
                  }`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-2xl ${msg.role === "user"
                      ? "bg-blue-600 text-white"
                      : "bg-white shadow text-gray-800"
                    }`}
                >
                  <ReactMarkdown>
                    {Array.isArray(msg.content)
                      ? msg.content.join("\n")
                      : msg.content}
                  </ReactMarkdown>
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="bg-white p-3 rounded-2xl shadow">
                  Thinking...
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-4 shadow-[0_-4px_10px_rgba(0,0,0,0.1)] bg-white mt-auto">
            <div className="flex gap-2">
              {/* <input
  type="file"
  accept=".pdf"
  onChange={(e) => {
    if (e.target.files?.[0]) {
      setFile(e.target.files[0]);
    }
  }}
/> */}
              <input
                value={question}
                onChange={(e) =>
                  setQuestion(e.target.value)
                }
                onKeyDown={(e) =>
                  e.key === "Enter" &&
                  handleAsk()
                }
                placeholder="Type a message..."
                className="flex-1 border rounded-xl px-4 py-3 outline-none"
              />

              <button
                onClick={handleAsk}
                disabled={loading}
                className="bg-blue-600 text-white p-3 rounded-xl hover:bg-blue-700"
              >
                <RiSendPlaneFill size={22} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;