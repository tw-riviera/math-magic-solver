import type { Equation } from '@/types';

// 第20-23頁完整題庫，按照教材順序排列
// 涵蓋加、減、乘、分數線除法四種一元一次方程式類型

export const questionBank: Equation[] = [
  // ===== 第20頁 =====
  // ③ y + 47 = 65 (加法)
  { type: 'add', var: 'y', a: 47, b: 65, answer: 18 },
  // ④ H - 12 = 21 (減法)
  { type: 'subtract', var: 'H', a: 12, b: 21, answer: 33 },

  // ===== 第21頁 =====
  // ⑤ 30 + u = 89 (加法，反向)
  { type: 'add', var: 'u', a: 30, b: 89, answer: 59, reversed: true },
  // ⑥ 15 = v - 12 (減法，反向)
  { type: 'subtract', var: 'v', a: 12, b: 15, answer: 27, reversed: true },
  // ⑦ A + 7 = 9 (加法)
  { type: 'add', var: 'A', a: 7, b: 9, answer: 2 },
  // ⑧ 28 + q = 35 (加法)
  { type: 'add', var: 'q', a: 28, b: 35, answer: 7 },
  // ⑨ n - 12 = 14 (減法)
  { type: 'subtract', var: 'n', a: 12, b: 14, answer: 26 },
  // ⑩ M + 32 + 13 = 60 (合併加法)
  { type: 'add', var: 'M', a: 32, b: 60, answer: 15, extraTerms: [13] },
  // ⑪A R - 3 = 21 (減法)
  { type: 'subtract', var: 'R', a: 3, b: 21, answer: 24 },
  // ⑪B 6 + S = 20 (加法)
  { type: 'add', var: 'S', a: 6, b: 20, answer: 14, reversed: true },
  // ⑪C 15 = d + 8 (加法，反向)
  { type: 'add', var: 'd', a: 8, b: 15, answer: 7, reversed: true },
  // ⑪D f + 7 = 77 (加法)
  { type: 'add', var: 'f', a: 7, b: 77, answer: 70 },
  // ⑫ T - 28 = 41 (減法)
  { type: 'subtract', var: 'T', a: 28, b: 41, answer: 69 },

  // ===== 第22頁 =====
  // ① b/7 = 4 (分數線除法)
  { type: 'divide_fraction', var: 'b', a: 7, b: 4, answer: 28, displayDenominator: 7 },
  // ② 4w = 56 (乘法)
  { type: 'multiply', var: 'w', a: 4, b: 56, answer: 14 },
  // ③ 16f = 112 (乘法)
  { type: 'multiply', var: 'f', a: 16, b: 112, answer: 7 },
  // ④ p/28 = 7 (分數線除法)
  { type: 'divide_fraction', var: 'p', a: 28, b: 7, answer: 196, displayDenominator: 28 },
  // ⑤ 22 = T/15 (分數線除法，反向)
  { type: 'divide_fraction', var: 'T', a: 15, b: 22, answer: 330, displayDenominator: 15, reversed: true },
  // ⑥ 12 = 48k (乘法)
  { type: 'multiply', var: 'k', a: 48, b: 12, answer: 0.25, fractionAnswer: '1/4' },

  // ===== 第23頁 =====
  // ⑨ 6y = 480 (乘法)
  { type: 'multiply', var: 'y', a: 6, b: 480, answer: 80 },
  // ⑩ y/5 = 42 (分數線除法)
  { type: 'divide_fraction', var: 'y', a: 5, b: 42, answer: 210, displayDenominator: 5 },
  // ⑪ y - 4*6 = 26 → y - 24 = 26 (減法)
  { type: 'subtract', var: 'y', a: 24, b: 26, answer: 50 },
];

// 題目總數
export const totalQuestions = questionBank.length;

// 根據索引獲取題目
export function getQuestion(index: number): Equation {
  return questionBank[index % questionBank.length];
}
