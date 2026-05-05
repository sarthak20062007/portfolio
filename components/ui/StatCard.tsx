'use client';

import { useRef } from 'react';
import { motion, useInView, useMotionValue, animate } from 'framer-motion';
import { useEffect } from 'react';
import type { Stat } from '@/lib/types';

export default function StatCard({ stat, index }: { stat: Stat; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  const count = useMotionValue(0);
  const displayRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (inView) {
      const controls = animate(count, stat.value, {
        duration: 1.2,
        ease: 'easeOut',
        onUpdate: (v) => {
          if (displayRef.current) {
            displayRef.current.textContent = Math.round(v) + stat.suffix;
          }
        },
      });
      return () => controls.stop();
    }
  }, [inView, count, stat.value, stat.suffix]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-[#0d1117] border border-[#21262d] rounded-md p-[1.4rem] relative overflow-hidden transition-all hover:border-[#1a5c2a] hover:shadow-[0_0_20px_rgba(57,211,83,0.06)] stat-top-line cursor-default"
    >
      <span ref={displayRef} className="text-[2.2rem] font-bold text-[#39d353] leading-none green-glow-text">
        0
      </span>
      <div className="text-[12px] text-[#7d8590] mt-1 tracking-wider">{stat.label}</div>
    </motion.div>
  );
}
