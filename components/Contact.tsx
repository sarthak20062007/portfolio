'use client';

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import TerminalWindow from '@/components/ui/TerminalWindow';
import { SOCIAL_LINKS } from '@/lib/constants';

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [btnState, setBtnState] = useState<'idle' | 'sending' | 'sent'>('idle');

  const handleSend = () => {
    setBtnState('sending');
    setTimeout(() => {
      setBtnState('sent');
      setTimeout(() => setBtnState('idle'), 2500);
    }, 1200);
  };

  const btnText = { idle: '▶ send_message()', sending: '▶ sending...', sent: '✓ message_sent()' };

  return (
    <section id="contact" className="border-t border-[#21262d]">
      <div className="max-w-[1100px] mx-auto px-10 py-20 max-md:px-5">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-[12px] tracking-[0.14em] text-[#39d353] uppercase mb-8"
        >
          <span className="opacity-50">// </span>get_in_touch
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="max-w-[600px] mx-auto"
        >
          <TerminalWindow title="send_message.sh">
            <div className="text-[#7d8590] italic text-[14px] mb-6">
              // open to internship opportunities — I reply within 24h
            </div>

            {['name', 'mail', 'msg'].map((field) => (
              <div
                key={field}
                className="flex items-center gap-2.5 border border-[#21262d] rounded px-3.5 py-2.5 mb-4 bg-[#0a0c0f] focus-within:border-[#1a5c2a] transition-colors"
              >
                <span className="text-[#39d353] text-[15px] flex-shrink-0 min-w-[52px]">
                  {field} $
                </span>
                {field === 'msg' ? (
                  <textarea
                    className="flex-1 bg-transparent border-none outline-none text-[#e6edf3] font-mono text-[15px] placeholder:text-[#3d4450] w-full resize-none min-h-[70px]"
                    placeholder="what's on your mind?"
                  />
                ) : (
                  <input
                    type={field === 'mail' ? 'email' : 'text'}
                    className="flex-1 bg-transparent border-none outline-none text-[#e6edf3] font-mono text-[15px] placeholder:text-[#3d4450] w-full"
                    placeholder={field === 'name' ? 'your name' : 'you@example.com'}
                  />
                )}
              </div>
            ))}

            <motion.button
              onClick={handleSend}
              disabled={btnState !== 'idle'}
              className={`bg-[#39d353] text-[#020904] font-bold px-[22px] py-2.5 rounded border-none cursor-pointer font-mono mt-4 hover:bg-[#5ef07a] transition-colors w-full text-[15px] ${
                btnState === 'sent' ? 'bg-[#58d4e8]' : ''
              }`}
              whileTap={{ scale: 0.98 }}
            >
              {btnText[btnState]}
            </motion.button>
          </TerminalWindow>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex gap-2.5 flex-wrap justify-center mt-6"
        >
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
              className="flex items-center gap-2 text-[14px] text-[#7d8590] no-underline px-3.5 py-2 border border-[#21262d] rounded transition-all hover:text-[#39d353] hover:border-[#1a5c2a] hover:bg-[rgba(57,211,83,0.10)]"
            >
              <span className="text-[#39d353]">{link.icon}</span> {link.label}
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
