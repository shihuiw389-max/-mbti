/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MBTIResult, PetType } from '../types';
import { Copy, RotateCcw, Sparkles, AlertCircle, FileCode, CheckCircle } from 'lucide-react';
import { getStandaloneHtmlCode } from '../utils/standaloneHtml';

interface IdentityCardProps {
  petName: string;
  petType: PetType;
  score: number;
  result: MBTIResult;
  onRestart: () => void;
}

export default function IdentityCard({ petName, petType, score, result, onRestart }: IdentityCardProps) {
  const [showModal, setShowModal] = useState(false);
  const [copiedText, setCopiedText] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  // Generate dynamic vector illustrations
  const renderAvatar = () => {
    if (petType === 'cat') {
      return (
        <svg className="w-full h-full text-orange-400" viewBox="0 0 100 100" fill="none">
          <circle cx="50" cy="55" r="30" fill="#FFEFE6" />
          {/* Ears */}
          <path d="M25 35 L15 10 L38 28 Z" fill="#FFA366" />
          <path d="M29 32 L21 16 L37 27 Z" fill="#FFC299" />
          <path d="M75 35 L85 10 L62 28 Z" fill="#FFA366" />
          <path d="M71 32 L79 16 L63 27 Z" fill="#FFC299" />
          {/* Eyes */}
          <ellipse cx="38" cy="50" rx="4" ry="5.5" fill="#2E2E2E" />
          <ellipse cx="62" cy="50" rx="4" ry="5.5" fill="#2E2E2E" />
          <circle cx="37" cy="48" r="1.2" fill="white" />
          <circle cx="61" cy="48" r="1.2" fill="white" />
          {/* Cheeks */}
          <circle cx="31" cy="58" r="4.5" fill="#FFADAD" opacity="0.5" />
          <circle cx="69" cy="58" r="4.5" fill="#FFADAD" opacity="0.5" />
          {/* Nose & Mouth */}
          <polygon points="50,56 46,53 54,53" fill="#E06666" />
          <path d="M50 56 Q47 59 44 57 Q47 59 50 59 Q53 59 56 57 Q53 59 50 56" stroke="#2E2E2E" stroke-width="1.8" strokeLinecap="round" fill="none" />
          {/* Whiskers */}
          <path d="M18 54 L6 53 M18 59 L4 60 M18 64 L7 67" stroke="#FFC299" stroke-width="1.5" strokeLinecap="round" />
          <path d="M82 54 L94 53 M82 59 L96 60 M82 64 L93 67" stroke="#FFC299" stroke-width="1.5" strokeLinecap="round" />
          {/* Tag */}
          <ellipse cx="50" cy="85" rx="8" ry="4" fill="#FF8D8D" />
        </svg>
      );
    } else if (petType === 'dog') {
      return (
        <svg className="w-full h-full text-amber-500" viewBox="0 0 100 100" fill="none">
          <circle cx="50" cy="55" r="28" fill="#FFF2E6" />
          {/* Ears */}
          <path d="M25 32 Q15 25 12 45 Q10 65 22 55 Z" fill="#D97706" />
          <path d="M75 32 Q85 25 88 45 Q90 65 78 55 Z" fill="#D97706" />
          {/* Eyes */}
          <circle cx="36" cy="48" r="4.5" fill="#1C1917" />
          <circle cx="64" cy="48" r="4.5" fill="fill-amber-950" />
          <circle cx="34.5" cy="46" r="1" fill="white" />
          <circle cx="62.5" cy="46" r="1" fill="white" />
          {/* Cute spot */}
          <circle cx="28" cy="44" r="7" fill="#F59E0B" opacity="0.15" />
          {/* Nose */}
          <ellipse cx="50" cy="56" rx="5" ry="3.5" fill="#1C1917" />
          {/* Mouth */}
          <path d="M46 62 Q50 65 54 62" stroke="#1C1917" stroke-width="1.8" strokeLinecap="round" fill="none" />
          {/* Tongue */}
          <path d="M48 62 Q50 71 52 62 Z" fill="#F87171" />
          {/* Accents */}
          <circle cx="50" cy="81" r="5" fill="#F59E0B" />
        </svg>
      );
    } else {
      return (
        <svg className="w-full h-full text-sky-400" viewBox="0 0 100 100" fill="none">
          <circle cx="50" cy="55" r="28" fill="#F0F9FF" />
          {/* Fluffy Cheeks */}
          <path d="M22 55 Q14 55 18 45 Q22 35 30 42" fill="#E0F2FE" />
          <path d="M78 55 Q86 55 82 45 Q78 35 70 42" fill="#E0F2FE" />
          {/* Ears */}
          <ellipse cx="32" cy="24" rx="7" ry="12" fill="#BAE6FD" />
          <ellipse cx="32" cy="24" rx="4" ry="8" fill="#F0F9FF" />
          <ellipse cx="68" cy="24" rx="7" ry="12" fill="#BAE6FD" />
          <ellipse cx="68" cy="24" rx="4" ry="8" fill="#F0F9FF" />
          {/* Eyes */}
          <circle cx="38" cy="48" r="3.2" fill="#0369A1" />
          <circle cx="62" cy="48" r="3.2" fill="#0369A1" />
          <circle cx="37" cy="46" r="0.8" fill="white" />
          <circle cx="61" cy="46" r="0.8" fill="white" />
          {/* Nose */}
          <circle cx="50" cy="54" r="2.5" fill="#FDA4AF" />
          {/* Buck teeth */}
          <rect x="47" y="58" width="6" height="5" rx="1" fill="white" stroke="#38BDF8" strokeWidth="1" />
          {/* Sparkles */}
          <path d="M15 15 L17 10 L19 15 L24 17 L19 19 L17 24 L15 19 L10 17 Z" fill="#FCD34D" />
        </svg>
      );
    }
  };

  const copyShareText = () => {
    const summary = `🐾 我家宠物【${petName}】刚刚进行了宠物 MBTI 性格测试鉴定！
📊 鉴定结果：【${result.mbti}】${result.title} (${score}分)
📝 性格解析：${result.description}
👗 变装穿搭建议：${result.outfit}
🥩 顶级供奉膳食：${result.diet}
🐶🐱 快来给你的毛孩子测一下专属“宠物身份证”吧！`;

    navigator.clipboard.writeText(summary)
      .then(() => {
        setCopiedText(true);
        setTimeout(() => setCopiedText(false), 3000);
      })
      .catch(() => {
        alert(summary);
      });
  };

  const downloadStandaloneHtml = () => {
    setShowModal(true);
  };

  const executeCopyFullCode = () => {
    const code = getStandaloneHtmlCode();
    navigator.clipboard.writeText(code)
      .then(() => {
        setCopiedCode(true);
        setTimeout(() => setCopiedCode(false), 3000);
      })
      .catch(() => {
        alert("复制失败，请尝试其他浏览器或直接从控制台复制源码！");
      });
  };

  const subTypeLabel = petType === 'cat' ? '猫咪主子' : petType === 'dog' ? '修狗伙伴' : '神奇萌宠';

  return (
    <div className="w-full flex flex-col fade-in text-[#3a3a30]">
      <div className="text-center mb-5">
        <span className="px-3.5 py-1 bg-[#5a5a40] text-white text-[10px] sm:text-xs font-bold tracking-widest rounded-full uppercase shadow-xs">
          宠物专属性格身份证
        </span>
        <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#3a3a30] mt-2 pl-1 flex items-center justify-center gap-1.5">
          <span className="text-[#5a5a40]">{petName}</span>的测评鉴定书
        </h3>
      </div>

      {/* Driver license inspired physical card container */}
      <div id="physical-id-card" className="bg-white border-2 border-[#d9ccb9] p-4 sm:p-5 rounded-3xl shadow-[0_30px_70px_rgba(58,58,48,0.06)] relative overflow-hidden flex flex-col gap-4 text-[#3a3a30] transition duration-300">
        
        {/* Background MBTI Letters Watermark */}
        <div className="absolute right-[-16px] bottom-[-24px] opacity-[0.03] text-[115px] sm:text-[145px] font-black font-serif-cormorant tracking-tighter select-none pointer-events-none uppercase">
          {result.mbti}
        </div>

        {/* Card Top Branding banner */}
        <div className="flex justify-between items-start border-b border-[#d9ccb9]/60 pb-3 relative z-10">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-6 bg-[#5a5a40] rounded-sm"></div>
            <div>
              <p className="text-[9px] text-[#c9a063] font-bold tracking-wider uppercase leading-none font-serif-cormorant">宠物身份证</p>
              <h4 className="text-[11px] sm:text-xs font-serif font-bold text-[#3a3a30] leading-tight mt-0.5">大华中搞笑宠物联合会防丢失绿卡</h4>
            </div>
          </div>
          {/* SIM Chip Simulation with warm organic styling */}
          <div className="w-7 h-5.5 bg-[#f5f2ed] rounded-md border border-[#d9ccb9] opacity-75 flex flex-col justify-around p-[2.5px] shadow-xs">
            <div className="w-full h-[1px] bg-[#d9ccb9]"></div>
            <div className="w-full h-[1px] bg-[#d9ccb9]"></div>
          </div>
        </div>

        {/* Info Grid (Avatar & Profile fields) */}
        <div className="grid grid-cols-12 gap-4 relative z-10">
          {/* Avatar Area */}
          <div className="col-span-4 flex flex-col items-center">
            <div className="w-full aspect-square bg-[#f5f2ed]/50 rounded-2xl border border-[#d9ccb9] p-2 shadow-inner flex items-center justify-center relative overflow-hidden group">
              {renderAvatar()}
            </div>
            <span className="mt-2 px-2.5 py-0.5 bg-[#f5f2ed] text-[9px] text-[#5a5a40] font-bold rounded-full border border-[#d9ccb9]/40 shadow-xs leading-none">
              {subTypeLabel}
            </span>
          </div>

          {/* Core Spec Rows */}
          <div className="col-span-8 flex flex-col justify-center space-y-1.5 sm:space-y-2 text-xs text-[#5c5c4d]">
            <div className="flex items-center">
              <span className="w-14 text-stone-400 text-[10px] text-right font-medium pr-2">姓名：</span>
              <span className="font-bold text-[#3a3a30] text-sm">{petName}</span>
            </div>
            <div className="flex items-center">
              <span className="w-14 text-stone-400 text-[10px] text-right font-medium pr-2">物种：</span>
              <span className="font-semibold text-[#3a3a30]">{petType === 'cat' ? '喵星星' : petType === 'dog' ? '汪星星' : '元宇宙神奇异兽'}</span>
            </div>
            <div className="flex items-center">
              <span className="w-14 text-stone-400 text-[10px] text-right font-medium pr-2">性格代号：</span>
              <span className="px-2.5 py-0.5 bg-[#5a5a40] text-white rounded font-serif-cormorant font-bold tracking-wide text-[10px] shadow-xs">
                {result.mbti}
              </span>
            </div>
            <div className="flex items-center">
              <span className="w-14 text-stone-400 text-[10px] text-right font-medium pr-2">趣味称号：</span>
              <span className="font-serif font-bold text-[#c9a063] text-[11px] sm:text-xs">
                {result.title}
              </span>
            </div>
          </div>
        </div>

        {/* Personality text quote box */}
        <div className="bg-[#fcfaf6] rounded-2xl p-3.5 border border-[#d9ccb9]/50 shadow-inner relative z-10">
          <p className="text-[9px] font-bold text-[#5a5a40] mb-1.5 uppercase tracking-wider flex items-center gap-1.5 font-serif-cormorant">
            <Sparkles className="w-2.5 h-2.5" />
            <span>性格档案与深度解析</span>
          </p>
          <p className="text-[11px] sm:text-xs text-[#5c5c4d] leading-relaxed font-semibold italic">
            {result.description}
          </p>
        </div>

        {/* Metrics sliders */}
        <div className="bg-[#fdfbf7]/40 p-3 sm:p-4 rounded-2xl relative z-10 border border-[#d9ccb9]/40 shadow-xs space-y-2.5">
          <p className="text-[9px] font-bold text-stone-400 uppercase tracking-widest pl-0.5">● 行为特征维度</p>
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-[10px]">
            <div>
              <div className="flex justify-between font-bold text-[#5c5c4d] mb-1">
                <span>精神状态 (Energy)</span>
                <span>{result.metrics.energy}%</span>
              </div>
              <div className="w-full h-1.5 bg-[#f0ebe4] rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-[#5a5a40] to-[#5a5a40]/70 rounded-full" style={{ width: `${result.metrics.energy}%` }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between font-bold text-[#5c5c4d] mb-1">
                <span>社交倾向 (Social)</span>
                <span>{result.metrics.social}%</span>
              </div>
              <div className="w-full h-1.5 bg-[#f0ebe4] rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-[#c9a063] to-[#c9a063]/70 rounded-full" style={{ width: `${result.metrics.social}%` }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between font-bold text-[#5c5c4d] mb-1">
                <span>好奇拆家 (Curiosity)</span>
                <span>{result.metrics.curiosity}%</span>
              </div>
              <div className="w-full h-1.5 bg-[#f0ebe4] rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-[#8a8a70] to-[#8a8a70]/70 rounded-full" style={{ width: `${result.metrics.curiosity}%` }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between font-bold text-[#5c5c4d] mb-1">
                <span>粘人温顺 (Affection)</span>
                <span>{result.metrics.affection}%</span>
              </div>
              <div className="w-full h-1.5 bg-[#f0ebe4] rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-[#b2976c] to-[#b2976c]/70 rounded-full" style={{ width: `${result.metrics.affection}%` }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Feeding Suggestions list */}
        <div className="grid grid-cols-2 gap-2 relative z-10 text-[10px]">
          <div className="bg-[#fcfaf6] p-2.5 rounded-xl border border-[#d9ccb9]/50 flex flex-col justify-between">
            <div>
              <p className="font-bold text-[#5a5a40] flex items-center gap-1 mb-1 font-serif-cormorant">
                <span>👗</span>
                <span>变装搭配</span>
              </p>
              <p className="text-[10px] text-[#5c5c4d] font-semibold leading-tight">{result.outfit}</p>
            </div>
          </div>
          <div className="bg-[#f5f2ed]/50 p-2.5 rounded-xl border border-[#d9ccb9]/50 flex flex-col justify-between">
            <div>
              <p className="font-bold text-[#c9a063] flex items-center gap-1 mb-1 font-serif-cormorant">
                <span>🥩</span>
                <span>罐罐供奉 (Diet)</span>
              </p>
              <p className="text-[10px] text-[#5c5c4d] font-semibold leading-tight">{result.diet}</p>
            </div>
          </div>
        </div>

        {/* Dynamic Certified Stamp Overlay */}
        <div className="absolute right-4 bottom-22 w-18 h-18 border-2 border-[#c9a063]/60 text-[#c9a063]/70 rounded-full flex items-center justify-center font-serif font-black text-[9px] uppercase tracking-widest transform -rotate-12 opacity-80 select-none hidden sm:flex">
          宠协认证
        </div>

        {/* Security Barcode section */}
        <div className="mt-1 border-t border-dashed border-[#d9ccb9] pt-3 flex items-center justify-between relative z-10">
          <div className="flex flex-col">
            <span className="text-[8px] text-stone-400 leading-none font-bold uppercase tracking-widest">官方防伪安全认证</span>
            <span className="text-[9px] font-mono tracking-wider font-semibold text-stone-500 uppercase mt-1 leading-none">
              DECIBEL-SAFE-0527
            </span>
          </div>
          {/* Barcode drawing */}
          <div className="flex flex-col items-end gap-0.5">
            <div className="flex h-5 items-stretch bg-stone-800 py-[1px] px-[3px]">
              <div className="w-[3px] bg-white"></div>
              <div className="w-[2px] bg-black"></div>
              <div className="w-[1px] bg-white"></div>
              <div className="w-[3px] bg-black"></div>
              <div className="w-[1px] bg-white"></div>
              <div className="w-[2px] bg-black"></div>
              <div className="w-[2px] bg-white"></div>
              <div className="w-[1px] bg-black"></div>
              <div className="w-[1px] bg-white"></div>
              <div className="w-[3px] bg-black"></div>
              <div className="w-[1px] bg-white"></div>
              <div className="w-[2px] bg-black"></div>
              <div className="w-[3px] bg-white"></div>
              <div className="w-[1px] bg-black"></div>
            </div>
            <span className="text-[7px] font-mono text-stone-400 leading-none">
              PET-{result.mbti}-{score}
            </span>
          </div>
        </div>
      </div>

      {/* Sharing buttons */}
      <div className="mt-5 space-y-3 px-1">
        <button
          type="button"
          onClick={copyShareText}
          className="w-full py-4 bg-[#5a5a40] hover:bg-[#484833] text-white font-semibold rounded-full transition-all duration-200 flex items-center justify-center gap-2 text-xs shadow-xs cursor-pointer"
        >
          <Copy className="w-4 h-4" />
          <span>复制鉴定总结 (粘贴分享微信/小红书)</span>
        </button>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={onRestart}
            className="py-3 bg-white hover:bg-stone-50 border border-[#d9ccb9] text-[#5c5c50] font-bold rounded-full transition duration-200 flex items-center justify-center gap-1.5 text-xs cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>重测一次</span>
          </button>
          <button
            type="button"
            onClick={downloadStandaloneHtml}
            className="py-3 bg-[#f5f2ed] hover:bg-[#eae6de] border border-[#d9ccb9] text-[#5a5a40] font-bold rounded-full transition duration-200 flex items-center justify-center gap-1.5 text-xs cursor-pointer"
          >
            <FileCode className="w-3.5 h-3.5" />
            <span>打包 H5 源码</span>
          </button>
        </div>
      </div>

      {/* Copy notification banner */}
      {copiedText && (
        <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 bg-stone-900/90 backdrop-blur-md text-white py-2.5 px-5 rounded-full text-xs font-semibold shadow-md z-50 flex items-center gap-1.5 transition">
          <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
          <span>已成功复制鉴定报告，快去朋友圈秀起来吧 🐾</span>
        </div>
      )}

      {/* Offline Standalone code popup template */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#fdfbf7] border border-[#d9ccb9] rounded-3xl w-full max-w-lg shadow-2xl p-6 relative flex flex-col max-h-[85vh] fade-in text-[#3a3a30]">
            <h5 className="text-base font-serif font-bold text-[#3a3a30] mb-1 flex items-center gap-1.5">
              <FileCode className="text-[#5a5a40] w-5 h-5" />
              <span>打包下载 H5 单文件源码</span>
            </h5>
            <p className="text-[11px] text-[#5c5c4d] mb-4 leading-relaxed">
              为了实现您的本地运行需求，我们为您将所有的 HTML、CSS 样式、动态 SVG 宠物绘制以及 JS 测试核心逻辑，全部打包进了一个独立的 HTML 代码中。双击或拖拽进入任何浏览器即可一键测试运行！
            </p>

            <div className="flex-1 overflow-auto rounded-2xl border border-[#d9ccb9]/60 bg-white p-4 mb-4 font-mono text-[9px] text-stone-500 whitespace-pre scrollbar-thin select-all">
              {getStandaloneHtmlCode()}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={executeCopyFullCode}
                className="flex-1 py-3 bg-[#5a5a40] hover:bg-[#484833] text-white font-bold rounded-full text-xs transition flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
              >
                {copiedCode ? <CheckCircle className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedCode ? "全部网页源码已复制！" : "复制完整网页代码"}</span>
              </button>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="px-5 py-3 bg-stone-100 hover:bg-stone-200 text-[#5c5c50] font-bold rounded-full text-xs transition cursor-pointer"
              >
                关闭
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
