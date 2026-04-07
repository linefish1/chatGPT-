import React from 'react';
import { motion } from 'motion/react';
import { Image, Lightbulb, FileText, Code2, MoreHorizontal } from 'lucide-react';

const QUICK_ACTIONS = [
  { icon: Image, label: '创建图片', color: 'text-emerald-500', bgColor: 'bg-emerald-50' },
  { icon: Lightbulb, label: '制定计划', color: 'text-amber-500', bgColor: 'bg-amber-50' },
  { icon: FileText, label: '总结文本', color: 'text-orange-500', bgColor: 'bg-orange-50' },
  { icon: Code2, label: '代码', color: 'text-blue-500', bgColor: 'bg-blue-50' },
  { icon: MoreHorizontal, label: '更多', color: 'text-neutral-400', bgColor: 'bg-neutral-50' },
];

export default function Home() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-[calc(100vh-12rem)] flex flex-col items-center justify-center px-6"
    >
      {/* Central Greeting */}
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-3xl font-bold tracking-tight text-black mb-12 text-center"
      >
        有什么可以帮忙的？
      </motion.h2>

      {/* Quick Actions Grid */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="flex flex-wrap justify-center gap-3 max-w-lg"
      >
        {QUICK_ACTIONS.map((action, index) => (
          <button
            key={index}
            className="flex items-center gap-2 px-4 py-2.5 bg-white border border-black/5 rounded-2xl shadow-sm hover:bg-neutral-50 transition-all active:scale-95 group"
          >
            <action.icon className={`w-5 h-5 ${action.color} transition-transform group-hover:scale-110`} />
            <span className="text-sm font-medium text-neutral-600">{action.label}</span>
          </button>
        ))}
      </motion.div>
    </motion.div>
  );
}
