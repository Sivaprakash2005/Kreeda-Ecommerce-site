'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 group cursor-pointer ${className}`}>
      <motion.div 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="relative w-14 h-12 rounded-xl overflow-hidden shadow-lg group-hover:shadow-kreeda-gold/50 transition-shadow duration-300 border-2 border-transparent group-hover:border-kreeda-gold/20"
      >
        <Image
          src="/logo.jpeg"
          alt="KREEDA Logo"
          fill
          className="object-contain"
        />
      </motion.div>
      
      <div className="flex flex-col">
        <span className="text-lg font-black tracking-tight text-foreground leading-none">
          KREEDA
        </span>
        <span className="text-[9px] text-kreeda-gray-400 tracking-[0.2em] font-medium leading-none mt-1">
          UNLEASH YOUR GAME
        </span>
      </div>
    </div>
  );
}
