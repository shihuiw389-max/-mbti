/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { questions, mbtiResults } from '../questions';

export const getStandaloneHtmlCode = (): string => {
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>宠物 MBTI 性格测试 - 专属身份证</title>
    <!-- Tailwind CSS CDN -->
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['"Inter"', '"PingFang SC"', '"Microsoft YaHei"', 'sans-serif'],
                        rounded: ['"Quicksand"', '"PingFang SC"', 'sans-serif']
                    },
                    colors: {
                        pastel: {
                            warm: '#FFF8F3', // Cream background
                            peach: '#FFECE0',
                            rose: '#FFEAEA',
                            sage: '#EAF4EF',
                            slate: '#F1F5F9',
                        }
                    }
                }
            }
        }
    </script>
    <!-- Google Fonts for premium feels -->
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Quicksand:wght@500;600;700&display=swap" rel="stylesheet">
    <style>
        body {
            font-family: 'Inter', 'PingFang SC', sans-serif;
            background: linear-gradient(135deg, #FFF6F0 0%, #FFF0F5 50%, #EBF4FF 100%);
            min-height: 100vh;
        }
        /* Custom scrollbar */
        ::-webkit-scrollbar {
            width: 6px;
        }
        ::-webkit-scrollbar-track {
            background: transparent;
        }
        ::-webkit-scrollbar-thumb {
            background: #E5E7EB;
            border-radius: 999px;
        }
        .fade-in {
            animation: fadeIn 0.4s ease-out forwards;
        }
        .slide-up {
            animation: slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        @keyframes slideUp {
            from { opacity: 0; transform: translateY(16px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .mbti-progress-bar {
            transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        /* Glassmorphism card */
        .glass-panel {
            background: rgba(255, 255, 255, 0.85);
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.5);
            box-shadow: 0 10px 30px -10px rgba(120, 80, 60, 0.08);
        }
    </style>
</head>
<body class="flex flex-col items-center justify-center p-3 sm:p-6 overflow-x-hidden md:py-12">

    <!-- Container designed like a mobile H5 layout, perfectly centered on desktop -->
    <main class="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden relative border border-orange-100/40 flex flex-col min-h-[660px]">
        
        <!-- App Top Header Decorative -->
        <div class="h-2 w-full bg-gradient-to-r from-orange-300 via-rose-300 to-sky-300"></div>

        <!-- 1. WELCOME SCREEN -->
        <div id="screen-welcome" class="p-6 sm:p-8 flex-1 flex flex-col justify-between fade-in">
            <div class="text-center mt-4">
                <div class="inline-flex items-center justify-center p-3 bg-orange-50 rounded-2xl mb-4 animate-bounce">
                    <!-- Heart paws icon -->
                    <svg class="w-8 h-8 text-orange-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="currentColor" fill-opacity="0.1"/>
                        <circle cx="9" cy="9.5" r="1.5" fill="currentColor"/>
                        <circle cx="15" cy="9.5" r="1.5" fill="currentColor"/>
                        <circle cx="12" cy="13" r="1" fill="currentColor"/>
                    </svg>
                </div>
                <h1 class="text-2xl font-bold text-gray-800 tracking-tight">宠物 MBTI 性格测试</h1>
                <p class="text-xs text-orange-400/80 font-medium tracking-wide uppercase mt-1">宠物性格特质鉴定测试</p>
                <p class="text-sm text-gray-500 mt-3 leading-relaxed">
                    TA是自律得令人害怕的猫界特工，还是没心没肺的拆家永动机？测测便知！生成专属宠物“身份证卡片”。
                </p>
            </div>

            <div class="my-8 space-y-5">
                <!-- Pet Name Input -->
                <div>
                    <label class="block text-gray-600 text-sm font-medium mb-2 pl-1">宠物名字</label>
                    <input type="text" id="pet-name-input" placeholder="输入TA的小名 (例如：小福泥, 喵酱...)" 
                           class="w-full px-4 py-3.5 rounded-2xl bg-orange-50/40 border border-orange-100 focus:outline-none focus:ring-2 focus:ring-orange-300 text-gray-800 font-medium text-center transition placeholder:text-gray-300">
                </div>

                <!-- Pet Type Select -->
                <div>
                    <label class="block text-gray-600 text-sm font-medium mb-2 pl-1">宠物物种</label>
                    <div class="grid grid-cols-3 gap-3">
                        <button type="button" onclick="selectPetType('cat')" id="btn-type-cat" class="pet-type-btn py-3 px-2 rounded-2xl border text-center flex flex-col items-center justify-center gap-1.5 transition active:scale-95 border-orange-200 bg-orange-50/50 text-orange-500 font-semibold ring-2 ring-orange-200">
                            <span class="text-xl">🐱</span>
                            <span class="text-xs">小猫咪</span>
                        </button>
                        <button type="button" onclick="selectPetType('dog')" id="btn-type-dog" class="pet-type-btn py-3 px-2 rounded-2xl border text-center flex flex-col items-center justify-center gap-1.5 transition active:scale-95 border-gray-100 bg-white text-gray-500">
                            <span class="text-xl">🐶</span>
                            <span class="text-xs">小狗狗</span>
                        </button>
                        <button type="button" onclick="selectPetType('other')" id="btn-type-other" class="pet-type-btn py-3 px-2 rounded-2xl border text-center flex flex-col items-center justify-center gap-1.5 transition active:scale-95 border-gray-100 bg-white text-gray-500">
                            <span class="text-xl">🐹</span>
                            <span class="text-xs">小异宠</span>
                        </button>
                    </div>
                </div>
            </div>

            <button type="button" onclick="startTest()" class="w-full py-4 bg-orange-400 hover:bg-orange-500 text-white font-semibold rounded-2xl shadow-md hover:shadow-lg transition-all transform active:scale-[0.98] flex items-center justify-center gap-2">
                <span>开启趣味评测</span>
                <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
            </button>
            <div class="text-center text-[10px] text-gray-400 mt-4">已为您适配16种高精确度宠物黑话结局 🐾</div>
        </div>

        <!-- 2. TESTING SCREEN -->
        <div id="screen-testing" class="hidden p-5 sm:p-6 flex-1 flex flex-col justify-between fade-in">
            <!-- Progress Row -->
            <div>
                <div class="flex items-center justify-between text-xs mb-2">
                    <span class="text-orange-400 font-semibold uppercase tracking-widest pl-1" id="question-index-txt">问题 1/10</span>
                    <span class="text-gray-400 pr-1 font-medium"><b class="text-gray-700 font-semibold" id="questions-completed">10%</b> 已完成</span>
                </div>
                <!-- Interactive Progress bar -->
                <div class="w-full h-2 bg-orange-50 rounded-full overflow-hidden">
                    <div id="mbti-bar-fill" class="mbti-progress-bar h-full bg-gradient-to-r from-orange-300 to-rose-400 rounded-full" style="width: 10%"></div>
                </div>
            </div>

            <!-- Question Card Body -->
            <div class="my-6 flex-1 flex flex-col justify-center">
                <span id="question-speaker" class="inline-block px-2.5 py-1 text-[10px] bg-rose-50 text-rose-500 rounded-lg self-start font-medium mb-3">🐶 场景探测</span>
                <h2 id="question-text" class="text-lg font-bold text-gray-800 leading-snug">当家里突然来了陌生客人时，TA会做什么反应呢？</h2>
                
                <!-- Options Container -->
                <div class="space-y-3.5 mt-6" id="options-list">
                    <!-- Option items are loaded dynamically -->
                </div>
            </div>

            <!-- Footer navigation -->
            <div class="flex items-center justify-between border-t border-gray-100 pt-4 mt-2">
                <button type="button" onclick="prevQuestion()" id="btn-prev-question" class="flex items-center gap-1.5 text-xs text-gray-400 hover:text-gray-600 font-medium transition py-1">
                    <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                        <line x1="19" y1="12" x2="5" y2="12"></line>
                        <polyline points="12 19 5 12 12 5"></polyline>
                    </svg>
                    <span>返回上题</span>
                </button>
                <span class="text-[10px] text-gray-300">纯前端计算 • 免流量</span>
            </div>
        </div>

        <!-- 3. RESULT SCREEN (IDENTITY CARD CARD) -->
        <div id="screen-result" class="hidden p-5 sm:p-6 flex-1 flex flex-col justify-between overflow-y-auto fade-in">
            
            <div class="text-center mb-4">
                <span class="px-3 py-1 bg-gradient-to-r from-orange-400 to-rose-400 text-white text-[10px] font-semibold tracking-widest rounded-full uppercase">
                    宠物专属性格身份证
                </span>
                <h3 class="text-xl font-extrabold text-gray-800 mt-2 pl-1 flex items-center justify-center gap-1.5">
                    <span id="result-p-name" class="text-orange-500">小福泥</span>的测评鉴定书
                </h3>
            </div>

            <!-- Physical ID Card Wrapper -->
            <div id="mbti-physical-id-card" class="bg-gradient-to-br from-orange-50 via-rose-50 to-sky-100 rounded-3xl p-5 shadow-lg border border-white relative overflow-hidden flex flex-col gap-4 text-gray-800">
                
                <!-- Card Watermark Background -->
                <div class="absolute right-[-20px] bottom-[-20px] opacity-[0.06] text-[130px] font-black rounded font-rounded pointer-events-none" id="card-mbti-bg">ISTP</div>
                
                <!-- Card Header -->
                <div class="flex justify-between items-start border-b border-orange-200/50 pb-3 relative z-10">
                    <div class="flex items-center gap-2">
                        <div class="w-1.5 h-6 bg-orange-400 rounded-md"></div>
                        <div>
                            <p class="text-[10px] text-gray-400 font-medium tracking-wider uppercase leading-none">宠物身份证</p>
                            <h4 class="text-xs font-bold text-gray-700 leading-tight mt-0.5">大华中逗趣宠物防走丢卡</h4>
                        </div>
                    </div>
                    <!-- Chip icon decoration -->
                    <div class="w-6 h-5 bg-gradient-to-br from-amber-300 to-amber-100 rounded-md border border-amber-400/40 opacity-70 flex flex-col justify-around p-[2px]">
                        <div class="w-full h-[1px] bg-amber-400/50"></div>
                        <div class="w-full h-[1px] bg-amber-400/50"></div>
                    </div>
                </div>

                <!-- Main Content Row -->
                <div class="grid grid-cols-12 gap-3 relative z-10">
                    <!-- Left: Avatar -->
                    <div class="col-span-4 flex flex-col items-center">
                        <div class="w-full aspect-square bg-white rounded-2xl border-2 border-orange-200/60 p-2 shadow-inner flex items-center justify-center relative overflow-hidden" id="card-avatar-box">
                            <!-- Inlined dynamic illustrations -->
                        </div>
                        <span class="mt-1.5 px-2 py-0.5 bg-orange-400/10 text-[9px] text-orange-500 font-bold rounded-full border border-orange-300/20" id="card-p-type-lbl">猫咪型</span>
                    </div>

                    <!-- Right: Specs List -->
                    <div class="col-span-8 space-y-1.5 text-xs text-gray-700 flex flex-col justify-center">
                        <div class="flex items-center">
                            <span class="w-14 text-gray-400 text-[10px] text-right font-medium pr-2">姓名：</span>
                            <span class="font-bold text-gray-800" id="card-pet-name">小火炉</span>
                        </div>
                        <div class="flex items-center">
                            <span class="w-14 text-gray-400 text-[10px] text-right font-medium pr-2">属性类别：</span>
                            <span class="font-bold text-gray-800" id="card-type-name">猫咪</span>
                        </div>
                        <div class="flex items-center">
                            <span class="w-14 text-gray-400 text-[10px] text-right font-medium pr-2">性格代号：</span>
                            <span class="px-2 py-0.5 bg-orange-400 text-white rounded font-black tracking-wide text-[10px] font-rounded" id="card-mbti-type">INFP</span>
                        </div>
                        <div class="flex items-center">
                            <span class="w-14 text-gray-400 text-[10px] text-right font-medium pr-2">趣味称号：</span>
                            <span class="font-extrabold text-orange-600 text-[11px]" id="card-fun-title">作妖显眼包</span>
                        </div>
                    </div>
                </div>

                <!--性格解析 (Quote box) -->
                <div class="bg-white/60 rounded-2xl p-3 border border-orange-100/50 relative z-10">
                    <p class="text-[9px] font-bold text-orange-400 mb-1 uppercase tracking-wider pl-0.5">● 性格解析</p>
                    <p class="text-[11px] text-gray-600 leading-normal font-medium" id="card-mbti-description">
                        经常盯着一处空无一物的墙壁发愣两个小时...
                    </p>
                </div>

                <!-- 蛛网或属性条 -->
                <div class="space-y-1.5 bg-white/40 p-3 rounded-2xl relative z-10 border border-orange-50/20">
                    <p class="text-[9px] font-bold text-gray-400 uppercase tracking-widest pl-0.5">● 维数分析</p>
                    <div class="grid grid-cols-2 gap-x-4 gap-y-1.5 text-[10px]">
                        <div>
                            <div class="flex justify-between font-semibold text-gray-600 mb-0.5">
                                <span>精神气场 (Energy)</span>
                                <span id="bar-energy-val">70%</span>
                            </div>
                            <div class="w-full h-1.5 bg-gray-200/50 rounded-full overflow-hidden">
                                <div class="h-full bg-orange-400 rounded-full" id="bar-energy-fill" style="width: 70%"></div>
                            </div>
                        </div>
                        <div>
                            <div class="flex justify-between font-semibold text-gray-600 mb-0.5">
                                <span>社交指数 (Social)</span>
                                <span id="bar-social-val">40%</span>
                            </div>
                            <div class="w-full h-1.5 bg-gray-200/50 rounded-full overflow-hidden">
                                <div class="h-full bg-sky-400 rounded-full" id="bar-social-fill" style="width: 40%"></div>
                            </div>
                        </div>
                        <div>
                            <div class="flex justify-between font-semibold text-gray-600 mb-0.5">
                                <span>求知猎奇 (Curiosity)</span>
                                <span id="bar-curiosity-val">80%</span>
                            </div>
                            <div class="w-full h-1.5 bg-gray-200/50 rounded-full overflow-hidden">
                                <div class="h-full bg-emerald-400 rounded-full" id="bar-curiosity-fill" style="width: 80%"></div>
                            </div>
                        </div>
                        <div>
                            <div class="flex justify-between font-semibold text-gray-600 mb-0.5">
                                <span>粘人温顺 (Affection)</span>
                                <span id="bar-affection-val">90%</span>
                            </div>
                            <div class="w-full h-1.5 bg-gray-200/50 rounded-full overflow-hidden">
                                <div class="h-full bg-pink-400 rounded-full" id="bar-affection-fill" style="width: 90%"></div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Suggestion boxes -->
                <div class="grid grid-cols-2 gap-2 relative z-10 text-[10px]">
                    <div class="bg-amber-100/30 p-2.5 rounded-xl border border-amber-200/30">
                        <div class="flex items-center gap-1 font-bold text-amber-600 mb-1">
                            <span>👗</span>
                            <span>专属穿搭</span>
                        </div>
                        <p class="text-[10px] text-gray-600 leading-tight font-medium" id="card-suit-outfit">小斗篷</p>
                    </div>
                    <div class="bg-red-50/70 p-2.5 rounded-xl border border-red-100/30">
                        <div class="flex items-center gap-1 font-bold text-rose-500 mb-1">
                            <span>🥩</span>
                            <span>供奉法门</span>
                        </div>
                        <p class="text-[10px] text-gray-600 leading-tight font-medium" id="card-diet-sugg">生骨肉磨牙棒</p>
                    </div>
                </div>

                <!-- Barcode decorative bottom -->
                <div class="mt-2 border-t border-dashed border-orange-200 pt-2.5 flex items-center justify-between relative z-10">
                    <div class="flex flex-col">
                        <span class="text-[8px] text-gray-400 leading-none">安全认证防伪卡</span>
                        <span class="text-[9px] font-mono tracking-wider font-semibold text-gray-600 uppercase mt-0.5">DECIBEL-SAFE-0527</span>
                    </div>
                    <!-- Generative simulated barcode -->
                    <div class="flex flex-col items-end gap-0.5">
                        <div class="flex h-5 items-stretch bg-gray-800 py-[1px] px-[3px]">
                            <div class="w-[3px] bg-white"></div>
                            <div class="w-[2px] bg-black"></div>
                            <div class="w-[1px] bg-white"></div>
                            <div class="w-[3px] bg-black"></div>
                            <div class="w-[1px] bg-white"></div>
                            <div class="w-[2px] bg-black"></div>
                            <div class="w-[2px] bg-white"></div>
                            <div class="w-[1px] bg-black"></div>
                            <div class="w-[1px] bg-white"></div>
                            <div class="w-[3px] bg-black"></div>
                            <div class="w-[1px] bg-white"></div>
                            <div class="w-[2px] bg-black"></div>
                            <div class="w-[3px] bg-white"></div>
                            <div class="w-[1px] bg-black"></div>
                        </div>
                        <span class="text-[7px] font-mono text-gray-400 leading-none" id="card-barcode-no">PET-9048-2026</span>
                    </div>
                </div>
            </div>

            <!-- Share & Download Section -->
            <div class="mt-6 space-y-3 pl-1 pr-1">
                <button type="button" onclick="copyShareText()" class="w-full py-3.5 bg-orange-100 hover:bg-orange-200 text-orange-600 font-bold rounded-2xl transition flex items-center justify-center gap-2 text-xs">
                    <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                    </svg>
                    <span>复制鉴定总结 (粘贴分享微信/小红书)</span>
                </button>

                <div class="grid grid-cols-2 gap-2">
                    <button type="button" onclick="restartTest()" class="py-3 bg-gray-50 hover:bg-gray-100 text-gray-600 font-bold rounded-2xl border border-gray-100 transition flex items-center justify-center gap-1.5 text-xs">
                        <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                            <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"></path>
                        </svg>
                        <span>重测一次</span>
                    </button>
                    <button type="button" onclick="getH5Code()" class="py-3 bg-rose-50 hover:bg-rose-100 border border-rose-100 text-rose-500 font-bold rounded-2xl transition flex items-center justify-center gap-1.5 text-xs">
                        <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                            <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path>
                            <rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect>
                        </svg>
                        <span>打包下载源码</span>
                    </button>
                </div>
            </div>
        </div>

    </main>

    <!-- Modal for showing copy code -->
    <div id="code-modal" class="hidden fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
        <div class="bg-white rounded-3xl w-full max-w-lg shadow-2xl p-6 relative flex flex-col max-h-[85vh]">
            <h5 class="text-base font-bold text-gray-800 mb-1">打包下载 H5 单文件源码</h5>
            <p class="text-xs text-gray-500 mb-4">您可以直接复制此代码，在本地新建一个以 <b>.html</b> 结尾的文件（如 pet_mbti.html）并粘贴进去，即可在本地浏览器中直接拖放测试！</p>
            
            <div class="flex-1 overflow-auto rounded-2xl border border-gray-100 bg-gray-50 p-4 mb-4 font-mono text-[10px] text-gray-600 whitespace-pre-wrap select-all" id="code-box-content">
                加载中...
            </div>

            <div class="flex items-center gap-2">
                <button type="button" onclick="copyFullCode()" class="flex-1 py-3 bg-orange-400 hover:bg-orange-500 text-white font-bold rounded-2xl text-xs transition flex items-center justify-center gap-1.5">
                    复制全部网页代码
                </button>
                <button type="button" onclick="closeCodeModal()" class="px-5 py-3 bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold rounded-2xl text-xs transition">
                    关闭
                </button>
            </div>
        </div>
    </div>

    <!-- Alert toast -->
    <div id="toast-msg" class="fixed bottom-6 left-1/2 transform -translate-x-1/2 scale-0 opacity-0 bg-gray-800/90 backdrop-blur-md text-white py-2.5 px-5 rounded-full text-xs font-semibold shadow-md transition z-50">
        复制成功！趴在桌子上的小猫咪给您点了个赞 🐱
    </div>

    <!-- SCRIPT LOGIC -->
    <script>
        // Questions Database
        const questions = ${JSON.stringify(questions, null, 2)};

        // MBTI Profiles
        const mbtiResults = ${JSON.stringify(mbtiResults, null, 2)};

        // State Machine variables
        let petName = '';
        let petType = 'cat'; // 'cat', 'dog', 'other'
        let currentQuestionIdx = 0;
        let answers = {}; // question_id: score

        // Select pet species callback
        function selectPetType(type) {
            petType = type;
            const buttons = document.querySelectorAll('.pet-type-btn');
            buttons.forEach(btn => {
                btn.className = "pet-type-btn py-3 px-2 rounded-2xl border text-center flex flex-col items-center justify-center gap-1.5 transition active:scale-95 border-gray-100 bg-white text-gray-500";
            });

            const activeBtn = document.getElementById('btn-type-' + type);
            if (activeBtn) {
                activeBtn.className = "pet-type-btn py-3 px-2 rounded-2xl border text-center flex flex-col items-center justify-center gap-1.5 transition active:scale-95 border-orange-200 bg-orange-50/50 text-orange-500 font-semibold ring-2 ring-orange-200";
            }
        }

        // Start button trigger
        function startTest() {
            const nameInput = document.getElementById('pet-name-input');
            petName = nameInput.value.trim();
            if (!petName) {
                alert('请先输入您家万事皆懂、天下最萌的宠物名字哦 🐾');
                nameInput.focus();
                return;
            }

            // Move screen to questions
            document.getElementById('screen-welcome').classList.add('hidden');
            document.getElementById('screen-testing').classList.remove('hidden');
            
            // Set state
            currentQuestionIdx = 0;
            answers = {};
            loadQuestion(0);
        }

        // Load specific question
        function loadQuestion(index) {
            if (index < 0 || index >= questions.length) return;
            currentQuestionIdx = index;

            const q = questions[index];
            
            // Update speaker badge
            const speaker = document.getElementById('question-speaker');
            let emoji = '🐱';
            if (petType === 'dog') emoji = '🐶';
            else if (petType === 'other') emoji = '🐹';
            speaker.innerHTML = emoji + ' ' + petName + ' 的日常写照';

            // Update title and indices
            document.getElementById('question-index-txt').innerText = '问题 ' + (index + 1) + '/' + questions.length;
            document.getElementById('questions-completed').innerText = Math.round((index / questions.length) * 100) + '%';
            document.getElementById('mbti-bar-fill').style.width = ((index / questions.length) * 100) + '%';

            document.getElementById('question-text').innerText = q.text;

            // Load options
            const listContainer = document.getElementById('options-list');
            listContainer.innerHTML = '';

            const optionKeys = ['A', 'B', 'C', 'D'];
            optionKeys.forEach(key => {
                const opt = q.options[key];
                const optBtn = document.createElement('button');
                optBtn.type = 'button';
                optBtn.className = "w-full text-left p-4 rounded-2xl border text-sm font-medium transition duration-200 hover:bg-orange-50/30 hover:border-orange-200 cursor-pointer active:scale-[0.99] flex gap-3";
                
                // Highlight dynamic selected state
                if (answers[q.id] === opt.score) {
                    optBtn.className += " border-orange-400 bg-orange-50/70 text-orange-700 ring-2 ring-orange-100 font-semibold";
                } else {
                    optBtn.className += " border-gray-100 bg-white text-gray-700";
                }

                optBtn.innerHTML = \`<span class="inline-flex w-6 h-6 items-center justify-center rounded-lg bg-orange-100/60 pb-[2px] font-bold text-xs text-orange-500 font-rounded">\${key}</span> <span>\${opt.text}</span>\`;
                optBtn.onclick = () => chooseOption(q.id, opt.score);
                listContainer.appendChild(optBtn);
            });

            // Handle back button visibility
            const prevBtn = document.getElementById('btn-prev-question');
            if (index === 0) {
                prevBtn.classList.add('opacity-30', 'pointer-events-none');
            } else {
                prevBtn.classList.remove('opacity-30', 'pointer-events-none');
            }
        }

        // Tap Option callback
        function chooseOption(questionId, score) {
            answers[questionId] = score;

            // Short timer for user feedback click feeling
            setTimeout(() => {
                if (currentQuestionIdx + 1 < questions.length) {
                    loadQuestion(currentQuestionIdx + 1);
                } else {
                    // Test completed!
                    submitTest();
                }
            }, 250);
        }

        // Backward navigator
        function prevQuestion() {
            if (currentQuestionIdx > 0) {
                loadQuestion(currentQuestionIdx - 1);
            }
        }

        // Sum answers and pull matching MBTI
        function submitTest() {
            let totalScore = 0;
            questions.forEach(q => {
                totalScore += (answers[q.id] || 0);
            });

            // Map score to 16 profiles
            let typeKey = 'ESFP';
            if (totalScore === 10) typeKey = 'INTJ';
            else if (totalScore >= 11 && totalScore <= 12) typeKey = 'INTP';
            else if (totalScore >= 13 && totalScore <= 14) typeKey = 'INFJ';
            else if (totalScore >= 15 && totalScore <= 16) typeKey = 'INFP';
            else if (totalScore >= 17 && totalScore <= 18) typeKey = 'ISTJ';
            else if (totalScore >= 19 && totalScore <= 20) typeKey = 'ISTP';
            else if (totalScore >= 21 && totalScore <= 22) typeKey = 'ISFJ';
            else if (totalScore >= 23 && totalScore <= 24) typeKey = 'ISFP';
            else if (totalScore >= 25 && totalScore <= 26) typeKey = 'ENTJ';
            else if (totalScore >= 27 && totalScore <= 28) typeKey = 'ENTP';
            else if (totalScore >= 29 && totalScore <= 30) typeKey = 'ENFJ';
            else if (totalScore >= 31 && totalScore <= 32) typeKey = 'ENFP';
            else if (totalScore >= 33 && totalScore <= 34) typeKey = 'ESTJ';
            else if (totalScore >= 35 && totalScore <= 36) typeKey = 'ESTP';
            else if (totalScore >= 37 && totalScore <= 38) typeKey = 'ESFJ';

            renderResult(mbtiResults[typeKey]);
        }

        // Display results on screen 3
        function renderResult(result) {
            document.getElementById('screen-testing').classList.add('hidden');
            document.getElementById('screen-result').classList.remove('hidden');

            document.getElementById('result-p-name').innerText = petName;
            document.getElementById('card-pet-name').innerText = petName;
            
            // Format labels
            let typeLabel = '猫群部下';
            if (petType === 'dog') typeLabel = '神奇修狗';
            else if (petType === 'other') typeLabel = '异界萌宠';
            document.getElementById('card-p-type-lbl').innerText = typeLabel;
            document.getElementById('card-type-name').innerText = (petType === 'cat' ? '小猫咪' : (petType === 'dog' ? '极速狗狗' : '神秘异宠'));

            // Values
            document.getElementById('card-mbti-type').innerText = result.mbti;
            document.getElementById('card-fun-title').innerText = result.title;
            document.getElementById('card-mbti-bg').innerText = result.mbti;
            document.getElementById('card-mbti-description').innerText = result.description;

            // Outfits & Diet
            document.getElementById('card-suit-outfit').innerText = result.outfit;
            document.getElementById('card-diet-sugg').innerText = result.diet;

            // Bar fill percentages
            document.getElementById('bar-energy-val').innerText = result.metrics.energy + '%';
            document.getElementById('bar-energy-fill').style.width = result.metrics.energy + '%';
            
            document.getElementById('bar-social-val').innerText = result.metrics.social + '%';
            document.getElementById('bar-social-fill').style.width = result.metrics.social + '%';
            
            document.getElementById('bar-curiosity-val').innerText = result.metrics.curiosity + '%';
            document.getElementById('bar-curiosity-fill').style.width = result.metrics.curiosity + '%';
            
            document.getElementById('bar-affection-val').innerText = result.metrics.affection + '%';
            document.getElementById('bar-affection-fill').style.width = result.metrics.affection + '%';

            // Dynamic generated bar-code
            const randomCodeSuffix = Math.floor(1000 + Math.random() * 9000);
            document.getElementById('card-barcode-no').innerText = 'PET-' + result.mbti + '-' + randomCodeSuffix;

            // Inject gorgeous SVG Avatar dynamically
            const avatarBox = document.getElementById('card-avatar-box');
            avatarBox.innerHTML = generateDynamicSvg(petType);
        }

        // Generate nice SVG icons
        function generateDynamicSvg(type) {
            if (type === 'cat') {
                return \`<svg class="w-full h-full text-orange-400" viewBox="0 0 100 100" fill="none">
                    <circle cx="50" cy="55" r="30" fill="#FFEFE6" />
                    <!-- Ears -->
                    <path d="M25 35 L15 10 L38 28 Z" fill="#FFA366" />
                    <path d="M29 32 L21 16 L37 27 Z" fill="#FFC299" />
                    <path d="M75 35 L85 10 L62 28 Z" fill="#FFA366" />
                    <path d="M71 32 L79 16 L63 27 Z" fill="#FFC299" />
                    <!-- Eyes -->
                    <ellipse cx="38" cy="50" rx="4" ry="5.5" fill="#2E2E2E" />
                    <ellipse cx="62" cy="50" rx="4" ry="5.5" fill="#2E2E2E" />
                    <circle cx="37" cy="48" r="1.2" fill="white" />
                    <circle cx="61" cy="48" r="1.2" fill="white" />
                    <!-- Cheeks -->
                    <circle cx="31" cy="58" r="4.5" fill="#FFADAD" opacity="0.5" />
                    <circle cx="69" cy="58" r="4.5" fill="#FFADAD" opacity="0.5" />
                    <!-- Nose & Mouth -->
                    <polygon points="50,56 46,53 54,53" fill="#E06666" />
                    <path d="M50 56 Q47 59 44 57 Q47 59 50 59 Q53 59 56 57 Q53 59 50 56" stroke="#2E2E2E" stroke-width="1.8" stroke-linecap="round" fill="none" />
                    <!-- Whiskers -->
                    <path d="M18 54 L6 53 M18 59 L4 60 M18 64 L7 67" stroke="#FFC299" stroke-width="1.5" stroke-linecap="round" />
                    <path d="M82 54 L94 53 M82 59 L96 60 M82 64 L93 67" stroke="#FFC299" stroke-width="1.5" stroke-linecap="round" />
                    <!-- Cute Bowtie tag -->
                    <ellipse cx="50" cy="85" rx="8" ry="4" fill="#FF8D8D" />
                </svg>\`;
            } else if (type === 'dog') {
                return \`<svg class="w-full h-full text-amber-500" viewBox="0 0 100 100" fill="none">
                    <circle cx="50" cy="55" r="28" fill="#FFF2E6" />
                    <!-- Ears -->
                    <path d="M25 32 Q15 25 12 45 Q10 65 22 55 Z" fill="#D97706" />
                    <path d="M75 32 Q85 25 88 45 Q90 65 78 55 Z" fill="#D97706" />
                    <!-- Eyes -->
                    <circle cx="36" cy="48" r="4.5" fill="#1C1917" />
                    <circle cx="64" cy="48" r="4.5" fill="#1C1917" />
                    <circle cx="34.5" cy="46" r="1" fill="white" />
                    <circle cx="62.5" cy="46" r="1" fill="white" />
                    <!-- Cute spot -->
                    <circle cx="28" cy="44" r="7" fill="#F59E0B" opacity="0.15" />
                    <!-- Nose -->
                    <ellipse cx="50" cy="56" rx="5" ry="3.5" fill="#1C1917" />
                    <!-- Mouth -->
                    <path d="M46 62 Q50 65 54 62" stroke="#1C1917" stroke-width="1.8" stroke-linecap="round" fill="none" />
                    <!-- Tongue out -->
                    <path d="M48 62 Q50 71 52 62 Z" fill="#F87171" />
                    <!-- Glasses icon tag -->
                    <circle cx="50" cy="81" r="5" fill="#F59E0B" />
                </svg>\`;
            } else {
                return \`<svg class="w-full h-full text-sky-400" viewBox="0 0 100 100" fill="none">
                    <circle cx="50" cy="55" r="28" fill="#F0F9FF" />
                    <!-- Fluffy Cheeks -->
                    <path d="M22 55 Q14 55 18 45 Q22 35 30 42" fill="#E0F2FE" />
                    <path d="M78 55 Q86 55 82 45 Q78 35 70 42" fill="#E0F2FE" />
                    <!-- Ears -->
                    <ellipse cx="32" cy="24" rx="7" ry="12" fill="#BAE6FD" />
                    <ellipse cx="32" cy="24" rx="4" ry="8" fill="#F0F9FF" />
                    <ellipse cx="68" cy="24" rx="7" ry="12" fill="#BAE6FD" />
                    <ellipse cx="68" cy="24" rx="4" ry="8" fill="#F0F9FF" />
                    <!-- Eyes -->
                    <circle cx="38" cy="48" r="3.2" fill="#0369A1" />
                    <circle cx="62" cy="48" r="3.2" fill="#0369A1" />
                    <circle cx="37" cy="46" r="0.8" fill="white" />
                    <circle cx="61" cy="46" r="0.8" fill="white" />
                    <!-- Nose / Pink center -->
                    <circle cx="50" cy="54" r="2.5" fill="#FDA4AF" />
                    <!-- Buck Teeth -->
                    <rect x="47" y="58" width="6" height="5" rx="1" fill="white" stroke="#38BDF8" stroke-width="1" />
                    <!-- Sparkles decoration -->
                    <path d="M15 15 L17 10 L19 15 L24 17 L19 19 L17 24 L15 19 L10 17 Z" fill="#FCD34D" />
                </svg>\`;
            }
        }

        // Copy plain text for socials sharing
        function copyShareText() {
            const mbti = document.getElementById('card-mbti-type').innerText;
            const funTitle = document.getElementById('card-fun-title').innerText;
            const desc = document.getElementById('card-mbti-description').innerText;
            const outfit = document.getElementById('card-suit-outfit').innerText;
            const diet = document.getElementById('card-diet-sugg').innerText;

            const shareText = \`🐾 我家宠物【\${petName}】刚刚进行了宠物 MBTI 性格测试鉴定！
📊 鉴定结果：【\${mbti}】\${funTitle}
📝 性格解析：\${desc}
👗 变装穿搭建议：\${outfit}
🥩 顶级供奉膳食：\${diet}
🐶🐱 快来给你的毛孩子测一下专属“宠物身份证”吧！\`;

            navigator.clipboard.writeText(shareText).then(() => {
                showToast('✅ 已复制鉴定总结，快去朋友圈或小红书分享吧 🐾');
            }).catch(err => {
                // Secondary fallback
                alert(shareText);
            });
        }

        // Show customizable Toast element
        function showToast(msg) {
            const toast = document.getElementById('toast-msg');
            toast.innerText = msg;
            toast.className = "fixed bottom-6 left-1/2 transform -translate-x-1/2 scale-100 opacity-100 bg-gray-900/90 backdrop-blur-md text-white py-2.5 px-5 rounded-full text-xs font-semibold shadow-md transition z-50 duration-300";
            setTimeout(() => {
                toast.className = "fixed bottom-6 left-1/2 transform -translate-x-1/2 scale-0 opacity-0 bg-gray-800/90 backdrop-blur-md text-white py-2.5 px-5 rounded-full text-xs font-semibold shadow-md transition z-50 duration-300";
            }, 3000);
        }

        // Restart flow triggers
        function restartTest() {
            document.getElementById('screen-result').classList.add('hidden');
            document.getElementById('screen-testing').classList.add('hidden');
            document.getElementById('screen-welcome').classList.remove('hidden');
            
            document.getElementById('pet-name-input').value = '';
            document.getElementById('pet-name-input').focus();
        }

        // Showing code modal popup
        function getH5Code() {
            const modal = document.getElementById('code-modal');
            const codeBox = document.getElementById('code-box-content');
            
            // Render encoded view
            codeBox.innerText = document.documentElement.outerHTML;
            modal.classList.remove('hidden');
        }

        function closeCodeModal() {
            document.getElementById('code-modal').classList.add('hidden');
        }

        function copyFullCode() {
            const textToCopy = document.documentElement.outerHTML;
            navigator.clipboard.writeText(textToCopy).then(() => {
                showToast('📦 100% 网页完整源码已成功复制，可直接本地创建文件粘贴！');
                closeCodeModal();
            }).catch(() => {
                alert('复制失败，请双击代码文本框进行手动复制。');
            });
        }
    </script>
</body>
</html>`;
};
