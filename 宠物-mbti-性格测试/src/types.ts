/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type PetType = 'dog' | 'cat' | 'other';

export interface ScoreRange {
  min: number;
  max: number;
}

export interface MBTIResult {
  mbti: string;
  title: string;
  subTitle: string;
  description: string;
  outfit: string;
  diet: string;
  metrics: {
    energy: number;   // 精神状态/精力
    social: number;   // 社交属性
    curiosity: number;// 好奇探索
    affection: number;// 粘人温顺
  };
}

export interface QuestionOption {
  text: string;
  score: number;
}

export interface Question {
  id: number;
  text: string;
  options: {
    A: QuestionOption;
    B: QuestionOption;
    C: QuestionOption;
    D: QuestionOption;
  };
}

export interface TestState {
  currentStep: 'welcome' | 'testing' | 'result';
  petName: string;
  petType: PetType;
  currentQuestionIndex: number;
  answers: { [questionId: number]: number }; // score chosen for each question
}
