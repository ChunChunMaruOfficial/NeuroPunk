import React from 'react';
import { motion, useScroll, useVelocity, useTransform, useSpring } from 'framer-motion';
import { Terminal, Cpu, Eye, GitBranch } from 'lucide-react';

const ChaosCard: React.FC<{ 
  title: string; 
  desc: string; 
  icon: React.ReactNode; 
  className?: string;
  idx: number;
  image: string;
}> = ({ title, desc, icon, className, idx, image }) => (
  <motion.div
    whileHover={{ scale: 0.95, rotate: Math.random() * 4 - 2 }}
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4, delay: idx * 0.1 }}
    className={`relative border-2 border-white/20 bg-secondary overflow-hidden flex flex-col justify-between group ${className}`}
  >
    {/* Background Image with Overlay */}
    <div className="absolute inset-0 z-0">
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-cover opacity-40 grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" 
      />
      <div className="absolute inset-0 bg-black/80 group-hover:bg-black/60 transition-all duration-500" />
    </div>

    {/* Content */}
    <div className="relative z-10 p-8 h-full flex flex-col justify-between">
      <div className="flex justify-between items-start">
         <div className="mb-8 p-4 bg-black border border-white/10 w-fit group-hover:bg-toxic group-hover:text-black transition-colors">
          {icon}
        </div>
        <div className="text-xs font-mono text-gray-500 group-hover:text-toxic">
          MODULE_0{idx}
        </div>
      </div>

      <div>
        <h3 className="text-4xl font-display font-bold mb-4 uppercase leading-none text-white mix-blend-difference">{title}</h3>
        <p className="font-mono text-sm text-gray-400 group-hover:text-white transition-colors">{desc}</p>
      </div>
    </div>

    {/* Decorative Corners */}
    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-white group-hover:bg-toxic z-20" />
    <div className="absolute -top-1 -left-1 w-4 h-4 bg-white group-hover:bg-toxic z-20" />
  </motion.div>
);

const BentoGrid: React.FC = () => {
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const skewVelocity = useTransform(scrollVelocity, [-1000, 1000], [2, -2]); 
  const skew = useSpring(skewVelocity, { stiffness: 100, damping: 30 });

  return (
    <section className="py-32 bg-black text-white relative">
      <motion.div style={{ skewY: skew }} className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 border-b-2 border-toxic pb-8">
          <h2 className="text-7xl md:text-9xl font-display font-black uppercase leading-none">
            BATTLE<br/><span className="text-toxic outline-text">ARSENAL</span>
          </h2>
          <p className="font-mono text-right max-w-sm mt-8 md:mt-0 text-toxic">
            [WARNING]: CONTENT MAY CAUSE IRREVERSIBLE BRAIN EXPANSION.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-8 min-h-[800px]">
          {/* Breaking the grid layout visually */}
          <ChaosCard 
            idx={1}
            title="Prompt Engineering"
            desc="Манипулируй моделями. Обходи ограничения. Заставь AI выдавать то, что нужно тебе, а не разработчикам."
            icon={<Terminal size={32} />}
            className="lg:col-span-2 lg:aspect-video"
            image="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop"
          />
          <ChaosCard 
            idx={2}
            title="Visual Synthesis"
            desc="Тонкая настройка Stable Diffusion. Тренировка LoRAs. Мастерство ControlNet. Создавай миры."
            icon={<Eye size={32} />}
            className="lg:translate-y-12"
            image="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1974&auto=format&fit=crop"
          />
          <ChaosCard 
            idx={3}
            title="Auto-Agents"
            desc="Создавай автономные рои агентов на LangChain и CrewAI. Пусть они работают, пока ты спишь."
            icon={<Cpu size={32} />}
            className="lg:-translate-y-12"
            image="https://images.unsplash.com/photo-1531746790731-6c087fecd65a?q=80&w=2006&auto=format&fit=crop"
          />
          <ChaosCard 
            idx={4}
            title="Pipeline Architecture"
            desc="Связывай API. Сценарии n8n. Скрипты Python. Полная автоматизация рутины."
            icon={<GitBranch size={32} />}
            className="lg:col-span-2 bg-zinc-900"
            image="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default BentoGrid;