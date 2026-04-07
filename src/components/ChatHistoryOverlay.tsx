import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, MessageSquare, Search, Trash2, MoreVertical, Clock } from 'lucide-react';
import { cn } from '../lib/utils';

interface ChatHistoryOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const MOCK_HISTORY = [
  {
    id: '1',
    title: '如何提高销售转化率',
    date: '今天',
    preview: '关于提高销售转化率的几点建议：1. 深入了解客户需求...'
  },
  {
    id: '2',
    title: '邮件营销模板设计',
    date: '今天',
    preview: '这里有几个高转化率的邮件模板供你参考...'
  },
  {
    id: '3',
    title: 'CRM 系统集成方案',
    date: '昨天',
    preview: '集成 CRM 系统可以显著提升团队协作效率...'
  },
  {
    id: '4',
    title: '周报自动生成脚本',
    date: '昨天',
    preview: '使用 Python 编写的自动生成周报的脚本说明...'
  },
  {
    id: '5',
    title: '客户流失率分析报告',
    date: '过去 7 天',
    preview: '基于上个季度数据的客户流失率深度分析...'
  },
  {
    id: '6',
    title: '新产品发布会策划',
    date: '过去 7 天',
    preview: '关于下个月新产品发布会的初步策划方案...'
  }
];

export default function ChatHistoryOverlay({ isOpen, onClose }: ChatHistoryOverlayProps) {
  const [searchQuery, setSearchQuery] = React.useState('');

  const filteredHistory = MOCK_HISTORY.filter(item => 
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.preview.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const groupedHistory = filteredHistory.reduce((acc, item) => {
    if (!acc[item.date]) {
      acc[item.date] = [];
    }
    acc[item.date].push(item);
    return acc;
  }, {} as Record<string, typeof MOCK_HISTORY>);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-black/20 backdrop-blur-sm"
          />

          {/* Side Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 z-[70] w-full max-w-md bg-white shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-black/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-neutral-100 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-neutral-800" />
                </div>
                <div>
                  <h2 className="text-lg font-bold">聊天历史</h2>
                  <p className="text-xs text-neutral-400">查看您过去的所有对话</p>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="w-10 h-10 rounded-full hover:bg-neutral-100 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5 text-neutral-400" />
              </button>
            </div>

            {/* Search */}
            <div className="p-6 border-b border-black/5">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                <input
                  type="text"
                  placeholder="搜索历史记录..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-12 pl-11 pr-4 bg-neutral-50 rounded-2xl border border-black/5 outline-none focus:bg-white focus:ring-2 focus:ring-black/5 transition-all text-sm"
                />
              </div>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              {Object.entries(groupedHistory).length > 0 ? (
                Object.entries(groupedHistory).map(([date, items]) => (
                  <div key={date}>
                    <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400 mb-4 px-2">
                      {date}
                    </h3>
                    <div className="space-y-2">
                      {items.map((item) => (
                        <button
                          key={item.id}
                          className="w-full group p-4 rounded-2xl border border-transparent hover:border-black/5 hover:bg-neutral-50 transition-all text-left relative overflow-hidden"
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1 min-w-0">
                              <h4 className="font-bold text-neutral-800 mb-1 truncate group-hover:text-black transition-colors">
                                {item.title}
                              </h4>
                              <p className="text-xs text-neutral-400 line-clamp-1">
                                {item.preview}
                              </p>
                            </div>
                            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                              <button className="p-1.5 hover:bg-neutral-200 rounded-lg transition-colors">
                                <Trash2 className="w-4 h-4 text-neutral-400 hover:text-red-500" />
                              </button>
                              <button className="p-1.5 hover:bg-neutral-200 rounded-lg transition-colors">
                                <MoreVertical className="w-4 h-4 text-neutral-400" />
                              </button>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                ))
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center p-12">
                  <div className="w-16 h-16 rounded-3xl bg-neutral-50 flex items-center justify-center mb-4">
                    <Search className="w-8 h-8 text-neutral-200" />
                  </div>
                  <h4 className="font-bold text-neutral-800 mb-2">未找到相关记录</h4>
                  <p className="text-sm text-neutral-400">尝试更换搜索关键词或开始新的对话</p>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-black/5">
              <button className="w-full py-4 bg-black text-white rounded-full font-bold shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2">
                <MessageSquare className="w-5 h-5" />
                开始新对话
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
