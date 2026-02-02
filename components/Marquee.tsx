import React from 'react';
import { motion, useScroll, useVelocity, useTransform, useSpring } from 'framer-motion';

const technologies = [
  "MIDJOURNEY", "STABLE_DIFFUSION", "CHAT_GPT_4", "RUNWAY_ML", "PIKA", "CLAUDE_OPUS", "LLAMA_3"
];

const Marquee: React.FC = () => {
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const skewVelocity = useTransform(scrollVelocity, [-1000, 1000], [2, -2]); 
  const skew = useSpring(skewVelocity, { stiffness: 100, damping: 30 });

  return (
    <motion.div style={{ skewY: skew }} className="relative py-24 bg-black overflow-hidden z-20">
      <div className="absolute inset-0 flex items-center justify-center transform -rotate-2 bg-toxic scale-110 border-y-4 border-black">
        <div className="animate-marquee whitespace-nowrap flex gap-8 items-center py-4 bg-toxic w-full">
          {[...technologies, ...technologies, ...technologies, ...technologies].map((tech, idx) => (
            <span 
              key={idx} 
              className="text-6xl md:text-8xl font-display font-black text-black uppercase tracking-tighter"
            >
              {tech} <span className="text-white stroke-black" style={{ WebkitTextStroke: '2px black' }}>///</span>
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Marquee;