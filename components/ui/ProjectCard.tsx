'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import type { Project } from '@/lib/types';

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      whileHover={{ y: -4, borderColor: '#1a5c2a', boxShadow: '0 12px 40px rgba(0,0,0,0.5), 0 0 30px rgba(57,211,83,0.07)' }}
      className="bg-[#0d1117] border border-[#21262d] rounded-lg p-[1.6rem] relative overflow-hidden transition-all shimmer cursor-pointer"
    >
      <div className="text-[12px] text-[#3d4450] mb-3">{project.num} / {project.label}</div>
      <h3 className="text-[17px] font-bold text-[#e6edf3] mb-2">{project.title}</h3>
      <p className="text-[14px] text-[#7d8590] leading-[1.7] mb-5">{project.description}</p>
      <div className="flex gap-1.5 flex-wrap mb-5">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="text-[11px] px-2 py-[2px] bg-[#111820] border border-[#21262d] rounded-[3px] text-[#58d4e8]"
          >
            {tag}
          </span>
        ))}
      </div>
      <div className="flex gap-4">
        <a href={project.liveUrl} className="text-[12px] text-[#39d353] no-underline tracking-wider flex items-center gap-1 hover:text-[#7ef0a0] transition-colors">
          ⬡ live demo
        </a>
        <a href={project.sourceUrl} className="text-[12px] text-[#39d353] no-underline tracking-wider flex items-center gap-1 hover:text-[#7ef0a0] transition-colors">
          ⊕ source code
        </a>
      </div>
    </motion.div>
  );
}
