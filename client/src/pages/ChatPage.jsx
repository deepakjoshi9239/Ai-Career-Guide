import React, { useState, useContext } from "react";
import { AuthContext } from "../components/AuthProvider";
import api from '../api';

export default function ChatPage() {
  const { token } = useContext(AuthContext);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setLoading(true);
    setMessages((msgs) => [...msgs, { role: "user", content: input }]);
    try {
      const { data } = await api.post('/api/chat', { message: input });
      setMessages((msgs) => [...msgs, { role: "assistant", content: data.reply || "(No response)" }]);
    } catch (err) {
      let errorMsg = "Error: Could not get response.";
      if (err.response && err.response.data && err.response.data.error) {
        errorMsg = `Error: ${err.response.data.error}`;
      }
      setMessages((msgs) => [...msgs, { role: "assistant", content: errorMsg }]);
    } finally {
      setInput("");
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-12 px-4 min-h-[70vh] flex flex-col">
      <h1 className="text-3xl font-bold mb-6 text-center">AI Career Chat</h1>
      <div className="flex-1 bg-white/70 rounded-2xl shadow p-6 mb-4 overflow-y-auto">
        {messages.length === 0 && <div className="text-gray-400 text-center">Start the conversation...</div>}
        {messages.map((msg, i) => (
          <div key={i} className={`mb-3 flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`px-4 py-2 rounded-xl max-w-[80%] ${msg.role === "user" ? "bg-blue-200 text-right" : "bg-purple-100 text-left"}`}>
              {msg.content}
            </div>
          </div>
        ))}
      </div>
      <form onSubmit={sendMessage} className="flex gap-2">
        <input
          className="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Ask anything about your AI career..."
          disabled={loading}
        />
        <button
          type="submit"
          className="px-6 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold shadow hover:from-blue-500 hover:to-purple-500 transition-all duration-200"
          disabled={loading}
        >
          {loading ? "..." : "Send"}
        </button>
      </form>
    </div>
  );
}
