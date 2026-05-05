'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import type { SkillGroup as SkillGroupType } from '@/lib/types';

export default function SkillGroup({ group, index }: { group: SkillGroupType; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      className="bg-[#0d1117] border border-[#21262d] rounded-lg p-[1.4rem] hover:border-[#30363d] transition-colors"
    >
      <div className="text-[12px] text-[#39d353] tracking-widest mb-5 flex items-center gap-2 uppercase">
        <span className="text-[#1a5c2a]">&gt;</span>
        {group.title}
      </div>
      {group.skills.map((skill, i) => (
        <div key={skill.name} className="mb-4 last:mb-0">
          <div className="flex justify-between mb-[5px]">
            <span className="text-[14px] text-[#e6edf3]">{skill.name}</span>
            <span className="text-[12px] text-[#39d353]">{skill.pct}%</span>
          </div>
          <div className="h-[3px] bg-[#21262d] rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-[#39d353] rounded-full shadow-[0_0_6px_rgba(57,211,83,0.5)]"
              initial={{ width: 0 }}
              animate={inView ? { width: `${skill.pct}%` } : { width: 0 }}
              transition={{ duration: 1.2, delay: i * 0.1, ease: 'easeOut' }}
            />
          </div>
        </div>
      ))}
    </motion.div>
  );
}
