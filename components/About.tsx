'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import StatCard from '@/components/ui/StatCard';
import { ABOUT_PARAGRAPHS, INTERESTS, LANGUAGES, STATS } from '@/lib/constants';

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="about" className="border-t border-[#21262d]">
      <div className="max-w-[1100px] mx-auto px-10 py-20 max-md:px-5">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-[12px] tracking-[0.14em] text-[#39d353] uppercase mb-8"
        >
          <span className="opacity-50">// </span>about_me
        </motion.div>

        <div className="grid grid-cols-2 gap-12 items-start max-md:grid-cols-1">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {ABOUT_PARAGRAPHS.map((p, i) => (
              <p
                key={i}
                className="text-[#7d8590] text-[15px] leading-[1.8] mb-4"
                dangerouslySetInnerHTML={{
                  __html: p.text.replace(/<hl>/g, '<span class="text-[#39d353] font-medium">').replace(/<\/hl>/g, '</span>'),
                }}
              />
            ))}

            {/* Code block */}
            <div className="mt-5 p-4 bg-[#0d1117] border-l-2 border-[#39d353] rounded-r text-[14px] leading-[1.9]">
              <span className="text-[#79c0ff]">const</span>{' '}
              <span className="text-[#c084fc]">interests</span> = [{'\n'}
              {INTERESTS.map((item, i) => (
                <span key={i}>
                  {'  '}<span className="text-[#c084fc]">&quot;{item}&quot;</span>
                  {i < INTERESTS.length - 1 && ','}{'\n'}
                </span>
              ))}
              ];
            </div>

            {/* Language pills */}
            <div className="flex gap-2 flex-wrap mt-5">
              {LANGUAGES.map((l) => (
                <span key={l.lang} className="text-[12px] px-3 py-1 border border-[#30363d] rounded-[3px] text-[#7d8590]">
                  {l.lang} — {l.level}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-4">
            {STATS.map((stat, i) => (
              <StatCard key={stat.label} stat={stat} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
