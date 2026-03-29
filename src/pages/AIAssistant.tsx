import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, Send, Loader2, User, Sparkles, ArrowRight } from "lucide-react";
import { getAIChatResponse } from "../services/gemini";

interface Message {
  role: "user" | "ai";
  text: string;
}

export default function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "ai", text: "Hello! I'm Navdrash AI. How can I help you today? You can ask me about career advice, lesson explanations, or story recommendations." }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: "user", text: userMessage }]);
    setIsLoading(true);

    try {
      const response = await getAIChatResponse(userMessage);
      setMessages(prev => [...prev, { role: "ai", text: response || "I'm sorry, I couldn't process that." }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: "ai", text: "An error occurred. Please try again." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const suggestions = [
    "Which job is best for me?",
    "Explain the photosynthesis lesson",
    "Tell me a career story",
    "How to make my resume ATS-friendly?"
  ];

  return (
    <div className="max-w-3xl mx-auto h-[calc(100vh-14rem)] md:h-[calc(100vh-10rem)] flex flex-col bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-orange-500 text-white">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center">
            <MessageCircle className="h-6 w-6" />
          </div>
          <div>
            <h2 className="font-bold">Navdrash AI</h2>
            <p className="text-[10px] text-orange-100 uppercase tracking-widest font-bold">Online Assistant</p>
          </div>
        </div>
        <Sparkles className="h-5 w-5 text-orange-200" />
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar">
        {messages.map((msg, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed ${
              msg.role === "user" 
                ? "bg-orange-500 text-white rounded-tr-none shadow-lg shadow-orange-500/20" 
                : "bg-gray-50 text-gray-700 rounded-tl-none border border-gray-100"
            }`}>
              {msg.text}
            </div>
          </motion.div>
        ))}
        {isLoading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
            <div className="bg-gray-50 p-4 rounded-2xl rounded-tl-none border border-gray-100">
              <Loader2 className="h-5 w-5 animate-spin text-orange-500" />
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggestions */}
      {messages.length === 1 && (
        <div className="px-6 pb-4 flex gap-2 overflow-x-auto no-scrollbar">
          {suggestions.map(s => (
            <button
              key={s}
              onClick={() => setInput(s)}
              className="px-4 py-2 bg-orange-50 text-orange-600 text-xs font-bold rounded-full border border-orange-100 whitespace-nowrap hover:bg-orange-100 transition-colors"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="p-6 border-t border-gray-100 bg-gray-50/50">
        <div className="relative flex items-center">
          <input
            type="text"
            placeholder="Ask anything..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSend()}
            className="w-full pl-6 pr-14 py-4 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/10 transition-all shadow-sm"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="absolute right-2 p-3 bg-orange-500 text-white rounded-xl hover:bg-orange-600 disabled:opacity-50 transition-all shadow-lg shadow-orange-500/20"
          >
            <Send className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
