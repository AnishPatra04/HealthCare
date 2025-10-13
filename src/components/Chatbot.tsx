import React, { useState, useRef, useEffect } from "react";

const suggestedQuestions = [
  "What are some health tips?",
  "I'm having a panic attack, what should I do?",
  "How can I improve my sleep quality?"
];

const Chatbot: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<{ sender: string; text: string }[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages, open]);

  const sendMessage = async (text?: string) => {
    const userInput = text || input;
    if (!userInput.trim()) return;

    const userMessage = { sender: "user", text: userInput };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const resp = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_OPENROUTER_API_KEY}`,
        },
        body: JSON.stringify({
          model: "mistralai/mixtral-8x7b-instruct",
          messages: [
            { role: "system", content: "You are a helpful AI assistant." },
            { role: "user", content: userInput },
          ],
        }),
      });

      const data = await resp.json();

      const reply =
        data?.choices?.[0]?.message?.content ||
        data?.choices?.[0]?.text ||
        "Sorry, I could not generate a response.";

      setMessages((prev) => [...prev, { sender: "bot", text: String(reply) }]);
    } catch (err) {
      setMessages((prev) => [...prev, { sender: "bot", text: "Error contacting API" }]);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-[9999]">
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="bg-blue-600 text-white rounded-full w-14 h-14 flex items-center justify-center shadow-lg hover:bg-blue-700 transition"
        >
          💬
        </button>
      )}
      {open && (
        <div className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-2xl shadow-xl
          w-11/12 max-w-sm h-[70vh] sm:w-96 sm:h-[500px] flex flex-col transform scale-100 transition-all duration-300">
          
          {/* Header */}
          <div className="bg-blue-600 text-white rounded-t-2xl p-3 flex justify-between items-center">
            <span>AI Chatbot</span>
            <button
              onClick={() => setOpen(false)}
              className="text-white font-bold hover:text-gray-300"
            >
              ✕
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3 space-y-2 bg-gray-50 dark:bg-gray-900">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`p-2 rounded-xl max-w-[80%] break-words ${
                  m.sender === "user"
                    ? "bg-blue-600 text-white self-end ml-auto"
                    : "bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 self-start flex items-center gap-2"
                }`}
              >
                {m.sender === "bot" && (
                  <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs">
                    🤖
                  </div>
                )}
                <span>{m.text}</span>
              </div>
            ))}
            {loading && (
              <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-300">
                <div>Bot is typing</div>
                <span className="inline-block w-2 h-2 bg-gray-500 dark:bg-gray-300 rounded-full animate-bounce"></span>
                <span className="inline-block w-2 h-2 bg-gray-500 dark:bg-gray-300 rounded-full animate-bounce delay-150"></span>
                <span className="inline-block w-2 h-2 bg-gray-500 dark:bg-gray-300 rounded-full animate-bounce delay-300"></span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggested questions */}
          <div className="p-2 flex flex-wrap gap-1">
            {suggestedQuestions.map((q, i) => (
              <button
                key={i}
                className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 text-xs rounded-full px-2 py-1 hover:bg-gray-300 dark:hover:bg-gray-600 transition"
                onClick={() => sendMessage(q)}
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input */}
          <div className="p-2 border-t border-gray-300 dark:border-gray-700 flex">
            <input
              type="text"
              className="flex-1 border rounded-xl p-2 text-sm mr-2 bg-white dark:bg-gray-700 text-black dark:text-white placeholder-gray-400 dark:placeholder-gray-300"
              placeholder="Type a message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />
            <button
              onClick={() => sendMessage()}
              className="bg-blue-600 text-white rounded-xl px-3 py-1 text-sm hover:bg-blue-700"
              disabled={loading}
            >
              Send
            </button>
          </div>

          {/* Accessibility text */}
          <div className="p-2 text-xs text-gray-700 dark:text-gray-200 bg-gray-100 dark:bg-gray-800 rounded-b-lg mt-1">
            Healthcare should be accessible to everyone. Our platform is designed with comprehensive accessibility features to ensure all users can manage their health effectively.
          </div>
        </div>
      )}
    </div>
  );
};

export default Chatbot;
