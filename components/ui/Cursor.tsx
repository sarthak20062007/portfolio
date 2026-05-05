'use client';

import { useEffect, useRef } from 'react';
import { useMotionValue, useSpring, motion } from 'framer-motion';

export default function CursorWrapper() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const ringX = useSpring(0, { stiffness: 120, damping: 20 });
  const ringY = useSpring(0, { stiffness: 120, damping: 20 });
  const ringRef = useRef<HTMLDivElement>(null);
  const isHover = useMotionValue(0);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      ringX.set(e.clientX);
      ringY.set(e.clientY);
    };
    window.addEventListener('mousemove', move);

    const hoverEls = document.querySelectorAll('a, button, input, textarea, [data-hover]');
    const enter = () => {
      if (ringRef.current) {
        ringRef.current.style.width = '30px';
        ringRef.current.style.height = '30px';
        ringRef.current.style.borderColor = '#58d4e8';
      }
    };
    const leave = () => {
      if (ringRef.current) {
        ringRef.current.style.width = '18px';
        ringRef.current.style.height = '18px';
        ringRef.current.style.borderColor = '#39d353';
      }
    };
    hoverEls.forEach((el) => {
      el.addEventListener('mouseenter', enter);
      el.addEventListener('mouseleave', leave);
    });

    return () => {
      window.removeEventListener('mousemove', move);
      hoverEls.forEach((el) => {
        el.removeEventListener('mouseenter', enter);
        el.removeEventListener('mouseleave', leave);
      });
    };
  }, [mouseX, mouseY, ringX, ringY, isHover]);

  return (
    <>
      <motion.div
        ref={ringRef}
        className="fixed pointer-events-none z-[9999] rounded-full hidden md:block"
        style={{
          x: ringX,
          y: ringY,
          width: 18,
          height: 18,
          border: '1.5px solid #39d353',
          translateX: '-50%',
          translateY: '-50%',
          transition: 'width 0.25s, height 0.25s, border-color 0.25s',
        }}
      />
      <motion.div
        className="fixed pointer-events-none z-[9999] w-1 h-1 rounded-full hidden md:block"
        style={{
          x: mouseX,
          y: mouseY,
          backgroundColor: '#39d353',
          translateX: '-50%',
          translateY: '-50%',
        }}
      />
    </>
  );
}
