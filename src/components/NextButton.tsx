import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import type { Step } from '@/types';

interface NextButtonProps {
  currentStep: Step;
  onClick: (e?: React.MouseEvent) => void;
  visible: boolean;
}

function NextButton({ currentStep, onClick, visible }: NextButtonProps) {
  const getButtonText = () => {
    if (currentStep === 3) return '下一題';
    if (currentStep === 1) return '開始解題';
    return '下一步';
  };

  const getButtonIcon = () => {
    if (currentStep === 3) return <Sparkles size={20} />;
    return <ArrowRight size={20} />;
  };

  return (
    <AnimatePresence mode="wait">
      {visible && (
        <motion.button
          key={currentStep}
          className="relative z-10 flex items-center gap-2 px-8 py-4 rounded-full text-white font-bold text-lg cursor-pointer select-none"
          style={{
            backgroundColor: currentStep === 3 ? '#FF5C5C' : '#4A90D9',
            boxShadow: currentStep === 3
              ? '0 4px 14px rgba(255, 92, 92, 0.35)'
              : '0 4px 14px rgba(74, 144, 217, 0.35)',
            touchAction: 'manipulation',
            minWidth: '180px',
            justifyContent: 'center',
          }}
          initial={{ y: '1rem', opacity: 0 }}
          animate={{
            y: 0,
            opacity: 1,
            scale: [1, 1.03, 1],
          }}
          exit={{ y: '1rem', opacity: 0 }}
          transition={{
            y: { duration: 0.8, ease: [0.33, 1, 0.68, 1] },
            opacity: { duration: 0.8, ease: [0.33, 1, 0.68, 1] },
            scale: {
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            },
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          onClick={onClick}
        >
          {getButtonIcon()}
          <span>{getButtonText()}</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}

export default NextButton;
