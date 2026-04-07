import React from 'react';
import { motion } from 'motion/react';
import { useParams } from 'react-router-dom';
import { Mail, MapPin, Building2, Star, TrendingUp, Mic, Play, MoreHorizontal, Edit, Share, BookOpen, Clock } from 'lucide-react';
import { MOCK_CUSTOMERS } from '../constants';

export default function Profile() {
  const { id } = useParams();
  const customer = MOCK_CUSTOMERS.find(c => c.id === id) || MOCK_CUSTOMERS[0];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="px-6 max-w-7xl mx-auto py-12 space-y-12"
    >
      {/* Header */}
      <section className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8 py-12">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-surface-container-lowest overflow-hidden ring-4 ring-white editorial-shadow">
            <img src={customer.avatar} alt={customer.name} className="w-full h-full object-cover" />
          </div>
          <div className="text-center md:text-left space-y-1">
            <p className="text-sm font-medium tracking-widest text-secondary uppercase opacity-60">Customer Intelligence Profile</p>
            <h2 className="text-5xl md:text-6xl font-black tracking-tighter text-primary">{customer.name} - {customer.company}</h2>
            <p className="text-xl font-medium text-on-surface-variant leading-relaxed">{customer.title}</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button className="px-6 py-3 rounded-full bg-primary text-on-primary font-bold flex items-center gap-2 hover:opacity-90 transition-opacity">
            <Edit className="w-4 h-4" />
            编辑资料
          </button>
          <button className="w-12 h-12 rounded-full flex items-center justify-center bg-surface-container-lowest text-primary hover:bg-surface-container-low transition-colors editorial-shadow">
            <Share className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Stats Bento Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-surface-container-lowest p-8 rounded-lg space-y-4 editorial-shadow">
          <div className="text-on-surface-variant text-sm font-medium">合作价值</div>
          <div className="text-3xl font-bold flex items-center gap-2">
            <span className="text-primary">高</span>
            <div className="w-2 h-2 rounded-full bg-black" />
          </div>
          <div className="text-xs text-on-surface-variant/60 leading-relaxed">基于过去 12 个月的采购数据分析。</div>
        </div>
        <div className="bg-surface-container-lowest p-8 rounded-lg space-y-4 editorial-shadow">
          <div className="text-on-surface-variant text-sm font-medium">上次互动</div>
          <div className="text-3xl font-bold text-primary tracking-tight">今天</div>
          <div className="text-xs text-on-surface-variant/60 leading-relaxed">于下午 2:30 完成商务对接通话。</div>
        </div>
        <div className="bg-surface-container-lowest p-8 rounded-lg space-y-4 border-l-4 border-primary editorial-shadow">
          <div className="text-on-surface-variant text-sm font-medium">情绪指数</div>
          <div className="text-3xl font-bold text-primary tracking-tight">积极</div>
          <div className="text-xs text-on-surface-variant/60 leading-relaxed">语音分析显示对近期方案持高度兴趣。</div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Timeline */}
        <div className="lg:col-span-7 space-y-8">
          <h3 className="text-xl font-bold tracking-tight mb-8">近期活动</h3>
          <div className="space-y-12 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[1px] before:bg-outline-variant/20">
            <div className="relative pl-10 space-y-3">
              <div className="absolute left-0 top-1 w-[24px] h-[24px] bg-primary rounded-full flex items-center justify-center">
                <Mic className="w-3 h-3 text-white fill-current" />
              </div>
              <div>
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-primary">语音备忘录</h4>
                  <span className="text-xs text-on-surface-variant">下午 3:15</span>
                </div>
                <p className="text-on-surface-variant mt-1 leading-relaxed">提到关于第二季度的扩张计划，重点在于东南亚市场的物流对接。需要我们提供相关方案的初步报价。</p>
              </div>
              <div className="bg-surface-container-low p-4 rounded-xl flex items-center gap-4">
                <button className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-primary shadow-sm active:scale-90 duration-200">
                  <Play className="w-4 h-4 fill-current" />
                </button>
                <div className="flex-1 h-1 bg-outline-variant/30 rounded-full relative">
                  <div className="absolute inset-y-0 left-0 w-1/3 bg-primary rounded-full" />
                </div>
                <span className="text-[10px] font-mono text-on-surface-variant">0:42 / 1:15</span>
              </div>
            </div>

            <div className="relative pl-10 space-y-3">
              <div className="absolute left-0 top-1 w-[24px] h-[24px] bg-surface-container-highest border border-outline-variant/30 rounded-full flex items-center justify-center">
                <Mail className="w-3 h-3 text-primary" />
              </div>
              <div>
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-primary">发送报价单</h4>
                  <span className="text-xs text-on-surface-variant">昨天</span>
                </div>
                <p className="text-on-surface-variant mt-1 leading-relaxed">已寄送 v2.1 修正版商务合约，待法务审核。</p>
              </div>
              <div className="flex gap-2">
                <span className="px-3 py-1 rounded-full bg-surface-container-low text-[11px] font-bold text-on-surface-variant">商务开发</span>
                <span className="px-3 py-1 rounded-full bg-surface-container-low text-[11px] font-bold text-on-surface-variant">法务审查</span>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-5 space-y-10">
          <div className="bg-surface-container-lowest p-8 rounded-lg space-y-6 editorial-shadow">
            <h3 className="text-sm font-bold tracking-[0.1em] uppercase text-primary">核心详情</h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <Building2 className="w-5 h-5 text-secondary" />
                <div className="space-y-1">
                  <div className="text-[10px] font-bold uppercase text-on-surface-variant/60 tracking-wider">公司</div>
                  <div className="text-sm font-medium">{customer.company}</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-secondary" />
                <div className="space-y-1">
                  <div className="text-[10px] font-bold uppercase text-on-surface-variant/60 tracking-wider">联络方式</div>
                  <div className="text-sm font-medium">{customer.email}</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-secondary" />
                <div className="space-y-1">
                  <div className="text-[10px] font-bold uppercase text-on-surface-variant/60 tracking-wider">总部位置</div>
                  <div className="text-sm font-medium">{customer.location}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-bold tracking-[0.1em] uppercase text-primary">关键标签</h3>
            <div className="flex flex-wrap gap-2">
              {customer.tags.map(tag => (
                <span key={tag} className="px-4 py-2 rounded-full bg-surface-container-highest text-primary text-[12px] font-semibold">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* AI Insight Card */}
          <div className="bg-primary text-white p-8 rounded-lg relative overflow-hidden">
            <div className="relative z-10 space-y-4">
              <span className="text-[10px] font-black tracking-widest uppercase opacity-60">AI Insight</span>
              <h4 className="text-lg font-bold leading-tight">检测到采购窗口即将重启</h4>
              <p className="text-sm text-on-primary/70 leading-relaxed">根据去年数据规律，该客户通常在 10 月份启动新年度预算审核。建议下周主动预约会面。</p>
            </div>
            <div className="absolute -right-4 -bottom-4 opacity-10">
              <TrendingUp className="w-32 h-32" />
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
