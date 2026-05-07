import { useEffect, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { motion } from 'framer-motion';
import { getSoundEngine } from '@/hooks/useSoundEffects';

interface CelebrationProps {
  active: boolean;
}

function Celebration({ active }: CelebrationProps) {
  const triggerConfetti = useCallback(() => {
    const colors = ['#FFD93D', '#FF5C5C', '#4A90D9', '#3DBDB4', '#4CAF50', '#FFB5B5'];

    // First burst from center
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.45, x: 0.5 },
      colors,
      startVelocity: 25,
      gravity: 0.8,
      shapes: ['circle', 'square'],
      scalar: 1.2,
    });

    // Second burst from left
    setTimeout(() => {
      confetti({
        particleCount: 40,
        spread: 50,
        origin: { y: 0.4, x: 0.2 },
        colors,
        startVelocity: 20,
        gravity: 0.8,
        shapes: ['circle', 'square'],
        scalar: 1,
      });
    }, 300);

    // Third burst from right
    setTimeout(() => {
      confetti({
        particleCount: 40,
        spread: 50,
        origin: { y: 0.4, x: 0.8 },
        colors,
        startVelocity: 20,
        gravity: 0.8,
        shapes: ['circle', 'square'],
        scalar: 1,
      });
    }, 600);

    // Final celebration burst
    setTimeout(() => {
      confetti({
        particleCount: 60,
        spread: 100,
        origin: { y: 0.5, x: 0.5 },
        colors,
        startVelocity: 30,
        gravity: 0.7,
        shapes: ['circle', 'square'],
        scalar: 1.3,
      });
    }, 900);
  }, []);

  useEffect(() => {
    if (active) {
      triggerConfetti();
      // Play celebration sound with slight delay for dramatic effect
      setTimeout(() => getSoundEngine().play('celebration'), 200);
      // Layer success chord on top
      setTimeout(() => getSoundEngine().play('success'), 500);
    }
  }, [active, triggerConfetti]);

  if (!active) return null;

  // Floating stars around the answer
  const stars = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    angle: (i / 12) * 360,
    distance: 80 + Math.random() * 60,
    size: 12 + Math.random() * 16,
    delay: 0.3 + i * 0.1,
    duration: 1.2 + Math.random() * 0.5,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 30 }}>
      {stars.map((star) => {
        const rad = (star.angle * Math.PI) / 180;
        const x = Math.cos(rad) * star.distance;
        const y = Math.sin(rad) * star.distance;

        return (
          <motion.svg
            key={star.id}
            className="absolute"
            style={{
              left: '50%',
              top: '40%',
              width: star.size,
              height: star.size,
            }}
            initial={{ x: 0, y: 0, scale: 0, rotate: 0, opacity: 0 }}
            animate={{
              x: x,
              y: y,
              scale: [0, 1, 1, 0],
              rotate: [0, 180, 360],
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration: star.duration,
              delay: star.delay,
              ease: 'easeOut',
            }}
            viewBox="0 0 24 24"
            fill="#FFD93D"
          >
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </motion.svg>
        );
      })}
    </div>
  );
}

export default Celebration;
