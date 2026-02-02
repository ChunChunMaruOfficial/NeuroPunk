import React from 'react';
import { motion, useScroll, useTransform, useVelocity, useSpring } from 'framer-motion';

const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const skewVelocity = useTransform(scrollVelocity, [-1000, 1000], [5, -5]); 
  const skew = useSpring(skewVelocity, { stiffness: 200, damping: 30 });

  return (
    <section className="relative min-h-screen flex flex-col justify-center bg-black overflow-hidden pt-20">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="container mx-auto px-4 z-10">
        <motion.div style={{ skewY: skew }} className="flex flex-col items-start border-l-4 border-toxic pl-4 md:pl-12">

          <h1 className="text-[12vw] md:text-[14vw] leading-[0.8] font-display font-black text-white uppercase mix-blend-difference">
            <motion.div 
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="relative"
            >
              NEURO
            </motion.div>
            <motion.div 
               initial={{ y: 100, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               transition={{ delay: 0.1 }}
               className="text-transparent bg-clip-text bg-gradient-to-r from-toxic to-purple-600 relative left-[5vw]"
            >
              PUNK
            </motion.div>
            <motion.div 
               initial={{ y: 100, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               transition={{ delay: 0.2 }}
               className="opacity-50 stroke-white text-transparent"
               style={{ WebkitTextStroke: '2px white' }}
            >
              ERA
            </motion.div>
          </h1>

          <div className="mt-12 flex flex-col md:flex-row gap-8 items-start max-w-4xl">
            <p className="text-xl md:text-2xl font-mono text-gray-400 border-l border-gray-700 pl-6 max-w-md">
              / Обучение для тех, кто готов <span className="text-toxic">взломать реальность</span>. 
              Нейросети — это не игрушка. Это кибер-оружие нового века.
            </p>

            <motion.button 
              data-hover
              whileHover={{ scale: 1.05, backgroundColor: "#FF00FF", color: "#000000" }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-6 bg-transparent border-2 border-toxic text-toxic text-2xl font-bold uppercase tracking-widest relative overflow-hidden group"
            >
              <span className="relative z-10">INITIATE_PROTOCOL</span>
              <div className="absolute inset-0 bg-toxic translate-y-full group-hover:translate-y-0 transition-transform duration-200 ease-linear" />
            </motion.button>
          </div>
        </motion.div>
      </div>

      <motion.div className="absolute -bottom-20 -right-20 w-[40vw] h-[40vw] bg-toxic blur-[150px] opacity-20 pointer-events-none" />
    </section>
  );
};

export default Hero;