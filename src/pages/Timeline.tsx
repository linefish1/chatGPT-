import React from 'react';
import { motion } from 'motion/react';
import { Search, Mic, Users, Mail, FileText } from 'lucide-react';
import { MOCK_INTERACTIONS } from '../constants';

export default function Timeline() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="px-6 max-w-3xl mx-auto py-12"
    >
      <header className="mb-12">
        <h2 className="text-4xl font-headline font-extrabold tracking-tight text-primary mb-2">互动时间轴</h2>
        <p className="text-on-surface-variant font-body">记录每一次深度的商业对话与合作细节</p>
      </header>

      {/* Search & Filter */}
      <section className="mb-16 space-y-6">
        <div className="relative group">
          <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
            <Search className="w-5 h-5 text-outline" />
          </div>
          <input 
            type="text"
            className="w-full h-14 pl-16 pr-6 bg-surface-container-lowest rounded-full border-none focus:ring-1 focus:ring-outline-variant/20 editorial-shadow text-on-surface placeholder:text-outline transition-all"
            placeholder="搜索客户或记录关键词..."
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {['全部互动', '会议', '语音', '邮件', '合同'].map((label, i) => (
            <button 
              key={label}
              className={`px-6 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${i === 0 ? 'bg-primary text-on-primary' : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'}`}
            >
              {label}
            </button>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="relative">
        <div className="absolute left-4 top-2 bottom-0 w-[1px] bg-surface-container-highest" />
        
        {/* Group: Today */}
        <div className="mb-12 relative">
          <div className="flex items-center gap-6 mb-8">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center z-10">
              <div className="w-2 h-2 rounded-full bg-white" />
            </div>
            <span className="text-xs font-bold tracking-widest text-outline uppercase">今日 · 2024年5月24日</span>
          </div>

          <div className="space-y-10 pl-14">
            {MOCK_INTERACTIONS.filter(i => i.date === '2024年5月24日').map((interaction) => (
              <div 
                key={interaction.id}
                className="group relative bg-surface-container-lowest p-8 rounded-lg editorial-shadow transition-all hover:translate-x-1 cursor-pointer"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center">
                      {interaction.type === 'Voice Call' ? <Mic className="w-5 h-5 text-primary" /> : <Users className="w-5 h-5 text-primary" />}
                    </div>
                    <div>
                      <h3 className="font-bold text-primary">{interaction.customerName}</h3>
                      <p className="text-xs text-outline">{interaction.company}</p>
                    </div>
                  </div>
                  <span className="text-xs font-medium text-outline">{interaction.time}</span>
                </div>
                <div className="pl-13">
                  <p className="text-on-surface-variant leading-relaxed text-sm mb-4">{interaction.summary}</p>
                  <div className="flex gap-2">
                    {interaction.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 bg-surface-container-low rounded-full text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Group: Yesterday */}
        <div className="mb-12 relative">
          <div className="flex items-center gap-6 mb-8">
            <div className="w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center z-10">
              <div className="w-2 h-2 rounded-full bg-outline-variant" />
            </div>
            <span className="text-xs font-bold tracking-widest text-outline uppercase">昨日 · 2024年5月23日</span>
          </div>

          <div className="space-y-10 pl-14">
            {MOCK_INTERACTIONS.filter(i => i.date === '2024年5月23日').map((interaction) => (
              <div 
                key={interaction.id}
                className="group relative bg-surface-container-lowest p-8 rounded-lg editorial-shadow transition-all hover:translate-x-1 cursor-pointer"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center">
                      {interaction.type === 'Email' ? <Mail className="w-5 h-5 text-primary" /> : <FileText className="w-5 h-5 text-primary" />}
                    </div>
                    <div>
                      <h3 className="font-bold text-primary">{interaction.customerName}</h3>
                      <p className="text-xs text-outline">{interaction.company}</p>
                    </div>
                  </div>
                  <span className="text-xs font-medium text-outline">{interaction.time}</span>
                </div>
                <div className="pl-13">
                  <p className="text-on-surface-variant leading-relaxed text-sm mb-4">{interaction.summary}</p>
                  <div className="flex gap-2">
                    {interaction.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 bg-surface-container-low rounded-full text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
}
