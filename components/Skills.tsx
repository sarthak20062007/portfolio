'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import SkillGroup from '@/components/ui/SkillGroup';
import { SKILL_GROUPS } from '@/lib/constants';

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="skills" className="border-t border-[#21262d]">
      <div className="max-w-[1100px] mx-auto px-10 py-20 max-md:px-5">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-[12px] tracking-[0.14em] text-[#39d353] uppercase mb-8"
        >
          <span className="opacity-50">// </span>skills_&amp;_stack
        </motion.div>

        <div className="grid grid-cols-3 gap-6 max-md:grid-cols-1">
          {SKILL_GROUPS.map((group, i) => (
            <SkillGroup key={group.title} group={group} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
