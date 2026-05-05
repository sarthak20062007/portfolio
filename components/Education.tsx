'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import TimelineItem from '@/components/ui/TimelineItem';
import { EDUCATION } from '@/lib/constants';

export default function Education() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="education" className="border-t border-[#21262d]">
      <div className="max-w-[1100px] mx-auto px-10 py-20 max-md:px-5">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-[12px] tracking-[0.14em] text-[#39d353] uppercase mb-8"
        >
          <span className="opacity-50">// </span>education
        </motion.div>

        <div className="relative pl-8 timeline-line">
          {/* Vertical line via timeline-line utility */}
          {EDUCATION.map((entry, i) => (
            <TimelineItem key={i} entry={entry} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
