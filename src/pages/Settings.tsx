import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ChevronRight, User, CreditCard, Monitor, Globe, Link, Zap, Shield, FileText, Check, Sliders, MessageSquare, Sparkles, Mic, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const TEXT_MODELS = [
  { id: 'gemini-3.1-pro-preview', name: 'Gemini 3.1 Pro', desc: 'Google 最强推理模型，适合复杂销售策略与长文撰写', icon: Sparkles, color: 'text-blue-600' },
  { id: 'gemini-3-flash-preview', name: 'Gemini 3 Flash', desc: 'Google 极速模型，平衡性能与响应速度', icon: Zap, color: 'text-cyan-500' },
  { id: 'gpt-4o', name: 'GPT-4o', desc: 'OpenAI 旗舰多模态模型，全能表现', icon: Sparkles, color: 'text-purple-500' },
  { id: 'claude-3-opus', name: 'Claude 3 Opus', desc: 'Anthropic 顶级模型，极佳的文学素养', icon: MessageSquare, color: 'text-orange-500' },
];

const VOICE_MODELS = [
  { 
    id: 'gemini-3.1-flash-live-preview', 
    name: 'Gemini Live (高级模式)', 
    desc: '原生多模态处理，超低延迟，支持情感感知与自然节奏', 
    icon: Mic, 
    color: 'text-blue-500',
    type: 'advanced'
  },
  { 
    id: 'gpt-4o-audio-preview', 
    name: 'GPT-4o Audio (高级模式)', 
    desc: 'OpenAI 旗舰原生语音，端到端处理，极致流畅', 
    icon: Sparkles, 
    color: 'text-purple-500',
    type: 'advanced'
  },
  { 
    id: 'gemini-2.5-flash-preview-tts', 
    name: 'Gemini Standard (标准模式)', 
    desc: '三段式架构：识别 -> 生成 -> 合成，稳定可靠', 
    icon: Zap, 
    color: 'text-indigo-500',
    type: 'standard'
  },
];

const CUSTOM_MODELS = [
  { id: 'custom-1', name: '自定义模型 1', endpoint: 'https://api.example.com/v1', key: 'sk-...' },
];

export default function Settings() {
  const navigate = useNavigate();
  const [showAISettings, setShowAISettings] = useState(false);
  const [selectedTextModel, setSelectedTextModel] = useState('gemini-3.1-pro-preview');
  const [selectedVoiceModel, setSelectedVoiceModel] = useState('gemini-3.1-flash-live-preview');
  const [temperature, setTemperature] = useState(0.7);

  const sections = [
    {
      title: '账号设置',
      items: [
        { label: '个人资料', icon: User },
        { label: '订阅计划', icon: CreditCard },
      ]
    },
    {
      title: '应用偏好',
      items: [
        { label: '主题模式', sub: '跟随系统', icon: Monitor },
        { label: '语言设置', sub: '简体中文', icon: Globe },
      ]
    },
    {
      title: '连接器',
      items: [
        { label: '关联 CRM', icon: Link },
        { label: '同步日历', icon: Link },
        { label: '关联邮箱', icon: Link },
      ]
    },
    {
      title: '智能引擎',
      items: [
        { 
          label: 'AI 设置', 
          sub: '配置模型参数与对话风格', 
          icon: Zap, 
          highlight: true,
          onClick: () => setShowAISettings(true)
        },
      ]
    },
    {
      title: '合规性',
      items: [
        { label: '法律声明', icon: Shield },
        { label: '隐私条款', icon: FileText },
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <AnimatePresence mode="wait">
        {!showAISettings ? (
          <motion.div 
            key="main-settings"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="px-6 max-w-2xl mx-auto py-12"
          >
            <header className="mb-12">
              <div className="flex items-center gap-4 mb-8">
                <button onClick={() => navigate(-1)} className="p-2 -ml-2 hover:bg-neutral-100 rounded-full transition-colors">
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <h1 className="text-lg font-bold tracking-tight">Settings</h1>
              </div>
              <h2 className="text-4xl font-extrabold tracking-tighter text-primary mb-2">设置中心</h2>
              <p className="text-on-surface-variant leading-relaxed">管理您的偏好设置、账户连接及 AI 交互。所有更改将实时同步。</p>
            </header>

            <div className="space-y-12">
              {sections.map((section) => (
                <section key={section.title}>
                  <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-400 mb-6 px-1">{section.title}</h3>
                  <div className="bg-white rounded-3xl border border-black/5 overflow-hidden shadow-sm">
                    {section.items.map((item, i) => (
                      <button 
                        key={item.label}
                        onClick={item.onClick}
                        className={`w-full flex items-center justify-between p-6 transition-colors duration-200 hover:bg-neutral-50 group ${i !== section.items.length - 1 ? 'border-b border-black/5' : ''} ${item.highlight ? 'bg-neutral-50/50' : ''}`}
                      >
                        <div className="flex flex-col items-start text-left">
                          <span className={`text-base font-semibold ${item.highlight ? 'text-black' : 'text-neutral-700'}`}>{item.label}</span>
                          {item.sub && <span className="text-xs text-neutral-400 mt-0.5">{item.sub}</span>}
                        </div>
                        <div className="flex items-center gap-3">
                          {item.highlight && <Zap className="w-4 h-4 text-black fill-current" />}
                          <ChevronRight className="w-4 h-4 text-neutral-400 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </button>
                    ))}
                  </div>
                </section>
              ))}

              <div className="pt-8 text-center">
                <button className="px-8 py-3 text-red-500 font-semibold hover:bg-red-50 rounded-full transition-all duration-300">
                  退出登录
                </button>
                <p className="mt-6 text-[10px] text-neutral-400 tracking-widest uppercase">Version 2.4.0 (Build 2023)</p>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="ai-settings"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="px-6 max-w-2xl mx-auto py-12"
          >
            <header className="mb-12">
              <div className="flex items-center gap-4 mb-8">
                <button onClick={() => setShowAISettings(false)} className="p-2 -ml-2 hover:bg-neutral-100 rounded-full transition-colors">
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <h1 className="text-lg font-bold tracking-tight">AI Settings</h1>
              </div>
              <h2 className="text-4xl font-extrabold tracking-tighter text-primary mb-2">大模型设置</h2>
              <p className="text-on-surface-variant leading-relaxed">配置您的智能引擎，选择最适合您业务场景的模型与交互风格。</p>
            </header>

            <div className="space-y-12">
              {/* Text Models */}
              <section>
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-400 mb-6 px-1">文本生成模型</h3>
                <div className="grid grid-cols-1 gap-3">
                  {TEXT_MODELS.map((model) => (
                    <button
                      key={model.id}
                      onClick={() => setSelectedTextModel(model.id)}
                      className={`w-full flex items-center gap-4 p-5 rounded-3xl border transition-all duration-300 text-left ${
                        selectedTextModel === model.id 
                          ? 'border-black bg-black text-white shadow-xl scale-[1.02]' 
                          : 'border-black/5 bg-white hover:bg-neutral-50'
                      }`}
                    >
                      <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${selectedTextModel === model.id ? 'bg-white/20' : 'bg-neutral-100'}`}>
                        <model.icon className={`w-5 h-5 ${selectedTextModel === model.id ? 'text-white' : model.color}`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-0.5">
                          <span className="font-bold">{model.name}</span>
                          {selectedTextModel === model.id && <Check className="w-4 h-4" />}
                        </div>
                        <p className={`text-xs ${selectedTextModel === model.id ? 'text-white/60' : 'text-neutral-400'}`}>{model.desc}</p>
                      </div>
                    </button>
                  ))}
                  <button className="w-full flex items-center justify-center gap-2 p-4 rounded-3xl border border-dashed border-neutral-300 text-neutral-400 hover:text-black hover:border-black transition-all text-sm font-bold">
                    <Plus className="w-4 h-4" />
                    添加自定义文本模型
                  </button>
                </div>
              </section>

              {/* Voice Models */}
              <section>
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-400 mb-6 px-1">语音对话模型</h3>
                <div className="grid grid-cols-1 gap-3">
                  {VOICE_MODELS.map((model) => (
                    <button
                      key={model.id}
                      onClick={() => setSelectedVoiceModel(model.id)}
                      className={`w-full flex items-center gap-4 p-5 rounded-3xl border transition-all duration-300 text-left ${
                        selectedVoiceModel === model.id 
                          ? 'border-black bg-black text-white shadow-xl scale-[1.02]' 
                          : 'border-black/5 bg-white hover:bg-neutral-50'
                      }`}
                    >
                      <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${selectedVoiceModel === model.id ? 'bg-white/20' : 'bg-neutral-100'}`}>
                        <model.icon className={`w-5 h-5 ${selectedVoiceModel === model.id ? 'text-white' : model.color}`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-0.5">
                          <span className="font-bold">{model.name}</span>
                          {selectedVoiceModel === model.id && <Check className="w-4 h-4" />}
                        </div>
                        <p className={`text-xs ${selectedVoiceModel === model.id ? 'text-white/60' : 'text-neutral-400'}`}>{model.desc}</p>
                      </div>
                    </button>
                  ))}
                  <button className="w-full flex items-center justify-center gap-2 p-4 rounded-3xl border border-dashed border-neutral-300 text-neutral-400 hover:text-black hover:border-black transition-all text-sm font-bold">
                    <Plus className="w-4 h-4" />
                    添加自定义语音模型
                  </button>
                </div>
              </section>

              {/* Parameters */}
              <section>
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-400 mb-6 px-1">全局参数</h3>
                <div className="bg-white rounded-3xl border border-black/5 p-8 space-y-8 shadow-sm">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <Sliders className="w-4 h-4 text-neutral-400" />
                        <span className="text-sm font-bold">Temperature (创意度)</span>
                      </div>
                      <span className="text-sm font-black font-mono">{temperature.toFixed(1)}</span>
                    </div>
                    <input 
                      type="range" 
                      min="0" 
                      max="1" 
                      step="0.1" 
                      value={temperature}
                      onChange={(e) => setTemperature(parseFloat(e.target.value))}
                      className="w-full h-1.5 bg-neutral-100 rounded-lg appearance-none cursor-pointer accent-black"
                    />
                    <div className="flex justify-between mt-2">
                      <span className="text-[10px] font-bold text-neutral-300 uppercase">精确</span>
                      <span className="text-[10px] font-bold text-neutral-300 uppercase">平衡</span>
                      <span className="text-[10px] font-bold text-neutral-300 uppercase">创意</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-black/5">
                    <div className="flex items-center gap-2 mb-4">
                      <MessageSquare className="w-4 h-4 text-neutral-400" />
                      <span className="text-sm font-bold">系统角色 (System Persona)</span>
                    </div>
                    <textarea 
                      placeholder="例如：你是一位资深的销售专家，擅长撰写高转化率的邮件..."
                      className="w-full h-32 bg-neutral-50 rounded-2xl p-4 text-sm border border-black/5 outline-none focus:bg-white focus:ring-2 focus:ring-black/5 transition-all resize-none"
                    />
                  </div>
                </div>
              </section>

              {/* Custom Models */}
              <section>
                <div className="flex items-center justify-between mb-6 px-1">
                  <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-400">自定义模型</h3>
                  <button className="text-xs font-bold text-blue-600 hover:text-blue-700 transition-colors flex items-center gap-1">
                    <Plus className="w-3 h-3" />
                    添加新模型
                  </button>
                </div>
                <div className="bg-white rounded-3xl border border-black/5 p-6 shadow-sm">
                  <p className="text-sm text-neutral-400 text-center py-4 italic">暂未添加自定义模型。您可以添加兼容 OpenAI 接口的第三方模型。</p>
                </div>
              </section>

              <div className="pt-4">
                <button 
                  onClick={() => setShowAISettings(false)}
                  className="w-full py-4 bg-black text-white rounded-full font-bold shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  保存并应用
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
