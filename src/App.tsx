/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Send, 
  User, 
  Bot, 
  Anchor, 
  Camera, 
  Award, 
  Briefcase, 
  GraduationCap, 
  Globe,
  ChevronRight,
  Sparkles,
  Linkedin,
  Mail,
  Phone,
  MapPin
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Markdown from 'react-markdown';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { getGeminiClient, chatConfig } from './services/geminiService';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface Message {
  role: 'user' | 'model';
  text: string;
}

export default function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [chat, setChat] = useState<any>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ai = getGeminiClient();
    const newChat = ai.chats.create(chatConfig);
    setChat(newChat);
    
    // Initial greeting
    setMessages([
      {
        role: 'model',
        text: "Hi, I'm Nini, the personnal assistance of Inès. Tell me how can I convince you that Inès is the perfect employee for you ? / Hello, je suis Nini l'assistant personnel de Inès. Dites moi comment vous démontrer qu'Inès est la future collaboratrice qu'il vous faut"
      }
    ]);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading || !chat) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const response = await chat.sendMessage({ message: userMessage });
      setMessages(prev => [...prev, { role: 'model', text: response.text }]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "I'm sorry, I encountered an error. Please try again. / Désolé, j'ai rencontré une erreur. Veuillez réessayer." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F2ED] text-[#1A1A1A] font-sans selection:bg-emerald-100">
      {/* Header / Hero Section */}
      <header className="border-b border-black/10 bg-white/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center text-white shadow-lg shadow-emerald-200">
              <Sparkles size={20} />
            </div>
            <div>
              <h1 className="text-xl font-semibold tracking-tight">Nini</h1>
              <p className="text-xs text-black/50 uppercase tracking-widest font-medium">Inès's Career Agent</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-black/60">
            <a href="https://www.linkedin.com/in/ines-kwiatkowski/" target="_blank" className="hover:text-emerald-600 transition-colors flex items-center gap-1">
              <Linkedin size={16} /> LinkedIn
            </a>
            <a href="mailto:kwiatkowski.ines.ik@gmail.com" className="hover:text-emerald-600 transition-colors flex items-center gap-1">
              <Mail size={16} /> Contact
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Profile Card */}
        <aside className="lg:col-span-4 space-y-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl p-8 shadow-sm border border-black/5 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4">
              <div className="bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-tighter">
                Valedictorian
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="w-32 h-32 rounded-2xl overflow-hidden ring-4 ring-emerald-50 shadow-xl">
                  <img 
                    src="https://media.licdn.com/dms/image/v2/D4E03AQG_Q-v-Q-v-Q/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1700000000000?e=1715817600&v=beta&t=example" 
                    alt="Inès Kwiatkowski"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "https://picsum.photos/seed/professional/400/400";
                    }}
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h2 className="text-2xl font-bold tracking-tight">Inès Kwiatkowski</h2>
                  <p className="text-emerald-600 font-medium text-sm">Business Development & Strategy</p>
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-black/5">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-stone-100 rounded-lg text-stone-600">
                    <Briefcase size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-black/40 uppercase font-bold tracking-wider">Current Role</p>
                    <p className="text-sm font-medium">Category Manager @ HP France</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-stone-100 rounded-lg text-stone-600">
                    <GraduationCap size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-black/40 uppercase font-bold tracking-wider">Education</p>
                    <p className="text-sm font-medium">Master's in Int. Consumer Marketing</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-stone-100 rounded-lg text-stone-600">
                    <Globe size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-black/40 uppercase font-bold tracking-wider">Languages</p>
                    <p className="text-sm font-medium">FR, EN, ES, RU</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-4">
                <div className="bg-stone-50 p-4 rounded-2xl flex flex-col items-center justify-center gap-2 border border-black/5">
                  <Anchor size={20} className="text-emerald-600" />
                  <span className="text-[10px] font-bold uppercase tracking-widest opacity-50">Sailing</span>
                </div>
                <div className="bg-stone-50 p-4 rounded-2xl flex flex-col items-center justify-center gap-2 border border-black/5">
                  <Camera size={20} className="text-emerald-600" />
                  <span className="text-[10px] font-bold uppercase tracking-widest opacity-50">Photography</span>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="bg-emerald-900 text-white rounded-3xl p-8 shadow-xl relative overflow-hidden">
            <div className="absolute -right-4 -bottom-4 opacity-10">
              <Award size={120} />
            </div>
            <h3 className="text-lg font-semibold mb-3">The "Nini" Perspective</h3>
            <p className="text-emerald-100/80 text-sm leading-relaxed italic">
              "Inès isn't just a valedictorian; she's a force of nature. From managing 9 major retailers at HP to her passion for sailing, she brings a unique blend of analytical precision and adventurous ambition to every project."
            </p>
          </div>
        </aside>

        {/* Right Column: Chat Interface */}
        <section className="lg:col-span-8 flex flex-col h-[calc(100vh-12rem)] min-h-[600px]">
          <div className="bg-white rounded-3xl shadow-sm border border-black/5 flex flex-col flex-1 overflow-hidden">
            {/* Chat Messages */}
            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth"
            >
              <AnimatePresence initial={false}>
                {messages.map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className={cn(
                      "flex gap-4 max-w-[85%]",
                      msg.role === 'user' ? "ml-auto flex-row-reverse" : "mr-auto"
                    )}
                  >
                    <div className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-sm",
                      msg.role === 'user' ? "bg-stone-800 text-white" : "bg-emerald-600 text-white"
                    )}>
                      {msg.role === 'user' ? <User size={14} /> : <Bot size={14} />}
                    </div>
                    <div className={cn(
                      "p-4 rounded-2xl text-sm leading-relaxed shadow-sm",
                      msg.role === 'user' 
                        ? "bg-stone-800 text-white rounded-tr-none" 
                        : "bg-stone-50 text-[#1A1A1A] rounded-tl-none border border-black/5"
                    )}>
                      <div className="markdown-body prose prose-sm max-w-none prose-stone dark:prose-invert">
                        <Markdown>{msg.text}</Markdown>
                      </div>
                    </div>
                  </motion.div>
                ))}
                {isLoading && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex gap-4 mr-auto"
                  >
                    <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 animate-pulse">
                      <Bot size={14} />
                    </div>
                    <div className="bg-stone-50 p-4 rounded-2xl rounded-tl-none border border-black/5 flex gap-1">
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Chat Input */}
            <div className="p-6 border-t border-black/5 bg-stone-50/50">
              <div className="relative group">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask Nini about Inès's experience, skills, or personality..."
                  className="w-full bg-white border border-black/10 rounded-2xl py-4 pl-6 pr-14 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all shadow-sm group-hover:border-black/20"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || isLoading}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 disabled:opacity-50 disabled:hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-200"
                >
                  <Send size={18} />
                </button>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {["Why hire Inès?", "Tell me about HP", "Sailing & Photography", "Valedictorian?"].map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => setInput(suggestion)}
                    className="text-[10px] font-bold uppercase tracking-widest text-black/40 hover:text-emerald-600 hover:bg-emerald-50 px-3 py-1.5 rounded-full border border-black/5 transition-all"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="max-w-7xl mx-auto px-6 py-12 border-t border-black/5 text-center">
        <p className="text-xs text-black/30 font-medium uppercase tracking-[0.2em]">
          Powered by Gemini & Nini • 2024
        </p>
      </footer>
    </div>
  );
}
