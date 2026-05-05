'use client';

import { motion } from 'framer-motion';

interface TerminalWindowProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

export default function TerminalWindow({ title, children, className = '' }: TerminalWindowProps) {
  return (
    <div
      className={`bg-[#0d1117] border border-[#30363d] rounded-[10px] overflow-hidden terminal-glow ${className}`}
    >
      <div className="bg-[#111820] px-4 py-3 border-b border-[#21262d] flex items-center gap-2">
        <span className="w-2.5 h-2.5 rounded-full bg-[#f05a5a]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#f0c040]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#39d353]" />
        <span className="ml-2 text-[12px] text-[#7d8590]">{title}</span>
      </div>
      <div className="p-10 min-h-[300px] font-mono max-md:p-5">{children}</div>
    </div>
  );
}
