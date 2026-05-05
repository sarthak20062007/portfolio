'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import TerminalWindow from '@/components/ui/TerminalWindow';
import { SITE, ROLES, HERO_JSON_LINES, BADGE_TAGS } from '@/lib/constants';

const ParticleField = dynamic(() => import('@/components/ui/ParticleField'), { ssr: false });

type Phase = 'cmd1' | 'name' | 'cmd2' | 'json' | 'done';

export default function Hero() {
  const [phase, setPhase] = useState<Phase>('cmd1');
  const [cmd1Text, setCmd1Text] = useState('');
  const [cmd2Text, setCmd2Text] = useState('');
  const [showName, setShowName] = useState(false);
  const [showJson, setShowJson] = useState(false);
  const [showDone, setShowDone] = useState(false);
  const [showBadges, setShowBadges] = useState(false);
  const [roleText, setRoleText] = useState('');
  const roleRef = useRef({ idx: 0, charIdx: 0, deleting: false });

  const typeText = useCallback((text: string, setter: (v: string) => void, speed: number, cb: () => void) => {
    let i = 0;
    const iv = setInterval(() => {
      i++;
      setter(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(iv);
        cb();
      }
    }, speed);
    return iv;
  }, []);

  // Boot sequence
  useEffect(() => {
    const t1 = setTimeout(() => {
      typeText('whoami --verbose', setCmd1Text, 55, () => {
        setTimeout(() => {
          setShowName(true);
          setPhase('cmd2');
          setTimeout(() => {
            typeText('cat profile.json', setCmd2Text, 55, () => {
              setTimeout(() => {
                setShowJson(true);
                setTimeout(() => {
                  setShowDone(true);
                  setShowBadges(true);
                }, 300);
              }, 350);
            });
          }, 800);
        }, 350);
      });
    }, 600);
    return () => clearTimeout(t1);
  }, [typeText]);

  // Role cycling
  useEffect(() => {
    if (!showName) return;
    const r = roleRef.current;
    let timeout: ReturnType<typeof setTimeout>;
    function tick() {
      const role = ROLES[r.idx];
      if (!r.deleting) {
        r.charIdx++;
        setRoleText(role.slice(0, r.charIdx));
        if (r.charIdx >= role.length) {
          r.deleting = true;
          timeout = setTimeout(tick, 1800);
          return;
        }
        timeout = setTimeout(tick, 70);
      } else {
        r.charIdx--;
        setRoleText(role.slice(0, r.charIdx));
        if (r.charIdx <= 0) {
          r.deleting = false;
          r.idx = (r.idx + 1) % ROLES.length;
          timeout = setTimeout(tick, 400);
          return;
        }
        timeout = setTimeout(tick, 35);
      }
    }
    tick();
    return () => clearTimeout(timeout);
  }, [showName]);

  return (
    <section id="hero" className="min-h-screen flex items-center pt-[54px] relative">
      <ParticleField />
      <div className="max-w-[1100px] mx-auto px-10 py-16 w-full relative z-10 max-md:px-5">
        <TerminalWindow title="sarthak@portfolio: ~ — bash — 120×40">
          <div className="min-h-[300px]">
            {/* Command 1 */}
            <div className="mb-1 whitespace-pre-wrap break-words">
              <span className="text-[#39d353]">sarthak@portfolio:~$ </span>
              <span className="text-[#e6edf3]">{cmd1Text}</span>
              {phase === 'cmd1' && <span className="inline-block w-2 h-[15px] bg-[#39d353] align-text-bottom blink" />}
            </div>

            {/* Name + Role */}
            {showName && (
              <>
                <div className="my-2">
                  <span
                    className="text-[clamp(2rem,4.5vw,3.6rem)] font-bold text-[#39d353] leading-tight tracking-tight my-1 green-glow-text relative inline-block glitch"
                    data-text={SITE.name}
                  >
                    {SITE.name}
                  </span>
                </div>
                <div className="text-[#58d4e8] text-[1rem] font-light min-h-[1.5em]">
                  {roleText}
                  <motion.span
                    className="inline-block w-0.5 h-[1.1em] bg-[#58d4e8] align-text-bottom ml-px"
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 1, repeat: Infinity, times: [0, 0.5, 1] }}
                  />
                </div>
              </>
            )}

            {/* Command 2 */}
            {phase !== 'cmd1' && (
              <div className="mb-1 whitespace-pre-wrap break-words">
                <span className="text-[#39d353]">sarthak@portfolio:~$ </span>
                <span className="text-[#e6edf3]">{cmd2Text}</span>
              </div>
            )}

            {/* JSON */}
            {showJson && (
              <pre className="text-[0.78rem] leading-relaxed my-1">
                <span className="text-[#e6edf3]">{'{'}</span>{'\n'}
                {HERO_JSON_LINES.map((line, i) => {
                  const keyMatch = line.match(/"([^"]+)":/);
                  const key = keyMatch ? keyMatch[1] : '';
                  const rest = line.replace(`"${key}":`, '').trim();
                  return (
                    <span key={i}>
                      {'  '}<span className="text-[#79c0ff]">&quot;{key}&quot;</span>: {renderJsonValue(rest)}{'\n'}
                    </span>
                  );
                })}
                <span className="text-[#e6edf3]">{'}'}</span>
              </pre>
            )}

            {/* Done cursor */}
            {showDone && (
              <div className="mt-2">
                <span className="text-[#39d353]">sarthak@portfolio:~$ </span>
                <motion.span
                  className="inline-block w-2 h-[15px] bg-[#39d353] align-text-bottom"
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 1, repeat: Infinity, times: [0, 0.5, 1] }}
                />
              </div>
            )}
          </div>
        </TerminalWindow>

        {/* Badges */}
        <motion.div
          className="flex gap-2 flex-wrap mt-3 px-4 md:px-8"
          initial={{ opacity: 0 }}
          animate={showBadges ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
        >
          <span className="text-[12px] px-[10px] py-[3px] border border-[#1a5c2a] rounded-[3px] text-[#39d353] bg-[rgba(57,211,83,0.10)] inline-flex items-center gap-1">
            <span className="w-[5px] h-[5px] rounded-full bg-[#39d353]" />
            Open to Internship
          </span>
          {BADGE_TAGS.map((tag) => (
            <span key={tag} className="text-[12px] px-[10px] py-[3px] border border-[#30363d] rounded-[3px] text-[#7d8590]">
              {tag}
            </span>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div
          className="mt-7 flex gap-4 flex-wrap px-4 md:px-8 pb-4"
          initial={{ opacity: 0 }}
          animate={showBadges ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <a href="#projects" className="inline-flex items-center gap-1.5 px-[22px] py-[10px] font-mono text-[15px] font-medium rounded bg-[#39d353] text-[#020904] hover:bg-[#5ef07a] hover:shadow-[0_0_20px_rgba(57,211,83,0.35)] hover:-translate-y-px transition-all">
            ▶ view_projects()
          </a>
          <a href="#contact" className="inline-flex items-center gap-1.5 px-[22px] py-[10px] font-mono text-[15px] font-medium rounded bg-transparent text-[#39d353] border border-[#1a5c2a] hover:bg-[rgba(57,211,83,0.10)] hover:border-[#39d353] hover:-translate-y-px transition-all">
            $ contact --me
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function renderJsonValue(val: string): React.ReactNode {
  const trimmed = val.replace(/,$/, '');
  const hasComma = val.endsWith(',');

  if (trimmed.startsWith('[')) {
    // Array value
    const inner = trimmed.slice(1, -1);
    const items = inner.split(',').map((s) => s.trim());
    return (
      <>
        {'['}
        {items.map((item, i) => (
          <span key={i}>
            <span className="text-[#c084fc]">{item}</span>
            {i < items.length - 1 && ', '}
          </span>
        ))}
        {']'}
        {hasComma && ','}
      </>
    );
  }

  if (trimmed.startsWith('"')) {
    return <><span className="text-[#c084fc]">{trimmed}</span>{hasComma && ','}</>;
  }

  if (trimmed === 'true' || trimmed === 'false') {
    return <><span className="text-[#f05a5a]">{trimmed}</span>{hasComma && ','}</>;
  }

  if (!isNaN(Number(trimmed))) {
    return <><span className="text-[#f05a5a]">{trimmed}</span>{hasComma && ','}</>;
  }

  return <><span className="text-[#7d8590] italic">{trimmed}</span>{hasComma && ','}</>;
}
