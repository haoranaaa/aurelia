/* AURELIA — Major Arcana data (zh / en). Classic script, no modules. */
window.AURELIA = window.AURELIA || {};
AURELIA.TAROT = [
  {
    id: 0, numeral: "0",
    name: { zh: "愚者", en: "The Fool" },
    astro: { zh: "天王星 · 风", en: "Uranus · Air" },
    keywords: {
      up: { zh: ["开端", "信任", "轻装上路"], en: ["Beginnings", "Trust", "Travelling light"] },
      rev: { zh: ["鲁莽", "犹豫", "逃避"], en: ["Recklessness", "Hesitation", "Avoidance"] }
    },
    up: {
      zh: "你站在一段路的起点，背包很轻，甚至来不及确认地图。愚者不是天真，而是一种愿意先迈出一步、再慢慢学会走路的勇气。也许是那封犹豫了很久的申请邮件，也许是周末一个人去陌生城市的车票。你不必准备好一切，才配得上新的开始。允许自己笨拙一点，好奇一点，把“万一失败”换成“看看会怎样”。真正的轻装上路，是放下对完美出发的执念。",
      en: "You are standing at the start of a road with a light pack and no map worth mentioning. The Fool is not naive; it is the nerve to take one step before you know how to walk the whole way. Maybe it is the application you have drafted three times, or a train ticket to a city where nobody knows your name. You do not have to be ready to deserve a beginning. Let yourself be a little clumsy and very curious. Swap \"what if it fails\" for \"let's see what happens.\" Travelling light means leaving perfection at the door."
    },
    rev: {
      zh: "逆位的愚者，像一个站在悬崖边反复系鞋带的人。你可能太想立刻出发，忽略了脚下的细节；也可能因为害怕犯错，迟迟不肯迈步。两者其实是同一种不安。不妨问问自己：这一跳，是出于渴望，还是出于逃避？给冲动留一晚冷静的时间，也给恐惧一个温柔的回答。准备不是拖延的借口，而是让勇气落地的方式。等你看清了路，再轻快地出发也不迟。",
      en: "Reversed, the Fool is someone at the edge of a cliff, retying their shoelaces for the fifth time. You may be rushing toward something without checking the ground, or holding back because one wrong step feels unbearable. Oddly, both come from the same restlessness. Ask yourself whether this leap is longing or escape. Give your impulse one night to cool, and give your fear a kind, honest answer. Preparation is not procrastination when it helps courage land somewhere solid. Once the path is clearer, you can still set off lightly."
    },
    theme: {
      love: {
        up: { zh: "不妨放下过去的剧本，以初见的心情认识一个人，或重新认识身边那位早已熟悉的人。", en: "Set aside the old scripts and meet someone as if for the very first time, even if that someone has been sitting beside you for years." },
        rev: { zh: "一时的心动值得珍惜，但别在看清对方之前就交出全部，慢一点反而更安全。", en: "A spark is worth noticing, but don't hand over everything before you know who is holding it. Going slower is the kinder choice here, for both of you." }
      },
      career: {
        up: { zh: "适合尝试新方向、新项目或一份陌生的岗位，经验不足的时候，好奇心就是你的简历。", en: "A good moment to test a new direction or an unfamiliar role. Where your experience is still thin, let genuine curiosity stand in as your résumé." },
        rev: { zh: "想要裸辞或骤然转行之前，先列出最坏的情况和退路，计划会让勇气更持久。", en: "Before quitting abruptly or switching fields overnight, write down the worst case and your fallback. A simple plan makes courage last far longer." }
      },
      wealth: {
        up: { zh: "可以小额尝试新的理财方式或副业，把它当作学费，而不是一夜翻身的赌注。", en: "Try a small experiment with a side project or a new way of saving, treating it as tuition rather than a bet on overnight transformation." },
        rev: { zh: "警惕冲动消费和听起来好得过分的机会，钱包需要一点愚者忘了带上的谨慎。", en: "Watch for impulse purchases and offers that sound far too good. Your wallet needs a little of the caution the Fool forgot to pack." }
      }
    },
    advice: {
      up: { zh: "今天做一件从未做过的小事。", en: "Do one small thing today you have never done before." },
      rev: { zh: "行动之前，先把计划写在纸上。", en: "Before you act, write the plan down on paper." }
    },
    quote: { zh: "轻装，才能走远。", en: "Travel light, and the road grows long." }
  },
  {
    id: 1, numeral: "I",
    name: { zh: "魔术师", en: "The Magician" },
    astro: { zh: "水星 · 风", en: "Mercury · Air" },
    keywords: {
      up: { zh: ["创造", "专注", "行动力"], en: ["Creation", "Focus", "Agency"] },
      rev: { zh: ["分散", "操纵", "自我怀疑"], en: ["Scattered energy", "Manipulation", "Self-doubt"] }
    },
    up: {
      zh: "魔术师的桌上摆着四样东西：杯、剑、杖、币，象征你此刻已拥有的全部资源。问题从来不是缺什么，而是你是否愿意把它们拿起来用。想想那个你一直说“等以后”的计划：技能你有，人脉你有，时间也能挤出来。这张牌提醒你，意念需要落到手上才算数。今天就把想法变成第一个具体动作，写下第一行，打出第一通电话。你比自己以为的更有能力。",
      en: "On the Magician's table lie a cup, a sword, a wand and a coin: everything you already have to work with. The question is rarely what you lack; it is whether you will pick up what is in front of you. Think of the plan you keep postponing to \"someday.\" You have the skills, you know the people, and the hours can be found. This card reminds you that intention only counts once it reaches your hands. Turn the idea into one concrete act today: the first line, the first call. You are more capable than you let yourself believe."
    },
    rev: {
      zh: "逆位的魔术师，像一张堆满工具却迟迟不开工的桌子。你可能同时开了太多头，精力被切成碎片；也可能在暗暗怀疑自己是不是“装出来的”。还有一种情况：有人话说得漂亮，却并不打算兑现，这个人也可能是你自己。这不是失败的信号，而是邀请你收拢注意力。挑一件最重要的事，关掉多余的标签页，用诚实代替表演。真正的魔法，从专注开始。",
      en: "Reversed, the Magician is a table crowded with tools and no work getting done. You may have started too many things at once, your energy sliced thin, or you may be quietly wondering whether you are a fraud. There is another possibility: someone is speaking beautifully with no plan to follow through, and that someone might be you. None of this is failure. It is an invitation to gather your attention. Choose the one task that matters most, close the extra tabs, and let honesty replace performance. Real magic begins with focus."
    },
    theme: {
      love: {
        up: { zh: "主动表达心意的好时机，一句真诚的话、一次用心的约会，都能让关系往前走一步。", en: "A good time to say what you feel. One sincere sentence or a thoughtfully planned evening can move things forward more than weeks of patient waiting." },
        rev: { zh: "留意甜言蜜语背后的行动是否一致，也问问自己，是否在关系里扮演着别人期待的角色。", en: "Notice whether sweet words are matched by steady action, and ask yourself honestly whether you are performing a role someone else expects of you." }
      },
      career: {
        up: { zh: "适合提案、谈判、启动新项目，你的表达力和执行力正处在难得的高点。", en: "Strong timing for pitching, negotiating or launching something new. Your clarity of expression and your follow-through are both running unusually high right now." },
        rev: { zh: "同时揽下太多任务会稀释成果，先砍掉不必要的承诺，再去谈效率。", en: "Too many commitments are diluting your results. Cut whatever isn't essential before you try to work any faster or longer." }
      },
      wealth: {
        up: { zh: "善用手边已有的技能创造额外收入，一项小小的专长也可能变成稳定的进账。", en: "Put a skill you already have to work. A modest talent, offered consistently, can quietly become a steady trickle of extra income." },
        rev: { zh: "对承诺高回报的话术保持清醒，签字和付款之前，都请多看两遍。", en: "Stay clear-eyed around anyone promising easy returns. Read twice before you sign, and once more before any money leaves your hands." }
      }
    },
    advice: {
      up: { zh: "把一个想法变成今天的第一个动作。", en: "Turn one idea into a first concrete action today." },
      rev: { zh: "只做一件事，并把它做完。", en: "Do one thing, and finish it." }
    },
    quote: { zh: "所需之物，早已在手。", en: "What you need is already in your hands." }
  },
  {
    id: 2, numeral: "II",
    name: { zh: "女祭司", en: "The High Priestess" },
    astro: { zh: "月亮 · 水", en: "Moon · Water" },
    keywords: {
      up: { zh: ["直觉", "沉静", "内在智慧"], en: ["Intuition", "Stillness", "Inner knowing"] },
      rev: { zh: ["忽视直觉", "秘密", "情绪闭塞"], en: ["Ignored instinct", "Secrets", "Closed off"] }
    },
    up: {
      zh: "女祭司坐在两根柱子之间，身后的帘幕遮住了一片水。她不急着说话，因为有些答案只在安静时浮现。也许你最近在一个选择前反复权衡，列了表格，问了朋友，却越来越乱。试着暂停收集意见，给自己一段不被打扰的时间：散步、泡澡，或在睡前写几行字。那个隐约的感觉，往往比你以为的更可靠。你知道的，其实比你说出口的更多。",
      en: "The High Priestess sits between two pillars, a veil behind her hiding a stretch of water. She is in no hurry to speak, because some answers only surface in quiet. Perhaps you have been weighing a decision for weeks, making lists and polling friends, only to feel foggier. Try pausing the search for opinions. Give yourself an hour that no one can interrupt: a walk, a bath, a few lines in a notebook before sleep. The faint feeling underneath is often more reliable than you think. You know more than you have said out loud."
    },
    rev: {
      zh: "逆位的女祭司，像一扇被噪音盖住的门。你可能太忙于回应外界，听不见自己内心的声音；也可能察觉到了什么，却选择装作没看见。有时，是一段关系里未说出口的秘密，让空气变得微妙。不必逼自己立刻弄清一切。先减少一些输入，少刷一会儿手机，留意身体的反应。直觉并没有消失，它只是在等你安静下来。",
      en: "Reversed, the High Priestess is a door drowned out by noise. You may be so busy answering the world that you can no longer hear yourself, or you sensed something and decided not to look. Sometimes an unspoken secret in a relationship is what makes the air feel strange. You do not have to solve it all at once. Start by turning down the input: less scrolling, fewer opinions, more attention to what your body is telling you. Your intuition has not left. It is simply waiting for the room to go quiet."
    },
    theme: {
      love: {
        up: { zh: "关系里不必急于定义，细心感受对方没说出口的部分，默契会慢慢长出来。", en: "There is no need to define things yet. Pay close attention to what goes unsaid between you, and let understanding grow at its own unhurried pace." },
        rev: { zh: "如果总觉得哪里不对，不妨温和地问出来，压抑的猜疑只会让距离越来越远。", en: "If something keeps feeling off, ask about it gently. Suspicion left unspoken tends to widen the very distance it was trying to measure." }
      },
      career: {
        up: { zh: "适合研究、学习和幕后策划，暂时不必高调，掌握的信息越多，你越从容。", en: "Good for research, study and quiet planning behind the scenes. Keep a low profile for now; the more you understand, the calmer you will move." },
        rev: { zh: "职场中可能有未公开的信息，重要决定之前先多方确认，别只凭表面判断。", en: "Something may not have been shared openly at work. Before any major decision, verify with more than one source rather than trusting the surface." }
      },
      wealth: {
        up: { zh: "相信你对某笔开支的迟疑，先观察再行动，静静等待更清晰的时机。", en: "Trust the hesitation you feel about a particular expense. Watch before you move, and let a clearer, calmer moment arrive on its own." },
        rev: { zh: "账目中可能藏着被忽略的细节，花点时间核对订阅和自动扣款。", en: "A detail may be hiding in your accounts. Take a few minutes to review the subscriptions and automatic payments you have stopped noticing." }
      }
    },
    advice: {
      up: { zh: "给自己十分钟，什么都不做，只是听。", en: "Spend ten minutes doing nothing but listening inward." },
      rev: { zh: "把那个隐约的不安写下来，看清它。", en: "Write down the vague unease, and look at it plainly." }
    },
    quote: { zh: "静水之下，自有答案。", en: "Beneath still water, the answer waits." }
  },
  {
    id: 3, numeral: "III",
    name: { zh: "皇后", en: "The Empress" },
    astro: { zh: "金星 · 土", en: "Venus · Earth" },
    keywords: {
      up: { zh: ["丰盛", "滋养", "感官之美"], en: ["Abundance", "Nurture", "Sensual beauty"] },
      rev: { zh: ["过度付出", "匮乏感", "忽视自我"], en: ["Over-giving", "Scarcity", "Self-neglect"] }
    },
    up: {
      zh: "皇后坐在麦田与溪流之间，身边的一切都在自然生长。这张牌关于丰盛，但不是账户里的数字，而是你允许自己享受生活的程度。也许是认真做一顿饭，买一束不为任何节日的花，或在阳台上晒一下午太阳。创造力也像植物，需要土壤、水和耐心。善待自己的身体与感官，好的东西会在你不催促的时候，悄悄发芽。",
      en: "The Empress sits between a wheat field and a running stream, everything around her quietly growing. This card is about abundance, though not the number in your bank account; it is about how much you allow yourself to enjoy being alive. Cook a proper meal for no occasion. Buy flowers that celebrate nothing in particular. Spend an afternoon on the balcony letting the sun do its work. Creativity is like a garden too: it wants soil, water and patience. Be kind to your body and your senses, and good things will sprout while you are not looking."
    },
    rev: {
      zh: "逆位的皇后，像一座只顾浇灌别人花园、自己却干涸的院子。你可能一直在照顾所有人，却忘了问自己累不累；也可能陷入一种“还不够好、还不够多”的焦虑。创作停滞、对生活失去胃口，常常是滋养不足的信号。今天允许自己被照顾一次：好好吃饭，早点睡觉，对一个请求说“不”。你不需要先变得有用，才值得被爱。",
      en: "Reversed, the Empress is a gardener watering every yard but her own. You may have been looking after everyone without asking whether you are tired, or caught in a quiet panic that nothing is ever enough. A creative block, or a dull appetite for life, is often a sign of being under-nourished. Let yourself be cared for today. Eat a real meal, go to bed early, say no to one request. You do not have to be useful first in order to be worth loving. Rest is not a reward; it is the soil."
    },
    theme: {
      love: {
        up: { zh: "关系温暖而富足，适合表达照顾与欣赏，一起享受美食与慢时光会让感情升温。", en: "Warmth and generosity flow easily now. Share a slow meal, a long walk, small acts of care; tenderness grows best when no one is rushing anywhere." },
        rev: { zh: "警惕在关系里过度付出或悄悄控制，爱是彼此滋养，而不是一方的牺牲。", en: "Watch for over-giving or quiet control. Love should nourish both people involved, not slowly empty one of them to fill the other." }
      },
      career: {
        up: { zh: "创意与审美正当其时，设计、内容、品牌这类需要温度的工作会格外顺手。", en: "Your creative and aesthetic instincts are strong. Work that needs warmth and taste, such as design, writing or brand building, will benefit the most." },
        rev: { zh: "灵感枯竭时别硬撑，先补充能量，休息本身就是工作的一部分。", en: "If inspiration has run dry, don't force it. Refill first; rest is genuinely part of the work, not a guilty break from it." }
      },
      wealth: {
        up: { zh: "财务上有稳定增长的迹象，适合为生活品质做一笔经过深思的用心投入。", en: "There are signs of steady growth. It may be a good time for one considered purchase that genuinely improves the texture of daily life." },
        rev: { zh: "留意自己是否在用购物填补情绪的空洞，真正的富足感来自内在的安定。", en: "Notice if shopping has been filling an emotional gap. A real sense of plenty comes more from inner steadiness than from a full cart." }
      }
    },
    advice: {
      up: { zh: "今天用心款待自己的五感一次。", en: "Treat your five senses to something lovely today." },
      rev: { zh: "拒绝一个请求，把时间留给自己。", en: "Decline one request, and keep that time for yourself." }
    },
    quote: { zh: "温柔，也是一种丰收。", en: "Tenderness, too, is a harvest." }
  },
  {
    id: 4, numeral: "IV",
    name: { zh: "皇帝", en: "The Emperor" },
    astro: { zh: "白羊座 · 火", en: "Aries · Fire" },
    keywords: {
      up: { zh: ["结构", "担当", "稳定"], en: ["Structure", "Responsibility", "Stability"] },
      rev: { zh: ["控制欲", "僵化", "失序"], en: ["Control", "Rigidity", "Disorder"] }
    },
    up: {
      zh: "皇帝坐在石砌的王座上，身后是坚硬的山。他代表的不是专横，而是一种让人安心的秩序。你可能正处在需要为自己的生活“立规矩”的阶段：固定的作息、清晰的预算、对工作边界的坚持。这些看似枯燥的东西，恰恰是自由的地基。拿出一点领导者的姿态，为自己做决定，并为之负责。稳定不是限制，而是让你走得更远的骨架。",
      en: "The Emperor sits on a throne of stone with hard mountains at his back. He stands not for tyranny but for the kind of order that lets people breathe. You may be at a point where your life needs a few house rules: a steady sleep schedule, a clear budget, firmer edges around your working hours. These dull-sounding things are the foundation freedom stands on. Take up a little of a leader's posture. Make the decision, then own it. Stability is not a cage; it is the skeleton that lets you walk farther."
    },
    rev: {
      zh: "逆位的皇帝，可能是一位抓得太紧的掌舵人，也可能是一艘没有舵的船。你也许在试图控制每一个细节，别人稍有偏差就感到烦躁；也许生活失去了结构，作息和计划一团乱。两者都源于对失控的担忧。试着松开一根手指，让别人分担一点；或者从最小的秩序开始重建，比如每天同一时间起床。权威来自稳定，而非强硬。",
      en: "Reversed, the Emperor is either a captain gripping the wheel too hard or a ship with no wheel at all. You might be trying to control every detail, irritated whenever someone strays from the plan. Or your days may have lost their shape, with sleep and schedules gone soft. Both often grow from the same fear of losing control. Try loosening one finger and letting someone share the load. Or rebuild from the smallest piece of order, like waking at the same hour each day. Authority comes from steadiness, not force."
    },
    theme: {
      love: {
        up: { zh: "关系需要承诺与可靠，用持续的行动给对方安全感，比浪漫的言语更有分量。", en: "This relationship is asking for reliability. Showing up consistently, week after week, will mean more right now than any grand romantic gesture could." },
        rev: { zh: "留意关系中是否总有一方过于强势，平等的对话比“谁说了算”更重要。", en: "Notice whether one person is always steering. An equal, unhurried conversation matters far more than deciding who gets the final word." }
      },
      career: {
        up: { zh: "适合争取管理职责、建立流程，你的条理与决断力会被看见、被信任。", en: "Step toward leadership or put a proper system in place. Your clarity and decisiveness are likely to be noticed, and trusted, by those around you." },
        rev: { zh: "与上级或制度的摩擦可能增多，先分清哪些能改变，哪些需要接受。", en: "Friction with authority or rigid rules may rise. Sort out what you can change from what you need to accept, then act accordingly." }
      },
      wealth: {
        up: { zh: "制定长期预算与储蓄计划的好时机，此刻的纪律会带来实实在在的安全感。", en: "An excellent time for a long-term budget or savings plan. Discipline practised now buys a very real sense of security later on." },
        rev: { zh: "财务规划可能过于僵化或完全失序，调整到一个你真正能坚持下去的节奏。", en: "Your money plan may be too strict to keep or barely there at all. Find a rhythm you can actually sustain month after month." }
      }
    },
    advice: {
      up: { zh: "为生活定下一条简单的规则，并执行。", en: "Set one simple rule for your life, and keep it." },
      rev: { zh: "放手一件你不必亲自掌控的事。", en: "Let go of one thing you needn't control." }
    },
    quote: { zh: "秩序，是自由的地基。", en: "Order is the ground freedom stands on." }
  },
  {
    id: 5, numeral: "V",
    name: { zh: "教皇", en: "The Hierophant" },
    astro: { zh: "金牛座 · 土", en: "Taurus · Earth" },
    keywords: {
      up: { zh: ["传统", "传承", "信念"], en: ["Tradition", "Mentorship", "Belief"] },
      rev: { zh: ["打破常规", "教条", "质疑"], en: ["Unconventional", "Dogma", "Questioning"] }
    },
    up: {
      zh: "教皇端坐于殿堂之中，两位信徒在他面前聆听。这张牌关于传承：前人走过的路、行业里的规矩、家族里口口相传的智慧。你或许正需要一位导师，或一套被验证过的方法。别急着标新立异，有时最快的路恰恰是虚心学习。报一门系统的课程，请教一位前辈，或重新理解一个你曾经不屑的传统。站在别人的肩膀上，并不丢人。",
      en: "The Hierophant sits in a stone hall while two students listen at his feet. This card is about what gets passed down: the paths others have walked, the unwritten rules of a craft, the wisdom repeated at family dinners. You may need a mentor right now, or a method that has already been tested. Resist the urge to reinvent everything. Sometimes the quickest road is simply learning well. Sign up for a structured course, ask someone senior for an hour of their time, or revisit a tradition you once dismissed. Standing on shoulders is no shame."
    },
    rev: {
      zh: "逆位的教皇，是一个开始对规则发问的时刻。你也许感到某些“理应如此”的期待正压着你：该结婚了，该稳定了，该按部就班了。质疑并不是叛逆，而是成长的一部分。但也要留意，不要为了反对而反对。试着分辨哪些传统依然滋养着你，哪些只是习惯的惯性。你可以尊重自己的来处，同时选择自己的去向。",
      en: "Reversed, the Hierophant marks a moment when you start questioning the rules. Perhaps certain shoulds are pressing on you: you should settle down, you should be stable, you should follow the usual sequence. Questioning is not rebellion for its own sake; it is part of growing up. Still, be careful not to oppose things simply because they are old. Try to tell apart the traditions that still nourish you from those that are only habit. You can honour where you come from and still choose where you are going."
    },
    theme: {
      love: {
        up: { zh: "关系可能走向更正式的阶段，见家人、谈未来，共同的价值观是长久的基石。", en: "Things may be moving toward something more formal, such as meeting family or talking about the future. Shared values are the quiet foundation beneath it all." },
        rev: { zh: "不必按照别人的时间表去爱，适合你们的关系形态，由你们自己来定义。", en: "You don't have to love on anyone else's timetable. The shape your relationship takes is yours to define together, on your own terms." }
      },
      career: {
        up: { zh: "适合拜师学艺、考取资格或进入成熟的体系，遵循规范反而事半功倍。", en: "Good for apprenticeship, certification or joining an established organisation. Working within the system will carry you further, and faster, than going it alone." },
        rev: { zh: "传统路径可能已不再适合你，探索新的工作方式之前，先想清楚自己真正认同什么。", en: "The conventional route may no longer fit. Before trying a new way of working, get clear on what you genuinely believe in and want to build." }
      },
      wealth: {
        up: { zh: "稳健保守的理财方式更适合当下，多听取专业而可靠的意见。", en: "Conservative, proven approaches suit you right now. Seek out advice from someone qualified, experienced and genuinely trustworthy before you commit." },
        rev: { zh: "别盲从大众的理财潮流，也别为了与众不同而冒进，找到属于自己的节奏。", en: "Don't follow the crowd's latest money trend, and don't take wild risks just to be different. Find a pace that is genuinely your own." }
      }
    },
    advice: {
      up: { zh: "向一位你尊敬的人请教一个问题。", en: "Ask someone you respect one honest question." },
      rev: { zh: "写下一条你想重新审视的“应该”。", en: "Write down one \"should\" worth questioning." }
    },
    quote: { zh: "敬畏来处，选择去处。", en: "Honour the source; choose the way." }
  },
  {
    id: 6, numeral: "VI",
    name: { zh: "恋人", en: "The Lovers" },
    astro: { zh: "双子座 · 风", en: "Gemini · Air" },
    keywords: {
      up: { zh: ["联结", "选择", "价值契合"], en: ["Union", "Choice", "Alignment"] },
      rev: { zh: ["失衡", "犹豫不决", "价值冲突"], en: ["Imbalance", "Indecision", "Misalignment"] }
    },
    up: {
      zh: "恋人牌描绘了两个人站在天使之下，彼此坦诚。它当然关于爱，但更深一层，它关于选择：选择一个人，一条路，一种活法。当你真正认同某样东西时，选择会变得清晰而不费力。也许你正面对两个机会，表面上难分高下。问问自己，哪一个更接近你相信的东西？爱与选择，本质上都是在说：这就是我。认真地选，然后全心地走。",
      en: "The Lovers shows two figures standing open beneath an angel. Yes, it is about love, but beneath that it is about choosing: a person, a path, a way of living. When something truly aligns with who you are, the choice tends to feel clear and almost easy. Maybe you are standing between two offers that look equally good on paper. Ask which one sits closer to what you actually believe. Love and choice, at heart, are both ways of saying: this is who I am. Choose like you mean it, then walk with your whole heart."
    },
    rev: {
      zh: "逆位的恋人，可能是一段关系中的步调不一，也可能是你内心两种声音的拉扯。你也许在一个选择前反复摇摆，害怕选错就再也回不去；或者感到自己在关系里的付出与收获失衡。这时不必急着做决定，先诚实地问自己：我真正在意的是什么？当价值观清晰了，选择往往会自己浮现。和谐，从与自己和解开始。",
      en: "Reversed, the Lovers can point to two people walking at different speeds, or two voices inside you pulling in opposite directions. You might be swinging back and forth over a decision, afraid that choosing wrong means losing everything. Or you may feel that what you give and what you receive no longer match. You do not need to decide tonight. First ask yourself, honestly, what you care about most. When your values are clear, the choice often rises on its own. Harmony begins with making peace with yourself."
    },
    theme: {
      love: {
        up: { zh: "感情中有深度的联结与坦诚，适合确认关系，或一起做一个重要的决定。", en: "Deep connection and honesty are available to you now. A good moment to define the relationship, or to make an important decision side by side." },
        rev: { zh: "关系中可能浮现价值观的分歧，坦诚沟通比礼貌回避更能拉近彼此。", en: "Different values may be surfacing between you. An honest conversation will bring you closer together than any amount of polite avoidance." }
      },
      career: {
        up: { zh: "合作关系顺利，适合签约，或选择一支与自己理念契合的团队。", en: "Partnerships flow well. A good time to sign an agreement, or to choose a team whose values genuinely match your own way of working." },
        rev: { zh: "在两个方向之间摇摆会消耗精力，逐一比较它们与你长期目标的契合度。", en: "Wavering between two directions drains your energy. Compare each one honestly against your long-term goals and let that clarity decide." }
      },
      wealth: {
        up: { zh: "与伴侣或合伙人共同规划财务，彼此透明会带来更好的结果。", en: "Plan your finances together with a partner. Being transparent with each other now leads to better outcomes and fewer quiet resentments later." },
        rev: { zh: "警惕因感情因素做出的财务决定，借钱或共同投资之前，先把条件谈清楚。", en: "Be wary of money decisions made from emotion. Before lending or investing together, talk through every term clearly and kindly." }
      }
    },
    advice: {
      up: { zh: "做一个忠于本心的选择。", en: "Make one choice that is true to yourself." },
      rev: { zh: "问自己：我真正在意的是什么？", en: "Ask yourself: what do I truly care about?" }
    },
    quote: { zh: "选择，即是成为。", en: "To choose is to become." }
  },
  {
    id: 7, numeral: "VII",
    name: { zh: "战车", en: "The Chariot" },
    astro: { zh: "巨蟹座 · 水", en: "Cancer · Water" },
    keywords: {
      up: { zh: ["意志", "前进", "掌控方向"], en: ["Willpower", "Momentum", "Direction"] },
      rev: { zh: ["失控", "方向不明", "内耗"], en: ["Loss of control", "Aimlessness", "Inner conflict"] }
    },
    up: {
      zh: "战车上的人没有握缰绳，两头方向不同的狮身兽却随他前进。他靠的是意志，而不是蛮力。你可能正面对一个需要坚持到底的目标，身边的声音和内心的疲惫都在拉扯你。这张牌说：可以继续。把注意力收回到终点，一次只处理一个障碍。像赶一份截止日期前的报告那样，专注、果断、不回头。胜利属于把方向握在自己手里的人。",
      en: "The charioteer holds no reins, yet two sphinxes pulling in opposite directions still carry him forward. He moves by will, not by brute strength. You may be chasing a goal that requires seeing it through, with outside voices and your own fatigue tugging at you. This card says: keep going. Bring your attention back to the finish line and handle one obstacle at a time. Treat it like the last stretch before a deadline: focused, decisive, not looking back. Victory belongs to whoever keeps the direction in their own hands."
    },
    rev: {
      zh: "逆位的战车，像一辆两匹马各跑各的马车。你可能感到很用力，却始终在原地打转；或者被情绪推着走，做了一些事后才后悔的决定。也许是目标太多，也许你并不真正想去那个方向。停下来不是认输。先把车停稳，问问自己：我要去哪里？为什么要去？方向清楚了，分散的力量才会重新合在一起，载着你向前。",
      en: "Reversed, the Chariot is a cart whose two horses are running different races. You may be pushing hard and still circling the same spot, or letting emotion drive and regretting the turns afterward. Maybe there are too many destinations, or maybe you do not really want to go where you are headed. Stopping is not surrender. Bring the chariot to a halt and ask: where am I going, and why? Once the direction is clear, your strength stops pulling against itself and starts carrying you forward."
    },
    theme: {
      love: {
        up: { zh: "这是主动争取的时刻，清楚表达你想要怎样的关系，然后勇敢迈出那一步。", en: "A moment to go after what you want. Say clearly what kind of relationship you are looking for, then gather your courage and take the step." },
        rev: { zh: "关系中的拉扯在消耗彼此，先放下输赢，弄清两人是否朝着同一个方向走。", en: "A tug-of-war is wearing you both down. Set aside who wins and ask, honestly, whether you are actually heading in the same direction." }
      },
      career: {
        up: { zh: "推进项目的最佳时机，果断执行，在竞争中你拥有明显的优势。", en: "Prime time to push projects forward. Act decisively and keep your pace; in any competition right now, you hold a clear and genuine advantage." },
        rev: { zh: "节奏失控或目标模糊时，先暂停下来梳理优先级，再重新出发。", en: "Momentum has slipped or goals have blurred. Pause long enough to sort your priorities, then start again with renewed and focused intent." }
      },
      wealth: {
        up: { zh: "设定一个明确的财务目标并坚定执行，自律会带来看得见的进展。", en: "Set one specific financial target and pursue it steadily. Self-discipline maintained over the coming weeks will bring progress you can actually see." },
        rev: { zh: "避免情绪化的大额支出，冲动之下做出的决定，代价往往不小。", en: "Avoid large purchases made in a rush of feeling. Decisions made on impulse tend to cost far more than they first appear to." }
      }
    },
    advice: {
      up: { zh: "选定一个目标，今天向它推进一步。", en: "Choose one goal and move it forward today." },
      rev: { zh: "停下来，重新确认方向。", en: "Stop, and confirm your direction again." }
    },
    quote: { zh: "心之所向，力之所往。", en: "Where the will points, strength follows." }
  },
  {
    id: 8, numeral: "VIII",
    name: { zh: "力量", en: "Strength" },
    astro: { zh: "狮子座 · 火", en: "Leo · Fire" },
    keywords: {
      up: { zh: ["温柔的力量", "勇气", "耐心"], en: ["Gentle strength", "Courage", "Patience"] },
      rev: { zh: ["自我怀疑", "情绪失控", "疲惫"], en: ["Self-doubt", "Overwhelm", "Exhaustion"] }
    },
    up: {
      zh: "力量牌上，一位女子轻轻合上狮子的嘴，没有鞭子，也没有铁链。真正的力量不是压制，而是温柔地陪伴自己内心那头狮子：愤怒、恐惧、欲望。也许你最近被一件小事激怒，或在一段难熬的时期咬牙硬撑。这张牌提醒你，耐心本身就是勇气。深呼吸，给自己一点温柔。你比想象中更能承受，也比想象中更能柔软。",
      en: "On the Strength card, a woman gently closes a lion's jaws, with no whip and no chain in sight. Real strength is not suppression; it is staying kindly beside the lion inside you, whether that lion is anger, fear or desire. Perhaps a small thing set you off this week, or you are clenching your jaw through a difficult season. This card reminds you that patience is its own form of courage. Breathe slowly. Offer yourself a little tenderness. You can carry more than you think, and you can soften more than you fear."
    },
    rev: {
      zh: "逆位的力量，像一只疲惫的狮子，也像一个总在说“我没事”的人。你可能一直在硬撑，直到某个瞬间情绪突然决堤；或者开始怀疑自己根本不够坚强。其实，承认脆弱并不会削弱你。今天允许自己累一点、哭一下，或向信任的人说出真实的感受。力量不是从不倒下，而是知道怎样温柔地把自己扶起来。",
      en: "Reversed, Strength is a tired lion, or a person who keeps saying \"I'm fine.\" You may have been holding everything together until, in one small moment, it all spilled over. Or you have started to suspect you were never strong to begin with. Admitting fragility does not make you weaker. Let yourself be tired today, cry if you need to, or tell someone you trust how you really feel. Strength is not never falling. It is knowing how to help yourself up, gently, again and again."
    },
    theme: {
      love: {
        up: { zh: "用耐心与包容化解摩擦，此刻的温柔，比赢下一场争辩更能打动对方的心。", en: "Patience and generosity will soften any friction. Gentleness will win far more of someone's heart right now than winning the argument ever could." },
        rev: { zh: "别在关系里一味忍耐，压抑的委屈终会爆发，趁它还小的时候说出你的需要。", en: "Don't simply endure. Swallowed hurt tends to erupt later; name what you need while it is still small and easy to hold." }
      },
      career: {
        up: { zh: "面对压力时保持冷静，你的沉稳会赢得团队的信任与尊重。", en: "Keep your composure under pressure. Your steadiness will quietly earn the trust and respect of the people around you, including those above you." },
        rev: { zh: "能量透支的迹象已经明显，适当拒绝额外任务，保护好自己的节奏。", en: "Signs of burnout are beginning to show. Turn down extra tasks where you reasonably can, and protect the rhythm that keeps you well." }
      },
      wealth: {
        up: { zh: "以耐心对待长期目标，稳扎稳打的积累，比急于求成更有收获。", en: "Approach long-term goals with patience. Steady, unglamorous effort over many months will yield far more than chasing quick wins." },
        rev: { zh: "焦虑时容易做出冲动的财务决定，先平复情绪，再去处理金钱问题。", en: "Anxiety breeds impulsive money moves. Settle your feelings first, take a walk if you must, and only then look at the numbers." }
      }
    },
    advice: {
      up: { zh: "对今天让你烦躁的事，多一分耐心。", en: "Meet today's irritation with one more breath of patience." },
      rev: { zh: "向一个信任的人说出你的疲惫。", en: "Tell someone you trust that you are tired." }
    },
    quote: { zh: "温柔，是最深的勇敢。", en: "Gentleness is the deepest courage." }
  },
  {
    id: 9, numeral: "IX",
    name: { zh: "隐士", en: "The Hermit" },
    astro: { zh: "处女座 · 土", en: "Virgo · Earth" },
    keywords: {
      up: { zh: ["独处", "内省", "寻找意义"], en: ["Solitude", "Reflection", "Seeking"] },
      rev: { zh: ["孤立", "逃避", "迷失"], en: ["Isolation", "Withdrawal", "Feeling lost"] }
    },
    up: {
      zh: "隐士独自站在雪山之巅，手提一盏灯，只照亮脚下几步。他不是在逃离世界，而是在寻找属于自己的答案。也许你最近对热闹的社交感到疲倦，更想一个人看书、散步、整理思绪。这并不奇怪，也不是退步。给自己一段安静的时间，关掉通知，写写日记。有些路，只能一个人走；有些光，只在暗处才看得清。",
      en: "The Hermit stands alone on a snowy peak, holding a lantern that lights only the next few steps. He is not running from the world; he is looking for an answer that belongs to him. Lately you may feel worn out by crowded rooms and group chats, craving a book, a long walk, an evening to sort your thoughts. That is not strange, and it is not going backward. Give yourself some quiet. Silence the notifications, open a notebook. Some roads are walked alone, and some lights are only visible in the dark."
    },
    rev: {
      zh: "逆位的隐士，可能意味着独处已经变成了孤立。你也许把自己关得太久，以至于开始害怕重新与人联系；或者正好相反，一直用忙碌和人群来回避独处时浮上来的问题。两种情况都值得被温柔看见。如果你太孤单，试着给一个老朋友发条消息；如果你太吵闹，试着安静地吃一顿饭。灯一直都在，只是需要你调一调方向。",
      en: "Reversed, the Hermit can mean solitude has quietly turned into isolation. You may have stayed in for so long that reaching out now feels frightening. Or the opposite: you keep busy and surrounded so the questions that arise in silence never get a chance. Both deserve gentle attention. If you are too alone, send a short message to an old friend. If you are too noisy, eat one meal in silence without a screen. The lantern has not gone out. It may only need turning in a different direction."
    },
    theme: {
      love: {
        up: { zh: "单身的人适合先好好认识自己，有伴的人则需要尊重彼此独处的空间。", en: "If you are single, this is a season for knowing yourself first. If you are partnered, respect each other's need for space, quiet and private thought." },
        rev: { zh: "别把自己封闭起来，适度敞开心扉，让真正关心你的人靠近一些。", en: "Don't shut yourself away completely. Open the door a little, and let the people who genuinely care about you come a step closer." }
      },
      career: {
        up: { zh: "适合深度研究与独立工作，把精力放在专业精进上，而非人际应酬。", en: "Good for deep research and independent work. Put your energy into refining your craft rather than networking simply for the sake of being seen." },
        rev: { zh: "长期闭门造车容易与外界脱节，适时寻求反馈，也向合作敞开。", en: "Working in isolation for too long can leave you out of step with others. Seek feedback, and stay open to collaboration at the right moment." }
      },
      wealth: {
        up: { zh: "适合冷静地复盘财务状况，简化开支，回归你真正需要的东西。", en: "A good time for a calm, honest review of your finances. Simplify your spending and return to what you genuinely need day to day." },
        rev: { zh: "不要因为回避而忽视账单与财务问题，直面它们，反而会更轻松。", en: "Don't let avoidance pile up bills or unanswered money questions. Facing them directly will feel much lighter than you expect." }
      }
    },
    advice: {
      up: { zh: "今天留出一小时，只与自己相处。", en: "Set aside one hour today just for yourself." },
      rev: { zh: "给一个想念的人发一条消息。", en: "Send a message to someone you miss." }
    },
    quote: { zh: "灯在手中，路在脚下。", en: "Lantern in hand, path underfoot." }
  },
  {
    id: 10, numeral: "X",
    name: { zh: "命运之轮", en: "Wheel of Fortune" },
    astro: { zh: "木星 · 火", en: "Jupiter · Fire" },
    keywords: {
      up: { zh: ["转机", "周期", "顺势"], en: ["Turning point", "Cycles", "Flow"] },
      rev: { zh: ["低谷", "抗拒变化", "时机未到"], en: ["Setback", "Resisting change", "Poor timing"] }
    },
    up: {
      zh: "命运之轮缓缓转动，四角的生灵翻阅着书页，安静地见证一切。它提醒你：生活本就有起有落，而此刻轮子正朝着有利的方向转。也许是一个意外的邀约，一次巧合的重逢，或一扇忽然打开的门。不必追问为什么，顺势而为就好。留意那些看似偶然的机会，并准备好伸出手。好运来的时候，常常穿着日常的衣服。",
      en: "The Wheel of Fortune turns slowly while four winged creatures read in its corners, quietly witnessing everything. It reminds you that life rises and falls by nature, and right now the wheel is turning in your favour. It might arrive as an unexpected invitation, a chance reunion, or a door that swings open without warning. You do not need to understand why. Move with the current. Notice the opportunities that look like coincidence, and be ready to reach out your hand. Good luck usually arrives dressed in ordinary clothes."
    },
    rev: {
      zh: "逆位的命运之轮，像一段卡在低处的旋转。你可能觉得最近事事不顺，计划一再被打乱，努力好像没有回报。这很难受，但请记得，轮子从来不会停在一个位置。与其用力对抗，不如利用这段时间休整、调整、储备。也许现在不是出手的时候，却正是扎根的时候。低谷不是终点，它只是循环的一部分。",
      en: "Reversed, the Wheel feels stuck at the bottom of its turn. Lately nothing may be going smoothly; plans keep getting rearranged and effort seems to vanish without a trace. That is genuinely hard. But remember: the wheel never stays in one place for long. Rather than straining against it, use this stretch to rest, adjust and gather resources. This may not be the moment to make your move, but it is a fine moment to grow roots. A low point is not an ending. It is part of the cycle."
    },
    theme: {
      love: {
        up: { zh: "缘分的转机正在出现，一次偶遇或一条久违的消息，都可能带来新的可能。", en: "A turn in your love life is near. A chance meeting or a long-awaited message could quietly open the door to something new and unexpected." },
        rev: { zh: "感情进入低潮期，不必强求结果，给彼此留一些时间与空间。", en: "Love may be moving through a quieter, lower phase. Don't force an outcome; give each other a little more time, patience and room to breathe." }
      },
      career: {
        up: { zh: "职业上可能迎来意外的机会或变动，保持开放，准备好在时机到来时出手。", en: "An unexpected opportunity or shift may arrive at work. Stay open, keep your materials ready, and be prepared to move when the moment comes." },
        rev: { zh: "外部环境不利时，专注于自己能掌控的部分，为下一次机会默默做准备。", en: "When outside conditions are unfavourable, focus on what you can control and quietly prepare yourself for the next opening." }
      },
      wealth: {
        up: { zh: "财运呈上升趋势，但即便是好运，也需要理性的规划来稳稳承接。", en: "Fortune is trending upward, though even good luck needs a sensible plan to catch it and keep it from slipping through your fingers." },
        rev: { zh: "收入可能出现波动，提前预留一笔应急资金，平稳度过这段时期。", en: "Income may fluctuate for a while. Set aside an emergency cushion now so you can ride this period out calmly and without panic." }
      }
    },
    advice: {
      up: { zh: "对今天的一个意外机会说“好”。", en: "Say yes to one unexpected opportunity today." },
      rev: { zh: "接受此刻，做好你能掌控的小事。", en: "Accept this moment; tend what you can control." }
    },
    quote: { zh: "轮转不息，此刻即是。", en: "The wheel turns; this moment is yours." }
  },
  {
    id: 11, numeral: "XI",
    name: { zh: "正义", en: "Justice" },
    astro: { zh: "天秤座 · 风", en: "Libra · Air" },
    keywords: {
      up: { zh: ["公正", "真相", "因果"], en: ["Fairness", "Truth", "Consequence"] },
      rev: { zh: ["失衡", "偏见", "逃避责任"], en: ["Imbalance", "Bias", "Avoiding accountability"] }
    },
    up: {
      zh: "正义女神一手持剑，一手执秤，目光平静而清醒。这张牌关于诚实与因果：你种下什么，终会收获什么。也许你正面对一个需要权衡的决定，或一段需要把话说清楚的关系。试着把情绪暂时放一边，看看事实本身。做决定前，问问自己能否坦然面对它的后果。当你用一把清晰的尺子量过所有选项，心里会出现一种安静的确定感，那就是答案。",
      en: "Justice holds a sword in one hand and scales in the other, her gaze calm and clear. This card is about honesty and consequence: what you plant is what you will eventually harvest. You may be facing a decision that needs careful weighing, or a relationship that needs things said plainly. Try setting your feelings aside for a moment and looking at the facts as they are. Before you decide, ask whether you could stand behind the outcome. When every option has been measured honestly, a quiet certainty arrives. That is your answer."
    },
    rev: {
      zh: "逆位的正义，像一杆微微倾斜的秤。你可能觉得自己受到了不公平的对待，委屈却说不出口；也可能在某件事上，不太愿意承认属于自己的那部分责任。这都很人性。试着先照顾好情绪，再回头梳理事实。该争取的，就清楚地争取；该承担的，就坦然地承担。平衡不会自动恢复，但每一次诚实，都在让它慢慢回正。",
      en: "Reversed, Justice is a set of scales tilted slightly to one side. You may feel you have been treated unfairly and cannot find the words to say so. Or, in some situation, you may be reluctant to own your part of the story. Both are deeply human. Tend to your feelings first, then return to the facts. What deserves to be claimed, claim clearly. What is yours to carry, carry without excuses. Balance does not restore itself, but every honest act tips it a little closer to level."
    },
    theme: {
      love: {
        up: { zh: "关系需要坦诚与公平，清楚说出你的期待，彼此的付出才能找到平衡。", en: "Honesty and fairness are what this relationship needs most. Say your expectations plainly, so that what you each give can finally find its balance." },
        rev: { zh: "如果总觉得付出不对等，别在心里默默记账，找一个平静的时刻好好谈谈。", en: "If the give and take feels uneven, don't keep a silent ledger in your head. Find a calm moment and talk it through together." }
      },
      career: {
        up: { zh: "适合处理合同、谈判与评估，公正而专业的态度会带来理想的结果。", en: "A good time for contracts, negotiations and performance reviews. A fair, professional stance will lead you toward sound and lasting outcomes." },
        rev: { zh: "职场中可能存在不公，保留好记录，用事实而非情绪来争取自己的权益。", en: "Something unfair may be happening at work. Keep careful records, and advocate for yourself with facts rather than frustration." }
      },
      wealth: {
        up: { zh: "收支趋于平衡，适合理清账目、处理欠款，或签订财务方面的协议。", en: "Your finances are finding their balance. A good time to settle accounts, clear outstanding debts or finalise any pending agreements." },
        rev: { zh: "签约或借贷之前仔细阅读每一条条款，避免因疏忽承担不必要的代价。", en: "Read every term before signing or borrowing anything. A moment of carelessness now could cost you far more than it should." }
      }
    },
    advice: {
      up: { zh: "做一个你愿意为其后果负责的决定。", en: "Make one decision you are willing to fully own." },
      rev: { zh: "承认一件需要你负责的小事。", en: "Own up to one small thing that is yours." }
    },
    quote: { zh: "诚实，是最轻的行囊。", en: "Honesty is the lightest thing to carry." }
  },
  {
    id: 12, numeral: "XII",
    name: { zh: "倒吊人", en: "The Hanged Man" },
    astro: { zh: "海王星 · 水", en: "Neptune · Water" },
    keywords: {
      up: { zh: ["暂停", "换个角度", "臣服"], en: ["Pause", "New perspective", "Surrender"] },
      rev: { zh: ["停滞", "无谓牺牲", "拖延"], en: ["Stagnation", "Needless sacrifice", "Stalling"] }
    },
    up: {
      zh: "倒吊人头朝下悬在树上，脸上却是一种奇异的平静，头顶甚至泛着微光。这张牌邀请你暂停。也许你在一件事上用尽了力气，却毫无进展；那么不妨停下来，倒过来看看。等待并不总是浪费，有时它是理解的前提。就像堵车时终于完整听完一张专辑，换一个角度，原本的困局里可能正藏着新的出口。让这份静止教会你一些什么。",
      en: "The Hanged Man dangles upside down from a tree, yet his face is strangely calm, a faint glow around his head. This card is an invitation to pause. Perhaps you have been pushing on something with everything you have and getting nowhere. Then stop, and turn it upside down. Waiting is not always waste; sometimes it is how understanding arrives. Like finally listening to a whole album while stuck in traffic, a change of angle can reveal an exit hidden inside the very thing that trapped you. Let the stillness teach you something."
    },
    rev: {
      zh: "逆位的倒吊人，是一种悬而未决的疲惫。你可能已经等了太久，久到等待本身变成了习惯；也可能一直在为别人牺牲，却不确定这份牺牲是否有意义。暂停是为了看清，而不是为了躲藏。如果你已经看清了，就该解开绳子，落回地面。温和而直接地问问自己：我到底在等什么？这件事，值得我继续倒挂着吗？",
      en: "Reversed, the Hanged Man is the fatigue of something left hanging. You may have waited so long that waiting has become a habit, or kept sacrificing for others without knowing whether it means anything. A pause is meant for seeing clearly, not for hiding. If you have already seen what you needed to see, it is time to untie the rope and come back down to earth. Ask yourself, kindly but directly: what am I actually waiting for? Is this worth staying upside down for?"
    },
    theme: {
      love: {
        up: { zh: "关系进入观望期，不必急于推进，试着换位思考，会带来新的理解。", en: "Love is in a gentle holding pattern. There is no need to push; seeing things from the other person's side will bring a fresh kind of understanding." },
        rev: { zh: "别在一段看不到未来的关系里无限等待，你的付出同样值得被回应。", en: "Don't wait indefinitely in a relationship that offers no real future. Your devotion deserves a response, not just a polite holding pattern." }
      },
      career: {
        up: { zh: "项目暂时停滞，正好用来复盘和学习，转机往往出现在视角改变之后。", en: "If a project has stalled, use the lull to review and learn. Breakthroughs very often follow a shift in perspective rather than more effort." },
        rev: { zh: "拖延已经开始影响进度，是时候做出决定了，哪怕只是一个小小的行动。", en: "Delay is now costing you real progress. It is time to decide, even if the decision is only one small, concrete action today." }
      },
      wealth: {
        up: { zh: "此刻不宜做重大财务决定，暂缓观望，等待更清晰的信号出现。", en: "Not the moment for major financial moves. Hold steady, keep observing, and wait patiently for clearer signals before committing to anything." },
        rev: { zh: "犹豫不决可能让你错过合适的时机，给自己设定一个决策截止日。", en: "Endless indecision may cost you a good window. Give yourself a firm, written deadline by which you will decide." }
      }
    },
    advice: {
      up: { zh: "把一个难题倒过来，重新看一遍。", en: "Turn one problem upside down and look again." },
      rev: { zh: "为一件悬而未决的事定下期限。", en: "Set a deadline for one thing left hanging." }
    },
    quote: { zh: "倒过来看，世界也亮。", en: "Seen upside down, the world still shines." }
  },
  {
    id: 13, numeral: "XIII",
    name: { zh: "死神", en: "Death" },
    astro: { zh: "天蝎座 · 水", en: "Scorpio · Water" },
    keywords: {
      up: { zh: ["结束", "转化", "放下"], en: ["Endings", "Transformation", "Release"] },
      rev: { zh: ["抗拒改变", "停滞", "害怕失去"], en: ["Resisting change", "Stagnation", "Fear of loss"] }
    },
    up: {
      zh: "死神牌很少意味着字面上的死亡，它说的是结束与转化。骑士身后，太阳正在两座塔之间升起。也许是一份早已不适合你的工作，一段耗尽彼此的关系，或一个你不再相信的自我形象。放下它会痛，但也会留出空间。就像整理衣柜，把穿不下的衣服送走，才会看到自己真正喜欢什么。结束，是新故事的第一页。",
      en: "The Death card rarely means anything literal. It speaks of endings and transformation; behind the rider, a sun is rising between two towers. Perhaps it is a job you outgrew long ago, a relationship that has worn you both thin, or a version of yourself you no longer believe in. Letting go will hurt, and it will also make room. It is like clearing a wardrobe: once the clothes that no longer fit are gone, you finally see what you actually love to wear. An ending is the first page of something new."
    },
    rev: {
      zh: "逆位的死神，是一扇明知该关、却迟迟不肯关上的门。你可能察觉到某件事已经走到尽头，却因为害怕空白而紧紧抓着不放。这完全可以理解，熟悉的痛苦有时比未知更让人安心。但请温柔地问问自己：继续停留，代价是什么？你不必一次放下全部，可以从一个小小的告别开始。改变来临时，你会比想象中更能适应。",
      en: "Reversed, Death is a door you know should close but keep holding open. You may sense that something has reached its natural end and still cling to it, because the empty space afterward feels frightening. That is completely understandable; familiar pain can feel safer than the unknown. But ask yourself, gently, what it costs to stay. You do not have to let go of everything at once. Begin with one small goodbye. When change does arrive, you will likely adapt far better than you fear."
    },
    theme: {
      love: {
        up: { zh: "关系可能迎来深刻的转变，旧的相处模式结束，爱才能以新的形态延续。", en: "A deep shift is underway. Old patterns coming to an end can let love continue in a healthier, more honest and more grown-up form." },
        rev: { zh: "抓着已经结束的感情不放，只会不断消耗自己，允许悲伤，也允许告别。", en: "Holding onto something that is already over keeps draining you. Allow yourself the grief, and allow yourself the goodbye as well." }
      },
      career: {
        up: { zh: "一个阶段即将结束，转岗、离职或转型，都可能为你打开全新的局面。", en: "One chapter is closing. A role change, a departure or a deliberate pivot could open up an entirely new landscape for you." },
        rev: { zh: "对改变的恐惧让你停留在不再适合的位置，认真评估一下留下的真正代价。", en: "Fear of change may be keeping you somewhere that no longer fits. Weigh, honestly and on paper, the true cost of staying put." }
      },
      wealth: {
        up: { zh: "适合清理旧账、结束不必要的开支，为自己的财务结构带来一次更新。", en: "A good time to close old accounts and cut unnecessary costs, giving your whole financial structure a clean and welcome renewal." },
        rev: { zh: "不愿面对的财务问题不会自己消失，越早处理，损失反而越小。", en: "Money problems you avoid won't dissolve on their own. Dealing with them early keeps the losses smaller and the worry shorter." }
      }
    },
    advice: {
      up: { zh: "放下一件早已不再属于你的东西。", en: "Release one thing that no longer belongs to you." },
      rev: { zh: "从一个小小的告别开始。", en: "Begin with one small goodbye." }
    },
    quote: { zh: "结束，是另一种开始。", en: "Every ending is a door." }
  },
  {
    id: 14, numeral: "XIV",
    name: { zh: "节制", en: "Temperance" },
    astro: { zh: "射手座 · 火", en: "Sagittarius · Fire" },
    keywords: {
      up: { zh: ["平衡", "调和", "耐心"], en: ["Balance", "Blending", "Patience"] },
      rev: { zh: ["失衡", "过度", "急躁"], en: ["Imbalance", "Excess", "Impatience"] }
    },
    up: {
      zh: "节制天使一脚踏在水中，一脚立于岸上，把水在两只杯子间缓缓倒来倒去。这是一种调和的艺术：工作与休息，理性与感性，给予与接受。也许你最近一直在两个极端间摇摆，忙到崩溃，又躺到焦虑。这张牌请你找到中间那条路。像泡一杯好茶，水温和时间都刚刚好。平衡不是静止，而是一种持续而温柔的调整。",
      en: "The angel of Temperance stands with one foot in water and one on land, pouring liquid slowly between two cups. This is the art of blending: work and rest, reason and feeling, giving and receiving. Lately you may have been swinging between extremes, working until you crash, then resting until you feel guilty. This card asks you to find the middle road. Think of brewing good tea: the right temperature, the right minutes, nothing forced. Balance is not standing still. It is a continuous, gentle act of adjustment."
    },
    rev: {
      zh: "逆位的节制，像一杯被倒得太满、溢出来的水。你可能在某方面用力过猛：熬夜、暴食、过度工作，或在一段关系里投入了太多。也可能急于求成，没有耐心等待事情慢慢成形。不必责怪自己，失衡往往是在提醒你哪里缺了什么。今天从一件小事开始调回来：早点睡，少喝一杯，慢下来吃一顿饭。",
      en: "Reversed, Temperance is a cup poured too full, spilling over the edge. You may be overdoing something: late nights, overeating, overworking, or pouring too much of yourself into one relationship. Or you are in a rush, unwilling to wait for things to take shape in their own time. Try not to scold yourself. Imbalance is often a signal pointing to something that is missing. Begin recalibrating with one small thing today: an earlier night, one less drink, a meal eaten slowly. Small corrections add up."
    },
    theme: {
      love: {
        up: { zh: "关系和谐而稳定，彼此包容、彼此调整，感情会在平淡的日子里慢慢加深。", en: "Harmony and steadiness surround you. Mutual adjustment and patience will deepen your bond quietly, in the most ordinary of days." },
        rev: { zh: "关系中可能有一方付出或要求过多，试着找回让彼此都舒服的节奏。", en: "One of you may be giving, or asking, far too much. Look together for a rhythm that feels comfortable and fair for both of you." }
      },
      career: {
        up: { zh: "适合协调资源、推进跨部门合作，你的平衡能力是团队的润滑剂。", en: "Good for coordinating resources and cross-team work. Your ability to balance people and priorities keeps everything running more smoothly than anyone notices." },
        rev: { zh: "工作与生活已严重失衡，重新安排日程，给自己留出恢复的时间。", en: "Work and life are badly out of balance. Rearrange your schedule deliberately, and build in real time to rest and recover." }
      },
      wealth: {
        up: { zh: "收支趋于平衡，适合采用稳健而分散的理财方式，细水长流。", en: "Income and spending are in healthy balance. Steady, diversified habits will serve you well, quietly compounding over the months ahead." },
        rev: { zh: "留意过度消费与过度节省这两种极端，找到让你真正安心的中间值。", en: "Watch for both overspending and over-restricting. Somewhere between them is the middle point where you genuinely feel at ease." }
      }
    },
    advice: {
      up: { zh: "今天在忙与闲之间，找到刚好的节奏。", en: "Find the right rhythm between effort and rest today." },
      rev: { zh: "把一件做过头的事，减掉一点。", en: "Take one excess, and reduce it a little." }
    },
    quote: { zh: "刚刚好，便是圆满。", en: "Just enough is its own fullness." }
  },
  {
    id: 15, numeral: "XV",
    name: { zh: "恶魔", en: "The Devil" },
    astro: { zh: "摩羯座 · 土", en: "Capricorn · Earth" },
    keywords: {
      up: { zh: ["束缚", "欲望", "执念"], en: ["Bondage", "Desire", "Attachment"] },
      rev: { zh: ["挣脱", "觉察", "重获自由"], en: ["Release", "Awareness", "Reclaiming freedom"] }
    },
    up: {
      zh: "恶魔牌上，两个人被链条拴在台座上，但仔细看，链子松松地挂在脖子上，随时可以取下。这张牌说的是那些让你欲罢不能的东西：深夜停不下来的刷屏，明知不健康却放不下的关系，一种“没有它我就不行”的念头。它不是在审判你，而是在指给你看那条链子。看见，就是松开的第一步。你比自己以为的更自由。",
      en: "On the Devil card, two figures are chained to a pedestal, but look closely: the chains hang loosely around their necks and could be lifted off at any time. This card speaks of what you find hard to put down: the late-night scrolling that never ends, a relationship you know is not good for you, the quiet belief that you cannot manage without something. It is not here to judge you. It is pointing at the chain. Seeing it clearly is the first step to loosening it. You are freer than you think."
    },
    rev: {
      zh: "逆位的恶魔，常常是一个好消息：你开始意识到某种束缚，并想要挣脱它。也许你终于删掉了那个让你焦虑的应用，或在一段消耗你的关系里，第一次说出了“不”。这个过程不会一帆风顺，旧习惯可能还会回来敲门。没关系，每一次觉察都算数。对自己保持耐心，你正在一点一点，把属于自己的力量拿回来。",
      en: "Reversed, the Devil is often good news: you are beginning to notice a chain and wanting to take it off. Maybe you finally deleted the app that kept you anxious, or said no for the first time in a relationship that drains you. The process will not be smooth; old habits may come knocking again. That is all right. Every moment of awareness counts. Be patient with yourself. Piece by piece, you are taking your power back, and the weight you are setting down was never yours to carry forever."
    },
    theme: {
      love: {
        up: { zh: "留意关系中的依赖与控制，强烈的吸引，并不一定等于健康的爱。", en: "Notice any dependence or control in the relationship. Intense attraction, however thrilling, is not quite the same thing as healthy, sustaining love." },
        rev: { zh: "你正在走出一段不健康的模式，给自己一些时间，也给自由一个机会。", en: "You are stepping out of an unhealthy pattern. Give yourself time to adjust, and give your newfound freedom a real chance to settle in." }
      },
      career: {
        up: { zh: "你可能被薪水或压力困在不喜欢的岗位上，先看清真正束缚你的是什么。", en: "Money or pressure may be keeping you in a role you dislike. Before anything else, get clear on what is actually holding you there." },
        rev: { zh: "摆脱不合理工作模式的时机已到，设立边界，重新拿回主动权。", en: "The time has come to break free of an unreasonable work pattern. Set clear boundaries and steadily reclaim your sense of agency." }
      },
      wealth: {
        up: { zh: "警惕冲动消费、债务或投机心态，欲望需要被看见，而不是被放纵。", en: "Be alert to compulsive spending, mounting debt or speculative urges. Desire needs to be noticed and understood, not simply indulged." },
        rev: { zh: "适合制定还款计划、戒掉冲动消费，财务自由往往从一个小改变开始。", en: "A good moment to plan repayments and break impulse habits. Financial freedom usually starts with one small, unglamorous change." }
      }
    },
    advice: {
      up: { zh: "找出一个让你上瘾的小习惯，暂停一天。", en: "Pause one small compulsive habit for a single day." },
      rev: { zh: "为自己的每一次挣脱，轻轻鼓掌。", en: "Quietly applaud each chain you have loosened." }
    },
    quote: { zh: "看见锁链，即是松开。", en: "To see the chain is to loosen it." }
  },
  {
    id: 16, numeral: "XVI",
    name: { zh: "高塔", en: "The Tower" },
    astro: { zh: "火星 · 火", en: "Mars · Fire" },
    keywords: {
      up: { zh: ["突变", "觉醒", "打破幻象"], en: ["Upheaval", "Revelation", "Breaking illusions"] },
      rev: { zh: ["延迟的崩塌", "抗拒改变", "劫后重建"], en: ["Delayed collapse", "Resisting change", "Rebuilding"] }
    },
    up: {
      zh: "高塔被闪电击中，王冠跌落，人从窗口坠下。这是最让人紧张的一张牌，但它说的不是毁灭，而是真相。那些建在错误地基上的东西，迟早会倒。也许是一个你不愿承认的事实被突然揭开，或一个计划意外落空。这会让人震动，可废墟之上，视野也变得开阔。先照顾好自己，再慢慢看清：倒下的，或许本就不该留下。",
      en: "Lightning strikes the Tower; the crown topples and figures fall from the windows. It is the card people dread most, yet it speaks not of destruction but of truth. Anything built on the wrong foundation will come down eventually. Perhaps a fact you avoided has suddenly surfaced, or a plan collapsed without warning. It will shake you. But once the dust settles, the view is wider than before. Look after yourself first. Then, slowly, notice that what fell may never have been meant to stay. Clear ground is ground you can build on."
    },
    rev: {
      zh: "逆位的高塔，像一座已经出现裂缝、却仍被勉强撑着的建筑。你可能隐约知道某些东西需要改变，却一再推迟，宁愿忍受持续的不安。也可能你刚经历了一场震荡，正在废墟里慢慢起身。无论哪种，都请对自己温柔一些。主动做出的小改变，往往比被迫的大崩塌更容易承受。重建，可以从今天的一块砖开始。",
      en: "Reversed, the Tower is a building with visible cracks, still being propped up. You may sense that something needs to change and keep postponing it, choosing a constant low hum of unease. Or perhaps you have just been through an upheaval and are slowly standing up among the rubble. Either way, be gentle with yourself. A small change made by choice is usually easier to bear than a large collapse forced upon you. Rebuilding can begin with a single brick today. You do not have to finish the house this week."
    },
    theme: {
      love: {
        up: { zh: "关系中被压抑的问题可能突然浮出水面，坦然面对，才能看清真实的彼此。", en: "Long-buried issues may surface suddenly. Facing them openly, without blame, is how you finally get to see each other as you really are." },
        rev: { zh: "别再回避显而易见的裂痕，主动沟通，远比等待爆发更温和。", en: "Stop looking away from the obvious cracks. Talking about them now is far gentler than waiting for everything to break at once." }
      },
      career: {
        up: { zh: "可能面临突然的变动或计划被推翻，保持冷静，危机中往往藏着重组的机会。", en: "A sudden shift or a cancelled plan is possible. Stay calm; disruption often clears the space needed for a better, sturdier structure." },
        rev: { zh: "察觉到风险就提前准备，更新简历、储备技能，主动总比被动从容。", en: "If you sense risk, prepare early: update your CV and build new skills. Acting first is always calmer than being caught off guard." }
      },
      wealth: {
        up: { zh: "可能出现意外支出，平时预留的缓冲金，此刻最能派上用场。", en: "An unexpected expense may appear. This is precisely the moment an emergency cushion was built for, so let it do its job." },
        rev: { zh: "别忽视财务上的隐患，及早调整结构，避免小问题演变成大损失。", en: "Don't ignore the warning signs in your finances. Adjust early, so that a small leak doesn't slowly become a flood." }
      }
    },
    advice: {
      up: { zh: "面对一个你一直回避的事实。", en: "Face one truth you have been avoiding." },
      rev: { zh: "主动做一个小改变，别等它崩塌。", en: "Make one small change before it is forced." }
    },
    quote: { zh: "废墟之上，天空更广。", en: "Above the ruins, a wider sky." }
  },
  {
    id: 17, numeral: "XVII",
    name: { zh: "星星", en: "The Star" },
    astro: { zh: "水瓶座 · 风", en: "Aquarius · Air" },
    keywords: {
      up: { zh: ["希望", "疗愈", "灵感"], en: ["Hope", "Healing", "Inspiration"] },
      rev: { zh: ["失望", "失去信心", "疏离"], en: ["Discouragement", "Lost faith", "Disconnection"] }
    },
    up: {
      zh: "高塔之后，是星星。一位女子跪在水边，把水倒回池中，也倒向大地，头顶是八颗安静的星。这是一张疗愈的牌。也许你刚走过一段艰难的路，现在终于可以喘口气。希望不必很宏大，它可以是一个睡得很好的夜晚，一首让你想起自己的歌。慢慢来，把自己重新灌满。你所期待的，正在以它自己的速度靠近。",
      en: "After the Tower comes the Star. A woman kneels at the water's edge, pouring water back into the pool and onto the earth, eight quiet stars above her. This is a healing card. Perhaps you have just come through a hard stretch and can finally breathe. Hope does not have to be grand. It can be a full night's sleep, or a song that reminds you who you are. Take your time and let yourself refill. What you are longing for is moving toward you at its own pace. Keep a little light on for it."
    },
    rev: {
      zh: "逆位的星星，像被云层遮住的夜空。你可能感到有些泄气，曾经期待的事情没有到来，或者觉得自己的努力被忽视了。这种失望很真实，不必强颜欢笑。但星星并没有消失，只是暂时看不见。今天试着做一件很小的、能让自己感到被照顾的事：向一个让你安心的人说说话，或者重读一封旧信。重新联结，从一点点开始。",
      en: "Reversed, the Star is a night sky hidden behind cloud. You may feel deflated: something you hoped for did not arrive, or your efforts seem to have gone unnoticed. That disappointment is real, and you do not need to paste on a smile. But the stars have not disappeared; they are only out of sight for now. Today, try one small thing that makes you feel cared for. Talk to someone who feels safe, or reread an old letter. Reconnection begins with a single, modest thread."
    },
    theme: {
      love: {
        up: { zh: "感情中充满温柔与希望，适合敞开心扉，让真实的自己被对方看见。", en: "Tenderness and hope surround your love life. A good time to open up a little more and let your real, unpolished self be seen." },
        rev: { zh: "对爱情的失望让你关上了门，试着重新相信，从小小的善意开始。", en: "Disappointment may have quietly closed you off. Try trusting again, beginning with small kindnesses given and received." }
      },
      career: {
        up: { zh: "灵感充沛，适合构想长远的愿景，你的创意可能被欣赏和采纳。", en: "Inspiration is flowing freely. A good time to sketch out a long-term vision; your ideas may well be appreciated and adopted by others." },
        rev: { zh: "工作上感到迷茫与倦怠时，回想一下当初吸引你走上这条路的初心。", en: "Feeling lost or weary at work? Take a moment to recall what first drew you to this path, and what still quietly matters to you." }
      },
      wealth: {
        up: { zh: "财务状况正在逐步恢复，保持信心与耐心，长期目标正在靠近。", en: "Your finances are gradually recovering. Keep both faith and patience; your long-term goals are drawing steadily closer." },
        rev: { zh: "别因一时的挫折就放弃理财计划，调整预期，然后继续前进。", en: "Don't abandon your whole plan over one setback. Adjust your expectations a little, then keep moving forward at your own pace." }
      }
    },
    advice: {
      up: { zh: "今晚抬头看看天空，许一个愿望。", en: "Look up at the sky tonight and make a wish." },
      rev: { zh: "做一件让自己感到被照顾的小事。", en: "Do one small thing that makes you feel cared for." }
    },
    quote: { zh: "星光不问来路。", en: "Starlight never asks where you have been." }
  },
  {
    id: 18, numeral: "XVIII",
    name: { zh: "月亮", en: "The Moon" },
    astro: { zh: "双鱼座 · 水", en: "Pisces · Water" },
    keywords: {
      up: { zh: ["潜意识", "不确定", "梦境"], en: ["Subconscious", "Uncertainty", "Dreams"] },
      rev: { zh: ["迷雾散去", "释放恐惧", "真相浮现"], en: ["Clearing fog", "Releasing fear", "Truth surfacing"] }
    },
    up: {
      zh: "月亮之下，一条小路蜿蜒穿过两座塔，狗与狼对着月亮嚎叫，一只龙虾从水中爬出。这是一张关于模糊与不确定的牌。也许你最近有些焦虑，却说不清原因；或者做了很多奇怪的梦。月光会让影子变长，让恐惧显得更大。别急着下结论，也别全信脑中的想象。慢慢走，留意梦和直觉。在迷雾中，最可靠的是脚下这一步。",
      en: "Under the Moon, a narrow path winds between two towers; a dog and a wolf howl upward, and a crayfish crawls out of the water. This is a card of blur and uncertainty. Lately you may feel anxious without quite knowing why, or you have been having vivid, strange dreams. Moonlight lengthens shadows and makes fears look larger than they are. Don't rush to conclusions, and don't believe everything your imagination shows you. Walk slowly. Pay attention to dreams and instincts. In the fog, the most reliable thing is the next step."
    },
    rev: {
      zh: "逆位的月亮，意味着迷雾开始散去。那些让你不安的猜测，也许正被事实一点点澄清；一个困扰已久的问题，可能忽然有了答案。也可能，你终于愿意面对一种长久压在心底的恐惧。这个过程会有些不舒服，就像开灯时眼睛需要适应。但看清总比猜测好。给自己一点时间消化，你正在慢慢走出夜色。",
      en: "Reversed, the Moon means the fog is beginning to lift. The guesses that kept you uneasy may be slowly giving way to facts, and a question that has troubled you for a while might suddenly find its answer. Or perhaps you are finally willing to face a fear you have kept folded away for a long time. It can feel uncomfortable, like your eyes adjusting when someone switches on the light. Still, seeing is better than guessing. Give yourself time to take it in. You are walking out of the night."
    },
    theme: {
      love: {
        up: { zh: "关系中有些模糊不清，别被不安的想象牵着走，耐心等待更多信息。", en: "Things feel unclear between you right now. Don't let anxious imagination take the lead; wait patiently for more information to surface." },
        rev: { zh: "误会或隐情可能逐渐澄清，一次坦诚的对话，会让你们看见彼此真实的样子。", en: "Misunderstandings or hidden matters may come to light. One honest conversation will help you both see each other clearly again." }
      },
      career: {
        up: { zh: "职场信息不够透明，暂缓重大决定，警惕流言与不实的承诺。", en: "Information at work is murky. Hold off on major decisions for now, and be wary of rumours, vague hints and empty promises." },
        rev: { zh: "局势逐渐明朗，之前的困惑有了答案，可以开始规划下一步。", en: "The picture is getting clearer. Earlier confusion now has answers, so you can begin planning your next move with more confidence." }
      },
      wealth: {
        up: { zh: "对模糊不清的投资或交易保持谨慎，看不懂的东西，先别碰。", en: "Be careful with vague investments or deals. If you cannot explain it simply to a friend, don't put your money into it yet." },
        rev: { zh: "财务上的不确定正在消退，适合重新梳理计划，做出更清醒的选择。", en: "Financial uncertainty is receding. A good time to review your plans calmly and make clearer-headed choices for the months ahead." }
      }
    },
    advice: {
      up: { zh: "记下今晚的梦，或此刻的一丝不安。", en: "Write down tonight's dream, or today's faint unease." },
      rev: { zh: "别再猜测一件事，去确认它。", en: "Stop guessing about one thing; go and confirm it." }
    },
    quote: { zh: "月光之下，影子只是影子。", en: "Under moonlight, shadows are only shadows." }
  },
  {
    id: 19, numeral: "XIX",
    name: { zh: "太阳", en: "The Sun" },
    astro: { zh: "太阳 · 火", en: "Sun · Fire" },
    keywords: {
      up: { zh: ["喜悦", "坦然", "生命力"], en: ["Joy", "Openness", "Vitality"] },
      rev: { zh: ["暂时的阴霾", "过度乐观", "疲惫"], en: ["Passing clouds", "Overconfidence", "Burnout"] }
    },
    up: {
      zh: "太阳牌上，一个孩子骑着白马，身后是盛开的向日葵和一轮明亮的太阳。这是整副牌里最温暖的一张。它关于纯粹的喜悦，不需要理由的那种：阳光照在脸上，朋友讲了一个好笑的笑话，一件事终于做成。允许自己开心，不必担心“好事之后会有坏事”。穿上那件亮色的衣服吧。今天的你值得被看见，也值得发光。",
      en: "On the Sun card, a child rides a white horse beneath a blazing sun, sunflowers in full bloom behind them. It is the warmest card in the deck. It speaks of plain, uncomplicated joy, the kind that needs no reason: sunlight on your face, a friend's ridiculous joke, a project finally finished. Let yourself be happy without bracing for the bad news that supposedly follows good news. Wear the bright colour. Say yes to the picnic. Today you deserve to be seen, and you are allowed to shine without apologising for it."
    },
    rev: {
      zh: "逆位的太阳，并不是黑暗，只是阳光被一片云暂时挡住。你可能感到有些疲惫，提不起劲去享受原本喜欢的事；也可能对某件事过于乐观，忽略了一些细节。没关系，太阳还在。今天试着降低一点期待，去做一件简单而快乐的小事：晒晒太阳，吃一份喜欢的甜点。快乐不必盛大，它常常就藏在小地方。",
      en: "Reversed, the Sun is not darkness; it is sunlight briefly blocked by a passing cloud. You may feel tired, unable to enjoy the things you usually love, or a little too optimistic about something, skimming over the details. That is all right. The sun is still there. Today, try lowering the bar and doing one simple, pleasant thing: sit in the light for ten minutes, order the dessert you like. Joy does not have to be grand. It often hides in small places, waiting to be noticed."
    },
    theme: {
      love: {
        up: { zh: "感情温暖明朗，适合公开关系、一起出游，或真诚地说出你的爱意。", en: "Love feels warm and bright. A good time to go public, plan a trip together, or simply say out loud how much you care." },
        rev: { zh: "关系中有一点小小的阴霾，别太执着于完美，一起做点轻松的事就会好起来。", en: "A small cloud hangs over things. Let go of needing it to be perfect and do something light together; it will help more than talking." }
      },
      career: {
        up: { zh: "成就感强烈，努力被认可，适合展示成果、争取更多曝光。", en: "A strong sense of achievement. Your work is being recognised; a good time to share results openly and step a little further into view." },
        rev: { zh: "别因过度自信而忽略细节，也要留意，不要透支自己的热情。", en: "Don't let confidence skip over the details, and take care not to burn through your enthusiasm before the project is done." }
      },
      wealth: {
        up: { zh: "财务状况乐观，适合为自己或家人安排一次愉快而有意义的投入。", en: "Your finances look bright. A good moment for a joyful, meaningful investment in yourself or in the people you love." },
        rev: { zh: "好运并非无限，保持理性的预算，别让乐观冲昏头脑。", en: "Good fortune isn't limitless. Keep a sensible budget in place so that a sunny mood doesn't run away with your spending." }
      }
    },
    advice: {
      up: { zh: "今天在阳光下待十分钟。", en: "Spend ten minutes in the sunlight today." },
      rev: { zh: "做一件简单又快乐的小事。", en: "Do one simple thing that makes you happy." }
    },
    quote: { zh: "心有暖阳，处处晴天。", en: "Carry the sun, and every day is clear." }
  },
  {
    id: 20, numeral: "XX",
    name: { zh: "审判", en: "Judgement" },
    astro: { zh: "冥王星 · 火", en: "Pluto · Fire" },
    keywords: {
      up: { zh: ["觉醒", "召唤", "重生"], en: ["Awakening", "Calling", "Renewal"] },
      rev: { zh: ["自我批判", "犹豫", "忽视召唤"], en: ["Self-judgement", "Hesitation", "Ignoring the call"] }
    },
    up: {
      zh: "审判牌上，天使吹响号角，人们从棺木中站起，张开双臂迎向天空。这是一张关于觉醒与召唤的牌。也许你最近总想起某个旧梦，或心里有个声音一再提醒你：是时候了。回顾过去，不是为了自责，而是为了看清自己走了多远。原谅那个曾经尽力了的自己，然后回应那个召唤。你已经准备好，成为下一个版本的自己。",
      en: "On the Judgement card, an angel sounds a trumpet and people rise from their coffins, arms open to the sky. This is a card of awakening and calling. Lately an old dream may keep returning, or a quiet voice keeps telling you it is time. Looking back is not for blaming yourself; it is for seeing how far you have come. Forgive the person you used to be, the one who did their best with what they knew. Then answer the call. You are ready to become the next version of yourself."
    },
    rev: {
      zh: "逆位的审判，像一个听见了号角却捂住耳朵的人。你可能隐约感到需要改变，却被过去的失败或别人的评价困住，迟迟不敢回应。也可能你对自己太苛刻，一遍遍回放每一个错误。请记得，这里的审判不是惩罚，而是一次重新开始的机会。今天试着对自己说一句宽容的话，就像对朋友那样，然后向前迈一小步。",
      en: "Reversed, Judgement is someone who hears the trumpet and covers their ears. You may sense that change is needed but feel trapped by past failures or other people's opinions, too hesitant to answer. Or you may be far too harsh with yourself, replaying every mistake in slow motion. Remember that judgement here is not punishment; it is a chance to begin again. Today, say one forgiving sentence to yourself, the kind you would say to a friend. Then take one small step forward. That is enough for now."
    },
    theme: {
      love: {
        up: { zh: "可能与过去的人或事和解，也可能对现在的关系有全新的理解与承诺。", en: "Reconciliation with someone from the past is possible, or a fresh understanding and deeper commitment within the relationship you are in now." },
        rev: { zh: "别用过去的伤痛审判眼前的人，给彼此一个重新开始的机会。", en: "Don't judge the person in front of you by old wounds. Give each other a genuine chance to start again with clean hands." }
      },
      career: {
        up: { zh: "职业上的召唤正在出现，适合做出重要转型，回应内心真正的志向。", en: "A professional calling is emerging. A good time for a meaningful pivot, or to finally follow what you have always quietly wanted to do." },
        rev: { zh: "对失败的恐惧可能让你错过机会，复盘过去，但别被过去困住。", en: "Fear of failure may be costing you opportunities. Learn what you can from the past, but don't choose to live inside it." }
      },
      wealth: {
        up: { zh: "适合复盘自己的财务历史，总结经验，制定一份更成熟的长期计划。", en: "A good time to review your financial history honestly, take its lessons to heart, and draft a more mature long-term plan." },
        rev: { zh: "别因过去的财务失误过度自责，从现在开始调整，就已经足够。", en: "Don't keep punishing yourself over past money mistakes. Adjusting from today onward is genuinely enough to change the story." }
      }
    },
    advice: {
      up: { zh: "回应一个你心里反复出现的声音。", en: "Answer the voice that keeps returning to you." },
      rev: { zh: "对过去的自己，说一句原谅的话。", en: "Say one forgiving word to your past self." }
    },
    quote: { zh: "号角响起，便是归途。", en: "When the call sounds, you are already home." }
  },
  {
    id: 21, numeral: "XXI",
    name: { zh: "世界", en: "The World" },
    astro: { zh: "土星 · 土", en: "Saturn · Earth" },
    keywords: {
      up: { zh: ["完成", "圆满", "整合"], en: ["Completion", "Wholeness", "Integration"] },
      rev: { zh: ["未竟之事", "迟迟收尾", "缺少闭环"], en: ["Unfinished business", "Delayed closure", "Loose ends"] }
    },
    up: {
      zh: "世界牌上，一位舞者在月桂花环中轻盈旋转，四角的生灵安静守护。这是大阿卡纳的最后一张，象征一段旅程的圆满。也许你刚完成了一个重要的项目，搬进新家，或在某段经历之后终于找回了完整的自己。停下来，好好庆祝。回头看看愚者出发时的自己，你已经走了这么远。而终点之后，新的旅程也在等待。",
      en: "On the World card, a dancer turns lightly inside a laurel wreath while four creatures keep watch from the corners. It is the final card of the Major Arcana, the completion of a long journey. Perhaps you have just finished a major project, moved into a new home, or found your way back to feeling whole after a long chapter. Stop and celebrate properly. Look back at the Fool who set out with a light pack and no map: you have come so far. And beyond this ending, another road is already waiting."
    },
    rev: {
      zh: "逆位的世界，像一幅只差最后几笔的画。你可能离终点只有一步之遥，却因为疲惫、完美主义或对结束的不舍，迟迟没有收尾。也许是一封没寄出的邮件，一个做了九成的项目，一段没好好告别的关系。不必苛求完美，完成比完美更重要。今天就把最后一块拼图放上去，你会感到一种久违的、终于放下的轻松。",
      en: "Reversed, the World is a painting missing its final few strokes. You may be one step from the finish line yet unable to close, held back by fatigue, perfectionism or a quiet reluctance to let things end. It might be an unsent email, a project ninety percent done, a relationship that never got a proper goodbye. You do not need perfection here. Finished is better than flawless. Place the last piece of the puzzle, and notice the lightness that has been waiting for you on the other side."
    },
    theme: {
      love: {
        up: { zh: "感情进入圆满而稳定的阶段，适合许下长期承诺，或一起开启新的篇章。", en: "Love reaches a whole, settled place. A good time for long-term commitment, or for beginning a new chapter together with open eyes." },
        rev: { zh: "关系中还有未解开的心结，好好收尾，才能真正翻开新的一页。", en: "Something unresolved still lingers between you. Close it properly and kindly, and only then can you truly turn the page." }
      },
      career: {
        up: { zh: "项目圆满完成，努力得到回报，也可能迎来跨地域或更大的舞台。", en: "A project comes to a satisfying close and your effort is rewarded. A larger, perhaps even international, stage may now open up for you." },
        rev: { zh: "临近完成却迟迟未收尾，列出剩余事项，然后一件一件结束它们。", en: "You are so close, yet not quite finished. List exactly what remains, then close each item one by one without starting anything new." }
      },
      wealth: {
        up: { zh: "财务目标即将或已经达成，适合总结成果，为下一阶段设定新方向。", en: "A financial goal is within reach or already achieved. Review the results with satisfaction and set a clear direction for the next stage." },
        rev: { zh: "处理那些拖延已久的财务琐事，报销、账单、文件，闭环会带来安心。", en: "Tackle the lingering money chores, such as receipts, bills and paperwork. Closing those small loops brings a surprising peace of mind." }
      }
    },
    advice: {
      up: { zh: "为一件完成的事，好好庆祝。", en: "Celebrate one thing you have finished, properly." },
      rev: { zh: "把一件拖延的事，今天收尾。", en: "Finish one lingering task today." }
    },
    quote: { zh: "终点，亦是起点。", en: "Every ending circles back to a beginning." }
  }
];
