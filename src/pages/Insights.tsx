import React from 'react';
import { motion } from 'motion/react';
import { Brain, Landmark, TrendingUp, Sparkles, CheckCircle, BadgeCheck, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Insights() {
  const navigate = useNavigate();

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="px-6 max-w-5xl mx-auto py-12"
    >
      <header className="mb-16">
        <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-primary mb-4">本次交流收集到的新情报</h2>
        <p className="text-on-surface-variant text-lg max-w-2xl leading-relaxed">基于最新的对话内容，系统已自动识别并解析出以下关键洞察。这些信息已实时同步至您的客户关系档案。</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Personality Card */}
        <div className="md:col-span-7 bg-surface-container-lowest p-8 rounded-lg editorial-shadow relative group overflow-hidden border border-outline-variant/10">
          <div className="flex justify-between items-start mb-12">
            <Brain className="w-8 h-8 text-primary" />
            <div className="flex items-center gap-2 px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-bold">
              <CheckCircle className="w-3.5 h-3.5 fill-current" />
              已同步至客户档案
            </div>
          </div>
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-on-surface-variant tracking-widest uppercase">性格更新</h3>
            <p className="text-3xl font-bold tracking-tight">温和且谨慎</p>
            <p className="text-on-surface-variant mt-4 leading-relaxed">在讨论风险敞口时表现出高度的审慎性，语调平稳，倾向于在决策前获取更多背景资料。</p>
          </div>
        </div>

        {/* Buying Power Card */}
        <div className="md:col-span-5 bg-primary text-white p-8 rounded-lg editorial-shadow relative flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <Landmark className="w-8 h-8 text-surface-container-lowest" />
            <div className="flex items-center gap-2 px-3 py-1 bg-white/10 text-white/90 rounded-full text-xs font-bold backdrop-blur-md">
              <BadgeCheck className="w-3.5 h-3.5 fill-current" />
              已同步
            </div>
          </div>
          <div className="mt-20">
            <h3 className="text-sm font-medium text-neutral-400 tracking-widest uppercase">购买力更新</h3>
            <div className="flex items-baseline gap-2 mt-2">
              <p className="text-5xl font-black italic">高</p>
              <span className="text-neutral-400 text-sm">Tier 1</span>
            </div>
            <p className="text-neutral-400 mt-4 text-sm leading-snug">根据提及的流动资产规模及持有的多元化投资组合自动评定。</p>
          </div>
        </div>

        {/* Preference Card */}
        <div className="md:col-span-5 bg-surface-container-low p-8 rounded-lg relative flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <TrendingUp className="w-8 h-8 text-primary" />
            <div className="w-2 h-2 rounded-full bg-green-500" />
          </div>
          <div className="mt-12">
            <h3 className="text-sm font-bold text-on-surface-variant tracking-widest uppercase">偏好发现</h3>
            <p className="text-2xl font-bold mt-2">关注长期投资回报</p>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-white rounded-full text-xs font-medium border border-outline-variant/20">ESG 投资</span>
              <span className="px-3 py-1 bg-white rounded-full text-xs font-medium border border-outline-variant/20">避险资产</span>
            </div>
          </div>
        </div>

        {/* AI Progress Card */}
        <div className="md:col-span-7 bg-surface-container-lowest p-8 rounded-lg editorial-shadow border border-outline-variant/10 flex flex-col justify-center relative">
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-full bg-neutral-100 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-lg">AI 持续分析中...</h3>
                <p className="text-sm text-on-surface-variant">正在从上下文挖掘更深层的潜在需求</p>
              </div>
            </div>
            <div className="h-1 w-full bg-neutral-100 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: '0%' }}
                animate={{ width: '66%' }}
                transition={{ duration: 2 }}
                className="h-full bg-primary"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-20 flex flex-col md:flex-row items-center justify-center gap-4">
        <button 
          onClick={() => navigate('/profile/1')}
          className="group flex items-center gap-4 px-10 py-5 bg-surface-container-lowest text-primary rounded-full hover:bg-surface-container-low transition-all duration-300 editorial-shadow border border-outline-variant/10"
        >
          <span className="text-lg font-bold">查看完整画像</span>
          <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
        </button>
        <button 
          onClick={() => navigate('/email-generator')}
          className="group flex items-center gap-4 px-10 py-5 bg-primary text-white rounded-full hover:scale-95 transition-all duration-300 editorial-shadow"
        >
          <span className="text-lg font-bold">生成跟进邮件</span>
          <Sparkles className="w-5 h-5 transition-transform group-hover:rotate-12" />
        </button>
      </div>
    </motion.div>
  );
}
