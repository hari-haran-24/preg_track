import { useState, useEffect, useRef } from "react";
import { Send } from "lucide-react";
import { format } from "date-fns";

export default function CommunityChat() {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [userId, setUserId] = useState(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    // Get user ID from localStorage
    const userData = localStorage.getItem("user");
    if (userData) {
      const { id } = JSON.parse(userData);
      setUserId(id);
    }

    // Fetch messages
    fetchMessages();

    // Set up polling for new messages
    const interval = setInterval(fetchMessages, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchMessages = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/chat/messages");
      const data = await response.json();
      setMessages(data.messages);
      scrollToBottom();
    } catch (error) {
      console.error("Error fetching messages:", error);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !userId) return;

    try {
      const response = await fetch("http://localhost:5000/api/chat/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId,
          content: newMessage.trim(),
        }),
      });

      if (response.ok) {
        setNewMessage("");
        fetchMessages();
      }
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  return (
    <div className="flex flex-col h-[600px] bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Chat Header */}
      <div className="bg-gradient-to-r from-pink-400 to-purple-400 text-white p-4">
        <h2 className="text-lg font-semibold">Community Chat</h2>
        <p className="text-sm opacity-80">Share your pregnancy journey with others</p>
      </div>

      {/* Messages Container */}
      <div className="flex-1 p-4 overflow-y-auto bg-gray-50">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`mb-4 ${
              message.userId === userId ? "text-right" : "text-left"
            }`}
          >
            <div
              className={`inline-block max-w-[70%] p-3 rounded-2xl ${
                message.userId === userId
                  ? "bg-gradient-to-r from-pink-400 to-purple-400 text-white rounded-tr-sm"
                  : "bg-white text-gray-800 border border-gray-200 rounded-tl-sm shadow-sm"
              }`}
            >
              <div className="text-sm font-semibold mb-1">
                {message.userName}
              </div>
              <div className="text-sm">{message.content}</div>
              <div
                className={`text-xs mt-1 ${
                  message.userId === userId ? "text-pink-100" : "text-gray-500"
                }`}
              >
                {format(new Date(message.timestamp), "MMM d, h:mm a")}
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <form onSubmit={handleSendMessage} className="p-4 bg-white border-t border-gray-200">
        <div className="flex items-center">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type your message here..."
            className="flex-1 py-2 px-4 bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-300 transition-all"
          />
          <button
            type="submit"
            className="ml-2 w-10 h-10 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full flex items-center justify-center text-white hover:scale-105 transition-transform"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </form>
    </div>
  );
} 