'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import type { Certification } from '@/lib/types';

export default function CertCard({ cert, index }: { cert: Certification; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-[#0d1117] border border-[#21262d] rounded-md p-[1.2rem] hover:border-[#1a5c2a] transition-colors"
    >
      <div className="text-[15px] font-bold text-[#79c0ff] mb-1 leading-snug">{cert.name}</div>
      <div className="text-[12px] text-[#7d8590] mb-2.5">{cert.issuer}</div>
      <div className="flex items-center gap-1.5 text-[12px] text-[#7d8590]">
        <span
          className="w-2 h-2 rounded-full flex-shrink-0"
          style={{ backgroundColor: cert.dotColor }}
        />
        {cert.domain}
      </div>
    </motion.div>
  );
}
