import { motion, AnimatePresence } from 'framer-motion';
import { Lightbulb } from 'lucide-react';

interface HintBubbleProps {
  text: string;
  visible: boolean;
  color?: 'green' | 'yellow' | 'blue';
}

const colorMap = {
  green: {
    bg: 'var(--mint-green)',
    border: '#C8E6C9',
    text: 'var(--lime-green)',
  },
  yellow: {
    bg: '#FFF8E1',
    border: '#FFE082',
    text: '#F9A825',
  },
  blue: {
    bg: '#E3F2FD',
    border: '#90CAF9',
    text: 'var(--soft-blue)',
  },
};

function HintBubble({ text, visible, color = 'green' }: HintBubbleProps) {
  const colors = colorMap[color];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="inline-flex items-center gap-2 px-6 py-3 rounded-3xl font-nunito"
          style={{
            backgroundColor: colors.bg,
            border: `1px solid ${colors.border}`,
          }}
          initial={{ y: '2rem', opacity: 0, scale: 0.95 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: '-1rem', opacity: 0, scale: 0.95 }}
          transition={{
            duration: 1,
            delay: 0.5,
            ease: [0.33, 1, 0.68, 1],
          }}
        >
          <Lightbulb size={20} style={{ color: colors.text, flexShrink: 0 }} />
          <span
            className="text-base sm:text-lg font-semibold"
            style={{
              color: colors.text,
              lineHeight: 1.4,
            }}
          >
            {text}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default HintBubble;
