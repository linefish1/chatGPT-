import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Mic, BarChart3, Settings, User, BookOpen, History, Sparkles, Plus, AudioLines, MessageSquare } from 'lucide-react';
import { cn } from '../lib/utils';
import VoiceChatOverlay from './VoiceChatOverlay';
import DictationOverlay from './DictationOverlay';
import ChatHistoryOverlay from './ChatHistoryOverlay';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isVoiceChatOpen, setIsVoiceChatOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isDictationOverlayOpen, setIsDictationOverlayOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [recognition, setRecognition] = useState<any>(null);

  const startDictation = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('您的浏览器不支持语音识别功能。');
      return;
    }

    const rec = new SpeechRecognition();
    rec.lang = 'zh-CN';
    rec.interimResults = true;
    rec.continuous = true;

    rec.onstart = () => {
      setIsDictationOverlayOpen(true);
    };

    rec.onresult = (event: any) => {
      const transcript = Array.from(event.results)
        .map((result: any) => result[0])
        .map((result: any) => result.transcript)
        .join('');
      setInputValue(transcript);
    };

    rec.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error);
      setIsDictationOverlayOpen(false);
    };

    rec.onend = () => {
      setIsDictationOverlayOpen(false);
    };

    rec.start();
    setRecognition(rec);
  };

  const stopDictation = () => {
    recognition?.stop();
    setIsDictationOverlayOpen(false);
  };

  const handleSend = () => {
    recognition?.stop();
    setIsDictationOverlayOpen(false);
    // Logic to send message would go here
    console.log('Sending message:', inputValue);
    setInputValue('');
  };

  const navItems = [
    { path: '/', icon: BarChart3, label: '仪表盘' },
    { path: '/library', icon: BookOpen, label: '话术库' },
    { path: '/timeline', icon: History, label: '历史' },
    { path: '/settings', icon: User, label: '账户' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Sidebar Overlay */}
      <div 
        className={cn(
          "fixed inset-0 z-[60] bg-black/20 backdrop-blur-sm transition-all duration-300",
          isSidebarOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        onClick={() => setIsSidebarOpen(false)}
      />
      
      {/* Sidebar */}
      <aside className={cn(
        "fixed top-0 left-0 h-full w-72 bg-white z-[70] shadow-2xl transition-transform duration-500 cubic-bezier(0.4, 0, 0.2, 1) transform",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-8 border-b border-black/5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <h2 className="font-black uppercase tracking-tighter text-lg">菜单</h2>
          </div>
          <button 
            onClick={() => setIsSidebarOpen(false)} 
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-neutral-100 transition-colors"
          >
            <X className="w-5 h-5 text-neutral-400" />
          </button>
        </div>
        
        <div className="p-6 flex flex-col gap-2">
          <p className="px-4 text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400 mb-2">导航</p>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setIsSidebarOpen(false)}
              className={({ isActive }) => cn(
                "relative flex items-center gap-4 px-6 py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] transition-all duration-500 group overflow-hidden",
                isActive 
                  ? "bg-black text-white shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] translate-x-4" 
                  : "text-neutral-400 hover:bg-neutral-100/50 hover:text-black hover:translate-x-2"
              )}
            >
              {/* Active Indicator Line */}
              <div className={cn(
                "absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-white rounded-r-full transition-all duration-500 origin-left",
                location.pathname === item.path ? "opacity-100 scale-y-100" : "opacity-0 scale-y-0"
              )} />
              
              <item.icon className={cn(
                "w-5 h-5 transition-all duration-500 group-hover:rotate-12 group-hover:scale-110", 
                location.pathname === item.path ? "fill-current" : ""
              )} />
              <span className="relative z-10">{item.label}</span>
              
              {/* Subtle Shine Effect */}
              <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shine_1.5s_ease-in-out_infinite]" />
            </NavLink>
          ))}
        </div>

        <div className="absolute bottom-8 left-0 w-full px-6">
          <div className="p-6 bg-neutral-50 rounded-3xl border border-black/5">
            <p className="text-[10px] font-black uppercase tracking-widest text-neutral-400 mb-1">当前版本</p>
            <p className="text-xs font-bold">v2.4.0 Editorial Pro</p>
          </div>
        </div>
      </aside>

      {/* Top Bar */}
      <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl h-16 flex items-center justify-between px-6">
        <div className="flex-1">
          <Menu 
            className="w-6 h-6 text-neutral-800 cursor-pointer hover:scale-110 active:scale-90 transition-all duration-200" 
            onClick={() => setIsSidebarOpen(true)}
          />
        </div>

        <div className="flex-1 flex justify-end">
          <button 
            onClick={() => setIsHistoryOpen(true)}
            className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-neutral-100 transition-colors"
          >
            <History className="w-5 h-5 text-neutral-800" />
          </button>
        </div>
      </header>

      {/* Chat History Overlay */}
      <ChatHistoryOverlay 
        isOpen={isHistoryOpen} 
        onClose={() => setIsHistoryOpen(false)} 
      />

      {/* Main Content */}
      <main className="flex-1 pt-16 pb-32">
        {children}
      </main>

      {/* Bottom Input Bar (Refined & Floating) */}
      <div className="fixed bottom-8 left-0 right-0 px-[18px] z-50 flex justify-center">
        <nav className="w-full max-w-2xl h-20 flex items-center gap-3 px-4">
          {/* Plus Button */}
          <button className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_4px_20px_rgba(0,0,0,0.08)] transition-all active:scale-95 shrink-0">
            <Plus className="w-7 h-7 text-neutral-600 stroke-[1.5]" />
          </button>

          {/* Input Field Container */}
          <div className="flex-1 min-w-0 h-14 bg-neutral-100/80 rounded-full flex items-center pl-5 pr-1.5 gap-3 border border-black/5 group focus-within:bg-white focus-within:ring-2 focus-within:ring-black/5 transition-all overflow-hidden shadow-sm">
            <input 
              type="text" 
              placeholder="Ask ChatGPT" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="flex-1 min-w-0 bg-transparent border-none outline-none text-base font-medium text-neutral-800 placeholder:text-neutral-400"
            />
            <button 
              onClick={startDictation}
              className="p-2 rounded-full transition-all duration-300 text-neutral-400 hover:text-black"
            >
              <Mic className="w-5 h-5 shrink-0" />
            </button>
            
            {/* Voice Waveform Button (Inside Input Box) */}
            <button 
              onClick={() => setIsVoiceChatOpen(true)}
              className="w-11 h-11 rounded-full bg-black flex items-center justify-center text-white shadow-md hover:scale-105 active:scale-95 transition-all shrink-0"
            >
              <AudioLines className="w-6 h-6" />
            </button>
          </div>
        </nav>
      </div>

      <VoiceChatOverlay 
        isOpen={isVoiceChatOpen} 
        onClose={() => setIsVoiceChatOpen(false)} 
      />

      <DictationOverlay
        isOpen={isDictationOverlayOpen}
        onClose={stopDictation}
        onSend={handleSend}
        transcript={inputValue}
      />
    </div>
  );
}
