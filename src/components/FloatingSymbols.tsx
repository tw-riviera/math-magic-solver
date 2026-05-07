import { useMemo } from 'react';
import { motion } from 'framer-motion';

const SYMBOLS = ['+', '−', '×', '÷', '=', '1', '7', '9', '3', 'y'];

interface FloatingSymbol {
  id: number;
  symbol: string;
  x: number;
  y: number;
  size: number;
  color: string;
  duration: number;
  delay: number;
  opacity: number;
}

function FloatingSymbols() {
  const symbols = useMemo<FloatingSymbol[]>(() => {
    const colors = [
      'rgba(74, 144, 217, 0.10)',
      'rgba(61, 189, 180, 0.10)',
      'rgba(255, 217, 61, 0.10)',
      'rgba(76, 175, 80, 0.10)',
      'rgba(255, 92, 92, 0.08)',
      'rgba(147, 112, 219, 0.08)',
    ];

    return Array.from({ length: 18 }, (_, i) => ({
      id: i,
      symbol: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 1.5 + Math.random() * 3,
      color: colors[Math.floor(Math.random() * colors.length)],
      duration: 8 + Math.random() * 7,
      delay: Math.random() * 5,
      opacity: 0.06 + Math.random() * 0.08,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
      {symbols.map((s) => (
        <motion.div
          key={s.id}
          className="absolute font-comic select-none"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            fontSize: `${s.size}rem`,
            color: s.color,
            opacity: s.opacity,
          }}
          animate={{
            y: [-20, 20, -20],
            x: [-10, 10, -10],
            rotate: [-5, 5, -5],
          }}
          transition={{
            duration: s.duration,
            delay: s.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {s.symbol}
        </motion.div>
      ))}
    </div>
  );
}

export default FloatingSymbols;
