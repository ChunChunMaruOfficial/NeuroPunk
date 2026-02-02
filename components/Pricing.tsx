import React from 'react';
import { Check } from 'lucide-react';
import { motion, useScroll, useVelocity, useTransform, useSpring } from 'framer-motion';

const Pricing: React.FC = () => {
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const skewVelocity = useTransform(scrollVelocity, [-1000, 1000], [3, -3]); 
  const skew = useSpring(skewVelocity, { stiffness: 100, damping: 30 });

  return (
    <section className="py-32 bg-toxic relative overflow-hidden">
      <motion.div style={{ skewY: skew }} className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          
          {/* Card 1 */}
          <div className="bg-black p-8 border-4 border-black relative group hover:-translate-y-2 transition-transform duration-200">
            <div className="absolute -top-4 -right-4 bg-white text-black font-mono px-4 py-1 border-2 border-black transform rotate-3">
              BASIC_ACCESS
            </div>
            <h3 className="text-6xl font-display font-black text-white mb-4">INITIATE</h3>
            <div className="text-4xl font-mono text-gray-400 mb-8">19.000 RUB</div>
            <ul className="space-y-4 mb-12 font-mono text-gray-300">
              <li className="flex gap-2"><Check className="text-toxic" /> Доступ к теории</li>
              <li className="flex gap-2"><Check className="text-toxic" /> Доступ к комьюнити</li>
              <li className="flex gap-2"><Check className="text-toxic" /> Самостоятельный темп</li>
            </ul>
            <button className="w-full py-4 bg-white text-black font-bold uppercase text-xl border-2 border-transparent hover:border-white hover:bg-black hover:text-white transition-all">
              INITIALIZE
            </button>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-8 border-4 border-black relative group hover:-translate-y-2 transition-transform duration-200 shadow-[16px_16px_0px_0px_rgba(0,0,0,1)]">
             <div className="absolute -top-4 -right-4 bg-black text-toxic font-mono px-4 py-1 border-2 border-toxic transform -rotate-2">
              RECOMMENDED
            </div>
            <h3 className="text-6xl font-display font-black text-black mb-4">CYBERLORD</h3>
            <div className="text-4xl font-mono text-black mb-8">45.000 RUB</div>
            <ul className="space-y-4 mb-12 font-mono text-black">
              <li className="flex gap-2"><Check className="text-toxic" /> Весь исходный код</li>
              <li className="flex gap-2"><Check className="text-toxic" /> Поддержка ментора</li>
              <li className="flex gap-2"><Check className="text-toxic" /> Закрытый Discord</li>
              <li className="flex gap-2"><Check className="text-toxic" /> Сертификация</li>
            </ul>
            <button className="w-full py-4 bg-black text-white font-bold uppercase text-xl hover:bg-toxic hover:text-black transition-all">
              FULL_ACCESS
            </button>
          </div>

        </div>
      </motion.div>
    </section>
  );
};

export default Pricing;