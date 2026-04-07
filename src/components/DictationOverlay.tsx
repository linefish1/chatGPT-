import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowUp } from 'lucide-react';

interface DictationOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onSend: () => void;
  transcript: string;
}

export default function DictationOverlay({ isOpen, onClose, onSend, transcript }: DictationOverlayProps) {
  const [dots, setDots] = useState<number[]>(new Array(30).fill(0));

  useEffect(() => {
    if (isOpen) {
      const interval = setInterval(() => {
        setDots(prev => prev.map(() => Math.random() * 100));
      }, 100);
      return () => clearInterval(interval);
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center px-4 pb-24 pointer-events-none">
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="w-full max-w-md bg-white rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.1)] p-6 pointer-events-auto border border-black/5"
          >
            <div className="flex flex-col items-center gap-8">
              <button className="text-sm font-bold text-neutral-800 hover:text-black transition-colors">
                查看文本
              </button>

              <div className="w-full flex items-center justify-between gap-4">
                <button 
                  onClick={onClose}
                  className="w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center hover:bg-neutral-200 transition-colors"
                >
                  <X className="w-5 h-5 text-neutral-600" />
                </button>

                <div className="flex-1 flex items-center justify-center gap-1 h-8">
                  {dots.map((height, i) => (
                    <motion.div
                      key={i}
                      animate={{ height: `${Math.max(4, height / 4)}px` }}
                      className="w-1 bg-neutral-300 rounded-full"
                    />
                  ))}
                </div>

                <button 
                  onClick={onSend}
                  className="w-10 h-10 rounded-full bg-black flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-md"
                >
                  <ArrowUp className="w-5 h-5 text-white" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
