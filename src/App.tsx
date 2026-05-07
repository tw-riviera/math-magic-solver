import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import type { Step, Equation } from '@/types';
import { useSoundEffects } from '@/hooks/useSoundEffects';
import { questionBank, totalQuestions } from '@/data/questionBank';
import FloatingSymbols from '@/components/FloatingSymbols';
import EquationLine from '@/components/EquationLine';
import HintBubble from '@/components/HintBubble';
import Celebration from '@/components/Celebration';
import RestartButton from '@/components/RestartButton';
import StepIndicator from '@/components/StepIndicator';
import NextButton from '@/components/NextButton';
import EncouragementText from '@/components/EncouragementText';

// Get hint text based on equation type
function getHintText(equation: Equation): string {
  const { type, a, extraTerms } = equation;

  switch (type) {
    case 'add': {
      const total = extraTerms ? a + (extraTerms[0] || 0) : a;
      return `\u5169\u908A\u540C\u6642\u6E1B\u6389 ${total}`;
    }
    case 'subtract':
      return `\u5169\u908A\u540C\u6642\u52A0\u4E0A ${a}`;
    case 'multiply':
      return `\u5169\u908A\u540C\u6642\u9664\u4EE5 ${a}`;
    case 'divide_fraction': {
      const denom = equation.displayDenominator || a;
      return `\u5169\u908A\u540C\u6642\u4E58\u4EE5 ${denom}`;
    }
    default:
      return '';
  }
}

function App() {
  // Read initial question from URL param ?q=N
  const getInitialQuestion = () => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get('q');
    if (q) {
      const idx = parseInt(q, 10) - 1;
      if (!isNaN(idx) && idx >= 0 && idx < totalQuestions) return idx;
    }
    return 0;
  };

  const [currentStep, setCurrentStep] = useState<Step>(1);
  const [questionIndex, setQuestionIndex] = useState(getInitialQuestion);
  const [showCelebration, setShowCelebration] = useState(false);
  const [key, setKey] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const { play, setEnabled } = useSoundEffects();

  const equation = questionBank[questionIndex];

  // Sync sound enabled state with engine
  useEffect(() => {
    setEnabled(soundEnabled);
  }, [soundEnabled, setEnabled]);

  // Reset to first question
  const handleRestart = useCallback(() => {
    setCurrentStep(1);
    setQuestionIndex(0);
    setShowCelebration(false);
    setKey((prev) => prev + 1);
    play('pop');
  }, [play]);

  // Next question (sequential)
  const handleNextQuestion = useCallback(() => {
    setCurrentStep(1);
    setShowCelebration(false);
    setQuestionIndex((prev) => (prev + 1) % totalQuestions);
    setKey((prev) => prev + 1);
    play('pop');
  }, [play]);

  // Advance to next step
  const handleNextStep = useCallback(() => {
    if (currentStep === 1) {
      setCurrentStep(2);
      play('pop');
    } else if (currentStep === 2) {
      setCurrentStep(3);
      setShowCelebration(true);
      play('pop');
    } else if (currentStep === 3) {
      handleNextQuestion();
    }
  }, [currentStep, play, handleNextQuestion]);

  // Handle click/tap anywhere on screen
  const handleScreenTap = useCallback(() => {
    if (currentStep === 3 && showCelebration) {
      handleNextQuestion();
    } else if (currentStep < 3) {
      handleNextStep();
    }
  }, [currentStep, showCelebration, handleNextStep, handleNextQuestion]);

  // Toggle sound
  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => !prev);
    play('bounce');
  }, [play]);

  // Keyboard support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') {
        e.preventDefault();
        handleScreenTap();
      }
      if (e.key === 'r' || e.key === 'R') {
        handleRestart();
      }
      if (e.key === 'm' || e.key === 'M') {
        toggleSound();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleScreenTap, handleRestart, toggleSound]);

  const hintText = getHintText(equation);

  return (
    <div
      key={key}
      className="relative w-screen h-screen overflow-hidden cursor-pointer select-none"
      style={{
        background: 'linear-gradient(135deg, #F0F7FF 0%, #FFF9E6 50%, #F5F0FF 100%)',
      }}
      onClick={handleScreenTap}
      role="button"
      tabIndex={0}
      aria-label="\u9EDE\u64CA\u7E7C\u7E8C"
    >
      {/* Background floating symbols */}
      <FloatingSymbols />

      {/* Sound toggle button - top left */}
      <motion.button
        className="fixed top-4 left-4 sm:top-6 sm:left-6 z-30 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white border-2 border-gray-200 flex items-center justify-center shadow-md hover:shadow-lg cursor-pointer"
        style={{ touchAction: 'manipulation' }}
        onClick={(e) => {
          e.stopPropagation();
          toggleSound();
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        aria-label={soundEnabled ? '\u95DC\u9589\u97F3\u6548' : '\u958B\u555F\u97F3\u6548'}
        title={soundEnabled ? '\u95DC\u9589\u97F3\u6548 (M)' : '\u958B\u555F\u97F3\u6548 (M)'}
      >
        {soundEnabled ? (
          <Volume2 size={22} className="text-soft-blue" />
        ) : (
          <VolumeX size={22} className="text-warm-gray" />
        )}
      </motion.button>

      {/* Restart button */}
      <RestartButton onRestart={handleRestart} />

      {/* Step indicator */}
      <StepIndicator currentStep={currentStep} />

      {/* Celebration effects */}
      <Celebration active={showCelebration} />

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-4">
        {/* Title */}
        <motion.div
          className="absolute top-16 sm:top-20 left-1/2 -translate-x-1/2 text-center"
          initial={{ y: '-2rem', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: [0.33, 1, 0.68, 1] }}
        >
          <h1
            className="font-nunito font-bold tracking-wide"
            style={{
              fontSize: 'clamp(0.875rem, 2vw, 1.25rem)',
              color: 'var(--warm-gray)',
              letterSpacing: '0.1em',
            }}
          >
            {'\u5C0F\u6578\u5B78\u9B54\u6CD5\u89E3\u984C\u6A5F'}
          </h1>
        </motion.div>

        {/* Question counter */}
        <motion.div
          className="absolute top-28 sm:top-32 left-1/2 -translate-x-1/2 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <span
            className="font-nunito font-semibold px-4 py-1.5 rounded-full bg-white/70 backdrop-blur-sm"
            style={{
              fontSize: 'clamp(0.75rem, 1.5vw, 1rem)',
              color: 'var(--soft-blue)',
              border: '1px solid rgba(74, 144, 217, 0.2)',
            }}
          >
            {'\u7B2C '}{questionIndex + 1}{' / '}{totalQuestions}{' \u984C'}
          </span>
        </motion.div>

        {/* Equation display area */}
        <div className="flex flex-col items-center gap-6 sm:gap-8 w-full max-w-3xl mt-4">
          {/* Step 1 - Original equation */}
          <EquationLine
            step={1}
            equation={equation}
            currentStep={currentStep}
            isPrevious={currentStep > 1}
          />

          {/* Step 2 - Working step */}
          <div className="flex flex-col items-center gap-4 w-full">
            <EquationLine
              step={2}
              equation={equation}
              currentStep={currentStep}
              isPrevious={currentStep > 2}
            />
            <HintBubble
              text={hintText}
              visible={currentStep >= 2 && currentStep < 3}
            />
          </div>

          {/* Step 3 - Answer */}
          <div className="flex flex-col items-center gap-5 w-full">
            <EquationLine
              step={3}
              equation={equation}
              currentStep={currentStep}
            />
            <EncouragementText visible={currentStep === 3} />
          </div>
        </div>

        {/* Tap hints */}
        <AnimatePresence>
          {currentStep === 1 && (
            <motion.div
              className="absolute bottom-28 sm:bottom-32 left-1/2 -translate-x-1/2 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 2, duration: 1 }}
            >
              <motion.p
                className="font-nunito text-sm sm:text-base"
                style={{ color: 'var(--warm-gray)' }}
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              >
                {'\u9EDE\u64CA\u4EFB\u610F\u8655\u958B\u59CB\u89E3\u984C'}
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {currentStep === 2 && (
            <motion.div
              className="absolute bottom-28 sm:bottom-32 left-1/2 -translate-x-1/2 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 2.5, duration: 1 }}
            >
              <motion.p
                className="font-nunito text-sm sm:text-base"
                style={{ color: 'var(--warm-gray)' }}
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              >
                {'\u9EDE\u64CA\u4EFB\u610F\u8655\u67E5\u770B\u7B54\u6848'}
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom button area */}
        <div className="absolute bottom-8 sm:bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
          <NextButton
            currentStep={currentStep}
            onClick={(e?: React.MouseEvent) => {
              e?.stopPropagation();
              handleNextStep();
            }}
            visible={currentStep < 3 || showCelebration}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
