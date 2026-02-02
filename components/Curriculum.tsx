import React from 'react';
import { motion, useScroll, useVelocity, useTransform, useSpring } from 'framer-motion';

const curriculum = [
  { week: "01", title: "The Awakening", desc: "Понимание архитектуры LLM. Токенизация. Взлом 'черного ящика'." },
  { week: "02", title: "Prompt Hacking", desc: "Продвинутые паттерны. Джейлбрейки. Оптимизация контекстного окна." },
  { week: "03", title: "Visual Synthesis", desc: "Пайплайны Stable Diffusion. ControlNet. AnimateDiff." },
  { week: "04", title: "Agent Swarms", desc: "Создание автономных агентов. Управление памятью. Использование инструментов." },
];

const Curriculum: React.FC = () => {
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const skewVelocity = useTransform(scrollVelocity, [-1000, 1000], [2, -2]); 
  const skew = useSpring(skewVelocity, { stiffness: 100, damping: 30 });

  return (
    <section className="py-32 bg-black text-white">
      <motion.div style={{ skewY: skew }} className="container mx-auto px-4 flex flex-col md:flex-row gap-16">
        <div className="md:w-1/3">
          <div className="sticky top-32">
            <h2 className="text-8xl font-display font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-black uppercase leading-[0.8]">
              DATA<br/>LOAD
            </h2>
            <div className="mt-8 w-24 h-2 bg-toxic" />
          </div>
        </div>

        <div className="md:w-2/3 relative border-l-2 border-white/10 pl-8 md:pl-16 space-y-24">
          {curriculum.map((item, i) => (
            <div key={i} className="relative group">
              {/* Node Point */}
              <div className="absolute -left-[41px] md:-left-[73px] top-2 w-5 h-5 bg-black border-2 border-white group-hover:bg-toxic group-hover:border-toxic transition-colors duration-300" />
              
              <div className="font-mono text-toxic mb-2">WEEK_{item.week}</div>
              <h3 className="text-5xl font-display font-bold mb-4 uppercase group-hover:translate-x-4 transition-transform duration-300">
                {item.title}
              </h3>
              <p className="text-xl text-gray-400 font-mono max-w-lg border-l border-toxic/0 group-hover:border-toxic/100 pl-0 group-hover:pl-4 transition-all duration-300">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Curriculum;