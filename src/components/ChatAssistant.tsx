import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Loader2, Bot, User } from 'lucide-react';
import { sendMessageToQwen, Message } from '../services/aiService';
import { useParams } from 'react-router-dom';
import casesData from '../data/cases.json';
import { BuildingCase } from '../types';

const ChatAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: '我是帮助你学习语言的小助手，有什么问题就问我吧！\nI am your language learning assistant, feel free to ask me anything!'
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { id } = useParams<{ id: string }>();

  // Get current building info if on detail page
  const currentBuilding = id ? (casesData as BuildingCase[]).find(b => b.id === id) : null;

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content: input };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    // Prepare messages for API, including system prompt
    const systemPrompt: Message = {
      role: 'system',
      content: `You are a helpful language learning assistant for SinoArch Atlas, a platform for learning about Chinese architecture. 
      ${currentBuilding ? `The user is currently viewing: ${currentBuilding.name_zh} (${currentBuilding.name_en}). You can provide information about this building if asked.` : ''}
      Help users with language learning (Chinese/English) and architectural terms. Keep responses concise and educational.`
    };

    const apiMessages = [systemPrompt, ...newMessages];

    const result = await sendMessageToQwen(apiMessages);

    if (result.error) {
      setMessages(prev => [...prev, { role: 'assistant', content: `Error: ${result.message}` }]);
    } else {
      setMessages(prev => [...prev, { role: 'assistant', content: result.content }]);
    }

    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Chat Window */}
      {isOpen && (
        <div className="mb-4 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden animate-in slide-in-from-bottom-4 duration-300">
          {/* Header */}
          <div className="bg-arch-primary p-4 text-white flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Bot size={20} />
              <div>
                <h3 className="font-bold text-sm">AI 助手 Assistant</h3>
                <p className="text-[10px] opacity-80">Powered by Qwen</p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="hover:bg-white/20 p-1 rounded-full transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div 
            ref={scrollRef}
            className="flex-grow h-96 overflow-y-auto p-4 space-y-4 bg-gray-50"
          >
            {messages.map((msg, index) => (
              <div 
                key={index} 
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[85%] rounded-2xl p-3 text-sm ${
                  msg.role === 'user' 
                    ? 'bg-arch-primary text-white rounded-tr-none' 
                    : 'bg-white text-gray-800 shadow-sm border border-gray-100 rounded-tl-none'
                }`}>
                  <div className="flex items-center gap-1.5 mb-1 opacity-60 text-[10px] font-bold uppercase tracking-wider">
                    {msg.role === 'user' ? (
                      <><User size={10} /> You</>
                    ) : (
                      <><Bot size={10} /> AI Assistant</>
                    )}
                  </div>
                  <div className="whitespace-pre-wrap leading-relaxed">
                    {msg.content}
                  </div>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white text-gray-800 shadow-sm border border-gray-100 rounded-2xl rounded-tl-none p-3">
                  <Loader2 size={16} className="animate-spin text-arch-primary" />
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-4 bg-white border-t border-gray-100">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="问点什么... Ask something..."
                className="flex-grow px-4 py-2 bg-gray-50 border-none rounded-full text-sm focus:ring-2 focus:ring-arch-primary/20 outline-none transition-all"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || isLoading}
                className="p-2 bg-arch-primary text-white rounded-full hover:bg-arch-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md"
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`p-4 rounded-full shadow-lg transition-all duration-300 flex items-center gap-2 group ${
          isOpen 
            ? 'bg-gray-100 text-gray-600 hover:bg-gray-200' 
            : 'bg-arch-primary text-white hover:scale-110 active:scale-95'
        }`}
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
        {!isOpen && (
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 whitespace-nowrap font-bold text-sm">
            AI 助手
          </span>
        )}
      </button>
    </div>
  );
};

export default ChatAssistant;
