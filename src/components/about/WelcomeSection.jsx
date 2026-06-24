import React from 'react';
import { motion } from 'framer-motion';

export default function WelcomeSection() {
  return (
    <section className="h-[100vh] flex flex-col justify-center px-[10%] bg-[#0b0b0b] text-white">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      >
        <h2 className="text-[10vw] md:text-[8vw] font-light leading-[1.2] tracking-tighter">
          Welcome <br />
          to <span className="font-serif opacity-60">Design Ally</span>
        </h2>
      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="mt-8 flex gap-8 opacity-50"
      >
        <span className="text-sm uppercase tracking-[0.2em]">Crafting Digital Excellence</span>
      </motion.div>
    </section>
  );
}