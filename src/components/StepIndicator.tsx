import { motion } from 'framer-motion';
import type { Step } from '@/types';

interface StepIndicatorProps {
  currentStep: Step;
}

function StepIndicator({ currentStep }: StepIndicatorProps) {
  const steps: Step[] = [1, 2, 3];

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1">
      {steps.map((step, index) => {
        const isCompleted = step < currentStep;
        const isCurrent = step === currentStep;
        const isPending = step > currentStep;

        return (
          <div key={step} className="flex items-center">
            {/* Step dot */}
            <motion.div
              className="rounded-full"
              style={{
                width: isCurrent ? '14px' : '10px',
                height: isCurrent ? '14px' : '10px',
                backgroundColor: isPending ? '#D1D5DB' : '#4A90D9',
              }}
              animate={isCurrent ? {
                scale: [1, 1.4, 1],
              } : {}}
              transition={isCurrent ? {
                duration: 1.5,
                repeat: Infinity,
                ease: 'easeInOut',
              } : {}}
            />
            {/* Connector line */}
            {index < steps.length - 1 && (
              <div
                className="mx-1.5 rounded-full overflow-hidden"
                style={{
                  width: '24px',
                  height: '2px',
                  backgroundColor: '#E5E7EB',
                }}
              >
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: '#4A90D9' }}
                  initial={{ width: '0%' }}
                  animate={{
                    width: isCompleted || (isCurrent && currentStep === step + 1) ? '100%' : '0%',
                  }}
                  transition={{ duration: 0.5, ease: [0.33, 1, 0.68, 1] }}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default StepIndicator;
