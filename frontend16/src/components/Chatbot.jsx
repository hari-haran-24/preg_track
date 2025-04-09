import { useState, useEffect, useRef } from "react"
import { Send, Baby } from "lucide-react"

export default function Chatbot() {
  const chatMessagesRef = useRef(null)
  const [userInput, setUserInput] = useState("")
  const [messages, setMessages] = useState([])
  const [isTyping, setIsTyping] = useState(false)

  // Function to add a message to the chat
  const addMessage = (content, sender) => {
    const now = new Date()
    const timeString = `${now.getHours()}:${now.getMinutes().toString().padStart(2, "0")}`
    setMessages((prevMessages) => [...prevMessages, { content, sender, time: timeString }])
  }

  // Scroll to bottom when messages change
  useEffect(() => {
    if (chatMessagesRef.current) {
      chatMessagesRef.current.scrollTop = chatMessagesRef.current.scrollHeight
    }
  }, [messages])

  // Function to handle user input
  const handleUserInput = async () => {
    if (userInput.trim() === "") return

    // Add user message to chat
    addMessage(userInput, "user")
    setIsTyping(true)

    try {
      // Send message to backend
      const response = await fetch("http://localhost:5000/api/chatbot", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: userInput }),
      })

      if (!response.ok) {
        throw new Error("Network response was not ok")
      }

      const data = await response.json()
      setIsTyping(false)
      addMessage(data.text, "ai")
    } catch (error) {
      console.error("Error:", error)
      setIsTyping(false)
      addMessage("I'm sorry, there was an error processing your message. Please try again later.", "ai")
    }

    // Clear input field
    setUserInput("")
  }

  // Start the conversation with a welcome message
  useEffect(() => {
    addMessage(
      "Hello! I'm your Pregnancy Tracker Assistant. How can I help you today?",
      "ai"
    )
  }, [])

  // Handle Enter key press
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleUserInput()
    }
  }

  return (
    <div className="flex flex-col h-screen bg-pink-50">
      <div className="w-full max-w-4xl mx-auto h-full flex flex-col bg-white rounded-lg shadow-lg overflow-hidden">
        {/* Chat Header */}
        <div className="bg-gradient-to-r from-pink-400 to-purple-400 text-white p-4">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center mr-3">
              <Baby className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-semibold">Pregnancy Tracker Assistant</h1>
              <p className="text-sm opacity-80">Online</p>
            </div>
          </div>
        </div>

        {/* Chat Messages */}
        <div ref={chatMessagesRef} className="flex-1 p-4 overflow-y-auto bg-gray-50">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex mb-4 ${message.sender === "user" ? "justify-end" : "justify-start"} animate-fadeIn`}
            >
              <div
                className={`
                max-w-[70%] p-3 rounded-2xl 
                ${
                  message.sender === "user"
                    ? "bg-gradient-to-r from-pink-400 to-purple-400 text-white rounded-tr-sm"
                    : "bg-white text-gray-800 border border-gray-200 rounded-tl-sm shadow-sm"
                }
              `}
              >
                <div className="text-sm">{message.content}</div>
                <div className={`text-xs mt-1 ${message.sender === "user" ? "text-pink-100" : "text-gray-500"}`}>
                  {message.time}
                </div>
              </div>
            </div>
          ))}

          {/* Typing indicator */}
          {isTyping && (
            <div className="flex justify-start mb-4">
              <div className="bg-white border border-gray-200 rounded-2xl rounded-tl-sm p-3 shadow-sm">
                <div className="flex space-x-1">
                  <div
                    className="w-2 h-2 bg-pink-400 rounded-full animate-bounce"
                    style={{ animationDelay: "0.1s" }}
                  ></div>
                  <div
                    className="w-2 h-2 bg-pink-400 rounded-full animate-bounce"
                    style={{ animationDelay: "0.3s" }}
                  ></div>
                  <div
                    className="w-2 h-2 bg-pink-400 rounded-full animate-bounce"
                    style={{ animationDelay: "0.5s" }}
                  ></div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Chat Input */}
        <div className="p-3 bg-white border-t border-gray-200">
          <div className="flex items-center">
            <input
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message here..."
              className="flex-1 py-2 px-4 bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-300 transition-all"
            />
            <button
              onClick={handleUserInput}
              className="ml-2 w-10 h-10 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full flex items-center justify-center text-white hover:scale-105 transition-transform"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
} 