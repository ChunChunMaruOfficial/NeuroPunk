import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white pt-20 pb-4 overflow-hidden">
      <div className="container mx-auto px-4 flex flex-col items-center">
        <div className="w-full border-t border-white/20 mb-12" />
        
        <div className="flex flex-wrap justify-center gap-8 mb-20">
          {['Instagram', 'Telegram', 'Twitter', 'Github'].map((social) => (
            <a key={social} href="#" className="text-xl font-mono uppercase hover:text-toxic hover:line-through decoration-2">
              {social}
            </a>
          ))}
        </div>

        <h2 className="text-[18vw] leading-none font-display font-black text-center select-none text-white/10 hover:text-toxic transition-colors duration-500 cursor-default">
          NEURO<br/>PUNK
        </h2>
      </div>
    </footer>
  );
};

export default Footer;