export type Step = 1 | 2 | 3;

export type EquationType = 'add' | 'subtract' | 'multiply' | 'divide_fraction';

export interface Equation {
  type: EquationType;
  var: string;           // variable name: y, H, u, v, A, q, n, M, R, S, d, f, T, b, w, p, k
  a: number;             // first operand (or coefficient for multiply, or subtractor)
  b: number;             // right side value (or second operand)
  answer: number | string; // answer (string for fractions like "1/4")
  reversed?: boolean;    // true if equation is reversed like "15 = v - 12" or "22 = T/15"
  extraTerms?: number[]; // for combined addition like M + 32 + 13 = 60
  fractionAnswer?: string; // for fractional answers like "1/4"
  displayDenominator?: number; // for divide_fraction: the denominator to display
}

export interface AppState {
  currentStep: Step;
  equation: Equation;
  isAnimating: boolean;
  showCelebration: boolean;
}
