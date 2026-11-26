import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';

interface LeoMascotProps {
  message: string;
  onGreet?: () => void;
  isExcited?: boolean;
}

export function LeoMascot({ message, onGreet, isExcited = false }: LeoMascotProps) {
  const [isBlinking, setIsBlinking] = useState(false);
  const [hopCount, setHopCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 180);
    }, 3800);
    return () => clearInterval(interval);
  }, []);

  const handleClick = () => {
    setHopCount((c) => c + 1);
    onGreet?.();
  };

  return (
    <div className="relative flex flex-col items-center select-none">
      {/* Interactive speech bubble */}
      <AnimatePresence mode="wait">
        <motion.div
          key={message}
          initial={{ opacity: 0, y: 8, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -6, scale: 0.96 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative mb-3 max-w-xs rounded-2xl bg-white dark:bg-slate-800 px-4 py-3 text-sm text-stone-700 dark:text-stone-200 shadow-sm border border-stone-200 dark:border-slate-700"
        >
          <p className="leading-relaxed">{message}</p>
          <div
            aria-hidden="true"
            className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 bg-white dark:bg-slate-800 border-r border-b border-stone-200 dark:border-slate-700"
          />
        </motion.div>
      </AnimatePresence>

      {/* Expressive Animated Leo SVG */}
      <motion.button
        type="button"
        onClick={handleClick}
        aria-label="Sapa Leo si penjaga perpustakaan"
        animate={
          isExcited
            ? { y: [0, -10, 0], rotate: [0, -2, 2, 0] }
            : { y: [0, -4, 0] }
        }
        transition={
          isExcited
            ? { duration: 0.5, ease: 'easeInOut' }
            : { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }
        }
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.95 }}
        key={hopCount}
        className="group relative cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-full p-2"
      >
        <svg
          width="196"
          height="196"
          viewBox="0 0 200 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-md"
        >
          {/* Tail wagging behind */}
          <motion.path
            d="M148 150 C172 146, 182 122, 174 106"
            stroke="#D97706"
            strokeWidth="8"
            strokeLinecap="round"
            animate={{ rotate: [-6, 10, -6] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '148px', originY: '150px' }}
          />
          <motion.ellipse
            cx="173"
            cy="103"
            rx="9"
            ry="11"
            fill="#92400E"
            animate={{ rotate: [-6, 10, -6] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '148px', originY: '150px' }}
          />

          {/* Body */}
          <ellipse cx="100" cy="148" rx="44" ry="36" fill="#FBBF24" />
          <ellipse cx="100" cy="152" rx="26" ry="24" fill="#FEF3C7" />

          {/* Scarf / Librarian bow */}
          <path d="M74 123 Q100 135 126 123 L120 136 Q100 144 80 136 Z" fill="#0F766E" />
          <circle cx="100" cy="130" r="5" fill="#14B8A6" />

          {/* Fluffy Lion Mane */}
          <motion.g
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '100px', originY: '84px' }}
          >
            <circle cx="100" cy="84" r="52" fill="#D97706" />
            <circle cx="62" cy="54" r="16" fill="#D97706" />
            <circle cx="138" cy="54" r="16" fill="#D97706" />
            <circle cx="52" cy="86" r="16" fill="#B45309" />
            <circle cx="148" cy="86" r="16" fill="#B45309" />
            <circle cx="72" cy="40" r="15" fill="#B45309" />
            <circle cx="128" cy="40" r="15" fill="#B45309" />
            <circle cx="100" cy="34" r="16" fill="#D97706" />
          </motion.g>

          {/* Ears */}
          <circle cx="64" cy="48" r="12" fill="#F59E0B" />
          <circle cx="64" cy="48" r="6" fill="#FDE68A" />
          <circle cx="136" cy="48" r="12" fill="#F59E0B" />
          <circle cx="136" cy="48" r="6" fill="#FDE68A" />

          {/* Face */}
          <circle cx="100" cy="86" r="36" fill="#FCD34D" />

          {/* Cheeks */}
          <ellipse cx="76" cy="95" rx="6" ry="4" fill="#FB923C" opacity="0.55" />
          <ellipse cx="124" cy="95" rx="6" ry="4" fill="#FB923C" opacity="0.55" />

          {/* Eyes (blink animated) */}
          <g>
            {isBlinking ? (
              <>
                <path d="M80 82 Q85 86 90 82" stroke="#1C1917" strokeWidth="3" strokeLinecap="round" />
                <path d="M110 82 Q115 86 120 82" stroke="#1C1917" strokeWidth="3" strokeLinecap="round" />
              </>
            ) : (
              <>
                <circle cx="85" cy="82" r="5" fill="#1C1917" />
                <circle cx="86.5" cy="80.5" r="1.8" fill="#FFFFFF" />
                <circle cx="115" cy="82" r="5" fill="#1C1917" />
                <circle cx="116.5" cy="80.5" r="1.8" fill="#FFFFFF" />
              </>
            )}
          </g>

          {/* Round Librarian Glasses */}
          <circle cx="85" cy="82" r="11" stroke="#44403C" strokeWidth="2.6" fill="#FFFFFF" fillOpacity="0.16" />
          <circle cx="115" cy="82" r="11" stroke="#44403C" strokeWidth="2.6" fill="#FFFFFF" fillOpacity="0.16" />
          <path d="M96 82 H104" stroke="#44403C" strokeWidth="2.6" strokeLinecap="round" />

          {/* Snout & Nose */}
          <ellipse cx="100" cy="96" rx="14" ry="10" fill="#FEF3C7" />
          <path d="M94 92 L106 92 L100 98 Z" fill="#78350F" />
          <path
            d="M93 101 Q100 107 107 101"
            stroke="#78350F"
            strokeWidth="2.4"
            strokeLinecap="round"
          />

          {/* Open book held in paws */}
          <motion.g
            animate={{ y: [0, -2, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path d="M62 152 L100 144 L100 176 L62 182 Z" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.5" />
            <path d="M138 152 L100 144 L100 176 L138 182 Z" fill="#F5F5F4" stroke="#0F766E" strokeWidth="2.5" />
            <line x1="70" y1="158" x2="92" y2="154" stroke="#A8A29E" strokeWidth="2" strokeLinecap="round" />
            <line x1="70" y1="166" x2="90" y2="162" stroke="#A8A29E" strokeWidth="2" strokeLinecap="round" />
            <line x1="108" y1="154" x2="130" y2="158" stroke="#A8A29E" strokeWidth="2" strokeLinecap="round" />
            <line x1="108" y1="162" x2="128" y2="166" stroke="#A8A29E" strokeWidth="2" strokeLinecap="round" />
          </motion.g>

          {/* Paws */}
          <ellipse cx="64" cy="162" rx="9" ry="7" fill="#FBBF24" stroke="#D97706" strokeWidth="1.5" />
          <ellipse cx="136" cy="162" rx="9" ry="7" fill="#FBBF24" stroke="#D97706" strokeWidth="1.5" />
        </svg>

        <span className="mt-1 inline-block text-xs font-medium text-stone-500 dark:text-stone-400 group-hover:text-amber-700 dark:group-hover:text-amber-300 transition-colors">
          Ketuk Leo untuk sapaan!
        </span>
      </motion.button>
    </div>
  );
}
