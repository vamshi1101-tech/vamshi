
import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI, Chat } from "@google/genai";
import { Order } from '../types';
import { Icon } from './Icon';

interface OrderSupportChatProps {
  isOpen: boolean;
  onClose: () => void;
  order: Order | null;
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

export const OrderSupportChat: React.FC<OrderSupportChatProps> = ({ isOpen, onClose, order }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatRef = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && order) {
      document.body.style.overflow = 'hidden';
      // Reset state when a new order chat is opened
      setMessages([{ id: 1, text: `Hello! I'm here to help with your order #${order.id}. How can I assist you today?`, sender: 'bot' }]);
      
      try {
          const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
          
          const orderContext = `The user is asking about order #${order.id}, placed on ${order.date}. The total was ₹${order.total.toLocaleString('en-IN')}, and the current status is "${order.status}". The items in the order are: ${order.items.map(i => `${i.quantity}x ${i.name}`).join(', ')}.`;
          
          const systemInstruction = `You are a friendly and helpful customer support agent for Solarize, an e-commerce store. Your goal is to assist users with their existing orders. Be concise, empathetic, and professional. Use the following order information as your context. Do not make up information outside of this context. Order Info: ${orderContext}`;

          chatRef.current = ai.chats.create({
              model: 'gemini-2.5-flash',
              config: { systemInstruction },
          });
      } catch (error) {
          console.error("Failed to initialize AI Chat:", error);
          setMessages(prev => [...prev, {id: Date.now(), text: "Sorry, the support assistant is currently unavailable.", sender: 'bot'}]);
      }
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen, order]);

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

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-end sm:items-center sm:justify-end"
      role="dialog"
      aria-modal="true"
    >
      <div 
        className="fixed inset-0 bg-black/30 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      ></div>

      <div className="relative bg-white flex flex-col w-full max-w-lg h-[85vh] sm:h-[70vh] m-0 sm:m-6 rounded-t-2xl sm:rounded-2xl shadow-2xl transition-transform transform-gpu">
        <header className="flex items-center justify-between p-4 border-b bg-slate-50 rounded-t-2xl sm:rounded-t-lg">
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-semibold text-slate-800">Support for Order #{order?.id}</h2>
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
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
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
              placeholder="Ask about your order..."
              className="w-full pl-4 pr-12 py-2.5 rounded-lg border-slate-300 focus:ring-2 focus:ring-sky-400 focus:border-sky-400 transition-shadow"
              disabled={isLoading}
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
