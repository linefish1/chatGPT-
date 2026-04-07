import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mic, Volume2, Settings, ClosedCaption, MicOff, Check } from 'lucide-react';
import { GoogleGenAI, Modality } from "@google/genai";
import { AudioRecorder, AudioPlayer } from '../lib/audio-utils';
import { cn } from '../lib/utils';

interface VoiceChatOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function VoiceChatOverlay({ isOpen, onClose }: VoiceChatOverlayProps) {
  const [status, setStatus] = useState<'connecting' | 'idle' | 'active'>('connecting');
  const [isMuted, setIsMuted] = useState(false);
  const isMutedRef = useRef(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [showCaptions, setShowCaptions] = useState(true);
  const [isOutputMuted, setIsOutputMuted] = useState(false);
  const [showVoiceSettings, setShowVoiceSettings] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [selectedVoice, setSelectedVoice] = useState<string>("Zephyr");
  const [userTranscript, setUserTranscript] = useState("");
  const [aiTranscript, setAiTranscript] = useState("");
  const [conversation, setConversation] = useState<{ role: 'user' | 'ai', text: string }[]>([]);
  
  const recorderRef = useRef<AudioRecorder | null>(null);
  const playerRef = useRef<AudioPlayer | null>(null);
  const sessionRef = useRef<any>(null);

  const VOICES = [
    { id: 'Puck', name: 'Breeze', desc: '活泼认真' },
    { id: 'Fenrir', name: 'Ember', desc: '自信乐观' },
    { id: 'Puck', name: 'Sol', desc: '聪慧随性' },
    { id: 'Charon', name: 'Arbor', desc: '性格随和，多才多艺' },
    { id: 'Kore', name: 'Juniper', desc: '开放豁达' },
    { id: 'Kore', name: 'Maple', desc: '轻松坦率' },
    { id: 'Puck', name: 'Vale', desc: '聪明好奇' },
    { id: 'Zephyr', name: 'Spruce', desc: '冷静坚定' },
    { id: 'Zephyr', name: 'Cove', desc: '沉稳直率' },
  ];

  const [selectedVoiceIndex, setSelectedVoiceIndex] = useState(0);
  const currentVoice = VOICES[selectedVoiceIndex];

  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  useEffect(() => {
    if (isOpen) {
      setStatus('connecting');
      startSession();
    } else {
      stopSession();
    }
    return () => stopSession();
  }, [isOpen, selectedVoice]);

  const startSession = async () => {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      playerRef.current = new AudioPlayer();
      
      const sessionPromise = ai.live.connect({
        model: "gemini-3.1-flash-live-preview",
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: selectedVoice } },
          },
          systemInstruction: "你是一位资深的销售专家，擅长撰写高转化率的邮件。请用自然、亲切且专业的口吻与用户进行语音对话。保持回答简洁，适合语音交流。",
          inputAudioTranscription: {},
          outputAudioTranscription: {},
        },
        callbacks: {
          onopen: () => {
            console.log("Gemini Live session opened with voice:", selectedVoice);
            setStatus('active');
            startRecording();
            
            // Allow AI to speak first by sending an initial prompt
            if (sessionRef.current) {
              const greeting = "你好！我是你的 AI 销售助手。今天有什么我可以帮你的吗？或者我们可以聊聊你的销售计划。";
              sessionRef.current.sendRealtimeInput({
                text: greeting
              });
              setConversation([{ role: 'ai', text: greeting }]);
            }
          },
          onmessage: (message) => {
            // Handle audio output
            if (message.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data) {
              const audioData = message.serverContent.modelTurn.parts[0].inlineData.data;
              if (!isOutputMuted) {
                playerRef.current?.playChunk(audioData);
              }
              setIsSpeaking(true);
            }
            
            // Handle transcriptions
            if (message.serverContent?.modelTurn?.parts?.[0]?.text) {
              const text = message.serverContent.modelTurn.parts[0].text;
              setAiTranscript(prev => prev + text);
              setConversation(prev => {
                const last = prev[prev.length - 1];
                if (last && last.role === 'ai') {
                  return [...prev.slice(0, -1), { ...last, text: last.text + text }];
                }
                return [...prev, { role: 'ai', text }];
              });
            }

            // Handle user transcription (input)
            if (message.serverContent?.inputTranscription?.text) {
              const text = message.serverContent.inputTranscription.text;
              setUserTranscript(text);
              setConversation(prev => {
                const last = prev[prev.length - 1];
                if (last && last.role === 'user') {
                  return [...prev.slice(0, -1), { ...last, text }];
                }
                return [...prev, { role: 'user', text }];
              });
            }

            if (message.serverContent?.turnComplete) {
              setIsSpeaking(false);
              // Clear transcripts after a delay to keep the UI clean
              setTimeout(() => {
                setUserTranscript("");
                setAiTranscript("");
              }, 4000);
            }

            if (message.serverContent?.interrupted) {
              playerRef.current?.stop();
              setIsSpeaking(false);
              setAiTranscript(""); 
              setUserTranscript("");
            }
          },
          onerror: (error) => {
            console.error("Gemini Live error:", error);
            stopSession();
          },
          onclose: () => {
            console.log("Gemini Live session closed");
            stopSession();
          }
        }
      });

      sessionRef.current = await sessionPromise;
    } catch (error) {
      console.error("Failed to start Gemini Live session:", error);
      setStatus('idle');
    }
  };

  const startRecording = async () => {
    recorderRef.current = new AudioRecorder((base64Data) => {
      if (sessionRef.current && !isMutedRef.current) {
        sessionRef.current.sendRealtimeInput({
          audio: { data: base64Data, mimeType: 'audio/pcm;rate=16000' }
        });
      }
    });
    await recorderRef.current.start();
  };

  const stopSession = () => {
    recorderRef.current?.stop();
    playerRef.current?.stop();
    sessionRef.current?.close();
    setStatus('idle');
    setIsSpeaking(false);
    setAiTranscript("");
    setUserTranscript("");
    setConversation([]);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-between py-12 px-8"
        >
          {/* Top Controls */}
          <div className="w-full flex justify-end items-center gap-6">
            <button 
              onClick={() => setShowTranscript(true)}
              className={cn(
                "p-2 transition-all duration-300 rounded-full",
                showTranscript ? "text-blue-500 bg-blue-50 shadow-[0_0_15px_rgba(59,130,246,0.2)]" : "text-neutral-300 hover:text-neutral-900"
              )}
            >
              <ClosedCaption className="w-6 h-6" />
            </button>
            <button 
              onClick={() => setIsOutputMuted(!isOutputMuted)}
              className={cn(
                "p-2 transition-all duration-300 rounded-full",
                isOutputMuted ? "text-red-500 bg-red-50" : "text-neutral-300 hover:text-neutral-900"
              )}
            >
              <Volume2 className="w-6 h-6" />
            </button>
            <button 
              onClick={() => setShowVoiceSettings(true)}
              className="p-2 text-neutral-300 hover:text-neutral-900 transition-colors rounded-full"
            >
              <Settings className="w-6 h-6" />
            </button>
          </div>

          {/* Voice Settings Modal (Full Screen) */}
          <AnimatePresence>
            {showVoiceSettings && (
              <motion.div
                initial={{ opacity: 0, y: '100%' }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="absolute inset-0 z-50 bg-white flex flex-col items-center pt-20 pb-12 px-8"
              >
                <h2 className="text-2xl font-bold mb-20">选择一种语音</h2>
                
                <div className="flex-1 w-full flex flex-col items-center justify-center gap-12">
                  {/* Large Central Orb for Selection */}
                  <div className="relative w-72 h-72 rounded-full overflow-hidden shadow-[0_0_80px_rgba(59,130,246,0.3)]">
                    <div className="absolute inset-0 bg-linear-to-br from-blue-500 via-sky-400 to-indigo-500 opacity-90" />
                    <motion.div 
                      animate={{ 
                        x: [-20, 20, -20],
                        y: [-15, 15, -15],
                        rotate: [0, 360],
                      }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0 bg-white/30 blur-3xl rounded-full -translate-x-1/4 -translate-y-1/4"
                    />
                  </div>

                  {/* Voice Info with Swipe-like Navigation */}
                  <div className="flex flex-col items-center text-center gap-2">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentVoice.name}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="flex flex-col items-center"
                      >
                        <h3 className="text-3xl font-bold mb-2">{currentVoice.name}</h3>
                        <p className="text-neutral-500 text-lg">{currentVoice.desc}</p>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Pagination Dots */}
                  <div className="flex gap-2">
                    {VOICES.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedVoiceIndex(idx)}
                        className={cn(
                          "w-2 h-2 rounded-full transition-all duration-300",
                          selectedVoiceIndex === idx ? "bg-neutral-800 w-4" : "bg-neutral-200"
                        )}
                      />
                    ))}
                  </div>
                </div>

                {/* Bottom Button */}
                <button
                  onClick={() => {
                    setSelectedVoice(currentVoice.id);
                    setShowVoiceSettings(false);
                  }}
                  className="w-full max-w-sm py-5 bg-black text-white rounded-full text-xl font-bold active:scale-95 transition-transform"
                >
                  完成
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Full Conversation Transcript Overlay */}
          <AnimatePresence>
            {showTranscript && (
              <motion.div
                initial={{ opacity: 0, y: '100%' }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="absolute inset-0 z-50 bg-white flex flex-col"
              >
                <div className="p-6 border-b border-black/5 flex items-center justify-between">
                  <h2 className="text-xl font-bold">对话内容</h2>
                  <button 
                    onClick={() => setShowTranscript(false)}
                    className="p-2 hover:bg-neutral-100 rounded-full transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
                
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                  {conversation.map((msg, idx) => (
                    <div 
                      key={idx}
                      className={cn(
                        "flex flex-col max-w-[85%]",
                        msg.role === 'user' ? "ml-auto items-end" : "items-start"
                      )}
                    >
                      <span className="text-[10px] font-black uppercase tracking-widest text-neutral-400 mb-1">
                        {msg.role === 'user' ? '你' : 'AI'}
                      </span>
                      <div className={cn(
                        "p-4 rounded-2xl text-sm leading-relaxed",
                        msg.role === 'user' 
                          ? "bg-black text-white rounded-tr-none" 
                          : "bg-neutral-100 text-neutral-800 rounded-tl-none"
                      )}>
                        {msg.text}
                      </div>
                    </div>
                  ))}
                  {conversation.length === 0 && (
                    <div className="h-full flex flex-col items-center justify-center text-neutral-400">
                      <MessageSquare className="w-12 h-12 mb-4 opacity-20" />
                      <p>暂无对话内容</p>
                    </div>
                  )}
                </div>

                <div className="p-6 border-t border-black/5">
                  <button
                    onClick={() => setShowTranscript(false)}
                    className="w-full py-4 bg-black text-white rounded-full font-bold active:scale-95 transition-transform"
                  >
                    返回对话
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Central Orb & Subtitles */}
          <div className="relative flex-1 w-full flex flex-col items-center justify-center gap-12">
            <AnimatePresence mode="wait">
              {status === 'connecting' ? (
                <motion.div
                  key="connecting"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center gap-4"
                >
                  <div className="w-12 h-12 border-4 border-neutral-100 border-t-black rounded-full animate-spin" />
                  <p className="text-sm font-bold text-neutral-400 uppercase tracking-widest">正在连接...</p>
                </motion.div>
              ) : (status === 'idle' || isMuted) ? (
                <motion.div
                  key="idle"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 1.2, opacity: 0 }}
                  className="w-32 h-32 bg-black rounded-full shadow-2xl"
                />
              ) : (
                <motion.div
                  key="active"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ 
                    scale: isSpeaking ? [1, 1.1, 1] : [1, 1.02, 1],
                    opacity: 1,
                  }}
                  transition={{
                    scale: {
                      duration: isSpeaking ? 2 : 4,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }
                  }}
                  className="relative w-64 h-64 rounded-full overflow-hidden shadow-[0_0_100px_rgba(59,130,246,0.4)]"
                >
                  {/* Ethereal Blue Gradient Background */}
                  <div className={cn(
                    "absolute inset-0 bg-linear-to-br from-blue-500 via-sky-400 to-indigo-500 transition-opacity duration-1000",
                    isSpeaking ? "opacity-100 animate-pulse" : "opacity-80"
                  )} />
                  
                  {/* Animated "Cloud" Layers */}
                  <motion.div 
                    animate={{ 
                      x: [-30, 30, -30],
                      y: [-20, 20, -20],
                      rotate: [0, 360],
                      scale: isSpeaking ? 1.8 : 1.6
                    }}
                    transition={{ 
                      x: { duration: 12, repeat: Infinity, ease: "linear" },
                      y: { duration: 15, repeat: Infinity, ease: "linear" },
                      rotate: { duration: 25, repeat: Infinity, ease: "linear" }
                    }}
                    className="absolute inset-0 bg-white/40 blur-3xl rounded-full -translate-x-1/4 -translate-y-1/4"
                  />
                  <motion.div 
                    animate={{ 
                      x: [30, -30, 30],
                      y: [20, -20, 20],
                      rotate: [360, 0],
                      scale: isSpeaking ? 1.8 : 1.6
                    }}
                    transition={{ 
                      x: { duration: 15, repeat: Infinity, ease: "linear" },
                      y: { duration: 12, repeat: Infinity, ease: "linear" },
                      rotate: { duration: 30, repeat: Infinity, ease: "linear" }
                    }}
                    className="absolute inset-0 bg-blue-300/50 blur-3xl rounded-full translate-x-1/4 translate-y-1/4"
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Subtitles Overlay */}
            <div className="absolute bottom-0 left-0 right-0 flex flex-col items-center gap-4 px-4 text-center pointer-events-none">
              <AnimatePresence mode="wait">
                {(showCaptions && userTranscript) && (
                  <motion.div
                    key="user-transcript"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="bg-neutral-100/80 backdrop-blur-md px-4 py-2 rounded-2xl border border-black/5 shadow-sm"
                  >
                    <p className="text-neutral-600 text-sm font-medium leading-relaxed italic">
                      "{userTranscript}"
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <AnimatePresence mode="wait">
                {(showCaptions && aiTranscript) && (
                  <motion.div
                    key="ai-transcript"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="max-w-xl bg-black/5 backdrop-blur-xs px-6 py-3 rounded-3xl"
                  >
                    <p className="text-neutral-900 text-lg font-semibold leading-relaxed tracking-tight">
                      {aiTranscript}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Bottom Controls */}
          <div className="w-full flex justify-between items-center px-4">
            <button 
              onClick={toggleMute}
              className={cn(
                "w-16 h-16 rounded-full flex items-center justify-center shadow-[0_2px_10px_rgba(0,0,0,0.05)] border border-black/5 transition-all active:scale-95",
                isMuted ? "bg-red-50 border-red-100" : "bg-neutral-50/50 hover:bg-neutral-100"
              )}
            >
              {isMuted ? <MicOff className="w-7 h-7 text-red-500" /> : <Mic className="w-7 h-7 text-black" />}
            </button>
            
            <button 
              onClick={onClose}
              className="w-16 h-16 rounded-full bg-neutral-50/50 flex items-center justify-center shadow-[0_2px_10px_rgba(0,0,0,0.05)] border border-black/5 hover:bg-neutral-100 active:scale-95 transition-all"
            >
              <X className="w-7 h-7 text-black" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
