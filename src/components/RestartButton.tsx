import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { getSoundEngine } from '@/hooks/useSoundEffects';

interface RestartButtonProps {
  onRestart: () => void;
}

function RestartButton({ onRestart }: RestartButtonProps) {
  return (
    <motion.button
      className="fixed top-4 right-4 sm:top-6 sm:right-6 z-20 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white border-2 border-gray-200 flex items-center justify-center shadow-md hover:shadow-lg cursor-pointer"
      style={{ touchAction: 'manipulation' }}
      onClick={(e) => {
        e.stopPropagation();
        getSoundEngine().play('pop');
        onRestart();
      }}
      whileHover={{ rotate: -90, scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      transition={{ duration: 0.4 }}
      aria-label="重新開始"
      title="重新開始 (R)"
    >
      <RotateCcw size={22} className="text-gray-600" />
    </motion.button>
  );
}

export default RestartButton;
