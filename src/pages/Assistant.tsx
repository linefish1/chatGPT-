import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Mic, Sparkles, CheckCircle, Edit, Calendar, Clock, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Assistant() {
  const [isListening, setIsListening] = useState(true);
  const [transcript, setTranscript] = useState('提醒我明天下午3點給張總打電話');
  const [isConfirmed, setIsConfirmed] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (isListening) {
      const timer = setTimeout(() => {
        setIsListening(false);
        setIsConfirmed(true);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isListening]);

  return (
    <div className="px-6 max-w-2xl mx-auto py-12 relative">
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mb-12"
      >
        <p className="text-on-surface-variant font-label text-[10px] tracking-[0.2em] mb-3 uppercase opacity-60">语音转录</p>
        <h1 className="text-3xl md:text-4xl font-medium tracking-tight leading-tight text-primary">
          {transcript}
        </h1>
      </motion.section>

      {isConfirmed && (
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative"
        >
          <div className="bg-surface-container-lowest rounded-[2rem] p-8 editorial-shadow border border-outline-variant/30">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-3">
                <div className="bg-primary text-white p-1.5 rounded-full flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold tracking-widest text-primary uppercase">已确认</span>
              </div>
              <button className="bg-surface-container-low text-on-surface-variant px-4 py-1 rounded-full text-xs font-medium hover:bg-surface-container-high transition-colors">
                编辑
              </button>
            </div>
            
            <p className="text-xl text-on-surface leading-relaxed mb-8">
              没问题。已为您设置提醒：明天 15:00 拨打张总的电话。
            </p>

            <div className="flex flex-wrap gap-2">
              <div className="flex items-center gap-2 bg-surface-container-low text-on-surface px-4 py-2 rounded-full text-xs">
                <Calendar className="w-3.5 h-3.5 opacity-60" />
                <span>明天</span>
              </div>
              <div className="flex items-center gap-2 bg-surface-container-low text-on-surface px-4 py-2 rounded-full text-xs">
                <Clock className="w-3.5 h-3.5 opacity-60" />
                <span>15:00</span>
              </div>
              <div className="flex items-center gap-2 bg-surface-container-low text-on-surface px-4 py-2 rounded-full text-xs">
                <User className="w-3.5 h-3.5 opacity-60" />
                <span>張總</span>
              </div>
            </div>
          </div>

          {/* Contextual Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
            <div className="bg-surface-container-low/40 p-6 rounded-[2rem] flex flex-col justify-between min-h-[140px] border border-outline-variant/10 hover:bg-surface-container-low transition-colors group cursor-pointer">
              <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center mb-4">
                <CheckCircle className="w-4 h-4 text-primary" />
              </div>
              <div>
                <h3 className="text-sm font-bold">简报文档</h3>
                <p className="text-xs text-on-surface-variant mt-1">通话前建议复阅去年的第四季度报告</p>
              </div>
            </div>
            <div className="bg-surface-container-low/40 p-6 rounded-[2rem] flex flex-col justify-between min-h-[140px] border border-outline-variant/10 hover:bg-surface-container-low transition-colors group cursor-pointer">
              <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center mb-4">
                <Sparkles className="w-4 h-4 text-primary" />
              </div>
              <div>
                <h3 className="text-sm font-bold">历史往来</h3>
                <p className="text-xs text-on-surface-variant mt-1">今年已有 3 次会议记录</p>
              </div>
            </div>
          </div>
          
          <div className="mt-12 flex justify-center">
            <button 
              onClick={() => navigate('/insights')}
              className="bg-primary text-white px-8 py-4 rounded-full font-bold flex items-center gap-3 hover:scale-105 active:scale-95 transition-all shadow-xl"
            >
              結束通話並生成洞察
              <Sparkles className="w-5 h-5" />
            </button>
          </div>
        </motion.section>
      )}

      {/* Floating Interaction Pill */}
      {isListening && (
        <div className="fixed bottom-28 left-0 w-full flex justify-center px-6 z-40">
          <div className="bg-black/90 backdrop-blur-2xl px-6 py-4 rounded-full shadow-2xl flex items-center gap-4 w-full max-w-lg border border-white/10">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
            <div className="flex-1 text-white/80 text-sm font-medium">正在聽取您的進一步要求...</div>
            <div className="flex items-center gap-1.5">
              <span className="w-1 h-1 bg-white rounded-full animate-pulse" />
              <span className="w-1 h-1 bg-white/60 rounded-full" />
              <span className="w-1 h-1 bg-white/30 rounded-full" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
