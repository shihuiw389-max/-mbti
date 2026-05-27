/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Question, MBTIResult } from './types';

export const questions: Question[] = [
  {
    id: 1,
    text: "当家里突然来了陌生客人时，TA会：",
    options: {
      A: { text: "瞬间消失，藏进床底或高处，暗中观察", score: 1 },
      B: { text: "保持警惕，嗅一嗅然后默默退回安全区", score: 2 },
      C: { text: "慢悠悠走过去打个招呼，看对方有没有带零食", score: 3 },
      D: { text: "疯狂蹦跳迎接，恨不得直接爬到客人的头上贴贴", score: 4 }
    }
  },
  {
    id: 2,
    text: "在宠物医院排队等候检查时，TA的表现是：",
    options: {
      A: { text: "缩在太空包/角落瑟瑟发抖，眼里满是惊恐", score: 1 },
      B: { text: "紧贴着主人，用无辜的小眼神发出“求求回家”的电波", score: 2 },
      C: { text: "探头探脑，虽然有点紧张，但对隔壁的动物感到好奇", score: 3 },
      D: { text: "没心没肺，甚至想和医生握手，企图去抢别的小伙伴的罐罐", score: 4 }
    }
  },
  {
    id: 3,
    text: "当你忙于工作没空理TA，TA的反应通常是：",
    options: {
      A: { text: "自己找个角落大睡大觉，互不干扰，冷酷得像个路人", score: 1 },
      B: { text: "趴在离你两米远的地方，幽怨地盯着你，长叹一口气", score: 2 },
      C: { text: "故意叼着玩具走过来，蹭蹭你的脚脖子刷存在感", score: 3 },
      D: { text: "直接踩上键盘，用屁股挡住屏幕，大声宣布“陪我玩现在立刻马上！”", score: 4 }
    }
  },
  {
    id: 4,
    text: "对于日常的吃食（普通主粮 vs 香喷喷罐罐），TA的态度是：",
    options: {
      A: { text: "极度挑剔，稍微有一点不满意就绝食，堪称无情美食家", score: 1 },
      B: { text: "比较斯文按时按量，吃几口留几口，绝不狼吞虎咽", score: 2 },
      C: { text: "来者不拒，只要是香的就大口干饭，吃饭最积极", score: 3 },
      D: { text: "护食狂魔或者贪吃鬼，吃着碗里的看着锅里的，企图偷翻垃圾桶", score: 4 }
    }
  },
  {
    id: 5,
    text: "在日常散步或探索未知的墙角缝隙时，TA：",
    options: {
      A: { text: "极度守规矩，只走熟悉安全路线，一旦风吹草动立刻缩回", score: 1 },
      B: { text: "谨慎观察，走几步看一眼主人，确保大后方绝对安稳", score: 2 },
      C: { text: "充满求知欲，草丛必须要钻，任何暗格都要扒拉一下", score: 3 },
      D: { text: "脱缰野马！探险队长！哪里危险哪里钻，不玩到灰头土脸被抓绝不罢休", score: 4 }
    }
  },
  {
    id: 6,
    text: "当你对着TA假装生气或者发出假哭的声音时，TA：",
    options: {
      A: { text: "毫无反应，甚至冷酷地打了个哈欠，仿佛在看一个三流演员", score: 1 },
      B: { text: "疑惑地歪头观察两秒，然后拍拍屁股走开继续做自己的事", score: 2 },
      C: { text: "感到不安凑过来，舔舔你的手或者用小脑壳使劲拱你安慰你", score: 3 },
      D: { text: "以为你在玩某种新型解压游戏，突然兴奋地扑过来咬你袜子", score: 4 }
    }
  },
  {
    id: 7,
    text: "关于洗澡、剪指甲或擦脚爪等日常“酷刑”，TA：",
    options: {
      A: { text: "宛如要被当场超度，叫声惨烈，使出吃奶的劲疯狂挣扎", score: 1 },
      B: { text: "全程表情凝重、瑟瑟发抖，被动承受但眼神写满三十八字控诉", score: 2 },
      C: { text: "虽然抗拒，但只要有肉泥、冻干诱惑就能勉强配合完工", score: 3 },
      D: { text: "极其配合，甚至昏昏欲睡，心大到让人怀疑是不是脑干缺失的美丽", score: 4 }
    }
  },
  {
    id: 8,
    text: "日常生活中被主人抓拍到频率最高的样子是：",
    options: {
      A: { text: "缩成一个完美圆球睡在最隐蔽的窝里，端庄、优雅、生人勿近", score: 1 },
      B: { text: "坐在窗前幽郁装深沉，背影写满故事，宛如看破红尘的哲学大家", score: 2 },
      C: { text: "各种打瞌睡时的奇葩姿势，甚至四脚朝天露出柔软小肚皮", score: 3 },
      D: { text: "镜头完全糊掉的狂奔影分身、无影爪，或瞪大双眼清空脑容量的震惊表情", score: 4 }
    }
  },
  {
    id: 9,
    text: "如果家里买了个新奇异玩具或很大的快递纸箱，TA：",
    options: {
      A: { text: "绕着走，看都不看一眼，表现出“幼稚的人类，别想用纸壳收买我”", score: 1 },
      B: { text: "细细嗅闻，判断没有危险后才小心翼翼碰两下", score: 2 },
      C: { text: "主子大悦！很快就玩起来，围着跑转不停，能自娱自乐一整天", score: 3 },
      D: { text: "瞬间开始疯狂拆家！纸箱用牙豁个口，玩具在空中飞，战斗力瞬间封顶", score: 4 }
    }
  },
  {
    id: 10,
    text: "如果TA拥有属于自己的社交账号，你觉得画风最可能是：",
    options: {
      A: { text: "只有风景和高糊背影的冷酷博主，更新频率以年为单位", score: 1 },
      B: { text: "知性雅致的绝美博主，发张证件照都要配一句富有艺术气息的伤痛文学", score: 2 },
      C: { text: "充满生活烟火气的吃播博主，日常碎碎念，评论区全是云吸的姨姨", score: 3 },
      D: { text: "火爆全网的沙雕整活搞笑博主，表情包高产富矿，全网快乐源泉", score: 4 }
    }
  }
];

export const mbtiResults: { [mbti: string]: MBTIResult } = {
  INTJ: {
    mbti: "INTJ",
    title: "冷酷高智商幕后黑手",
    subTitle: "猫狗界的特工，暗中密谋掌管世界的战略家",
    description: "眼里只有罐罐和绝对静谧的独行侠。TA觉得全家除了自己，其他两足兽都挺幼稚。擅长在暗处用鹰隼般居高临下的犀利眼神对你进行道德审判。表面上高冷如冰，其实小脑袋里早已规划好等吃完饭后如何抢走你的零花钱买更高级的进口冻干肉泥！",
    outfit: "黑客风酷帅纯黑兜帽衫、暗金属科技感无毒项圈",
    diet: "无添加纯肉低温冻干主粮，吃完绝不留恋，优雅抹嘴",
    metrics: { energy: 40, social: 15, curiosity: 85, affection: 20 }
  },
  INTP: {
    mbti: "INTP",
    title: "脑洞突破天际的发呆大师",
    subTitle: "清高学者，用放空状态证明脑回路的异次元存在",
    description: "经常盯着一处空无一物的墙壁发愣两个小时，你以为TA在通灵或者撞邪了，其实TA已经在小脑瓜里把猫盘重力加速度公式推导了一百遍。对社交行为毫无兴趣，属于典型的“不主动、不拒绝、不粘人”佛系主子，偶尔做出的古怪行为总有其自洽逻辑性。",
    outfit: "复古金丝边学者圆框眼镜、纯棉微松的“退休大爷款”小背心",
    diet: "慢食盆自助干饭，最爱口感奇特、需要破译食物迷宫的智力互动小零食",
    metrics: { energy: 35, social: 25, curiosity: 90, affection: 30 }
  },
  INFJ: {
    mbti: "INFJ",
    title: "通灵级心灵情感疗愈大师",
    subTitle: "救赎之手，擅长扮演看破世俗的神秘白月光",
    description: "极其敏锐的情感宿主。当你悲伤落泪或深夜受挫时，TA会静悄悄走到你的身边，用澄澈又带有一丝同情的双眸凝视着你，仿佛抚摸灵魂般告诉你：“愚蠢的二足兽，我懂你所有的脆弱。”TA身上自带一种高傲绝俗却又无比细腻的灵性。是宠物界公认的顶级白月光疗愈师。",
    outfit: "手工针织复古小披风、法式神秘优雅纯金丝边领章装饰",
    diet: "草本配方清香解压粮，吃饭时喜欢听白噪音，仪式感必须拉满",
    metrics: { energy: 45, social: 30, curiosity: 75, affection: 70 }
  },
  INFP: {
    mbti: "INFP",
    title: "林黛玉转世小哭包",
    subTitle: "敏感小甜心，需要你用300字赞美撑起自信的傲骨",
    description: "内心戏多到可以自导自演完整八十集家庭情感悲情连续剧。极其敏感，多大声看TA一眼，TA可能都会在角落里琢磨是不是自己犯了什么天大的过错。极度渴望贴贴、亲亲和人类毫无理智的赞美。是所有人看了都恨不得立刻抱入怀里好好哄一番的治愈系纯真小宝贝。",
    outfit: "粉粉嫩嫩的梦幻蕾丝公主风蕾丝裙、暖呼呼的亲肤软萌熊耳帽",
    diet: "温水泡开、容易消化的小仙女配方湿粮，饭前必须接受一分钟肉麻赞美",
    metrics: { energy: 30, social: 35, curiosity: 60, affection: 90 }
  },
  ISTJ: {
    mbti: "ISTJ",
    title: "精密的军营哨兵 / 严厉老干部",
    subTitle: "教导主任，眼里容不下任何一粒不遵循逻辑的尘埃",
    description: "生活习惯极度守序、刻板。几点干饭、几点排毒、几点狂跑打转都有严格的班表。对家里微小的环境变动极其抗拒。非常负责任，甚至会把看守玄关、巡查快递箱也列为毕生的重要岗前使命，是一个自带退休金气质和保温杯风范的严厉老学者。",
    outfit: "英伦学院风藏青色方格小领带、一件万年不换的耐磨功能小马甲",
    diet: "严格定时定量的老牌高品质天然主粮，多一颗或少一秒干饭都会表示强烈控诉",
    metrics: { energy: 50, social: 40, curiosity: 50, affection: 65 }
  },
  ISTP: {
    mbti: "ISTP",
    title: "人狠话不多暗夜顶尖刺客",
    subTitle: "冷酷工匠，默默拆掉你的充电线然后高傲离开",
    description: "身手极度敏捷，性格沉稳甚至带有一丝孤狼的神秘气息。不吵不闹不话唠，但总能悄无声息地出现在最高最惊险的柜顶或水管缝里。自带破坏小能手基因，擅长用爪牙拆解各种以为百分百牢固的人类塑料物件。贴贴仅限三秒，多模一秒就可能遭受爱的爪击告诫。",
    outfit: "摇滚铆钉纯黑皮质颈带、全棉防水防尘迷彩运动冲锋衣",
    diet: "富有弹力与嚼劲的风干生骨肉，最爱边撕咬磨牙边冷眼斜睨人类的行为",
    metrics: { energy: 60, social: 20, curiosity: 80, affection: 40 }
  },
  ISFJ: {
    mbti: "ISFJ",
    title: "无私奉献的操心劳碌老母亲",
    subTitle: "爱心小保姆，为你洗澡不淹死操碎了十二万分的心",
    description: "温顺、忠诚、顺从且对你满怀责任感。TA会把你当成毫无自理能力的巨婴来照顾：你泡澡时在门口忧郁盯哨（怕你当场溺死），你睡觉时守在床边（随时探测你的呼吸）。极其护短，就算你因为抢了TA的玩具向TA抱歉，TA也会用宽容温柔的爱意瞬间包容你。",
    outfit: "暖心日系草莓爱心棉布小围裙、纯手工保暖抓绒睡袋式马甲",
    diet: "温热好喝的宠物羊奶、细腻无需咀嚼的高营养幼嫩湿粮肉泥",
    metrics: { energy: 40, social: 45, curiosity: 45, affection: 95 }
  },
  ISFP: {
    mbti: "ISFP",
    title: "脑干缺失在逃艺术家",
    subTitle: "唯美放空中，坚信阳光、光斑和纸壳才是生命本源",
    description: "生活在诗情画意中的浪漫唯美精灵。喜欢在最温暖的被脚处四脚朝天地晒太阳，疯狂痴迷于追逐天花板上的彩虹光斑。TA的世界辞典里没有任何焦虑与内耗，只有“这个垫子触感满分”和“那只飞虫的翅膀充满了艺术弧度”。极度随遇而安，是家里的颜值招牌。",
    outfit: "莫兰迪柔美色系定制针织温感毛衣、复古波点褶皱丝绸小丝巾",
    diet: "颜值与香味兼修的高端多色派对罐罐，吃饭前绝不能用破坏美学的高碗",
    metrics: { energy: 45, social: 50, curiosity: 70, affection: 80 }
  },
  ENTJ: {
    mbti: "ENTJ",
    title: "傲傲总裁！全家第一实权话事人",
    subTitle: "霸道总裁，用严厉的哀嚎指挥铲屎官按时供奉罐罐",
    description: "举手投足之间皆是君领天下的王者风范。在家中散步犹如CEO亲临一千亿市值上市敲钟的剪彩现场。不容反驳！甚至会大声呼叫指挥你何时关空调、何时开主灯。如果你的干家务表现不够麻利，TA会以极其失望并带有一丝嫌弃的重重鼻息表示对下属（你）的严厉批评。",
    outfit: "挺括且富有轮廓感的商务格纹小领带、超拉风皇家御用缎面刺绣披肩",
    diet: "顶级冻干冰川雪水高定和牛碎、高级红肉刺身，吃罐罐必须垫高级防尘餐垫",
    metrics: { energy: 75, social: 70, curiosity: 65, affection: 55 }
  },
  ENTP: {
    mbti: "ENTP",
    title: "绝不气馁的作妖显眼包",
    subTitle: "戏精杠精，即使被骂也要大声顶嘴用咆哮表达抗争",
    description: "思维极度跳跃、精力狂野，浑身上下反叛骨骼占了八成。最大的兴趣是将一切精密的逗猫棒、高能球拆解成漫天飞零的雪花屑以验证宇宙无序定律。如果因为调皮捣蛋被批评，不仅绝无内心抱歉，反而会瞬间化身大嗓门戏精，跟你理直气壮地“嗷嗷”顶嘴半小时。",
    outfit: "酷炫古怪的绿色立条恐龙变装服、蹦迪专享炫彩防丢LED发光项饰",
    diet: "口味每天都必须不重样的干湿混搭盲盒粮，最爱那种会发出奇妙响声的零食",
    metrics: { energy: 85, social: 80, curiosity: 95, affection: 50 }
  },
  ENFJ: {
    mbti: "ENFJ",
    title: "宠物社群公认的顶流交际花",
    subTitle: "暖场先锋，极力让这个支离破碎的家重温爱与和平",
    description: "自带“全小区第一好人缘”光环的超级小太阳。无论是邻居家的冰山折耳，还是路边谁见谁愁的凶巴巴恶犬，在TA富有爱心和感召力的贴贴神技前都得弃械投降。是家庭重度粘合剂，最见不得家里有人叹气。只要大家聚会，TA必定全场巡游，挨个狂蹭脑门。",
    outfit: "日系学院款经典英伦领结、红蓝交错的帅气贵族防勒防冲爆款背带",
    diet: "由最爱的主人亲手揉碎一粒粒喂进小嘴里的超肉感鸡肉泥，最重视互动体验",
    metrics: { energy: 80, social: 90, curiosity: 60, affection: 85 }
  },
  ENFP: {
    mbti: "ENFP",
    title: "快乐到脑干缺失的永动机",
    subTitle: "社交悍匪，永远在用毫无常理的多巴胺治愈全世界",
    description: "当之无愧的社交天花板，快乐多巴胺直接溢出的神级宝贝。在TA的小世界里，没有一件事是可以用“丧”来形容的，连一缕风都像极了美味的猫薄荷。精力完全无限，每分每秒都能在客厅完成九十度漂移和甩头尬舞。看见谁都会哈喇子大流、摇摆个没完。",
    outfit: "五彩斑斓彩虹印花弹力保暖运动吊带吊饰、超级吸睛的萌趣大黄鸭变身衣",
    diet: "爆汁多肉宠物吸吸肉泥条、充满空气感的一咬即碎酥脆冻干，进食等于狂欢",
    metrics: { energy: 95, social: 95, curiosity: 85, affection: 90 }
  },
  ESTJ: {
    mbti: "ESTJ",
    title: "铁面无私的拆家督查长 / 总经理",
    subTitle: "严酷监军，每天七点准时一记“友情肉垫掌”唤你起床",
    description: "家里的实权总经理，铁面无情。在TA的心中，你只是一个智商堪忧、丢三落四、不省心且需要严厉督导的次级铲屎员工。每天清晨准时会跳到你脸上疯狂连踩，强硬督促你出门打工赚钱。一旦你在家里有一秒钟的摸鱼偷懒，立刻会遭受到TA严厉且威严的瞪视怒火。",
    outfit: "挺拔俊俏的制服风硬派多口袋小警服、带极高反光安全条的高规胸背带",
    diet: "营养指标分析和配比极其标准的高端全期处方主粮，严格不接受临时换谱",
    metrics: { energy: 70, social: 60, curiosity: 55, affection: 60 }
  },
  ESTP: {
    mbti: "ESTP",
    title: "街区一霸 / 混世野狼小魔王",
    subTitle: "冒险大师，用无畏的极限跑酷告诉你什么是无畏青春",
    description: "纯粹的冒险家，眼里从没有“害怕”两个字。只要一抱出门，TA能当场狂奔把拉绳拽到爆，誓要征服整片山野草地。遇到小事绝不内耗，甚至会发起惊天动地的“家具粉碎计划”来发泄快意。性格极其直爽刚猛、自尊心嘴硬至极。是让整条街保全都头大的混世悍匪。",
    outfit: "哈雷机车风反叛仿皮皮衣夹克、酷黑反光可折叠宠物防风战术运动镜",
    diet: "肉味野性霸道、高鲜高纯肉量的生骨肉大肉块，能一口吃掉的绝不嚼第二口",
    metrics: { energy: 90, social: 75, curiosity: 90, affection: 45 }
  },
  ESFJ: {
    mbti: "ESFJ",
    title: "全天候贴心二十四孝大管家 / 小棉袄",
    subTitle: "贴心知心，为了赢得主人的摸摸头可以扮演任何甜美角色",
    description: "重度渴望融入组织和讨主人欢心的二十四孝大模范。不管你走到哪甚至去洗手间、晾衣台，必然有TA一路贴合尾随的大尾巴护送。极其擅长观察你的情绪风向，摸摸头一下尾巴就能立刻甩成螺旋直升机，简直是为了迎合讨好你而生的终极家庭贴心管家。",
    outfit: "浪漫优雅碎花法式公主风裙、雪纺波浪大高弹温柔褶皱脖圈",
    diet: "多口味精致拌粮湿包与奶香浓郁冻干三合一豪华拼盘，最爱仪式感的亲切喂食",
    metrics: { energy: 70, social: 85, curiosity: 50, affection: 98 }
  },
  ESFP: {
    mbti: "ESFP",
    title: "迪厅MVP气氛组最闪亮的主角",
    subTitle: "聚光灯终结者，要是没有人类眼神的注视就会当场抑郁",
    description: "无奖竞猜：谁是这个家里最自恋、最骚包、戏最多的绝对主角？毫无疑问就是TA！天生自带高昂聚光灯环绕。只要你举起镜头、发出极其夸张的鼓励声，TA在镜头前的搞怪犯二和扭屁股卖萌简直停不下来。是活跃全家上下气氛、把每天都过成春晚演出现场的超级活宝。",
    outfit: "金属质感镭射五彩闪片迪厅朋克夹克、亮闪闪酷炫大金链子墨镜二人套",
    diet: "花样繁多、五彩缤纷的高定混合零食大礼盒，必须搭配追逐和抛空游戏使用",
    metrics: { energy: 90, social: 90, curiosity: 75, affection: 85 }
  }
};

export function getResultFromScore(score: number): MBTIResult {
  // Score is bound strictly [10, 40]
  const boundedScore = Math.max(10, Math.min(40, score));

  if (boundedScore === 10) return mbtiResults.INTJ;
  if (boundedScore >= 11 && boundedScore <= 12) return mbtiResults.INTP;
  if (boundedScore >= 13 && boundedScore <= 14) return mbtiResults.INFJ;
  if (boundedScore >= 15 && boundedScore <= 16) return mbtiResults.INFP;
  if (boundedScore >= 17 && boundedScore <= 18) return mbtiResults.ISTJ;
  if (boundedScore >= 19 && boundedScore <= 20) return mbtiResults.ISTP;
  if (boundedScore >= 21 && boundedScore <= 22) return mbtiResults.ISFJ;
  if (boundedScore >= 23 && boundedScore <= 24) return mbtiResults.ISFP;
  if (boundedScore >= 25 && boundedScore <= 26) return mbtiResults.ENTJ;
  if (boundedScore >= 27 && boundedScore <= 28) return mbtiResults.ENTP;
  if (boundedScore >= 29 && boundedScore <= 30) return mbtiResults.ENFJ;
  if (boundedScore >= 31 && boundedScore <= 32) return mbtiResults.ENFP;
  if (boundedScore >= 33 && boundedScore <= 34) return mbtiResults.ESTJ;
  if (boundedScore >= 35 && boundedScore <= 36) return mbtiResults.ESTP;
  if (boundedScore >= 37 && boundedScore <= 38) return mbtiResults.ESFJ;
  // boundedScore >= 39 && boundedScore <= 40
  return mbtiResults.ESFP;
}
