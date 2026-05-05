'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import type { TimelineEntry } from '@/lib/types';

export default function TimelineItem({
  entry,
  index,
}: {
  entry: TimelineEntry;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="relative mb-10 last:mb-0"
    >
      {/* Dot */}
      <div
        className={`absolute left-[-2rem] top-[0.3rem] -translate-x-1/2 w-[10px] h-[10px] rounded-full bg-[#0a0c0f] border-2 ${
          entry.active ? 'border-[#39d353] shadow-[0_0_8px_rgba(57,211,83,0.4)]' : 'border-[#30363d]'
        }`}
      />
      <div className="text-[12px] text-[#7d8590] tracking-wider mb-1">{entry.period}</div>
      <div className="text-[16px] font-bold text-[#e6edf3] mb-[3px]">{entry.role}</div>
      <div className="text-[14px] text-[#58d4e8] mb-2">{entry.company}</div>

      {entry.details?.map((d, i) => (
        <div key={i} className="text-[14px] text-[#7d8590] mb-[3px]" dangerouslySetInnerHTML={{
          __html: d.replace(
            /(\d+\.?\d*%)/g,
            '<span class="text-[#39d353] font-bold">$1</span>'
          ),
        }} />
      ))}

      {entry.bullets && (
        <ul className="mt-2 list-none">
          {entry.bullets.map((b, i) => (
            <li key={i} className="relative pl-[14px] text-[14px] text-[#7d8590] mb-1.5 leading-[1.7] bullet-item">
              {b}
            </li>
          ))}
        </ul>
      )}
    </motion.div>
  );
}
