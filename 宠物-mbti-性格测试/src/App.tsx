/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { TestState, PetType } from './types';
import { questions, getResultFromScore } from './questions';
import IdentityCard from './components/IdentityCard';
import { Sparkles, ArrowRight, ArrowLeft } from 'lucide-react';

export default function App() {
  const [state, setState] = useState<TestState>({
    currentStep: 'welcome',
    petName: '',
    petType: 'cat',
    currentQuestionIndex: 0,
    answers: {},
  });

  const handleStart = (name: string, type: PetType) => {
    if (!name.trim()) return;
    setState(prev => ({
      ...prev,
      petName: name.trim(),
      petType: type,
      currentStep: 'testing',
      currentQuestionIndex: 0,
      answers: {},
    }));
  };

  const handleSelectOption = (questionId: number, score: number) => {
    setState(prev => {
      const nextAnswers = { ...prev.answers, [questionId]: score };
      const isLast = prev.currentQuestionIndex === questions.length - 1;

      if (isLast) {
        return {
          ...prev,
          answers: nextAnswers,
          currentStep: 'result'
        };
      } else {
        return {
          ...prev,
          answers: nextAnswers,
          currentQuestionIndex: prev.currentQuestionIndex + 1
        };
      }
    });
  };

  const handlePrev = () => {
    if (state.currentQuestionIndex > 0) {
      setState(prev => ({
        ...prev,
        currentQuestionIndex: prev.currentQuestionIndex - 1
      }));
    }
  };

  const handleRestart = () => {
    setState({
      currentStep: 'welcome',
      petName: '',
      petType: 'cat',
      currentQuestionIndex: 0,
      answers: {},
    });
  };

  // Quick inputs inside the Welcome screen
  const [tempName, setTempName] = useState('');
  const [tempType, setTempType] = useState<PetType>('cat');

  // Sum scores to calculate result
  const calculatedScore = (Object.values(state.answers) as number[]).reduce((acc, curr) => acc + curr, 0);
  const mbtiResult = getResultFromScore(calculatedScore);

  return (
    <div className="min-h-screen bg-[#f5f2ed] flex flex-col items-center justify-center p-3 sm:p-6 md:py-12">
      {/* Outer shell mimicking a modern portrait-oriented mobile frame */}
      <main className="w-full max-w-sm sm:max-w-md bg-[#fdfbf7] rounded-3xl shadow-[0_45px_100px_rgba(58,58,48,0.06)] overflow-hidden relative border border-[#d9ccb9]/60 flex flex-col min-h-[665px] text-[#3a3a30]">
        {/* Top Decorative accent */}
        <div className="h-1.5 w-full bg-[#5a5a40]"></div>

        {/* SCREEN 1: WELCOME */}
        {state.currentStep === 'welcome' && (
          <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between fade-in">
            <div className="text-center mt-4">
              <div className="inline-flex items-center justify-center p-3 bg-[#f5f2ed] border border-[#d9ccb9]/40 rounded-2xl mb-4">
                <Sparkles className="w-7 h-7 text-[#5a5a40]" />
              </div>
              <h1 className="text-2xl font-serif font-bold text-[#3a3a30] tracking-tight">宠物 MBTI 性格测试</h1>
              <p className="text-xs text-[#c9a063] font-bold tracking-widest uppercase mt-1.5 font-serif-cormorant italic">宠物性格特质鉴定测试</p>
              <p className="text-xs sm:text-sm text-[#5c5c4d] mt-4 leading-relaxed px-1 font-medium">
                TA是高冷得让人害怕的暗夜幕后黑特工，还是没心没肺的终极拆家显眼包？最懂铲屎官的趣味脑热评测，为您生成极具幽默感的宠物“防走丢专属身份证卡片”。
              </p>
            </div>

            <div className="my-6 space-y-5">
              {/* Pet Name input */}
              <div>
                <label className="block text-[#5c5c50] text-xs font-bold tracking-wider mb-2 pl-1 uppercase">
                  1. 宠物名字
                </label>
                <input
                  type="text"
                  value={tempName}
                  onChange={(e) => setTempName(e.target.value)}
                  placeholder="输入TA的小名 (如：小福泥, 喵酱, 墩墩...)"
                  className="w-full px-4 py-3.5 rounded-2xl bg-white border border-[#d9ccb9] focus:outline-none focus:ring-2 focus:ring-[#5a5a40]/20 focus:border-[#5a5a40] text-[#3a3a30] font-bold text-center transition placeholder:text-stone-300 text-sm"
                />
              </div>

              {/* Pet Category type switcher */}
              <div>
                <label className="block text-[#5c5c50] text-xs font-bold tracking-wider mb-2 pl-1 uppercase">
                  2. 宠物物种
                </label>
                <div className="grid grid-cols-3 gap-3">
                  <button
                    type="button"
                    onClick={() => setTempType('cat')}
                    className={`py-3 px-2 rounded-2xl border text-center flex flex-col items-center justify-center gap-1.5 transition active:scale-95 cursor-pointer ${
                      tempType === 'cat'
                        ? 'border-[#5a5a40] bg-[#f5f2ed] text-[#5a5a40] font-extrabold ring-1 ring-[#5a5a40]/40'
                        : 'border-[#d9ccb9]/50 bg-white text-stone-500 hover:border-[#5a5a40]/35'
                    }`}
                  >
                    <span className="text-xl">🐱</span>
                    <span className="text-xs font-semibold">小猫咪</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTempType('dog')}
                    className={`py-3 px-2 rounded-2xl border text-center flex flex-col items-center justify-center gap-1.5 transition active:scale-95 cursor-pointer ${
                      tempType === 'dog'
                        ? 'border-[#5a5a40] bg-[#f5f2ed] text-[#5a5a40] font-extrabold ring-1 ring-[#5a5a40]/40'
                        : 'border-[#d9ccb9]/50 bg-white text-stone-500 hover:border-[#5a5a40]/35'
                    }`}
                  >
                    <span className="text-xl">🐶</span>
                    <span className="text-xs font-semibold">小狗狗</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTempType('other')}
                    className={`py-3 px-2 rounded-2xl border text-center flex flex-col items-center justify-center gap-1.5 transition active:scale-95 cursor-pointer ${
                      tempType === 'other'
                        ? 'border-[#5a5a40] bg-[#f5f2ed] text-[#5a5a40] font-extrabold ring-1 ring-[#5a5a40]/40'
                        : 'border-[#d9ccb9]/50 bg-white text-stone-500 hover:border-[#5a5a40]/35'
                    }`}
                  >
                    <span className="text-xl">🐹</span>
                    <span className="text-xs font-semibold">小异宠</span>
                  </button>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleStart(tempName, tempType)}
              disabled={!tempName.trim()}
              className={`w-full py-4 font-semibold rounded-full shadow-xs transition-all transform active:scale-95 flex items-center justify-center gap-2 cursor-pointer ${
                tempName.trim()
                  ? 'bg-[#5a5a40] hover:bg-[#484833] text-white shadow-stone-100 tracking-wider text-sm font-bold'
                  : 'bg-stone-100 text-stone-300 cursor-not-allowed text-sm'
              }`}
            >
              <span>开启趣味测试</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <div className="text-center text-[10px] text-stone-400 mt-4 font-semibold uppercase tracking-wider">
              已为您适配16种高精确度宠物黑话结局 🐾 离线纯前端版
            </div>
          </div>
        )}

        {/* SCREEN 2: TESTING FLUID QUESTIONS */}
        {state.currentStep === 'testing' && (
          <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between fade-in">
            {/* Dynamic Status Progress indicators */}
            <div>
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="text-[#5a5a40] font-bold tracking-widest pl-1 uppercase font-serif-cormorant italic text-sm">
                  步骤 02 / 问题 {state.currentQuestionIndex + 1}
                </span>
                <span className="text-stone-400 pr-1 font-semibold text-[11px]">
                  <b className="text-[#3a3a30] font-bold">
                    {Math.round((state.currentQuestionIndex / questions.length) * 100)}%
                  </b>{' '}
                  已完成
                </span>
              </div>
              {/* Progress pill fill bar */}
              <div className="w-full h-1.5 bg-[#f5f2ed] rounded-full overflow-hidden shadow-inner">
                <div
                  className="h-full bg-[#5a5a40] rounded-full transition-all duration-300"
                  style={{ width: `${(state.currentQuestionIndex / questions.length) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Test Question description block */}
            <div className="my-6 flex-1 flex flex-col justify-center">
              <span className="inline-block px-2.5 py-1 text-[10px] bg-white text-[#5a5a40] border border-[#d9ccb9]/50 rounded-lg self-start font-bold mb-3">
                {state.petType === 'cat' ? '🐱 喵星档案' : state.petType === 'dog' ? '🐶 汪汪探秘' : '🐹 异度空间'}
              </span>
              <h2 className="text-base sm:text-lg font-serif font-bold text-[#3a3a30] leading-snug">
                {questions[state.currentQuestionIndex].text.replace('TA', state.petName)}
              </h2>

              {/* Dynamic options clickable */}
              <div className="space-y-2.5 mt-6">
                {(['A', 'B', 'C', 'D'] as const).map(key => {
                  const opt = questions[state.currentQuestionIndex].options[key];
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleSelectOption(questions[state.currentQuestionIndex].id, opt.score)}
                      className="w-full text-left p-4 rounded-xl border border-[#d9ccb9]/60 hover:border-[#5a5a40] hover:bg-[#f5f2ed]/50 bg-white text-[#3a3a30] text-xs sm:text-sm font-medium transition active:scale-[0.98] duration-150 flex gap-3 shadow-xs cursor-pointer items-center"
                    >
                      <span className="inline-flex w-5.5 h-5.5 items-center justify-center rounded-md bg-[#f5f2ed] text-[10px] font-bold text-[#5a5a40] border border-[#d9ccb9]/40 shrink-0">
                        {key}
                      </span>
                      <span>{opt.text}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom step controller */}
            <div className="flex items-center justify-between border-t border-[#d9ccb9]/40 pt-4 mt-2">
              <button
                type="button"
                onClick={handlePrev}
                disabled={state.currentQuestionIndex === 0}
                className={`flex items-center gap-1 text-xs font-bold transition py-1 ${
                  state.currentQuestionIndex === 0
                    ? 'text-stone-300 pointer-events-none'
                    : 'text-[#5a5a40] hover:text-[#3a3a30] cursor-pointer'
                }`}
              >
                <ArrowLeft className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>返回上题</span>
              </button>
              <span className="text-[10px] text-stone-400 font-semibold uppercase tracking-wider">
                纯前端计算 • 免流量
              </span>
            </div>
          </div>
        )}

        {/* SCREEN 3: TEST SUMMARY CARD (IDENTITY badge) */}
        {state.currentStep === 'result' && (
          <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between overflow-y-auto max-h-[85vh]">
            <IdentityCard
              petName={state.petName}
              petType={state.petType}
              score={calculatedScore}
              result={mbtiResult}
              onRestart={handleRestart}
            />
          </div>
        )}
      </main>
    </div>
  );
}
