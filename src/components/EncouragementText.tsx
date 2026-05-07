import { motion, AnimatePresence } from 'framer-motion';

interface EncouragementTextProps {
  visible: boolean;
}

const encouragements = [
  '太棒了！你解出來了！🎉',
  '好厲害！繼續加油！✨',
  '哇！你是數學小天才！🌟',
  '超棒的！再來一題！💪',
  '完美！你做到了！🎊',
];

function getRandomEncouragement() {
  return encouragements[Math.floor(Math.random() * encouragements.length)];
}

function EncouragementText({ visible }: EncouragementTextProps) {
  const text = getRandomEncouragement();

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="text-center font-nunito font-bold"
          style={{
            fontSize: 'clamp(1.25rem, 3vw, 1.75rem)',
            color: 'var(--soft-blue)',
            lineHeight: 1.4,
          }}
          initial={{ y: '1.5rem', opacity: 0, scale: 0.9 }}
          animate={{
            y: 0,
            opacity: 1,
            scale: [0.9, 1.05, 1],
          }}
          exit={{ y: '-1rem', opacity: 0 }}
          transition={{
            y: { duration: 0.8, ease: [0.33, 1, 0.68, 1] },
            opacity: { duration: 0.8, ease: [0.33, 1, 0.68, 1] },
            scale: {
              duration: 0.6,
              delay: 0.2,
              ease: [0.34, 1.56, 0.64, 1],
            },
          }}
        >
          {text}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default EncouragementText;
