import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Sparkles, Copy, Send, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';

export default function EmailGenerator() {
  const navigate = useNavigate();
  const [tone, setTone] = useState<'Formal' | 'Friendly'>('Formal');
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="px-6 max-w-4xl mx-auto py-12 space-y-12"
    >
      <header className="flex items-center justify-between mb-12">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 hover:bg-surface-container rounded-full transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-lg font-black tracking-tighter uppercase">生成跟进邮件</h1>
        </div>
      </header>

      <section className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-low text-xs font-semibold tracking-wider text-secondary">
          <Sparkles className="w-3.5 h-3.5 fill-current" />
          AI 智能建议
        </div>
        <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-primary">打造完美的销售开场。</h2>
        <p className="text-on-surface-variant text-lg leading-relaxed max-w-2xl">
          我们已根据您今日的会议摘要，为王总生成了初步的跟进邮件草稿。您可以透过下方的控件微调语气或长度。
        </p>
      </section>

      <section className="relative">
        <div className="bg-surface-container-lowest rounded-lg p-8 md:p-12 editorial-shadow transition-all duration-300">
          <div className="flex justify-between items-center mb-6">
            <span className="text-xs font-bold uppercase tracking-widest text-outline">草稿内容</span>
            <button 
              onClick={handleCopy}
              className="p-2 hover:bg-surface-container rounded-full transition-colors"
            >
              {copied ? <Check className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5 text-outline" />}
            </button>
          </div>
          
          <div className="text-xl md:text-2xl leading-relaxed font-medium text-primary whitespace-pre-wrap">
            {tone === 'Formal' ? (
              `尊敬的王总，\n\n感谢今日的会面，很高兴能与您探讨 Editorial Intelligence 在未来一季的整合计划。\n\n针对您提到的数据安全性问题，我已整理了相关技术文件附件供您参考。期待我们能在下周三前完成初步签约。\n\n祝 顺颂商祺`
            ) : (
              `王总您好！\n\n今天聊得很开心，谢谢您的时间。很高兴能一起讨论 Editorial Intelligence 的合作。\n\n关于您担心的数据安全，我把详细资料都准备好了，就在附件里。希望我们下周三能顺利签约！\n\n祝好`
            )}
          </div>

          <div className="mt-8 flex flex-wrap gap-4 pt-8 border-t border-surface-container-low">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary" />
              <span className="text-sm font-bold">{tone === 'Formal' ? '正式口吻' : '亲切口吻'}</span>
            </div>
            <div className="flex items-center gap-2 text-outline">
              <span className="text-sm font-medium">字数：124</span>
            </div>
          </div>
        </div>

        {/* Adjustments Sidebar */}
        <div className="md:absolute md:-right-12 md:top-24 mt-6 md:mt-0 flex flex-col gap-3 w-full md:w-48">
          <div className="bg-surface-container-highest p-4 rounded-lg space-y-4 editorial-shadow">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-secondary">切换口吻</label>
              <div className="flex flex-col gap-2">
                <button 
                  onClick={() => setTone('Formal')}
                  className={cn(
                    "w-full text-left px-3 py-2 rounded text-sm font-bold transition-all",
                    tone === 'Formal' ? "bg-primary text-white" : "bg-surface-container-low text-on-surface hover:bg-surface-container"
                  )}
                >
                  正式
                </button>
                <button 
                  onClick={() => setTone('Friendly')}
                  className={cn(
                    "w-full text-left px-3 py-2 rounded text-sm font-bold transition-all",
                    tone === 'Friendly' ? "bg-primary text-white" : "bg-surface-container-low text-on-surface hover:bg-surface-container"
                  )}
                >
                  亲切
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-12">
        <div className="p-6 rounded-lg bg-surface-container-low">
          <h3 className="text-xs font-black uppercase tracking-widest text-outline mb-4">会议关键词</h3>
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 bg-surface-container-lowest rounded-full text-xs font-bold">#数据安全</span>
            <span className="px-3 py-1 bg-surface-container-lowest rounded-full text-xs font-bold">#下周三签约</span>
            <span className="px-3 py-1 bg-surface-container-lowest rounded-full text-xs font-bold">#Q3预算</span>
          </div>
        </div>
        <div className="p-6 rounded-lg bg-surface-container-low flex items-center justify-between">
          <div>
            <h3 className="text-xs font-black uppercase tracking-widest text-outline mb-1">收件人</h3>
            <p className="text-sm font-bold">王大明 (CEO)</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-zinc-200 grid place-items-center font-bold text-xs">
            WM
          </div>
        </div>
      </section>

      <div className="pt-12">
        <button className="w-full bg-primary hover:bg-zinc-800 text-white py-5 rounded-full font-black text-lg tracking-widest flex items-center justify-center gap-3 transition-all active:scale-[0.98] shadow-lg">
          <Send className="w-5 h-5 fill-current" />
          一键发送
        </button>
      </div>
    </motion.div>
  );
}
