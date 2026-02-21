import React, { useState } from 'react'
import { Send, Bot, User } from 'lucide-react'

const ChatbotUI = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi there! I'm your MindEase AI assistant. How can I help you manage your stress today?",
      sender: 'bot',
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)

  const handleSend = () => {
    if (!input.trim()) return

    const userMessage = {
      id: messages.length + 1,
      text: input,
      sender: 'user',
      timestamp: new Date(),
    }

    setMessages([...messages, userMessage])
    setInput('')
    setTyping(true)

    setTimeout(() => {
      const responses = [
        "That sounds challenging. Have you tried our breathing exercises? They can help calm your mind in just 5 minutes.",
        "I understand how you feel. Remember, it's okay to take breaks. Would you like me to suggest a meditation session?",
        "Great perspective! Let's focus on the things within your control. What's one small step you can take today?",
        "Your feelings are valid. If you need professional support, please reach out to a mental health specialist.",
        "I'm here to support you! Would you like to try one of our stress-relief techniques right now?",
      ]

      const randomResponse = responses[Math.floor(Math.random() * responses.length)]

      const botMessage = {
        id: messages.length + 2,
        text: randomResponse,
        sender: 'bot',
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, botMessage])
      setTyping(false)
    }, 1000)
  }

  return (
    <section id="chat" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent to-white/50 dark:to-white/5">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="gradient-text">Chat with Your AI Assistant</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg">
            Real-time support and personalized guidance available 24/7
          </p>
        </div>

        {/* Chat Container */}
        <div className="glass rounded-2xl soft-shadow overflow-hidden flex flex-col h-[500px]">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 animate-fadeIn ${
                  message.sender === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {message.sender === 'bot' && (
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                )}

                <div
                  className={`max-w-xs lg:max-w-md px-4 py-3 rounded-xl ${
                    message.sender === 'user'
                      ? 'bg-gradient-to-r from-primary to-secondary text-white rounded-br-none'
                      : 'glass border border-white/20 dark:border-white/10 text-gray-900 dark:text-white rounded-bl-none'
                  }`}
                >
                  <p className="text-sm leading-relaxed">{message.text}</p>
                  <p className={`text-xs mt-2 opacity-70`}>
                    {message.timestamp.toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>

                {message.sender === 'user' && (
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                    <User className="w-5 h-5 text-white" />
                  </div>
                )}
              </div>
            ))}

            {/* Typing indicator */}
            {typing && (
              <div className="flex gap-3 animate-fadeIn">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div className="glass border border-white/20 dark:border-white/10 rounded-xl px-4 py-3 rounded-bl-none">
                  <div className="flex gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="border-t border-white/20 dark:border-white/10 p-4">
            <div className="flex gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type your message..."
                className="flex-1 px-4 py-2 bg-white/50 dark:bg-white/10 border border-white/20 dark:border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 dark:text-white dark:placeholder-gray-400"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim()}
                className="p-2 rounded-lg bg-gradient-to-r from-primary to-secondary text-white hover:scale-110 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ChatbotUI
