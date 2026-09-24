// ============================================================================
// Join In 3A - 100张奥特全景大图鉴 (Ultra 100-Card Encyclopedia)
// 包含 10 大正统系列、10 级里程碑奖励体系与 5 大伴读奥特英雄双特技档案
// ============================================================================

window.ULTRA_SERIES = [
  { id: 1, name: '昭和元祖物语', desc: 'M78星云元老六兄弟与光之国元勋' },
  { id: 2, name: '平成三杰奇迹', desc: '超古代之光与平成新时代巨人们' },
  { id: 3, name: '赛罗传奇纪元', desc: '赛罗奥特曼的多元形态与羁绊战士' },
  { id: 4, name: '新生代英雄巅峰', desc: '银河至罗布，传承羁绊与融合之力' },
  { id: 5, name: '令和超凡风暴', desc: '泰迦、泽塔、德凯与新世代锋芒' },
  { id: 6, name: '经典宇宙怪兽', desc: '银河深空的传奇怪兽与知名对手' },
  { id: 7, name: '宿敌与混沌对决', desc: '贝利亚、泰兰特与宇宙终极阴影' },
  { id: 8, name: '宇宙神兵圣物', desc: '头镖、王者披风与究极光之兵器' },
  { id: 9, name: '奇迹变身器', desc: '召唤光芒的变身道具与神圣图腾' },
  { id: 10, name: '终极光之国殿堂', desc: '等离子火花与宇宙警备队最高荣誉' }
];

// 10 级收集里程碑奖励配置 (每收集10张卡片达成一项)
window.ULTRA_MILESTONES = [
  {
    count: 10,
    title: '王者黄金披风',
    icon: '👑',
    desc: '奥特之王赐予的荣耀披风！赛罗加冕王者金铠外显！',
    rewardType: 'cape'
  },
  {
    count: 20,
    title: '常驻伴读：迪迦奥特曼',
    icon: '🌟',
    desc: '唤醒超古代光之巨人！解锁迪迦作为常驻英语伴读伙伴！',
    rewardType: 'companion',
    companionId: 'tiga'
  },
  {
    count: 30,
    title: '赛罗·光辉形态加持',
    icon: '☀️',
    desc: '逆转时空的光辉之光！赛罗解锁金色光芒粒子特效与专属时空语音！',
    rewardType: 'shining_zero'
  },
  {
    count: 40,
    title: '新生代全星联合冲击',
    icon: '⚡',
    desc: '终极光线进化！蓄满能量可释放六色破空全明星联合射线！',
    rewardType: 'all_star_beam'
  },
  {
    count: 50,
    title: '常驻伴读：泽塔奥特曼',
    icon: '🌀',
    desc: '热血弟子泽塔报到！解锁阿尔法装甲泽塔奥特曼伴读！',
    rewardType: 'companion',
    companionId: 'z'
  },
  {
    count: 60,
    title: '常驻伴读：赛文奥特曼',
    icon: '🛡️',
    desc: '光之国大元老赛文！解锁头镖冰斧严父伴读！',
    rewardType: 'companion',
    companionId: 'seven'
  },
  {
    count: 70,
    title: '终极神兵：帕拉吉之盾',
    icon: '⚔️',
    desc: '诺亚奥特曼赐予的神圣战甲！伴读英雄防御力与光芒全开！',
    rewardType: 'baraji_shield'
  },
  {
    count: 80,
    title: '常驻伴读：泰罗奥特曼',
    icon: '🦁',
    desc: '宇宙警备队总教官！解锁热血温暖的泰罗教官伴读！',
    rewardType: 'companion',
    companionId: 'taro'
  },
  {
    count: 90,
    title: '宇宙全星环绕星光光环',
    icon: '🌌',
    desc: '深空星云璀璨粒子环绕伴读英雄，光芒流转！',
    rewardType: 'cosmic_halo'
  },
  {
    count: 100,
    title: '终极大满贯：光之国大导师',
    icon: '🏆',
    desc: '100张卡册大满贯！荣获光之国最高勋章与全英雄觉醒光辉！',
    rewardType: 'grand_master'
  }
];

// 5 大可选伴读奥特英雄与其专属双动作
window.ULTRA_COMPANIONS = {
  zero: {
    id: 'zero',
    name: '⚡ 赛罗奥特曼',
    shortName: '赛罗',
    title: '光之国新一代奇迹',
    img: 'assets/zero.png',
    flyImg: 'assets/zero_fly.png',
    beamImg: 'assets/zero_beam.png',
    defaultQuote: '“我是赛罗！按住我可以穿梭宇宙，读单词帮我蓄满能量发射广域射线！”',
    ultimateName: '终极广域射线',
    ultimateQuote: '“赛罗广域射线——全开！光之能量完全释放——！！”',
    beamStyle: {
      core: '#ffffff',
      main: '#38bdf8',
      glow: '#0284c7',
      sparks: ['#fde047', '#ffffff', '#38bdf8']
    },
    action1: {
      name: '广域集束射线',
      shortName: '广域射线',
      icon: '⚡',
      badge: '⚡ 广域射线',
      quote: '“看我赛罗广域射线——全开！光之能量全面爆发！”',
      sfx: 'beam'
    },
    action2: {
      name: '双重头镖飞刃',
      shortName: '双重头镖',
      icon: '⚔️',
      badge: '⚔️ 双刃飞旋',
      quote: '“赛罗双重头镖！将一切英语难题通通斩断！”',
      sfx: 'slash'
    },
    quotes: {
      word: [
        '太棒了！发音很标准！',
        '光之国英语战士，继续冲刺！',
        '这个单词记住了吗？赛罗为你点赞！',
        '看我赛罗的！跟着纯正英音再读一遍！',
        'Nice! 光之能量正在蓄力！'
      ],
      sentence: [
        '整句读得太帅了！赛罗发射光线为你庆祝！',
        '大招就位！英语对你来说就是 Easy！',
        '奥特光波爆发！英语水平瞬间提升！',
        '勇敢开口，你就是最棒的光之战士！'
      ],
      fly: '赛罗全速巡航！在浩瀚宇宙中一边飞行一边探索英语！',
      dock: '赛罗已回到巡航停泊位！随时准备再次出击！'
    }
  },
  tiga: {
    id: 'tiga',
    name: '🌟 迪迦奥特曼',
    shortName: '迪迦',
    title: '超古代光之巨人',
    img: 'assets/ultraman/tiga.png',
    flyImg: 'assets/ultraman/tiga.png',
    beamImg: 'assets/ultraman/tiga.png',
    defaultQuote: '“人类自身的勇气与爱，才能化作真正的光！跟我一起学英语吧！”',
    ultimateName: '哉佩利敖光线',
    ultimateQuote: '“哉佩利敖光线——全功率！用超古代的光芒驱散所有黑暗！！”',
    beamStyle: {
      core: '#ffffff',
      main: '#fde047',
      glow: '#f59e0b',
      sparks: ['#ffffff', '#fef08a', '#f59e0b']
    },
    action1: {
      name: '哉佩利敖光线',
      shortName: '哉佩利敖',
      icon: '⚡',
      badge: '⚡ 哉佩利敖',
      quote: '“哉佩利敖光线——！用正义之光照亮知识的前方！”',
      sfx: 'beam'
    },
    action2: {
      name: '空中飞踢与手刀',
      shortName: '飞踢连击',
      icon: '🥋',
      badge: '🥋 复合突击',
      quote: '“迪迦复合手刀连击！身手敏捷，攻克每一个难词！”',
      sfx: 'slash'
    },
    quotes: {
      word: [
        '迪迦感受到了你心中的光芒！',
        '读得非常清晰！继续保持这份专注！',
        '光之巨人为你点赞，英语越来越棒了！',
        '哪怕微弱的星光，也能汇聚成巨大的能量！'
      ],
      sentence: [
        '超古代奇迹！整句朗读流畅自然！',
        '心中的光在闪耀！你拥有成为英语小强者的潜力！',
        '哉佩利敖光华为你的进步喝彩！'
      ],
      fly: '迪迦进入空中型，在深邃星空中轻盈巡航！',
      dock: '迪迦平稳降落！光之伙伴时刻守护你！'
    }
  },
  z: {
    id: 'z',
    name: '🌀 泽塔奥特曼',
    shortName: '泽塔',
    title: '宇宙拳法·阿尔法装甲',
    img: 'assets/ultraman/z.png',
    flyImg: 'assets/ultraman/z.png',
    beamImg: 'assets/ultraman/z.png',
    defaultQuote: '“赛罗师父的小伙伴就是我的伙伴！超耐斯！我们一起大声朗读吧！”',
    ultimateName: '泽斯蒂姆光线',
    ultimateQuote: '“泽斯蒂姆光线——全功率！超耐斯！全力发射——！！”',
    beamStyle: {
      core: '#ffffff',
      main: '#38bdf8',
      glow: '#a855f7',
      sparks: ['#67e8f9', '#e879f9', '#ffffff']
    },
    action1: {
      name: '泽斯蒂姆光线',
      shortName: '泽斯蒂姆',
      icon: '⚡',
      badge: '⚡ 泽斯蒂姆',
      quote: '“泽斯蒂姆光线！超耐斯！正义光辉全力发射！”',
      sfx: 'beam'
    },
    action2: {
      name: '宇宙拳法连打',
      shortName: '宇宙拳法',
      icon: '👊',
      badge: '👊 宇宙拳法',
      quote: '“继承自赛罗师父的宇宙拳法！迅猛出击！嗷嗷嗷！”',
      sfx: 'slash'
    },
    quotes: {
      word: [
        '超耐斯！这个单词发音简直是满分！',
        '我的热情在燃烧！跟着 Sonia 老师大声冲！',
        '泽塔升华器能量充盈！太给力了！'
      ],
      sentence: [
        '太震撼了！整句读得一气呵成！超超超级耐斯！',
        '像赛罗师父一样潇洒！为你打出宇宙最高分！'
      ],
      fly: '泽塔全速出击！巡航深空，寻找新的英语宝藏！',
      dock: '泽塔归位报道！随时准备接受下一个单词挑战！'
    }
  },
  seven: {
    id: 'seven',
    name: '🛡️ 赛文奥特曼',
    shortName: '赛文',
    title: '光之国元老·钢铁意志',
    img: 'assets/ultraman/seven.png',
    flyImg: 'assets/ultraman/seven.png',
    beamImg: 'assets/ultraman/seven.png',
    defaultQuote: '“坚韧的毅力是掌握英语的不二法门！沉住气，跟着节奏大声朗读！”',
    ultimateName: '集束射线',
    ultimateQuote: '“赛文集束射线——发射！以严正之道贯穿黑暗！！”',
    beamStyle: {
      core: '#ffffff',
      main: '#10b981',
      glow: '#059669',
      sparks: ['#6ee7b7', '#a7f3d0', '#ffffff']
    },
    action1: {
      name: '艾梅利姆光线',
      shortName: '艾梅利姆',
      icon: '⚡',
      badge: '⚡ 艾梅利姆',
      quote: '“艾梅利姆光线！额头超能聚焦，精准击中英语弱点！”',
      sfx: 'beam'
    },
    action2: {
      name: '白银头镖冰斧斩',
      shortName: '头镖冰斧',
      icon: '🪓',
      badge: '🪓 白银头镖',
      quote: '“白银头镖掷出！呼啸神速，斩破迷茫！”',
      sfx: 'slash'
    },
    quotes: {
      word: [
        '发音沉稳有力！赛文认可你的专注！',
        '学习就像磨练头镖，越练越锋利！',
        '好！基础扎实才能百战百胜！'
      ],
      sentence: [
        '严谨而流畅！颇有宇宙警备队精英的风范！',
        '整句朗读极佳！胜利属于坚持不懈的人！'
      ],
      fly: '赛文在深空边界巡防，保护你的专注学习空间！',
      dock: '赛文回到哨位！戒骄戒躁，继续下一课！'
    }
  },
  taro: {
    id: 'taro',
    name: '🦁 泰罗奥特曼',
    shortName: '泰罗',
    title: '宇宙警备队总教官',
    img: 'assets/ultraman/taro.png',
    flyImg: 'assets/ultraman/taro.png',
    beamImg: 'assets/ultraman/taro.png',
    defaultQuote: '“燃烧吧，像太阳一样炽热的正义之心！大声朗读不要怕犯错，泰罗总教官为你加油！”',
    ultimateName: '斯特利姆光线',
    ultimateQuote: '“斯特利姆光线——全开！彩虹奇迹烈火之光——！！”',
    beamStyle: {
      core: '#ffffff',
      main: '#ef4444',
      glow: '#f97316',
      sparks: ['#fde047', '#f97316', '#ef4444']
    },
    action1: {
      name: '斯特利姆光线',
      shortName: '斯特利姆',
      icon: '⚡',
      badge: '⚡ 斯特利姆',
      quote: '“斯特利姆光线——！彩虹般的奇迹之光爆发！”',
      sfx: 'beam'
    },
    action2: {
      name: '泰罗龙卷风飞跃',
      shortName: '龙卷飞跃',
      icon: '🔥',
      badge: '🔥 龙卷飞跃',
      quote: '“泰罗龙卷风飞踢！如烈火般燃起你的学习斗志！”',
      sfx: 'slash'
    },
    quotes: {
      word: [
        '热情满分！泰罗总教官为你点赞！',
        '自信地大声读出来，你的声音很有力量！',
        '奥特之角感应到了炽热的学习激情！'
      ],
      sentence: [
        '太优秀了！整句读得如同太阳般灿烂！',
        '光之国未来的英语小标兵，我看好你！'
      ],
      fly: '泰罗飞跃星海巡航！给全宇宙带来温暖的阳光！',
      dock: '泰罗总教官归位！准备好接受下一项特训了吗？'
    }
  },
  geed: {
    id: 'geed',
    name: '🔴 捷德奥特曼',
    shortName: '捷德',
    title: '命运的抗争者·原始形态',
    img: 'assets/ultraman/geed.png',
    flyImg: 'assets/ultraman/geed.png',
    beamImg: 'assets/ultraman/geed.png',
    defaultQuote: '“遇到事情不能坐以待毙！哪怕面对最难的单词，我也要大声读出来！”',
    ultimateName: '毁灭十字冲击波',
    ultimateQuote: '“毁灭十字冲击波——发射！即使背负命运，我也要守护一切！！”',
    beamStyle: {
      core: '#ffffff',
      main: '#dc2626',
      glow: '#991b1b',
      sparks: ['#f87171', '#7f1d1d', '#ffffff']
    },
    action1: {
      name: '毁灭十字冲击波',
      shortName: '十字冲击',
      icon: '⚡',
      badge: '⚡ 十字冲击',
      quote: '“毁灭十字冲击波！打破一切阻碍，展现正义英姿！”',
      sfx: 'beam'
    },
    action2: {
      name: '神级撕裂利爪',
      shortName: '神级利爪',
      icon: '🐾',
      badge: '🐾 狂暴利爪',
      quote: '“捷德原始之爪！敏锐洞悉发音细节，一击必中！”',
      sfx: 'slash'
    },
    quotes: {
      word: [
        '遇到事情不能坐以待毙！读得漂亮！',
        '捷德之光为你燃烧！继续保持这股冲劲！',
        '基因里的正义力量觉醒了！'
      ],
      sentence: [
        '太惊艳了！整句读出了超越命运的自信！',
        '哪怕是最长的句子也被你轻松攻克！超棒！'
      ],
      fly: '捷德划破深邃星空！无论身处何方，我都与你并肩前行！',
      dock: '捷德巡航完毕降落！准备好迎接下一个句子的挑战了吗？'
    }
  },
  orb: {
    id: 'orb',
    name: '💫 欧布奥特曼',
    shortName: '欧布',
    title: '银河浪客·欧布原生',
    img: 'assets/ultraman/orb.png',
    flyImg: 'assets/ultraman/orb.png',
    beamImg: 'assets/ultraman/orb.png',
    defaultQuote: '“我叫欧布，我将跨越银河，借用前辈们的力量与你一起征服英语世界！”',
    ultimateName: '欧布至高圣剑',
    ultimateQuote: '“欧布至高圣剑——全开！四元素之光汇聚，斩破银河！！”',
    beamStyle: {
      core: '#ffffff',
      main: '#c084fc',
      glow: '#38bdf8',
      sparks: ['#fde047', '#38bdf8', '#f43f5e']
    },
    action1: {
      name: '欧布至高圣剑',
      shortName: '欧布圣剑',
      icon: '🗡️',
      badge: '🗡️ 至高圣剑',
      quote: '“欧布圣剑！四元素之力汇聚，斩破所有学习阻碍！”',
      sfx: 'slash'
    },
    action2: {
      name: '斯派修姆哉佩利敖',
      shortName: '双光融合',
      icon: '⚡',
      badge: '⚡ 双光融合',
      quote: '“初代奥特曼！迪迦奥特曼！将光之力借给我吧！合体光线发射！”',
      sfx: 'beam'
    },
    quotes: {
      word: [
        '漂亮！光之羁绊正在加深！',
        '欧布圣剑为你绽放璀璨光环！',
        '借用光之力量，你的英语发音越来越纯正了！'
      ],
      sentence: [
        '双重奇迹！整句连读毫无破绽！',
        '银河浪客为你鼓掌！你已经掌握了英语的韵律！'
      ],
      fly: '欧布展翅飞向遥远星云！追寻宇宙中最悦耳的朗读书声！',
      dock: '欧布收剑归鞘！浪客随时准备与你再次出发！'
    }
  },
  taiga: {
    id: 'taiga',
    name: '🔥 泰迦奥特曼',
    shortName: '泰迦',
    title: '泰罗之子·三人小队队长',
    img: 'assets/ultraman/taiga.png',
    flyImg: 'assets/ultraman/taiga.png',
    beamImg: 'assets/ultraman/taiga.png',
    defaultQuote: '“我是泰迦！光之勇士泰迦！伙伴们，让我们把英语读得响彻云霄吧！”',
    ultimateName: '斯特利姆爆冲',
    ultimateQuote: '“斯特利姆爆冲——发射！三人小队合力，正义永不熄灭！！”',
    beamStyle: {
      core: '#ffffff',
      main: '#f97316',
      glow: '#eab308',
      sparks: ['#fef08a', '#f97316', '#ffffff']
    },
    action1: {
      name: '斯特利姆爆冲',
      shortName: '爆冲光线',
      icon: '⚡',
      badge: '⚡ 爆冲光线',
      quote: '“斯特利姆爆冲！继承自父亲的热血神光，全功率释放！”',
      sfx: 'beam'
    },
    action2: {
      name: '泰迦烈焰飞踢',
      shortName: '烈焰飞踢',
      icon: '🔥',
      badge: '🔥 烈焰飞踢',
      quote: '“泰迦烈焰飞踢！三人小队合力，燃起最耀眼的斗志！”',
      sfx: 'slash'
    },
    quotes: {
      word: [
        '太帅了！泰迦三人小队都为你欢呼！',
        '热血沸腾的声音！这就是光之勇士的真正实力！',
        '发音满分！泰迦火花能量爆棚！'
      ],
      sentence: [
        '超级大满贯！整句连读充满了朝气与自信！',
        '太强了！我们三人小队都要向你学习！'
      ],
      fly: '泰迦在彩虹极光中翱翔！飞向充满无限希望的明早！',
      dock: '泰迦降落停泊！深吸一口气，我们接着读下一个！'
    }
  },
  ginga: {
    id: 'ginga',
    name: '💫 银河奥特曼',
    shortName: '银河',
    title: '未来之光·等离子水晶奇迹',
    img: 'assets/ultraman/ginga.png',
    flyImg: 'assets/ultraman/ginga.png',
    beamImg: 'assets/ultraman/ginga.png',
    defaultQuote: '“我是来自未来的银河奥特曼！梦想的光辉永不磨灭，大声朗读出你的自信！”',
    ultimateName: '银河交叉射线',
    ultimateQuote: '“银河交叉射线——全开！等离子水晶全力爆发，照亮未来！！”',
    beamStyle: {
      core: '#ffffff',
      main: '#06b6d4',
      glow: '#0284c7',
      sparks: ['#67e8f9', '#a5f3fc', '#ffffff']
    },
    action1: {
      name: '银河交叉射线',
      shortName: '交叉射线',
      icon: '⚡',
      badge: '⚡ 交叉射线',
      quote: '“银河交叉射线——发射！双臂十字聚合，青蓝星光破晓！”',
      sfx: 'beam'
    },
    action2: {
      name: '银河佩刀烈斩',
      shortName: '银河佩刀',
      icon: '🗡️',
      badge: '🗡️ 银河佩刀',
      quote: '“银河佩刀！等离子光剑斩碎难题，所向披靡！”',
      sfx: 'slash'
    },
    quotes: {
      word: [
        '未来之光在闪烁！这个单词读得太标准了！',
        '银河水晶充满了能量！继续冲刺！',
        '漂亮的英音发音！银河为你点赞！'
      ],
      sentence: [
        '整句朗读如银河般璀璨流畅！太棒了！',
        '未来的英语小标兵，你的光芒无可限量！'
      ],
      fly: '银河划破深空星轨！穿梭于光与梦想的时空之中！',
      dock: '银河降落停泊位！随时准备再次与你并肩作战！'
    }
  },
  victory: {
    id: 'victory',
    name: '🔶 维克特利奥特曼',
    shortName: '维克特利',
    title: '地底守护者·胜利之光',
    img: 'assets/ultraman/victory.png',
    flyImg: 'assets/ultraman/victory.png',
    beamImg: 'assets/ultraman/victory.png',
    defaultQuote: '“我是维克特利！守护地底文明与地球光芒的战士！胜利之光与你同在，大声朗读吧！”',
    ultimateName: '维克特利姆射线',
    ultimateQuote: '“维克特利姆射线——全开！双手汇聚V之神光，扫清一切阻碍！！”',
    beamStyle: {
      core: '#ffffff',
      main: '#facc15',
      glow: '#eab308',
      sparks: ['#fde047', '#f59e0b', '#ffffff']
    },
    action1: {
      name: '维克特利姆斩击',
      shortName: 'V型斩击',
      icon: '⚡',
      badge: '⚡ V型斩击',
      quote: '“维克特利姆斩击！双臂凝聚金色能量光刃，利落斩断难词！”',
      sfx: 'slash'
    },
    action2: {
      name: '奥特武装·EX雷德王重拳',
      shortName: '雷德王拳',
      icon: '👊',
      badge: '👊 熔岩重拳',
      quote: '“奥特武装！EX雷德王重拳！熔岩之力全力爆发，攻克长难句！”',
      sfx: 'beam'
    },
    quotes: {
      word: [
        '漂亮的朗读！维克特利水晶为你闪烁光芒！',
        '胜利的节奏！每一个音标都读得非常精准！',
        '地底圣兽都在为你欢呼！继续冲刺！'
      ],
      sentence: [
        '胜利之光彻底爆发！整句英语读得气势磅礴！',
        '太赞了！这就是光之战士追求的卓越发音！'
      ],
      fly: '维克特利巡航天际！以大地与胜利之名，守护你的朗读之旅！',
      dock: '维克特利降落待命！调整呼吸，准备拿下下一个挑战！'
    }
  },
  trigger: {
    id: 'trigger',
    name: '⚜️ 特利迦奥特曼',
    shortName: '特利迦',
    title: '新世代迪迦·微笑与光之巨人',
    img: 'assets/ultraman/trigger.png',
    flyImg: 'assets/ultraman/trigger.png',
    beamImg: 'assets/ultraman/trigger.png',
    defaultQuote: '“Smile, Smile! 我是特利迦！用微笑迎接每一个英语单词，光芒一定会回应你！”',
    ultimateName: '哉佩利敖光线·复合型',
    ultimateQuote: '“哉佩利敖光线——全功率！将微笑与光芒照耀全宇宙——！！”',
    beamStyle: {
      core: '#ffffff',
      main: '#c084fc',
      glow: '#a855f7',
      sparks: ['#facc15', '#e879f9', '#ffffff']
    },
    action1: {
      name: '哉佩利敖光线',
      shortName: '哉佩利敖',
      icon: '⚡',
      badge: '⚡ 哉佩利敖',
      quote: '“哉佩利敖光线！复合型双臂十字交叉，金色与紫曜之光迸发！”',
      sfx: 'beam'
    },
    action2: {
      name: '圆环之臂·圣剑斩击',
      shortName: '圆环圣剑',
      icon: '🗡️',
      badge: '🗡️ 圆环之臂',
      quote: '“圆环之臂·复合剑！Smile！以超古代奇迹之锋斩破学习迷雾！”',
      sfx: 'slash'
    },
    quotes: {
      word: [
        'Smile, Smile! 发音充满了阳光与活力！',
        '特利迦感受到了你满满的自信！太棒了！',
        '超古代神圣光芒为你点赞！继续保持！'
      ],
      sentence: [
        '奇迹绽放！整句朗读流畅自然，宛如初升朝阳！',
        '太精彩了！把快乐与微笑带进英语世界！'
      ],
      fly: '特利迦划破长空巡航！将微笑与希望播撒到每一颗星球！',
      dock: '特利迦归位！保持微笑，我们迎接下一篇课文！'
    }
  },
  hikari: {
    id: 'hikari',
    name: '💙 希卡利奥特曼',
    shortName: '希卡利',
    title: '光之国智者·猎手骑士之刃',
    img: 'assets/ultraman/hikari.png',
    flyImg: 'assets/ultraman/hikari.png',
    beamImg: 'assets/ultraman/hikari.png',
    defaultQuote: '“我是宇宙警备队技术局长官希卡利！智慧与勇气是掌握语言的最强武器！”',
    ultimateName: '骑士射线',
    ultimateQuote: '“骑士射线——全功率发射！用光之国最尖端的正义力量扫清阴霾！！”',
    beamStyle: {
      core: '#ffffff',
      main: '#3b82f6',
      glow: '#1d4ed8',
      sparks: ['#60a5fa', '#93c5fd', '#ffffff']
    },
    action1: {
      name: '骑士射线',
      shortName: '骑士射线',
      icon: '⚡',
      badge: '⚡ 骑士射线',
      quote: '“骑士射线！骑士气息共鸣激发，深蓝破晓之光轰击！”',
      sfx: 'beam'
    },
    action2: {
      name: '骑士光剑·神速斩',
      shortName: '骑士光剑',
      icon: '⚔️',
      badge: '⚔️ 骑士光剑',
      quote: '“右手骑士光剑出鞘！精准利落，剖析每一个难解语法！”',
      sfx: 'slash'
    },
    quotes: {
      word: [
        '严谨而精准！完全符合光之国高精度发音标准！',
        '骑士气息能量充盈！智慧的光芒在闪耀！',
        '很好！科学的学习方法让你的进步势不可挡！'
      ],
      sentence: [
        '完美无瑕！整句朗读如同精密仪器般丝丝入扣！',
        '杰出的语言天赋！光之国科学技术局为你认证！'
      ],
      fly: '希卡利巡航数据星河！时刻守护你的每一次探索！',
      dock: '希卡利降落研析！整理思路，迎接下一个知识点！'
    }
  },
  x: {
    id: 'x',
    name: '🌐 艾克斯奥特曼',
    shortName: '艾克斯',
    title: '装甲融合·数码联结英雄',
    img: 'assets/ultraman/x.png',
    flyImg: 'assets/ultraman/x.png',
    beamImg: 'assets/ultraman/x.png',
    defaultQuote: '“数码联结完成！我是艾克斯奥特曼！与你的英语电波已完美同步，一起出发！”',
    ultimateName: '扎纳帝姆光线',
    ultimateQuote: '“扎纳帝姆光线——释放！数码粒子完全聚合，将难题化为数据星尘！！”',
    beamStyle: {
      core: '#ffffff',
      main: '#06b6d4',
      glow: '#0891b2',
      sparks: ['#22d3ee', '#34d399', '#ffffff']
    },
    action1: {
      name: '扎纳帝姆光线',
      shortName: '扎纳帝姆',
      icon: '⚡',
      badge: '⚡ 扎纳帝姆',
      quote: '“扎纳帝姆光线！胸口X型数码核心爆发，超能粒子炮轰击！”',
      sfx: 'beam'
    },
    action2: {
      name: '电子哥莫拉装甲·震荡拳',
      shortName: '哥莫拉拳',
      icon: '🛡️',
      badge: '🛡️ 数码重装',
      quote: '“电子哥莫拉装甲武装！坚不可摧，助你重拳击破困难生词！”',
      sfx: 'slash'
    },
    quotes: {
      word: [
        '电波同步率100%！发音非常清晰！',
        '艾克斯终端数据显示：你的熟练度正在极速飙升！',
        '数码核心能量稳定，继续保持良好状态！'
      ],
      sentence: [
        '超级数码连击！整句朗读流畅，毫无延迟卡顿！',
        '太震撼了！伙伴，我们之间的羁绊越来越强了！'
      ],
      fly: '艾克斯穿梭数码虚空与浩瀚星云！实时为你的学习护航！',
      dock: '艾克斯待机同步！系统就绪，随时准备下一段冒险！'
    }
  },
  decker: {
    id: 'decker',
    name: '🌌 德凯奥特曼',
    shortName: '德凯',
    title: '辉耀星云·未来之光闪光型',
    img: 'assets/ultraman/decker.png',
    flyImg: 'assets/ultraman/decker.png',
    beamImg: 'assets/ultraman/decker.png',
    defaultQuote: '“辉耀吧，闪光！我是德凯！跳出既定的界限，大声读出属于你的未来！”',
    ultimateName: '塞尔捷特光线',
    ultimateQuote: '“塞尔捷特光线——发射！浩瀚星河的奇迹，驱散一切迷茫——！！”',
    beamStyle: {
      core: '#ffffff',
      main: '#38bdf8',
      glow: '#6366f1',
      sparks: ['#818cf8', '#38bdf8', '#fef08a']
    },
    action1: {
      name: '塞尔捷特光线',
      shortName: '塞尔捷特',
      icon: '⚡',
      badge: '⚡ 塞尔捷特',
      quote: '“塞尔捷特光线！胸口星云胸甲共振，绚丽星光交织爆发！”',
      sfx: 'beam'
    },
    action2: {
      name: '奥特双重剑·闪光斩',
      shortName: '闪光斩',
      icon: '🗡️',
      badge: '🗡️ 双重神剑',
      quote: '“奥特双重剑！将星光与勇气注入剑刃，一剑划破迷雾！”',
      sfx: 'slash'
    },
    quotes: {
      word: [
        '辉耀吧！你的发音就像璀璨星辰一样闪亮！',
        '奥特D闪光剑能量充能完毕！读得太棒了！',
        '勇往直前！德凯在未来为你喝彩！'
      ],
      sentence: [
        '星河大爆发！整句朗读气势恢宏，满分通过！',
        '超越界限！你展现出了真正的光之英姿！'
      ],
      fly: '德凯在星云彼端穿梭巡航！守护宇宙中每一个学习梦想！',
      dock: '德凯降落归位！调整状态，迎接下一个星光挑战！'
    }
  }
};

// 100 张正统奥特大图鉴数据库 (分为 10 个系列，每系列 10 张)
window.ULTRA_100_CARDS = [
  // ==========================================
  // 系列 1: 昭和元祖物语 (Cards 1 - 10)
  // ==========================================
  {
    id: 'c001',
    seriesId: 1,
    name: '赛文奥特曼',
    englishTitle: 'Ultraseven',
    rarity: 'SSR',
    img: 'assets/ultraman/seven.png',
    signatureMove: '头镖绝技 (Eye Slugger) & 集束射线 (Wide Shot)',
    quoteCn: '“站起来！在宇宙中探索知识需要不屈的毅力！”',
    quoteEn: 'Stand tall! Exploring knowledge requires unyielding courage!',
    bio: '赛罗的父亲，光之国元老级战略家与红莲格斗大师。头顶的头镖冰斧拥有斩断一切黑暗的无上神威！',
    tipForKids: '每天坚持跟读打分，你的英语就会像头镖一样锐不可当！',
    unlocked: false
  },
  {
    id: 'c002',
    seriesId: 1,
    name: '初代奥特曼',
    englishTitle: 'Ultraman',
    rarity: 'SSR',
    iconText: '初代',
    signatureMove: '斯派修姆光线 (Spacium Ray) & 八分光轮',
    quoteCn: '“地球的未来，托付给有爱心与勇气的人类。”',
    quoteEn: 'The future belongs to those with courage and compassion.',
    bio: '第一位来到地球的元祖光之巨人，以斯派修姆光线守护和平，是所有奥特传奇的起源！',
    tipForKids: '万丈高楼平地起，学英语也要像初代一样打牢发音基石！',
    unlocked: false
  },
  {
    id: 'c003',
    seriesId: 1,
    name: '佐菲奥特曼',
    englishTitle: 'Zoffy',
    rarity: 'SSR',
    iconText: '佐菲',
    signatureMove: 'M87光线 (M87 Ray) - 87万度奇迹热线',
    quoteCn: '“身为宇宙警备队队长，我见证了无数奇迹的诞生！”',
    quoteEn: 'As Captain, I believe in miracles made by effort!',
    bio: '宇宙警备队最高队长，胸前佩戴着彰显赫赫战功的星之勋章，M87光线拥有单体极强的破坏力！',
    tipForKids: '严格要求自己，你也能成为班级里的英语小队长！',
    unlocked: false
  },
  {
    id: 'c004',
    seriesId: 1,
    name: '杰克奥特曼',
    englishTitle: 'Ultraman Jack',
    rarity: 'SR',
    iconText: '杰克',
    signatureMove: '奥特手镯 (Ultra Bracelet) & 希拉利玛光线',
    quoteCn: '“不管跌倒多少次，为了守护所爱之人定会重新站起！”',
    quoteEn: 'No matter how many times you fall, rise with pride!',
    bio: '归来的奥特曼，拥有变化多端的万能奥特手镯，经历无数严酷恶战锤炼出无敌的搏击技巧。',
    tipForKids: '读错单词没关系，像杰克一样勇敢重新读一遍！',
    unlocked: false
  },
  {
    id: 'c005',
    seriesId: 1,
    name: '艾斯奥特曼',
    englishTitle: 'Ultraman Ace',
    rarity: 'SR',
    iconText: '艾斯',
    signatureMove: '梅塔利姆光线 (Metallium Ray) & 究极断头刀',
    quoteCn: '“热忱之心不可泯灭，体恤弱者，相互协助！”',
    quoteEn: 'Never lose your warm heart. Help others with kindness!',
    bio: '光线技能超群绝伦的光线小王子，曾多次运用华丽复杂的能量切断术挫败亚波人的异次元超兽！',
    tipForKids: '保持热忱之心，学好英语去看更广阔的世界！',
    unlocked: false
  },
  {
    id: 'c006',
    seriesId: 1,
    name: '泰罗奥特曼',
    englishTitle: 'Ultraman Taro',
    rarity: 'SSR',
    img: 'assets/ultraman/taro.png',
    signatureMove: '斯特利姆光线 (Storium Ray) & 奥特炸弹',
    quoteCn: '“燃烧吧，像太阳一样炽热的正义之心！”',
    quoteEn: 'Burn brightly like the blazing sun of justice!',
    bio: '奥特之父与奥特之母的亲生儿子，宇宙警备队总教官。具备极强的战斗体魄与阳光炽热的性格！',
    tipForKids: '大声朗读不要怕犯错，泰罗总教官为你时刻加油！',
    unlocked: false
  },
  {
    id: 'c007',
    seriesId: 1,
    name: '雷欧奥特曼',
    englishTitle: 'Ultraman Leo',
    rarity: 'SSR',
    iconText: '雷欧',
    signatureMove: '雷欧飞踢 (Leo Kick) & 狮子之瞳',
    quoteCn: '“男儿的眼泪要化作坚毅的汗水！流汗之后便是新生！”',
    quoteEn: 'Turn your tears into strength and keep training!',
    bio: '来自狮子座L77星云的宇宙拳法大师，赛罗奥特曼的格斗严师，以炽热的雷欧飞踢威震宇宙！',
    tipForKids: '口语需要每天练习，像雷欧踢击一样练出肌肉记忆！',
    unlocked: false
  },
  {
    id: 'c008',
    seriesId: 1,
    name: '爱迪奥特曼',
    englishTitle: 'Ultraman 80',
    rarity: 'SR',
    iconText: '爱迪',
    signatureMove: '沙库修姆光线 (Saxium Ray)',
    quoteCn: '“作为一名教师，我相信每一个孩子都蕴藏着无限潜能！”',
    quoteEn: 'Every child holds unlimited potential for greatness!',
    bio: '全能教师奥特曼，以教育化解负能量，格斗与光线并重，战绩保持全胜记录！',
    tipForKids: '英语就是一门与世界沟通的桥梁，爱迪老师为你护航！',
    unlocked: false
  },
  {
    id: 'c009',
    seriesId: 1,
    name: '奥特之父',
    englishTitle: 'Father of Ultra',
    rarity: 'UR',
    iconText: '奥父',
    signatureMove: '大光线火花 (Father Shot) & 究极哑铃',
    quoteCn: '“正义的血脉世代相传，年轻的光之战士啊，向前看！”',
    quoteEn: 'The light of justice passes on to the next generation!',
    bio: '宇宙警备队大队长，经历古代奥特大战争的伟大领袖，拥有巨大威严的奥特之角与王者之风！',
    tipForKids: '像领袖一样自信，大声读出优美的英语句子！',
    unlocked: false
  },
  {
    id: 'c010',
    seriesId: 1,
    name: '奥特之王',
    englishTitle: 'Ultraman King',
    rarity: 'UR',
    iconText: '奥王',
    signatureMove: '王者闪光 (King Flasher) & 王者披风加冕',
    quoteCn: '“心中的希望不灭，光明将恒久照耀多元宇宙。”',
    quoteEn: 'As long as hope lives, the light will never fade.',
    bio: '居住在国王星的宇宙神秘四奥之一，拥有超越星河的宇宙感知神力，曾赐予赛罗王者黄金披风！',
    tipForKids: '集齐十张卡片，奥特之王便会赐予你王者黄金披风！',
    unlocked: false
  },

  // ==========================================
  // 系列 2: 平成三杰与奇迹 (Cards 11 - 20)
  // ==========================================
  {
    id: 'c011',
    seriesId: 2,
    name: '迪迦奥特曼 (复合型)',
    englishTitle: 'Ultraman Tiga (Multi)',
    rarity: 'UR',
    img: 'assets/ultraman/tiga.png',
    signatureMove: '哉佩利敖光线 (Zepellion Ray)',
    quoteCn: '“人类自身的勇气与爱，才能化作真正的光！”',
    quoteEn: 'Human beings can become light with their own strength!',
    bio: '三千万年前超古代时期守护地球的光之巨人，平衡了力量与敏捷的经典复合形态！',
    tipForKids: '唤醒你内心的光芒，成为自己的光之英雄！',
    unlocked: false
  },
  {
    id: 'c012',
    seriesId: 2,
    name: '迪迦奥特曼 (强力型)',
    englishTitle: 'Ultraman Tiga (Power)',
    rarity: 'SSR',
    img: 'assets/ultraman/tiga.png',
    signatureMove: '迪拉休姆光流 (Deracium Beam Torrent)',
    quoteCn: '“赤红燃烧的怪力！击碎一切坚固的黑暗岩壁！”',
    quoteEn: 'Unleash burning power to smash all obstacles!',
    bio: '迪迦将身体能量转化为刚猛红色的形态，格斗力量暴涨，能徒手搬碎巨型陨石！',
    tipForKids: '遇到难记的长单词，用强力型毅力将它拆分攻克！',
    unlocked: false
  },
  {
    id: 'c013',
    seriesId: 2,
    name: '迪迦奥特曼 (空中型)',
    englishTitle: 'Ultraman Tiga (Sky)',
    rarity: 'SR',
    img: 'assets/ultraman/tiga.png',
    signatureMove: '兰帕尔特光弹 (Runboldt Arrow)',
    quoteCn: '“湛蓝如风的极速！在苍穹之顶自由翱翔！”',
    quoteEn: 'Fly as fast as the wind in the endless sky!',
    bio: '迪迦变身为清澈紫蓝色的高速敏捷形态，飞行速度高达7马赫，出拳如闪电疾风！',
    tipForKids: '流利快读，像空中型迪迦一样轻盈自如！',
    unlocked: false
  },
  {
    id: 'c014',
    seriesId: 2,
    name: '戴拿奥特曼',
    englishTitle: 'Ultraman Dyna',
    rarity: 'SSR',
    iconText: '戴拿',
    signatureMove: '索尔捷特光线 (Solgent Ray) & 奇迹分身',
    quoteCn: '“真正的战斗现在才刚刚开始！绝不放弃！”',
    quoteEn: 'The real battle begins now! Never give up!',
    bio: '象征光芒与未来的光之巨人，能切换闪亮、强壮与奇迹三种形态，穿梭多维时空！',
    tipForKids: '英语学习充满探索与惊喜，永不放弃就有奇迹！',
    unlocked: false
  },
  {
    id: 'c015',
    seriesId: 2,
    name: '盖亚奥特曼',
    englishTitle: 'Ultraman Gaia',
    rarity: 'SSR',
    iconText: '盖亚',
    signatureMove: '量子流线 (Quantum Stream) & 光子之刃',
    quoteCn: '“大地的意志与我们同在，守护生生不息的星球！”',
    quoteEn: 'The spirit of the earth stands with us!',
    bio: '代表大地的赤红巨人，登场时激起漫天大地尘土，至高形态更具备无匹的破坏力！',
    tipForKids: '脚踏实地积累词汇，你的知识库就会如同大地般深厚！',
    unlocked: false
  },
  {
    id: 'c016',
    seriesId: 2,
    name: '阿古茹奥特曼',
    englishTitle: 'Ultraman Agul',
    rarity: 'SSR',
    iconText: '阿古茹',
    signatureMove: '阿古茹光剑 (Agul Saber) & 清算者光球',
    quoteCn: '“浩瀚深海的蔚蓝之光，带来宁静与绝对力量！”',
    quoteEn: 'Blue ocean light brings calmness and ultimate strength.',
    bio: '代表海洋意志的湛蓝巨人，身手优雅清冷，手腕凝结出的光之剑锋利无匹！',
    tipForKids: '学英语时保持专注静心，像深海般波澜不惊！',
    unlocked: false
  },
  {
    id: 'c017',
    seriesId: 2,
    name: '高斯奥特曼',
    englishTitle: 'Ultraman Cosmos',
    rarity: 'SR',
    iconText: '高斯',
    signatureMove: '满月引导 (Full Moon Rect) & 奇迹净能',
    quoteCn: '“慈爱与温柔，才是平息纷争的最高智慧。”',
    quoteEn: 'Kindness and peace are the greatest wisdom.',
    bio: '慈爱的月神巨人，能够用柔和的光能量净化暴走怪兽的心灵，兼备日冕爆发的力量！',
    tipForKids: '多用礼貌友善的英语与人沟通交流！',
    unlocked: false
  },
  {
    id: 'c018',
    seriesId: 2,
    name: '杰斯提斯奥特曼',
    englishTitle: 'Ultraman Justice',
    rarity: 'SR',
    iconText: '正义',
    signatureMove: '比库托流姆光线 (Victorium Ray)',
    quoteCn: '“坚守真正的正义，为了宇宙永恒的秩序而战！”',
    quoteEn: 'Fight for true justice and cosmic order!',
    bio: '象征正义法则的勇士，曾与高斯融合化身传说中的大宇宙之神雷杰多奥特曼！',
    tipForKids: '做正直诚实的人，自信大方地表达你的想法！',
    unlocked: false
  },
  {
    id: 'c019',
    seriesId: 2,
    name: '奈克瑟斯奥特曼',
    englishTitle: 'Ultraman Nexus',
    rarity: 'SSR',
    iconText: '纽带',
    signatureMove: '十字风暴 (Cross-Ray Storm) & 美塔领域',
    quoteCn: '“光是纽带，勒索它的人将它传递，再次绽放！”',
    quoteEn: 'The light is a bond passed from heart to heart!',
    bio: '穿梭在不同适能者手中的羁绊之光，在严苛的考验中不断进化！',
    tipForKids: '好习惯是成长的纽带，每天读一读，收获大不同！',
    unlocked: false
  },
  {
    id: 'c020',
    seriesId: 2,
    name: '诺亚奥特曼',
    englishTitle: 'Ultraman Noa',
    rarity: 'UR',
    iconText: '诺亚',
    signatureMove: '闪电·诺亚 (Lightning Noa) & 诺亚之翼',
    quoteCn: '“太古神祇之翼，超越时空维度庇护众生！”',
    quoteEn: 'Wings of eternity guide souls through space and time!',
    bio: '远古传说大神奥特曼，背负诺亚之翼，掌握穿越时空之力，曾将帕拉吉之盾赐予赛罗！',
    tipForKids: '放飞你的想象力翅膀，去探索精彩的世界！',
    unlocked: false
  },

  // ==========================================
  // 系列 3: 赛罗传奇纪元 (Cards 21 - 30)
  // ==========================================
  {
    id: 'c021',
    seriesId: 3,
    name: '常态赛罗奥特曼',
    englishTitle: 'Ultraman Zero',
    rarity: 'SSR',
    img: 'assets/zero.png',
    signatureMove: '赛罗双重头镖 & 广域集束射线',
    quoteCn: '“我是赛罗！赛文之子！想要击败我还早了两万年呢！”',
    quoteEn: 'You are twenty thousand years too early to beat me!',
    bio: '年轻一代的奇迹战士，赛文之子，身手敏捷、重情重义，开创了属于自己的赛罗时代！',
    tipForKids: '拿出赛罗的自信气概，勇敢开口朗读英文！',
    unlocked: false
  },
  {
    id: 'c022',
    seriesId: 3,
    name: '强壮日冕赛罗',
    englishTitle: 'Strong Corona Zero',
    rarity: 'SSR',
    img: 'assets/zero.png',
    signatureMove: '加尔奈特巴斯达光线 & 炽热轰拳',
    quoteCn: '“燃烧着戴拿与高斯的烈火！粉碎一切邪恶！”',
    quoteEn: 'Blazing fists of strength shatter all evil!',
    bio: '继承戴拿强壮型与高斯日冕型的炽热能量，全身赤红燃烧，擅长爆裂近战拳击！',
    tipForKids: '大声朗读，把你的声音练得如火焰般响亮！',
    unlocked: false
  },
  {
    id: 'c023',
    seriesId: 3,
    name: '月神奇迹赛罗',
    englishTitle: 'Luna Miracle Zero',
    rarity: 'SSR',
    img: 'assets/zero.png',
    signatureMove: '奇迹赛罗头镖 & 满月波能',
    quoteCn: '“湛蓝的神速与净化，如夜月之光优雅无瑕！”',
    quoteEn: 'Speed like moonlight, pure as the gentle night.',
    bio: '继承高斯月神与戴拿奇迹形态的超常念动力与高速超能力，能在多维空间极速瞬移！',
    tipForKids: '快速连读技巧就像月神奇迹一样顺滑自然！',
    unlocked: false
  },
  {
    id: 'c024',
    seriesId: 3,
    name: '究极赛罗 (帕拉吉铠甲)',
    englishTitle: 'Ultimate Zero',
    rarity: 'UR',
    img: 'assets/zero.png',
    signatureMove: '究极赛罗之剑 & 最终究极光弓',
    quoteCn: '“穿梭于平行宇宙之间，神弓所指，黑暗退散！”',
    quoteEn: 'Crossing parallel universes with the Ultimate Bow of Light!',
    bio: '装备诺亚赐予的白银究极之铠，能够化身巨大光弓穿梭多元宇宙空间！',
    tipForKids: '掌握英语就像装备了神兵铠甲，能自由游历全世界！',
    unlocked: false
  },
  {
    id: 'c025',
    seriesId: 3,
    name: '光辉赛罗奥特曼',
    englishTitle: 'Shining Ultraman Zero',
    rarity: 'UR',
    img: 'assets/zero.png',
    signatureMove: '光辉艾梅利姆光线 & 时空逆转 (Shining Star Drive)',
    quoteCn: '“我是掌控时空的光辉之光！时间，为我逆转吧！”',
    quoteEn: 'Time itself reverses before the shining light!',
    bio: '赛罗内心深处的至高闪耀形态，全身金光璀璨，拥有扭转时空因果的奇迹神力！',
    tipForKids: '集齐 30 张卡牌即可解锁光辉赛罗时空特效！',
    unlocked: false
  },
  {
    id: 'c026',
    seriesId: 3,
    name: '无限赛罗 (Zero Beyond)',
    englishTitle: 'Ultraman Zero Beyond',
    rarity: 'UR',
    img: 'assets/zero.png',
    signatureMove: '百万人狂热集束 & 八重大光刃',
    quoteCn: '“我是赛罗，无限赛罗！我没有极限！”',
    quoteEn: 'I am Zero, Zero Beyond! I have no limits!',
    bio: '融合新生代四位战士胶囊诞生的超越极限形态，四枚巨型紫金光刃斩切时空！',
    tipForKids: '超越昨天的自己，每天进步一点点！',
    unlocked: false
  },
  {
    id: 'c027',
    seriesId: 3,
    name: '赛罗双剑形态',
    englishTitle: 'Zero Twin Sword Form',
    rarity: 'SR',
    img: 'assets/zero.png',
    signatureMove: '等离子火花斩 (Plasma Spark Slash)',
    quoteCn: '“头镖合并化为神月光刃！等离子烈焰！”',
    quoteEn: 'Blades unite into a crescent sword of roaring fire!',
    bio: '两枚头镖装配在彩色计时器两侧激发出等离子能量，化为月牙形巨大光剑斩击敌人！',
    tipForKids: '双词搭配就像双剑合璧，造句更地道！',
    unlocked: false
  },
  {
    id: 'c028',
    seriesId: 3,
    name: '赛迦奥特曼',
    englishTitle: 'Ultraman Saga',
    rarity: 'UR',
    iconText: '赛迦',
    signatureMove: '赛迦斩击 (Saga Cutter) & 极限之拳',
    quoteCn: '“奇迹的羁绊呼唤出超越次元的极光！”',
    quoteEn: 'Bonds of miracles summon the aurora of eternity!',
    bio: '赛罗、戴拿与高斯三位一体诞生的神圣极光巨人，以不可思议的瞬步与光刃击溃海帕杰顿！',
    tipForKids: '团结合作能创造奇迹，和伙伴一起练习英语吧！',
    unlocked: false
  },
  {
    id: 'c029',
    seriesId: 3,
    name: '赛文X奥特曼',
    englishTitle: 'Ultraseven X',
    rarity: 'SSR',
    iconText: '赛文X',
    signatureMove: 'X字集束射线 & 赤目断罪',
    quoteCn: '“穿行于冷酷机械都市，雷霆一击瞬间决胜！”',
    quoteEn: 'Strike like lightning in the shadowed city.',
    bio: '平行世界的冷峻战神，浑身肌肉虬结，以雷霆万钧的绝对秒杀压制一切来犯强敌。',
    tipForKids: '果断大方，不要吞吞吐吐，自信朗读！',
    unlocked: false
  },
  {
    id: 'c030',
    seriesId: 3,
    name: '格丽乔奥特曼',
    englishTitle: 'Ultrawoman Grigio',
    rarity: 'SR',
    iconText: '格丽乔',
    signatureMove: '格丽乔治愈光线 (Grigio Cheer Charge)',
    quoteCn: '“开心快乐！我来给大家加满元气光芒！”',
    quoteEn: 'Happy! Let joy and energy fill your heart!',
    bio: '凑家活泼可爱的妹妹蜕变而成的治愈系女性战士，深受赛罗等全体光之战士疼爱！',
    tipForKids: '学习是一件开心快乐的事，保持好心情效率倍增！',
    unlocked: false
  },

  // ==========================================
  // 系列 4: 新生代英雄巅峰 (Cards 31 - 40)
  // ==========================================
  {
    id: 'c031',
    seriesId: 4,
    name: '银河奥特曼',
    englishTitle: 'Ultraman Ginga',
    rarity: 'SSR',
    img: 'assets/ultraman/ginga.png',
    signatureMove: '银河十字射线 & 银河闪烁火花',
    quoteCn: '“来自未来时空的璀璨水晶，照亮梦想之光！”',
    quoteEn: 'Crystals of the future light the path of dreams!',
    bio: '来自遥远未来的神秘光之巨人，全身镶嵌着能够释放七色星光的能量水晶！',
    tipForKids: '怀揣对未来的美好梦想，认真学好英语！',
    unlocked: false
  },
  {
    id: 'c032',
    seriesId: 4,
    name: '维克特利奥特曼',
    englishTitle: 'Ultraman Victory',
    rarity: 'SSR',
    img: 'assets/ultraman/victory.png',
    signatureMove: '维克特利姆射线 & EX雷德王重拳武装',
    quoteCn: '“地底水晶的光芒！奥特武装，粉碎障碍！”',
    quoteEn: 'Underground crystal shining with warrior pride!',
    bio: '地底维克特利安人的守护神，能够将打败的怪兽火花人偶转化为右臂的重装武器！',
    tipForKids: '把学到的单词变成你的知识武器，随时随地调用！',
    unlocked: false
  },
  {
    id: 'c033',
    seriesId: 4,
    name: '艾克斯奥特曼',
    englishTitle: 'Ultraman X',
    rarity: 'SSR',
    img: 'assets/ultraman/x.png',
    signatureMove: '扎纳帝姆光线 & 电子装甲联结',
    quoteCn: '“数字化交织的心灵纽带！我们与你同在！”',
    quoteEn: 'Digital bonds connect all living hearts as one!',
    bio: '寄宿在终端设备里的数据型巨人，能够着装各种高科技电子怪兽装甲作战！',
    tipForKids: '科技时代，用好数字工具点读机学好英语！',
    unlocked: false
  },
  {
    id: 'c034',
    seriesId: 4,
    name: '欧布奥特曼 (原生之初)',
    englishTitle: 'Ultraman Orb (Origin)',
    rarity: 'SSR',
    img: 'assets/ultraman/orb.png',
    signatureMove: '欧布至高圣剑 (Orb Supreme Calibur)',
    quoteCn: '“银河之光，召唤我吧！圣剑指引正义方向！”',
    quoteEn: 'Light of the galaxy, grant me the sword of courage!',
    bio: '游历全宇宙的流浪浪客，手持四元素欧布圣剑，兼具潇洒与强大的自然之力！',
    tipForKids: '像浪客一样自由勇敢，探索更精彩的英语世界！',
    unlocked: false
  },
  {
    id: 'c035',
    seriesId: 4,
    name: '欧布奥特曼 (重光形态)',
    englishTitle: 'Ultraman Orb (Spacium Zeperion)',
    rarity: 'SR',
    img: 'assets/ultraman/orb.png',
    signatureMove: '斯派利敖光线 (Sperion Ray)',
    quoteCn: '“初代前辈！迪迦前辈！把你们的光芒借给我吧！”',
    quoteEn: 'Lend me the power of your light, noble masters!',
    bio: '融合初代奥特曼与迪迦奥特曼双重卡牌力量的重光形态，优雅而庄严！',
    tipForKids: '吸收前辈老师们的优秀学习经验，快速提升！',
    unlocked: false
  },
  {
    id: 'c036',
    seriesId: 4,
    name: '捷德奥特曼 (原始形态)',
    englishTitle: 'Ultraman Geed (Primitive)',
    rarity: 'SSR',
    img: 'assets/ultraman/geed.png',
    signatureMove: '毁灭爆裂 (Wrecking Burst)',
    quoteCn: '“遇到事情不能坐以待毙！哪怕身负命运也要走出自己的路！”',
    quoteEn: 'Sitting around gets you nowhere! Forge your own path!',
    bio: '贝利亚奥特曼之子，融合初代与赛罗的力量胶囊，虽背负黑暗血脉却坚定守护正义！',
    tipForKids: '遇到困难不要等待，主动开口多朗读！',
    unlocked: false
  },
  {
    id: 'c037',
    seriesId: 4,
    name: '捷德奥特曼 (尊皇形态)',
    englishTitle: 'Ultraman Geed (Royal Mega-Master)',
    rarity: 'UR',
    img: 'assets/ultraman/geed.png',
    signatureMove: '皇家终结 (Royal End) & 王者圣剑',
    quoteCn: '“改变吧，命运！王者的金色威仪在此降临！”',
    quoteEn: 'Rewrite destiny with royal grace and supreme light!',
    bio: '融合奥特之王与贝利亚胶囊的至高尊皇形态，手握王者圣剑，披风摇曳如帝皇亲临！',
    tipForKids: '只要努力学习，你也可以改变自己的成长轨迹！',
    unlocked: false
  },
  {
    id: 'c038',
    seriesId: 4,
    name: '罗索奥特曼',
    englishTitle: 'Ultraman Rosso',
    rarity: 'SR',
    iconText: '罗索',
    signatureMove: '烈火球爆裂 & 罗布旋刃',
    quoteCn: '“缠绕着炽热的烈火！为了守护家人全力迎战！”',
    quoteEn: 'Wrapped in burning fire to protect the ones we love!',
    bio: '凑家哥哥活海变身的战士，擅长操控烈火水晶，心思慎密、战术沉稳。',
    tipForKids: '稳扎稳打背单词，日积月累显奇效！',
    unlocked: false
  },
  {
    id: 'c039',
    seriesId: 4,
    name: '布鲁奥特曼',
    englishTitle: 'Ultraman Blu',
    rarity: 'SR',
    iconText: '布鲁',
    signatureMove: '跃水奔流 & 罗布风暴',
    quoteCn: '“缠绕着清冽的碧水！灵活变幻无常！”',
    quoteEn: 'Flowing like pure water, dynamic and free!',
    bio: '凑家弟弟勇海变身的战士，擅长操控水与风水晶，性格机智跳脱、出招奇特。',
    tipForKids: '思维敏捷，遇到不同句型懂得灵活变通！',
    unlocked: false
  },
  {
    id: 'c040',
    seriesId: 4,
    name: '罗布奥特曼',
    englishTitle: 'Ultraman Ruebe',
    rarity: 'UR',
    iconText: '罗布',
    signatureMove: '罗布漩涡光线 & 罗布光轮',
    quoteCn: '“兄弟一心，金石为开！终极极彩光之战士！”',
    quoteEn: 'United as brothers, our bond is unbreakable!',
    bio: '兄弟两人的灵魂与火、水、风、土四块水晶高度共鸣融合而成的极彩究极战士！',
    tipForKids: '集齐 40 张卡牌，终极大招升级为新生代全星冲击！',
    unlocked: false
  },

  // ==========================================
  // 系列 5: 令和超凡风暴 (Cards 41 - 50)
  // ==========================================
  {
    id: 'c041',
    seriesId: 5,
    name: '泰迦奥特曼',
    englishTitle: 'Ultraman Taiga',
    rarity: 'SSR',
    img: 'assets/ultraman/taiga.png',
    signatureMove: '斯特利姆爆冲 & 泰迦火花能量',
    quoteCn: '“Buddy Go! 伙伴，让我们心意相通一起出击！”',
    quoteEn: 'Buddy Go! Let our hearts connect as one!',
    bio: '泰罗之子，三人小队的年轻领袖，传承了光之国的纯正血脉与热忱之心！',
    tipForKids: '与点读机做最好的学习搭档，Buddy Go！',
    unlocked: false
  },
  {
    id: 'c042',
    seriesId: 5,
    name: '泰塔斯奥特曼',
    englishTitle: 'Ultraman Titas',
    rarity: 'SR',
    iconText: '泰塔斯',
    signatureMove: '普拉尼姆爆裂 & 力量贤者重拳',
    quoteCn: '“力的贤者！在健美肌肉中深藏着哲学与智慧！”',
    quoteEn: 'Sage of strength, combining power and philosophy!',
    bio: '来自U40星云的力量贤者，身材极具力量美感，崇尚以力量与智慧并重守护正义！',
    tipForKids: '不仅身体要健硕，头脑也要用英语知识武装！',
    unlocked: false
  },
  {
    id: 'c043',
    seriesId: 5,
    name: '风马奥特曼',
    englishTitle: 'Ultraman Fuma',
    rarity: 'SR',
    iconText: '风马',
    signatureMove: '极星光波手里剑 & 风之瞬影',
    quoteCn: '“风之霸主！速度之极，让你连我的影子都看不清！”',
    quoteEn: 'Ruler of the wind, faster than the eye can see!',
    bio: '来自O-50行星的敏捷忍者战士，身形如风，手里剑光刃神出鬼没！',
    tipForKids: '朗读节奏要轻快流畅，如疾风过林！',
    unlocked: false
  },
  {
    id: 'c044',
    seriesId: 5,
    name: '令迦奥特曼',
    englishTitle: 'Ultraman Reiga',
    rarity: 'UR',
    iconText: '令迦',
    signatureMove: '令迦终极爆冲击 (Reiga Ultimate Blaster)',
    quoteCn: '“新生代全员羁绊凝聚！令和最初之神！”',
    quoteEn: 'Bonds of all heroes unite into supreme divinity!',
    bio: '泰迦借助新生代全员的力量眼镜升华而成的奇迹巨神，一击即可平息宇宙级浩劫！',
    tipForKids: '知识的融合能产生惊人的能量，全面发展每一课！',
    unlocked: false
  },
  {
    id: 'c045',
    seriesId: 5,
    name: '泽塔奥特曼 (阿尔法装甲)',
    englishTitle: 'Ultraman Z (Alpha Edge)',
    rarity: 'SSR',
    img: 'assets/ultraman/z.png',
    signatureMove: '泽斯蒂姆光线 & 宇宙拳法连打',
    quoteCn: '“请把宇宙拳法传授给我吧，赛罗师父！超耐斯！”',
    quoteEn: 'Teach me the cosmic martial arts, Master Zero! Ultra Nice!',
    bio: '赛罗的崇拜者与热血弟子，阿尔法装甲融合了赛文、雷欧与赛罗的三重空手道精髓！',
    tipForKids: '集齐 50 张卡牌，即可解锁泽塔奥特曼作为常驻伴读！',
    unlocked: false
  },
  {
    id: 'c046',
    seriesId: 5,
    name: '泽塔奥特曼 (贝塔冲击)',
    englishTitle: 'Ultraman Z (Beta Smash)',
    rarity: 'SR',
    img: 'assets/ultraman/z.png',
    signatureMove: '空间Z字断头 & 摔角重扣',
    quoteCn: '“初代！艾斯！泰罗！热血摔角红莲之力！”',
    quoteEn: 'Smash with pure burning wrestling spirit!',
    bio: '融合初代、艾斯、泰罗勋章的重装摔角形态，力拔山兮气盖世！',
    tipForKids: '气势十足，朗读要有魄力！',
    unlocked: false
  },
  {
    id: 'c047',
    seriesId: 5,
    name: '泽塔奥特曼 (伽马未来)',
    englishTitle: 'Ultraman Z (Gamma Future)',
    rarity: 'SSR',
    img: 'assets/ultraman/z.png',
    signatureMove: '伽马幻想 & 迪迦戴拿盖亚光之幻影',
    quoteCn: '“变幻莫测，神秘之光！平成三杰幻象出击！”',
    quoteEn: 'Mysterious light weaves illusions of legends!',
    bio: '融合平成三杰迪迦、戴拿、盖亚勋章的魔法系形态，能召唤三位前辈的光之幻影！',
    tipForKids: '多发挥想象力，用英文描绘你心中的魔法世界！',
    unlocked: false
  },
  {
    id: 'c048',
    seriesId: 5,
    name: '特利迦奥特曼',
    englishTitle: 'Ultraman Trigger',
    rarity: 'SSR',
    img: 'assets/ultraman/trigger.png',
    signatureMove: '哉佩利敖光线 (复合型) & 圆环之臂',
    quoteCn: '“Smile, Smile! 用笑容温暖全世界的每一个角落！”',
    quoteEn: 'Smile, smile! Spread happiness to everyone around!',
    bio: '新时代的超古代光之巨人，手持圆环之臂战刃，以微笑面对所有艰难险阻！',
    tipForKids: '笑着学英语，快乐会让你学得更轻松！',
    unlocked: false
  },
  {
    id: 'c049',
    seriesId: 5,
    name: '德凯奥特曼',
    englishTitle: 'Ultraman Decker',
    rarity: 'SSR',
    img: 'assets/ultraman/decker.png',
    signatureMove: '闪光剑破空 & 闪光型冲击',
    quoteCn: '“跨越时空的闪耀之光！在这里尽情挥洒青春！”',
    quoteEn: 'Shining light across time, chasing dreams with passion!',
    bio: '守护未来地球的青春战士，搭配奥特双重剑与奥特次元卡牌英勇抗击斯菲亚！',
    tipForKids: '不负韶华，每天都在进步一点点！',
    unlocked: false
  },
  {
    id: 'c050',
    seriesId: 5,
    name: '布莱泽奥特曼',
    englishTitle: 'Ultraman Blazar',
    rarity: 'UR',
    iconText: '布莱泽',
    signatureMove: '螺旋光矛 (Spiral Burrade) & 彩虹光环',
    quoteCn: '“来自M421的原始烈光！咆哮吧，正义的光矛！”',
    quoteEn: 'Wild hunter of light roaring across the cosmos!',
    bio: '来自遥远星系的原始猎手巨人，狩猎姿态豪迈狂野，凝聚而成的螺旋光矛百步穿杨！',
    tipForKids: '勇敢表达，像布莱泽掷光矛一样毫不犹豫！',
    unlocked: false
  },

  // ==========================================
  // 系列 6: 经典宇宙怪兽 (Cards 51 - 60)
  // ==========================================
  {
    id: 'c051',
    seriesId: 6,
    name: '宇宙忍者 巴尔坦星人',
    englishTitle: 'Alien Baltan',
    rarity: 'SR',
    img: 'assets/monsters/baltan.png',
    signatureMove: '赤色冻结光波 & 漫天隐形分身术',
    quoteCn: '“嚯嚯嚯！想击败我？先读准这个英语单词！”',
    quoteEn: 'Hoo-hoo-hoo! You cannot catch my shadow!',
    bio: '奥特历史上最著名的宇宙入侵者之一，拥有大钳双螯、隐形分身与蝉鸣般的冷笑！',
    tipForKids: '大声读出单词，识破巴尔坦的分身术！',
    unlocked: false
  },
  {
    id: 'c052',
    seriesId: 6,
    name: '古代怪兽 哥莫拉',
    englishTitle: 'Gomora',
    rarity: 'SR',
    img: 'assets/monsters/gomora.png',
    signatureMove: '超振动波 & 巨尾甩击',
    quoteCn: '“吼！巨角超振动波蓄力中！”',
    quoteEn: 'Roar! Feel the ground-shaking tremor!',
    bio: '拥有新月巨角的大力士怪兽，皮糙肉厚，超振动波能将坚硬大地粉碎！',
    tipForKids: '哥莫拉很顽强，你的学习毅力要比它还要强！',
    unlocked: false
  },
  {
    id: 'c053',
    seriesId: 6,
    name: '宇宙恐龙 杰顿',
    englishTitle: 'Zetton',
    rarity: 'SSR',
    img: 'assets/monsters/zetton.png',
    signatureMove: '一兆度火球 & 瞬间移动屏障',
    quoteCn: '“芝——顿—— 一兆度火球准备就绪！”',
    quoteEn: 'Zetton... One trillion degree fireball!',
    bio: '击败过初代奥特曼的恐怖宇宙生物兵器，胸前发光器官能释放毁灭级的一兆度火球！',
    tipForKids: '击败杰顿需要极高专注力，跟读争取拿满三星！',
    unlocked: false
  },
  {
    id: 'c054',
    seriesId: 6,
    name: '水生怪兽 艾雷王',
    englishTitle: 'Eleking',
    rarity: 'SR',
    img: 'assets/monsters/eleking.png',
    signatureMove: '五十万伏特高压电击 & 缠绕长尾',
    quoteCn: '“滋滋滋！看我的高压放电尾巴！”',
    quoteEn: 'Zzz-zap! Sparks flying from my rotating horns!',
    bio: '长有新月旋转角与黑黄斑纹的水生放电怪兽，长尾巴如电缆般能释放强力电击！',
    tipForKids: '遇到带连读的单词，像电光一样顺滑连接！',
    unlocked: false
  },
  {
    id: 'c055',
    seriesId: 6,
    name: '怪力巨兽 雷德王',
    englishTitle: 'Red King',
    rarity: 'SR',
    img: 'assets/monsters/redking.png',
    signatureMove: '岩石投掷 & 狂暴蛮力重踏',
    quoteCn: '“吼吼吼！尝尝我扔大石头的厉害！”',
    quoteEn: 'Roar! Watch out for flying boulders!',
    bio: '虽然头脑简单但力大无穷的骷髅怪兽，最喜欢投掷巨石，常常因为砸到脚而跳脚！',
    tipForKids: '别像雷德王那样粗心大意，仔细看单词的每一个字母！',
    unlocked: false
  },
  {
    id: 'c056',
    seriesId: 6,
    name: '宇宙机器人 金古桥',
    englishTitle: 'King Joe',
    rarity: 'SSR',
    img: 'assets/monsters/kingjoe.png',
    signatureMove: '佩丹尼姆破坏光线 & 四舱分离合体',
    quoteCn: '“嘟——嘟—— 特殊合金坚不可摧！”',
    quoteEn: 'Beep-beep... Pedanium armor is unbreakable!',
    bio: '佩丹星人制造的超级侵略机械人，全身由未知的超合金铸造，赛文的头镖都难以斩伤！',
    tipForKids: '像金古桥的四部分组装一样，把词组装进句子里！',
    unlocked: false
  },
  {
    id: 'c057',
    seriesId: 6,
    name: '宇宙大怪兽 贝蒙斯坦',
    englishTitle: 'Bemstar',
    rarity: 'SR',
    img: 'assets/monsters/bemstar.png',
    signatureMove: '腹部黑洞大嘴 & 吸收一切能量光线',
    quoteCn: '“咕噜噜！所有的光线大招我都能吞进肚子里！”',
    quoteEn: 'Yum! Energy beams are my favorite snack!',
    bio: '来自蟹状星云的巨鸟型怪兽，腹部有一张能吞噬氢气与高能光线的巨大能量胃！',
    tipForKids: '像贝蒙斯坦吃能量一样，把丰富的英语知识吸收进脑袋！',
    unlocked: false
  },
  {
    id: 'c058',
    seriesId: 6,
    name: '恶劣宇宙人 美菲拉斯星人',
    englishTitle: 'Alien Mefilas',
    rarity: 'SSR',
    img: 'assets/monsters/mefilas.png',
    signatureMove: '智谋交涉 & 闪电光束',
    quoteCn: '“我讨厌暴力，让我们用理智与英语来一场智斗吧！”',
    quoteEn: 'I prefer reason over brute force.',
    bio: '拥有绅士礼节与高度智慧的谋略型宇宙人，精通多门星际语言与精神操纵！',
    tipForKids: '学会用礼貌地道的英文句子清晰表达自己的观点！',
    unlocked: false
  },
  {
    id: 'c059',
    seriesId: 6,
    name: '三面怪人 达达',
    englishTitle: 'Dada',
    rarity: 'R',
    img: 'assets/monsters/dada.png',
    signatureMove: '缩微光线枪 & 三种面孔瞬切',
    quoteCn: '“我有三张不同的面孔，猜猜哪一张是真正的我？”',
    quoteEn: 'Three faces, endless mystery!',
    bio: '编号达达271号的宇宙调查员，浑身黑白条纹，能通过瞬间换脸迷惑对手！',
    tipForKids: '认识单词的不同词性变化，不要被表面迷惑！',
    unlocked: false
  },
  {
    id: 'c060',
    seriesId: 6,
    name: '奇兽 眼Q',
    englishTitle: 'Gan-Q',
    rarity: 'SR',
    img: 'assets/monsters/gan-q.png',
    signatureMove: '吸收眼球魔光 & 浮游视线诱导',
    quoteCn: '“咕噜噜！巨大的眼睛正在盯着你的发音细节呢！”',
    quoteEn: 'I am watching every tiny pronunciation detail!',
    bio: '由人类恐惧负能量凝聚而成的诡异巨眼怪物，大眼球能够吸收敌人的光线与物质！',
    tipForKids: '眼睛看课本，耳朵听纯正发音，嘴巴跟着大声读！',
    unlocked: false
  },

  // ==========================================
  // 系列 7: 宿敌与混沌对决 (Cards 61 - 70)
  // ==========================================
  {
    id: 'c061',
    seriesId: 7,
    name: '极恶贝利亚 (终极BOSS)',
    englishTitle: 'Ultraman Belial (Atrocious)',
    rarity: 'UR',
    img: 'assets/monsters/belial.png',
    signatureMove: '极恶爆裂斩 & 终极战斗仪狂澜',
    quoteCn: '“赛罗...还有那个英语很棒的小鬼！把光之国的胶囊交出来！”',
    quoteEn: 'The Giga Battle Nizer will shatter your petty light!',
    bio: '堕入黑暗的前光之国战士，赛罗一生的宿敌，吞噬安培拉星人与黑暗路基艾尔力量的终极形态！',
    tipForKids: '大声朗读给赛罗充能，发射全明星联合射线击溃贝利亚！',
    unlocked: false
  },
  {
    id: 'c062',
    seriesId: 7,
    name: '暴君怪兽 泰兰特',
    englishTitle: 'Tyrant',
    rarity: 'SSR',
    img: 'assets/monsters/tyrant.png',
    signatureMove: '冷冻瓦斯 & 铁锤长钩重压',
    quoteCn: '“七大最强凶暴怪兽的怨念集结！所向披靡！”',
    quoteEn: 'Seven monster spirits unite into one brutal beast!',
    bio: '汇聚了西格拉斯、贝蒙斯坦、伊卡尔斯星人、雷德王等七只凶兽最强部位的复合大暴君！',
    tipForKids: '集各家所长，学英语也要听、说、读、写全面兼顾！',
    unlocked: false
  },
  {
    id: 'c063',
    seriesId: 7,
    name: '托雷基亚奥特曼',
    englishTitle: 'Ultraman Tregear',
    rarity: 'UR',
    iconText: '托雷基亚',
    signatureMove: '托雷拉·凯尔波斯混沌射线',
    quoteCn: '“光与暗真的有界限吗？宇宙本是一片混沌。”',
    quoteEn: 'Light or darkness? Only chaos reigns supreme.',
    bio: '曾是泰罗的挚友、光之国科技局科学家，后被混沌邪神吞噬心智，化作狡黠冷血的阴谋家！',
    tipForKids: '坚定自己的正义信念，不被困难所迷惑动摇！',
    unlocked: false
  },
  {
    id: 'c064',
    seriesId: 7,
    name: '超古代怪兽 哥尔赞',
    englishTitle: 'Golza',
    rarity: 'SR',
    img: 'assets/monsters/golza.png',
    signatureMove: '超音波光线 & 地底岩浆遁行',
    quoteCn: '“三千万年的沉睡唤醒，摇撼大地的远古咆哮！”',
    quoteEn: 'Awakening from three million years of ancient sleep!',
    bio: '撕裂大地的使者，曾摧毁迪迦金字塔的远古巨兽，额头能释放破坏性超音波光束！',
    tipForKids: '战胜遗忘曲线，学过的单词要经常温故知新！',
    unlocked: false
  },
  {
    id: 'c065',
    seriesId: 7,
    name: '超古代龙 美尔巴',
    englishTitle: 'Melba',
    rarity: 'SR',
    img: 'assets/monsters/melba.png',
    signatureMove: '美尔巴眼部光线 & 6马赫空中急袭',
    quoteCn: '“撕裂苍穹的飞龙！金字塔必将被粉碎！”',
    quoteEn: 'Tearing through the sky with supersonic speed!',
    bio: '撕裂天空的使者，翱翔于万里高空的超古代龙，双眼能释放致命的黄色破坏光线！',
    tipForKids: '发音要果断清晰，不要拖泥带水！',
    unlocked: false
  },
  {
    id: 'c066',
    seriesId: 7,
    name: '邪神 加坦杰厄',
    englishTitle: 'Gatanothor',
    rarity: 'UR',
    iconText: '加坦杰厄',
    signatureMove: '黑雾笼罩 & 石化黑光射线',
    quoteCn: '“无穷无尽的黑暗黑雾，企图将光芒永远吞没！”',
    quoteEn: 'Endless shadow envelops the world in despair.',
    bio: '三千万年前导致超古代文明灭绝的黑暗支配者，散发出的黑雾让迪迦一度石化沉入深海！',
    tipForKids: '孩子们心中的希望之光，能驱散世间所有的黑暗！',
    unlocked: false
  },
  {
    id: 'c067',
    seriesId: 7,
    name: '黑暗扎基',
    englishTitle: 'Dark Zagi',
    rarity: 'UR',
    iconText: '扎基',
    signatureMove: '重力扎基 & 闪电·扎基黑光',
    quoteCn: '“诺亚的终极镜像宿敌，纯粹毁灭的黑暗傀儡！”',
    quoteEn: 'The dark reflection of absolute divine power!',
    bio: '作为诺亚奥特曼的仿造克隆体而诞生的黑暗破坏神，拥有与诺亚匹敌的惊人毁灭力！',
    tipForKids: '保持内心端正，走正道才能走得远！',
    unlocked: false
  },
  {
    id: 'c068',
    seriesId: 7,
    name: '黑暗洛普斯赛罗',
    englishTitle: 'Darklops Zero',
    rarity: 'SSR',
    iconText: '洛普斯',
    signatureMove: '独眼狂暴射线 & 仿制双头镖',
    quoteCn: '“独眼闪耀猩红血光！机械赛罗的无情猎杀！”',
    quoteEn: 'Cold mechanical eyes hunting without mercy.',
    bio: '萨乐梅星人秘密制造的量产型机械仿制赛罗，胸口搭载次元核心，战斗力丝毫不逊于本体！',
    tipForKids: '死记硬背不如真正理解，机械重复不可取！',
    unlocked: false
  },
  {
    id: 'c069',
    seriesId: 7,
    name: '宇宙皇帝 安培拉星人',
    englishTitle: 'Alien Empera',
    rarity: 'UR',
    iconText: '安培拉',
    signatureMove: '雷佐利姆光线 & 暗黑重力披风',
    quoteCn: '“光芒是如此刺眼，宇宙最终将归于纯粹的虚无与漆黑！”',
    quoteEn: 'All light shall fade before the grand darkness.',
    bio: '统御庞大怪兽军团的黑暗皇帝，曾发动奥特大战争让光之国陷入灭绝边缘！',
    tipForKids: '光明总会战胜黑暗，学习总会有回报！',
    unlocked: false
  },
  {
    id: 'c070',
    seriesId: 7,
    name: '幻影巨神 宙达',
    englishTitle: 'Juda Spectre',
    rarity: 'SSR',
    iconText: '宙达',
    signatureMove: '蝙蝠魔剑斩 & 怨念复活结界',
    quoteCn: '“每隔五万年，古兰特拉的复仇意志必将再次降临！”',
    quoteEn: 'Every fifty thousand years, vengeance returns!',
    bio: '奥特一族自远古以来的大敌，即使肉体被消灭，其邪恶灵魂每隔五万年也会再度苏醒！',
    tipForKids: '集齐 70 张卡牌，解锁诺亚赐予的帕拉吉之盾神装！',
    unlocked: false
  },

  // ==========================================
  // 系列 8: 宇宙神兵与光之圣物 (Cards 71 - 80)
  // ==========================================
  {
    id: 'c071',
    seriesId: 8,
    name: '赛罗双重头镖',
    englishTitle: 'Zero Twin Sluggers',
    rarity: 'SSR',
    iconText: '双重头镖',
    signatureMove: '飞旋双刃光芒斩',
    quoteCn: '“赛罗头顶的双刃！拆下化为双持近战飞刃！”',
    quoteEn: 'Twin emerald blades spinning with sharp light!',
    bio: '由赛文传承改进的翠绿双头镖，不仅能投掷回旋切割，还能握持作为双持格斗短刃！',
    tipForKids: '手脑并用，一边看一边读，学得更快！',
    unlocked: false
  },
  {
    id: 'c072',
    seriesId: 8,
    name: '帕拉吉手镯',
    englishTitle: 'Ultimate Bracelet',
    rarity: 'UR',
    iconText: '帕拉吉',
    signatureMove: '跨越次元召唤终极铠甲',
    quoteCn: '“诺亚赐予赛罗的手镯，连接无尽平行宇宙的奇迹之门！”',
    quoteEn: 'Sacred bracelet bridging dimensions across infinity.',
    bio: '戴在赛罗左手手腕上的神圣手镯，储存着究极铠甲能量，能为赛罗补充光之能源！',
    tipForKids: '珍惜学习用具，让它们成为你探索世界的钥匙！',
    unlocked: false
  },
  {
    id: 'c073',
    seriesId: 8,
    name: '赛文艾梅利姆头镖',
    englishTitle: 'Eye Slugger of Seven',
    rarity: 'SSR',
    iconText: '冰斧头镖',
    signatureMove: '意念遥控神速劈砍',
    quoteCn: '“赛文最引以为傲的白银冰斧，凭借钢铁意念凌空飞旋！”',
    quoteEn: 'Guiding the silver crest blade with pure willpower!',
    bio: '赛文头顶上的白银利刃，凭借强大的奥特念力操控，能精准斩断敌人的弱点部位！',
    tipForKids: '用集中力攻克难点，像头镖一样百发百中！',
    unlocked: false
  },
  {
    id: 'c074',
    seriesId: 8,
    name: '神光棒 (火花棱镜)',
    englishTitle: 'Spark Lens',
    rarity: 'UR',
    iconText: '神光棒',
    signatureMove: '双金翼绽放唤醒光之巨人',
    quoteCn: '“黄金双翼向天空展开，耀眼的光芒将你包围！”',
    quoteEn: 'Golden wings open, bathing the world in brilliance!',
    bio: '大古变身迪迦奥特曼的超古代神器，按下按钮两侧纯金翅膀展开，释放出纯粹的温暖之光！',
    tipForKids: '打开点读机，就像启动神光棒一样开启精彩课堂！',
    unlocked: false
  },
  {
    id: 'c075',
    seriesId: 8,
    name: '泽塔升华器',
    englishTitle: 'Z Riser',
    rarity: 'SSR',
    iconText: '升华器',
    signatureMove: '三枚奥特勋章扫描合体',
    quoteCn: '“请在光之卡牌上签名！勋章扫描，超耐斯！”',
    quoteEn: 'Scan the Ultra Medals! Ultra Nice transformation!',
    bio: '希卡利奥特曼研发的最新多维升华装备，插入身份卡并扫描三枚勋章即可启动复合变身！',
    tipForKids: '词组就像三枚勋章，组合在一起表达更丰富！',
    unlocked: false
  },
  {
    id: 'c076',
    seriesId: 8,
    name: '奥特王冠',
    englishTitle: 'Ultra Crown of Taro',
    rarity: 'SSR',
    iconText: '奥特王冠',
    signatureMove: '王冠万能变形化为光之水桶或防护盾',
    quoteCn: '“奥特之母赐给泰罗的至宝，化作万能神器化解灾难！”',
    quoteEn: 'A mother\'s blessing transformed into miracles!',
    bio: '佩戴在泰罗左手腕上的宝贵手镯王冠，不仅能喷出灭火神水，还能变形为长枪、光盾与光索！',
    tipForKids: '感恩身边的师长，他们的爱是你成长的最大力量！',
    unlocked: false
  },
  {
    id: 'c077',
    seriesId: 8,
    name: '杰克万能奥特手镯',
    englishTitle: 'Ultra Bracelet of Jack',
    rarity: 'SR',
    iconText: '奥特手镯',
    signatureMove: '手镯火花 & 变形成神圣标枪',
    quoteCn: '“变幻莫测的左腕奇迹，任何强敌都不在话下！”',
    quoteEn: 'Infinite forms guarding peace across the cosmos.',
    bio: '赛文赠送给杰克的万能变形神器，曾化作奥特飞轮、手镯标枪等战胜无数强敌！',
    tipForKids: '多掌握不同句式，口语表达才能得心应手！',
    unlocked: false
  },
  {
    id: 'c078',
    seriesId: 8,
    name: '幻界魔剑 贝利亚黄昏',
    englishTitle: 'Beliarok',
    rarity: 'UR',
    iconText: '黄昏魔剑',
    signatureMove: '帝斯修姆烈爪斩 & 斩断一切空间',
    quoteCn: '“我是贝利亚黄昏！拥有自己的独立意志，想挥舞我先证明你的器量！”',
    quoteEn: 'Prove your worth before you wield my blade!',
    bio: '由宇宙针状缝隙中诞生的具有自主意识的魔剑，长着贝利亚的面孔，能斩开宇宙空间！',
    tipForKids: '自信且有主见，做自己学习的主人！',
    unlocked: false
  },
  {
    id: 'c079',
    seriesId: 8,
    name: '德凯闪光剑',
    englishTitle: 'Ultra D Flasher',
    rarity: 'SR',
    iconText: '闪光剑',
    signatureMove: '次元卡牌扫描变身',
    quoteCn: '“闪光剑出鞘！辉耀未来的年轻决心！”',
    quoteEn: 'Draw the blade of shining resolve for the future!',
    bio: '明日见奏大变身德凯奥特曼的专属装备，向上拉开把手即可将卡牌能量释放为光芒！',
    tipForKids: '按部就班认真复习，每天都能闪闪发光！',
    unlocked: false
  },
  {
    id: 'c080',
    seriesId: 8,
    name: '奥特王者斗篷',
    englishTitle: 'Ultra King Mantle',
    rarity: 'UR',
    iconText: '王者斗篷',
    signatureMove: '王者金铠守护加冕',
    quoteCn: '“奥特之王授予的至高荣耀披风！抵御宇宙风暴！”',
    quoteEn: 'The sacred mantle of honor resisting cosmic storms!',
    bio: '传说中只有获得奥特之王认可的卓越战士才能披上的红金双色战袍，刀枪不入、威严赫赫！',
    tipForKids: '集齐 80 张卡牌，解锁泰罗总教官作为常驻伴读！',
    unlocked: false
  },

  // ==========================================
  // 系列 9: 奇迹变身器与图腾 (Cards 81 - 90)
  // ==========================================
  {
    id: 'c081',
    seriesId: 9,
    name: '奥特眼镜 (Ultra Eye)',
    englishTitle: 'Ultra Eye of Dan',
    rarity: 'SSR',
    iconText: '奥特眼镜',
    signatureMove: '红光闪烁瞬间变身赛文',
    quoteCn: '“诸星团戴上红框眼镜，耀眼的红光如火焰般升腾！”',
    quoteEn: 'Put on the glasses and unleash the scarlet flame of courage!',
    bio: '诸星团变身为赛文奥特曼的经典红框护目镜变身器，镜片蕴含着来自恒星的耀眼光能！',
    tipForKids: '戴上想象的眼镜，用全新视角看待英文阅读！',
    unlocked: false
  },
  {
    id: 'c082',
    seriesId: 9,
    name: '贝塔魔棒',
    englishTitle: 'Beta Capsule',
    rarity: 'SSR',
    iconText: '贝塔魔棒',
    signatureMove: '红色按钮一按闪光迸射',
    quoteCn: '“早田进高举贝塔魔棒，红白光环中初代巨人屹立！”',
    quoteEn: 'Raise the capsule high to awaken the giant of light!',
    bio: '初代奥特曼的标志性银红色棒状变身器，按下红钮便能引爆核聚变般的光之闪光！',
    tipForKids: '每一次开口朗读，都像按下贝塔魔棒一样充满能量！',
    unlocked: false
  },
  {
    id: 'c083',
    seriesId: 9,
    name: '狮子之瞳戒指',
    englishTitle: 'Leo Ring',
    rarity: 'SSR',
    iconText: '狮子之瞳',
    signatureMove: '双拳交错红光爆发变身雷欧',
    quoteCn: '“凤源紧握右拳！L77星云孤傲狮子的怒吼！”',
    quoteEn: 'Clench your fist and roar like the proud lion!',
    bio: '雷欧奥特曼变身戒指，戒面镶嵌着象征王室血统的红宝石，能释放出炽热雄浑的变身光芒！',
    tipForKids: '勇敢无畏，像雄狮一样迎战每一个未知的单词！',
    unlocked: false
  },
  {
    id: 'c084',
    seriesId: 9,
    name: '欧布圆环',
    englishTitle: 'Orb Ring',
    rarity: 'SSR',
    iconText: '欧布圆环',
    signatureMove: '双重卡牌穿越环心交织升华',
    quoteCn: '“光芒环绕，连接两位奥特战士的崇高心灵！”',
    quoteEn: 'Connect two noble hearts through the ring of light!',
    bio: '红凯随身携带的圆环道具，能将收纳的奥特英雄卡牌力量合二为一，创造出全新形态！',
    tipForKids: '融会贯通，把课本前后的知识串联起来！',
    unlocked: false
  },
  {
    id: 'c085',
    seriesId: 9,
    name: '捷德升华器与胶囊盒',
    englishTitle: 'Geed Riser',
    rarity: 'SR',
    iconText: '胶囊盒',
    signatureMove: '装填双胶囊滑动扫描融合',
    quoteCn: '“做好觉悟吧！融合升华，捷德！”',
    quoteEn: 'Prepare yourself! Fusion rise, Ultraman Geed!',
    bio: '朝仓陆变身捷德的装置，将两位奥特战士的基因胶囊装载进拳铳滑动激活融合！',
    tipForKids: '做好充分准备，每次课前预习让你信心倍增！',
    unlocked: false
  },
  {
    id: 'c086',
    seriesId: 9,
    name: '泰迦火花',
    englishTitle: 'Taiga Spark',
    rarity: 'SR',
    iconText: '泰迦火花',
    signatureMove: '佩戴手腕与伙伴光匙握手共鸣',
    quoteCn: '“心与心紧扣，Buddy Go! 友谊的力量超越星河！”',
    quoteEn: 'Bonds of true friendship reach beyond the stars!',
    bio: '工藤优幸与三人小队心意相通的羁绊道具，佩戴在右手腕，可随时呼唤三位光之勇者！',
    tipForKids: '友谊是学习路上的暖炉，和同桌互相鼓励！',
    unlocked: false
  },
  {
    id: 'c087',
    seriesId: 9,
    name: '胜利神光棒 (GUTS Sparklence)',
    englishTitle: 'GUTS Sparklence',
    rarity: 'SR',
    iconText: '胜利神光棒',
    signatureMove: '海帕枪形态折叠为神光棒变身',
    quoteCn: '“装填超古代密钥，枪身变幻为光之神翼！”',
    quoteEn: 'Load the ancient hyper-key and spread the wings of light!',
    bio: '精英胜利队研发的高科技武器，平时为激光枪，装入海帕密钥后可变形为神光棒！',
    tipForKids: '学会多种技能，做全面发展的阳光少年！',
    unlocked: false
  },
  {
    id: 'c088',
    seriesId: 9,
    name: '布莱泽辉石与电光变身器',
    englishTitle: 'Blazar Stone & Brace',
    rarity: 'SSR',
    iconText: '布莱泽辉石',
    signatureMove: '镶嵌古石光芒漩涡爆发',
    quoteCn: '“注入猎手的热血！炽热光华如宇宙大爆炸般爆发！”',
    quoteEn: 'Ancient stone ignites the fire of primeval stars!',
    bio: '蕴含宇宙原始结晶的辉石，插入左腕的变身手镯后，水晶盖展开释放旋转光之轨迹！',
    tipForKids: '大自然蕴藏着无限奥秘，用英语去了解科普知识！',
    unlocked: false
  },
  {
    id: 'c089',
    seriesId: 9,
    name: '泽塔收纳盒与奥特勋章群',
    englishTitle: 'Ultra Medal Holder',
    rarity: 'SR',
    iconText: '勋章盒',
    signatureMove: '收纳宇宙各地收集的正义勋章',
    quoteCn: '“每一枚勋章都铭刻着前辈们浴血奋战的正义之魂！”',
    quoteEn: 'Every medal tells a legend of heroic sacrifice.',
    bio: '挂在泽塔腰间的高科技收纳匣，整齐排列着从宇宙各地找回的数十枚奥特勋章！',
    tipForKids: '建立自己的错题集与生词本，像勋章盒一样整洁！',
    unlocked: false
  },
  {
    id: 'c090',
    seriesId: 9,
    name: '终极奥特徽章',
    englishTitle: 'Grand Ultra Badge',
    rarity: 'UR',
    iconText: '最高徽章',
    signatureMove: '十级里程碑光芒呼应',
    quoteCn: '“九十张卡牌集齐！宇宙星光璀璨光环环绕伴读英雄！”',
    quoteEn: 'Starlight halos surround our heroes with cosmic glory!',
    bio: '凝聚了光之国各大支柱图腾的至尊勋章，能唤醒沉睡在全宇宙角落的星光之力！',
    tipForKids: '集齐 90 张卡牌，伴读英雄解锁全星璀璨星光光环！',
    unlocked: false
  },

  // ==========================================
  // 系列 10: 终极光之国殿堂 (Cards 91 - 100)
  // ==========================================
  {
    id: 'c091',
    seriesId: 10,
    name: '等离子火花塔',
    englishTitle: 'Plasma Spark Tower',
    rarity: 'UR',
    iconText: '火花塔',
    signatureMove: '万丈翡翠碧光照耀全宇宙',
    quoteCn: '“光之国永不熄灭的心脏！赋予所有人进化的崇高之光！”',
    quoteEn: 'The beating heart of the Land of Light shines forever!',
    bio: 'M78星云光之国中央最高建筑，顶端的人工太阳释放着让居民进化为光之巨人的狄法达塔射线！',
    tipForKids: '知识就是你心中的等离子火花塔，照亮未来的路！',
    unlocked: false
  },
  {
    id: 'c092',
    seriesId: 10,
    name: '宇宙警备队总部',
    englishTitle: 'Space Garrison HQ',
    rarity: 'SSR',
    iconText: '警备队总部',
    signatureMove: '星际联络与全宇宙紧急巡防',
    quoteCn: '“百万光之战士在此集结，誓死捍卫全宇宙的和平安宁！”',
    quoteEn: 'Millions of warriors standing watch for universal peace.',
    bio: '由佐菲领导的宇宙和平守护机构，负责监测并平息全宇宙各个次元与星系的怪兽危机！',
    tipForKids: '遵守课堂纪律，做有责任感的小标兵！',
    unlocked: false
  },
  {
    id: 'c093',
    seriesId: 10,
    name: '光之国翡翠首府',
    englishTitle: 'Capital of Land of Light',
    rarity: 'SSR',
    iconText: '翡翠之城',
    signatureMove: '碧绿水晶摩天都市群',
    quoteCn: '“通体由璀璨绿宝石筑成的不夜之城，没有严寒与黑夜！”',
    quoteEn: 'The emerald metropolis of peace with no cold or darkness.',
    bio: '整颗星球由半透明的绿色翡翠水晶构成，高度文明、环境纯净，是全宇宙无数文明向往的圣地。',
    tipForKids: '多读书看世界，未来有机会亲身体验异国文化！',
    unlocked: false
  },
  {
    id: 'c094',
    seriesId: 10,
    name: '奥特竞技场',
    englishTitle: 'Ultra Colosseum',
    rarity: 'SR',
    iconText: '竞技场',
    signatureMove: '泰罗总教官严苛特训',
    quoteCn: '“汗水挥洒在这里！年轻的奥特学徒在此成长为坚强战士！”',
    quoteEn: 'Sweat and courage forge young trainees into heroes!',
    bio: '光之国培养新一代战士的巨型格斗训练场，泰罗与雷欧常常在此亲自指点年轻人的搏击与光线！',
    tipForKids: '课堂就是你的竞技场，每次练习都全力以赴！',
    unlocked: false
  },
  {
    id: 'c095',
    seriesId: 10,
    name: '希卡利奥特科技局',
    englishTitle: 'Science Technology Bureau',
    rarity: 'SSR',
    img: 'assets/ultraman/hikari.png',
    signatureMove: '希卡利外挂发明研发',
    quoteCn: '“科学技术是保卫宇宙的重要力量！开发最新升华装备！”',
    quoteEn: 'Science and light combine to protect universal peace.',
    bio: '由希卡利奥特曼主持的科研机构，研制出了奥特手镯、升华器、奥特胶囊等众多革命性装备！',
    tipForKids: '科学与语言同等重要，努力成为全面发展的优等生！',
    unlocked: false
  },
  {
    id: 'c096',
    seriesId: 10,
    name: '终极赛罗警备队 (Ultimate Force Zero)',
    englishTitle: 'Ultimate Force Zero',
    rarity: 'UR',
    iconText: '赛罗警备队',
    signatureMove: '镜子骑士、红莲火焰、钢铁武士联合战阵',
    quoteCn: '“我们是终极赛罗警备队！跨越平行宇宙并肩作战的好兄弟！”',
    quoteEn: 'Brothers in arms crossing parallel universes as one!',
    bio: '赛罗奥特曼在另一个宇宙结识并组建的精英团队，伙伴间情深似海，多次化解银河浩劫！',
    tipForKids: '珍惜童年的同伴与友谊，共同进步！',
    unlocked: false
  },
  {
    id: 'c097',
    seriesId: 10,
    name: '奥特之母慈爱之徽',
    englishTitle: 'Mother of Ultra & Silver Cross',
    rarity: 'SSR',
    iconText: '银十字军',
    signatureMove: '母亲光线 & 银十字治愈光晕',
    quoteCn: '“慈爱包容一切伤痛，光芒永远温暖着回家的孩子！”',
    quoteEn: 'Motherly love heals all wounds with warm grace.',
    bio: '银十字军队长，以无私的慈爱救治负伤的战士们，也是泰罗慈祥可亲的母亲！',
    tipForKids: '常怀感恩之心，谢谢爸爸妈妈的陪伴！',
    unlocked: false
  },
  {
    id: 'c098',
    seriesId: 10,
    name: '百张奥特勋章全集',
    englishTitle: 'All 100 Ultra Medals Complete',
    rarity: 'UR',
    iconText: '大图鉴完结',
    signatureMove: '百卡合璧，光之国全员共鸣',
    quoteCn: '“不可思议！你读懂了课本的每一个单词，集齐了全部100张奥特勋章！”',
    quoteEn: 'Incredible! You have mastered English and completed all 100 cards!',
    bio: '铭刻着从昭和、平成、赛罗到令和全纪元百名英雄与对手的传说图鉴，证明持有者是真正的英语大师！',
    tipForKids: '坚持到底就是胜利，你已经完成了不可思议的成就！',
    unlocked: false
  },
  {
    id: 'c099',
    seriesId: 10,
    name: '宇宙奇迹之光 (Cosmic Miracle Light)',
    englishTitle: 'Cosmic Miracle of Light',
    rarity: 'UR',
    iconText: '奇迹之光',
    signatureMove: '终极全英雄合一爆击',
    quoteCn: '“当全宇宙的心灵凝聚在一起，奇迹之光便会降临！”',
    quoteEn: 'When all hearts connect, the miracle of light descends!',
    bio: '奥特兄弟与所有守护者将心灵与力量完全合一所显现的至高纯光，能消融世间一切极恶！',
    tipForKids: '你口中读出的流利英文，就是带给家人朋友的奇迹之光！',
    unlocked: false
  },
  {
    id: 'c100',
    seriesId: 10,
    name: '光之国大导师加冕 (Grand Master)',
    englishTitle: 'Grand Master of Light & English',
    rarity: 'UR',
    iconText: '大导师',
    signatureMove: '全英雄常驻守护 & 尊享终身大导师金冠',
    quoteCn: '“向你致敬，光之国最年轻的英语大导师！宇宙的星光因你而更加璀璨！”',
    quoteEn: 'Salute to the Grand Master of English! The universe shines for you!',
    bio: '100张大图鉴大满贯的终极殊荣！奥特之王与全体奥特战士亲自加冕，开启英语无尽光能之路！',
    tipForKids: '恭喜达成 100 张大满贯！你就是全宇宙最闪耀的英语小明星！',
    unlocked: false
  }
];
