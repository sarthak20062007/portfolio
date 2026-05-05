'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ACHIEVEMENT } from '@/lib/constants';

export default function Achievements() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="achievements" className="border-t border-[#21262d]">
      <div className="max-w-[1100px] mx-auto px-10 py-20 max-md:px-5">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-[12px] tracking-[0.14em] text-[#39d353] uppercase mb-8"
        >
          <span className="opacity-50">// </span>achievements
        </motion.div>

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="bg-[#0d1117] border border-[#21262d] border-l-2 border-l-[#39d353] rounded-r-lg p-[1.8rem]"
        >
          <div className="text-[16px] font-bold text-[#39d353] mb-3 before:content-['>_'] before:text-[#1a5c2a]">
            {' '}{ACHIEVEMENT.header}
          </div>
          <p className="text-[14px] text-[#7d8590] leading-[1.9] mb-5">{ACHIEVEMENT.description}</p>
          <div className="flex gap-1.5 flex-wrap">
            {ACHIEVEMENT.tags.map((tag) => (
              <span
                key={tag}
                className="text-[11px] px-2 py-[2px] bg-[#111820] border border-[#21262d] rounded-[3px] text-[#58d4e8]"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
