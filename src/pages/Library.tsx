import React from 'react';
import { motion } from 'motion/react';
import { Search, MessageSquare, Package, Brain, BadgeCheck, Volume2, Copy, Plus } from 'lucide-react';
import { MOCK_SCRIPTS } from '../constants';

export default function Library() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="px-6 max-w-4xl mx-auto py-12"
    >
      <header className="mb-16">
        <h1 className="text-5xl font-black tracking-tighter text-primary mb-4 leading-none">销售话术库</h1>
        <p className="text-secondary text-lg leading-relaxed max-w-xl">
          为每一场高质量的对话提供精准的语言支撑。从破冰到结案，用专业语调构建信任与共鸣。
        </p>
      </header>

      {/* Bento Grid Categories */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-20">
        <div className="md:col-span-12 mb-8">
          <div className="bg-surface-container-lowest rounded-full px-6 py-4 flex items-center gap-4 shadow-[0_4px_40px_rgba(0,0,0,0.04)] border border-outline-variant/15">
            <Search className="w-5 h-5 text-secondary" />
            <input 
              type="text"
              className="bg-transparent border-none focus:ring-0 w-full text-on-surface font-medium placeholder:text-neutral-400"
              placeholder="搜索话术关键词..."
            />
          </div>
        </div>

        <div className="md:col-span-4 group cursor-pointer">
          <div className="bg-surface-container-lowest p-8 rounded-lg h-full transition-all hover:bg-white border border-transparent hover:border-outline-variant/20">
            <MessageSquare className="w-8 h-8 text-primary mb-6" />
            <h3 className="text-xl font-bold text-primary mb-2">开场白</h3>
            <p className="text-sm text-secondary leading-normal">建立第一印象，激发客户兴趣。</p>
          </div>
        </div>

        <div className="md:col-span-8 group cursor-pointer">
          <div className="bg-surface-container-low p-8 rounded-lg h-full flex flex-col justify-between transition-all hover:bg-surface-container-highest/30">
            <div>
              <Package className="w-8 h-8 text-primary mb-6" />
              <h3 className="text-xl font-bold text-primary mb-2">产品介绍</h3>
              <p className="text-sm text-secondary leading-normal">将功能转化为价值，击中用户痛点。</p>
            </div>
            <div className="flex gap-2 mt-6">
              <span className="px-3 py-1 bg-white rounded-full text-xs font-medium text-secondary">核心优势</span>
              <span className="px-3 py-1 bg-white rounded-full text-xs font-medium text-secondary">应用场景</span>
            </div>
          </div>
        </div>

        <div className="md:col-span-8 group cursor-pointer">
          <div className="bg-surface-container-low p-8 rounded-lg h-full transition-all hover:bg-surface-container-highest/30">
            <Brain className="w-8 h-8 text-primary mb-6" />
            <h3 className="text-xl font-bold text-primary mb-2">处理异议</h3>
            <p className="text-sm text-secondary leading-normal">专业化解疑虑，将阻力转化为动力。</p>
          </div>
        </div>

        <div className="md:col-span-4 group cursor-pointer">
          <div className="bg-primary text-on-primary p-8 rounded-lg h-full transition-all hover:scale-[1.02]">
            <BadgeCheck className="w-8 h-8 text-on-primary mb-6" />
            <h3 className="text-xl font-bold mb-2">结案</h3>
            <p className="text-sm text-on-primary/70 leading-normal">临门一脚，促成最终转化。</p>
          </div>
        </div>
      </div>

      {/* Recommended Scripts */}
      <section className="space-y-12">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold tracking-tight text-primary">推荐话术</h2>
          <span className="text-sm text-secondary font-medium px-4 py-2 bg-surface-container-low rounded-full">筛选: 全部</span>
        </div>

        <div className="space-y-8">
          {MOCK_SCRIPTS.map((script) => (
            <div 
              key={script.id}
              className="group relative bg-surface-container-lowest p-10 rounded-lg border border-outline-variant/10 hover:border-primary/20 transition-all"
            >
              <div className="flex items-start justify-between mb-8">
                <span className="text-xs font-bold uppercase tracking-widest text-secondary/60">场景: {script.title} ({script.category})</span>
                <div className="flex gap-3">
                  <button className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                    <Volume2 className="w-4 h-4" />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <blockquote className="text-2xl font-medium text-primary leading-snug tracking-tight italic">
                {script.content}
              </blockquote>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-24 border-t border-outline-variant/15 pt-24 text-center">
        <h3 className="text-4xl font-black text-neutral-300 tracking-tighter">THE ART OF PITCHING.</h3>
        <div className="mt-12 flex justify-center">
          <button className="bg-primary text-on-primary px-8 py-4 rounded-full font-bold flex items-center gap-3 transition-transform active:scale-95 shadow-xl shadow-black/10">
            <Plus className="w-5 h-5" />
            添加自定義話術
          </button>
        </div>
      </section>
    </motion.div>
  );
}
