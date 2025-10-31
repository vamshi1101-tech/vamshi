
import React, { useState, useEffect, useRef, Fragment } from 'react';
import { GoogleGenAI, Chat } from "@google/genai";
import { PRODUCTS } from '../constants';
import { useApp } from '../context/AppContext';
import { Icon } from './Icon';

interface ChatAssistantProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
}

const TypingIndicator: React.FC = () => (
  <div className="flex items-center gap-1.5">
    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
  </div>
);

export const ChatAssistant: React.FC<ChatAssistantProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: "Hello! I'm your AI shopping assistant. How can I help you find the perfect solar solution today?", sender: 'bot' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatRef = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { onNavigate } = useApp();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      if (!chatRef.current) {
        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
            
            const productContext = `Here is the list of available products:\n${JSON.stringify(
                PRODUCTS.map(p => ({
                    id: p.id, name: p.name, category: p.category, price: p.price,
                    powerOutput: p.powerOutput, voltage: p.voltage, description: p.description
                })), null, 2
            )}`;
            
            const systemInstruction = `You are a friendly and knowledgeable shopping assistant for Solarize, an e-commerce store specializing in solar energy products. Your goal is to help users find the right products for their needs. Be concise and helpful. Use the following product list as your knowledge base. Do not recommend products not in this list. Format prices using the Indian Rupee currency format (e.g., ₹24,999). When you mention a product, format it like this: "[Product Name](product:ID)". For example: "I recommend the [Monocrystalline Solar Panel](product:1)". Product Info: ${productContext}`;

            chatRef.current = ai.chats.create({
                model: 'gemini-2.5-flash',
                config: { systemInstruction },
            });
        } catch (error) {
            console.error("Failed to initialize AI Chat:", error);
            setMessages(prev => [...prev, {id: Date.now(), text: "Sorry, the AI assistant is currently unavailable.", sender: 'bot'}]);
        }
      }
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedInput = input.trim();
    if (!trimmedInput || isLoading || !chatRef.current) return;

    const userMessage: Message = { id: Date.now(), text: trimmedInput, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await chatRef.current.sendMessage({ message: trimmedInput });
      const botMessage: Message = { id: Date.now() + 1, text: response.text, sender: 'bot' };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error("Error sending message to Gemini:", error);
      const errorMessage: Message = { id: Date.now() + 1, text: "I'm sorry, I encountered an error. Please try again.", sender: 'bot' };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleProductLinkClick = (id: number) => {
    const product = PRODUCTS.find(p => p.id === id);
    if (product) {
      onNavigate('productDetail', product);
      onClose();
    }
  };
  
  const parseMessageText = (text: string) => {
    const regex = /\[([^\]]+)\]\(product:(\d+)\)/g;
    const parts = text.split(regex);

    return parts.map((part, index) => {
      if (index % 3 === 1) { // This is the product name
        const productId = parseInt(parts[index + 1], 10);
        return (
          <button
            key={index}
            onClick={() => handleProductLinkClick(productId)}
            className="font-bold text-sky-600 underline hover:text-sky-800"
          >
            {part}
          </button>
        );
      }
      if (index % 3 === 2) { // This is the product ID, ignore
        return null;
      }
      return <Fragment key={index}>{part}</Fragment>; // This is regular text
    });
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-end sm:items-center sm:justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="chat-assistant-title"
    >
      <div 
        className="fixed inset-0 bg-black/30 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      ></div>

      <div className="relative bg-white flex flex-col w-full max-w-lg h-[85vh] sm:h-[70vh] m-0 sm:m-6 rounded-t-2xl sm:rounded-2xl shadow-2xl transition-transform transform-gpu">
        <header className="flex items-center justify-between p-4 border-b bg-slate-50 rounded-t-2xl sm:rounded-t-lg">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-sky-100 rounded-full">
                <Icon name="sparkles" className="w-5 h-5 text-sky-600" />
            </div>
            <h2 id="chat-assistant-title" className="text-lg font-semibold text-slate-800">AI Shopping Assistant</h2>
          </div>
          <button onClick={onClose} className="p-2 text-slate-500 hover:text-slate-800 rounded-full hover:bg-slate-200">
            <span className="sr-only">Close chat</span>
            <Icon name="close" className="w-5 h-5" />
          </button>
        </header>

        <div className="flex-1 p-4 overflow-y-auto space-y-4">
          {messages.map(msg => (
            <div key={msg.id} className={`flex items-end gap-2 ${msg.sender === 'user' ? 'justify-end' : ''}`}>
              {msg.sender === 'bot' && <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center flex-shrink-0"><Icon name="sun" className="w-5 h-5 text-slate-500" /></div>}
              <div
                className={`max-w-xs md:max-w-md px-4 py-2.5 rounded-2xl ${
                  msg.sender === 'user' 
                    ? 'bg-sky-500 text-white rounded-br-lg' 
                    : 'bg-slate-100 text-slate-800 rounded-bl-lg'
                }`}
              >
                <p className="text-sm leading-relaxed whitespace-pre-wrap">
                    {msg.sender === 'bot' ? parseMessageText(msg.text) : msg.text}
                </p>
              </div>
            </div>
          ))}
          {isLoading && (
             <div className="flex items-end gap-2">
                <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center flex-shrink-0"><Icon name="sun" className="w-5 h-5 text-slate-500" /></div>
                <div className="px-4 py-2.5 rounded-2xl bg-slate-100 rounded-bl-lg">
                    <TypingIndicator />
                </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        
        <form onSubmit={handleSend} className="p-4 border-t bg-white rounded-b-2xl sm:rounded-b-lg">
          <div className="relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about products..."
              className="w-full pl-4 pr-12 py-2.5 rounded-lg border-slate-300 focus:ring-2 focus:ring-sky-400 focus:border-sky-400 transition-shadow"
              disabled={isLoading}
              autoComplete="off"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="absolute inset-y-0 right-0 flex items-center justify-center w-12 text-sky-500 disabled:text-slate-400 hover:text-sky-700 transition-colors"
              aria-label="Send message"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
              </svg>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
