'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { NAV_LINKS, SITE } from '@/lib/constants';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -54, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 h-[54px] bg-[rgba(10,12,15,0.92)] backdrop-blur-md border-b border-[#21262d] flex items-center justify-between px-10 max-md:px-4"
    >
      <div className="text-[15px] font-bold tracking-wider">
        <span className="text-[#7d8590]">~/</span>
        <span className="text-[#39d353]">{SITE.shortName}</span>
        <span className="text-[#7d8590]">.sh</span>
      </div>

      {/* Mobile toggle */}
      <button
        onClick={() => setOpen(!open)}
        className="flex flex-col gap-1 md:hidden bg-transparent border-none p-1"
        aria-label="Toggle menu"
      >
        <span className="block w-[18px] h-0.5 bg-[#39d353] rounded-sm" />
        <span className="block w-[18px] h-0.5 bg-[#39d353] rounded-sm" />
        <span className="block w-[18px] h-0.5 bg-[#39d353] rounded-sm" />
      </button>

      {/* Desktop nav links */}
      <div className="hidden md:flex gap-8">
        {NAV_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="text-[#7d8590] no-underline text-[13px] tracking-widest hover:text-[#39d353] transition-colors"
          >
            <span className="text-[#1a5c2a]">./</span>
            {link.label}
          </a>
        ))}
      </div>

      {/* Mobile nav */}
      {open && (
        <div className="absolute top-[54px] left-0 right-0 bg-[rgba(10,12,15,0.97)] backdrop-blur-md flex flex-col p-4 border-b border-[#21262d] md:hidden">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-[#7d8590] no-underline text-[13px] tracking-widest hover:text-[#39d353] transition-colors py-2"
            >
              <span className="text-[#1a5c2a]">./</span>
              {link.label}
            </a>
          ))}
        </div>
      )}

      <div className="flex items-center gap-2 text-[12px] text-[#7d8590]">
        <motion.div
          className="w-[7px] h-[7px] rounded-full bg-[#39d353] pulse-dot"
          animate={{ boxShadow: ['0 0 0 0 rgba(57,211,83,0.5)', '0 0 0 6px rgba(57,211,83,0)', '0 0 0 0 rgba(57,211,83,0.5)'] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <span className="hidden sm:inline">{SITE.status}</span>
      </div>
    </motion.nav>
  );
}
