import React from 'react';
import { motion, useScroll, useVelocity, useTransform, useSpring } from 'framer-motion';
import pic1 from '../media/1.jpg'
import pic2 from '../media/2.jpg'
import pic3 from '../media/3.jpg'
import pic4 from '../media/4.jpg'
const works = [
  pic1,
  pic2,
  pic3,
  pic4,
];

const Showcase: React.FC = () => {
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const skewVelocity = useTransform(scrollVelocity, [-1000, 1000], [3, -3]); 
  const skew = useSpring(skewVelocity, { stiffness: 100, damping: 30 });

  return (
    <section className="py-20 bg-black overflow-hidden relative border-y border-white/10">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,rgba(255,0,255,0.1),transparent)]" />
      
      <motion.div style={{ skewY: skew }} className="container mx-auto px-4 relative z-10">
        <h2 className="text-center text-4xl font-mono text-toxic mb-12 uppercase tracking-[1em]">EVIDENCE_LOCKER</h2>
        
        <div className="flex flex-col md:flex-row justify-center items-center gap-4 h-[600px] md:h-[500px]">
          {works.map((src, i) => (
            <motion.div
              key={i}
              className="relative w-full md:w-1/4 h-64 md:h-full bg-gray-900 border border-white/20 grayscale hover:grayscale-0 transition-all duration-300 group overflow-hidden"
              initial={{ rotate: (i - 1.5) * 5 }}
              whileHover={{ 
                scale: 1.1, 
                rotate: 0, 
                zIndex: 10,
                width: "40%" 
              }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
            >
              <img src={src} alt="Work" className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
              
              <div className="absolute inset-0 bg-toxic mix-blend-overlay opacity-0 group-hover:opacity-50 transition-opacity" />
              
              <div className="absolute bottom-4 left-4 bg-black text-white px-2 py-1 font-mono text-xs border border-toxic opacity-0 group-hover:opacity-100 transition-opacity">
                GEN_ID_09{i}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Showcase;