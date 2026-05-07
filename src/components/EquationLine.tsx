import { useEffect } from 'react';
import { motion } from 'framer-motion';
import type { Step, Equation } from '@/types';
import { getSoundEngine } from '@/hooks/useSoundEffects';

interface EquationLineProps {
  step: Step;
  equation: Equation;
  currentStep: Step;
  isPrevious?: boolean;
}

const easeOutCubic: [number, number, number, number] = [0.33, 1, 0.68, 1];

/* ========== Fraction Component ========== */
function Fraction({ numerator, denominator, highlight = false }: {
  numerator: React.ReactNode;
  denominator: React.ReactNode;
  highlight?: boolean;
}) {
  return (
    <span className="fraction">
      <span className={`fraction-numerator ${highlight ? 'text-coral-red' : ''}`}>
        {numerator}
      </span>
      <span className={`fraction-denominator ${highlight ? 'text-coral-red' : ''}`}>
        {denominator}
      </span>
    </span>
  );
}

/* ========== Bounce Span ========== */
function BounceSpan({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <motion.span
      className="text-coral-red font-bold"
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.6, delay, ease: easeOutCubic }}
      onAnimationStart={() => {
        setTimeout(() => getSoundEngine().play('bounce'), delay * 1000);
      }}
    >
      {children}
    </motion.span>
  );
}

/* ========== EquationLine ========== */
function EquationLine({ step, equation, currentStep, isPrevious = false }: EquationLineProps) {
  const { type, var: variable, a, b, answer, reversed, extraTerms, fractionAnswer } = equation;

  // Play sound when this step becomes visible
  useEffect(() => {
    if (step === currentStep && !isPrevious) {
      const engine = getSoundEngine();
      if (step === 3) {
        setTimeout(() => engine.play('magic'), 200);
      } else {
        setTimeout(() => engine.play('chime'), 100);
      }
    }
  }, [step, currentStep, isPrevious]);

  /* ===== Step 1: Original Equation ===== */
  const renderStep1 = () => {
    switch (type) {
      case 'add': {
        // Normal: y + 47 = 65, Reversed: 30 + u = 89
        if (reversed) {
          return (
            <>
              <span>{a}</span>
              <span> + </span>
              <span>{variable}</span>
              <span> = </span>
              <span>{b}</span>
              {extraTerms && extraTerms.map((term, i) => (
                <span key={i}> + {term}</span>
              ))}
            </>
          );
        }
        return (
          <>
            <span>{variable}</span>
            <span> + </span>
            <span>{a}</span>
            {extraTerms && extraTerms.map((term, i) => (
              <span key={i}> + {term}</span>
            ))}
            <span> = </span>
            <span>{b}</span>
          </>
        );
      }
      case 'subtract': {
        // Normal: H - 12 = 21, Reversed: 15 = v - 12
        if (reversed) {
          return (
            <>
              <span>{b}</span>
              <span> = </span>
              <span>{variable}</span>
              <span> - </span>
              <span>{a}</span>
            </>
          );
        }
        return (
          <>
            <span>{variable}</span>
            <span> - </span>
            <span>{a}</span>
            <span> = </span>
            <span>{b}</span>
          </>
        );
      }
      case 'multiply': {
        // Normal: 4w = 56, Reversed: 12 = 48k
        if (reversed) {
          return (
            <>
              <span>{b}</span>
              <span> = </span>
              <span>{a}</span>
              <span>{variable}</span>
            </>
          );
        }
        return (
          <>
            <span>{a}</span>
            <span>{variable}</span>
            <span> = </span>
            <span>{b}</span>
          </>
        );
      }
      case 'divide_fraction': {
        // Normal: b/7 = 4, Reversed: 22 = T/15
        const denom = equation.displayDenominator || a;
        if (reversed) {
          return (
            <>
              <span>{b}</span>
              <span> = </span>
              <Fraction numerator={variable} denominator={denom} />
            </>
          );
        }
        return (
          <>
            <Fraction numerator={variable} denominator={denom} />
            <span> = </span>
            <span>{b}</span>
          </>
        );
      }
      default:
        return null;
    }
  };

  /* ===== Step 2: Working Step ===== */
  const renderStep2 = () => {
    switch (type) {
      case 'add': {
        // y + 47 - 47 = 65 - 47
        const totalAdd = extraTerms ? a + (extraTerms[0] || 0) : a;
        if (reversed) {
          return (
            <>
              <span>{a}</span>
              <span> + </span>
              <span>{variable}</span>
              <BounceSpan delay={0.8}>{' - '}{a}</BounceSpan>
              <span> = </span>
              <span>{b}</span>
              {extraTerms && extraTerms.map((term, i) => (
                <span key={i}> + {term}</span>
              ))}
              <BounceSpan delay={1.0}>{' - '}{a}</BounceSpan>
            </>
          );
        }
        return (
          <>
            <span>{variable}</span>
            <span> + </span>
            <span>{a}</span>
            {extraTerms && extraTerms.map((term, i) => (
              <span key={i}> + {term}</span>
            ))}
            <BounceSpan delay={0.8}>{' - '}{totalAdd}</BounceSpan>
            <span> = </span>
            <span>{b}</span>
            <BounceSpan delay={1.0}>{' - '}{totalAdd}</BounceSpan>
          </>
        );
      }
      case 'subtract': {
        // H - 12 + 12 = 21 + 12
        if (reversed) {
          return (
            <>
              <span>{b}</span>
              <BounceSpan delay={0.8}>{' + '}{a}</BounceSpan>
              <span> = </span>
              <span>{variable}</span>
              <span> - </span>
              <span>{a}</span>
              <BounceSpan delay={1.0}>{' + '}{a}</BounceSpan>
            </>
          );
        }
        return (
          <>
            <span>{variable}</span>
            <span> - </span>
            <span>{a}</span>
            <BounceSpan delay={0.8}>{' + '}{a}</BounceSpan>
            <span> = </span>
            <span>{b}</span>
            <BounceSpan delay={1.0}>{' + '}{a}</BounceSpan>
          </>
        );
      }
      case 'multiply': {
        // 4w / 4 = 56 / 4 (fraction form)
        if (reversed) {
          return (
            <>
              <Fraction
                numerator={<>{b}</>}
                denominator={a}
                highlight
              />
              <span> = </span>
              <Fraction
                numerator={<>{a}{variable}</>}
                denominator={a}
                highlight
              />
            </>
          );
        }
        return (
          <>
            <Fraction
              numerator={<>{a}{variable}</>}
              denominator={a}
              highlight
            />
            <span> = </span>
            <Fraction
              numerator={<>{b}</>}
              denominator={a}
              highlight
            />
          </>
        );
      }
      case 'divide_fraction': {
        // b/7 * 7 = 4 * 7 (multiply both sides by denominator)
        const denom = equation.displayDenominator || a;
        if (reversed) {
          return (
            <>
              <span>{b}</span>
              <BounceSpan delay={0.8}>{' \u00D7 '}{denom}</BounceSpan>
              <span> = </span>
              <Fraction numerator={variable} denominator={denom} />
              <BounceSpan delay={1.0}>{' \u00D7 '}{denom}</BounceSpan>
            </>
          );
        }
        return (
          <>
            <Fraction numerator={variable} denominator={denom} />
            <BounceSpan delay={0.8}>{' \u00D7 '}{denom}</BounceSpan>
            <span> = </span>
            <span>{b}</span>
            <BounceSpan delay={1.0}>{' \u00D7 '}{denom}</BounceSpan>
          </>
        );
      }
      default:
        return null;
    }
  };

  /* ===== Step 3: Answer ===== */
  const renderStep3 = () => {
    const answerDisplay = fractionAnswer || answer;
    return (
      <>
        <span>{variable}</span>
        <span> = </span>
        <motion.span
          className="text-coral-red font-bold glow-coral"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            type: 'spring',
            stiffness: 260,
            damping: 20,
            delay: 0.3,
          }}
        >
          {answerDisplay}
        </motion.span>
      </>
    );
  };

  /* ===== Get equation text for current step ===== */
  const getEquationText = () => {
    if (step === 1) return renderStep1();
    if (step === 2) return renderStep2();
    return renderStep3();
  };

  /* ===== Font size ===== */
  const getFontSize = () => {
    if (step === 3) return 'clamp(3.5rem, 10vw, 7rem)';
    if (step === 1) return 'clamp(2.5rem, 7vw, 4.5rem)';
    return 'clamp(1.8rem, 5vw, 3.2rem)';
  };

  const isVisible = step <= currentStep;
  const isCurrentStep = step === currentStep;

  if (!isVisible) return null;

  return (
    <motion.div
      className="font-comic text-center select-none"
      style={{
        fontSize: getFontSize(),
        fontWeight: 700,
        lineHeight: 1.4,
        letterSpacing: '0.02em',
      }}
      initial={!isPrevious ? {
        y: '4rem',
        opacity: 0,
      } : undefined}
      animate={{
        y: isPrevious ? '-2rem' : 0,
        opacity: isPrevious ? 0.35 : 1,
        scale: step === 3 && isCurrentStep ? [1, 1.05, 1] : 1,
      }}
      transition={{
        y: { duration: isPrevious ? 0.8 : 1.5, ease: easeOutCubic },
        opacity: { duration: isPrevious ? 0.8 : 1.5, ease: easeOutCubic },
        scale: step === 3 && isCurrentStep ? {
          duration: 0.6,
          delay: 0.5,
          ease: easeOutCubic,
        } : undefined,
      }}
    >
      <span style={{ color: 'var(--deep-navy)' }}>
        {getEquationText()}
      </span>
    </motion.div>
  );
}

export default EquationLine;
