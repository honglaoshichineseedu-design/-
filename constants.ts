export interface PageData {
  pageNumber: number;
  storyText: string[];
  question: string;
  options: {
    A: string;
    B: string;
    C: string;
  };
  correctAnswer: 'A' | 'B' | 'C';
  feedback: {
    correct: string;
    incorrect: string;
  };
}

export const storyData: PageData[] = [
  {
    pageNumber: 1,
    storyText: ["森林里住着一只小兔子，名叫乐乐。", "最近，它常常叹气：“唉——烦恼真多啊！”", "它垂下耳朵，连最爱吃的胡萝卜也没胃口了。"],
    question: "第1页 📖 - 为什么乐乐叹气？",
    options: { A: "因为找不到朋友", B: "因为烦恼太多", C: "因为太饿了" },
    correctAnswer: 'B',
    feedback: {
      correct: "✅ 答对了！乐乐叹气是因为觉得自己烦恼多。",
      incorrect: "🤔 差一点哦！仔细读第一页，乐乐说“烦恼真多啊！”"
    }
  },
  {
    pageNumber: 2,
    storyText: ["每天上学、写作业、帮妈妈采菜，", "乐乐觉得自己很累。", "它嘟着嘴想：“为什么要做这么多事？", "爸爸妈妈好像比较轻松。”"],
    question: "第2页 🤔 - 乐乐觉得做这么多事，心情怎么样？",
    options: { A: "很开心", B: "很骄傲", C: "很累很烦" },
    correctAnswer: 'C',
    feedback: {
      correct: "✅ 回答正确！乐乐觉得要做的事情太多，感到很累很烦。",
      incorrect: "🤔 再想想看，书上说乐乐“觉得自己很累”还“嘟着嘴”哦。"
    }
  },
  {
    pageNumber: 3,
    storyText: ["晚上，它偷偷看到爸爸在修房子，", "妈妈在洗胡萝卜。", "他们的背影在月光下显得好辛苦。"],
    question: "第3页 🏠 - 晚上，乐乐偷偷看到了什么？",
    options: { A: "爸爸妈妈在看电视", B: "爸爸在修房子，妈妈在洗胡萝卜", C: "爸爸妈妈在准备惊喜派对" },
    correctAnswer: 'B',
    feedback: {
      correct: "✅ 你观察得真仔细！乐乐看到爸爸妈妈晚上还在辛苦地工作。",
      incorrect: "🤔 不对哦，书上写的很清楚，再读一遍第三页吧！"
    }
  },
  {
    pageNumber: 4,
    storyText: ["乐乐的心忽然一酸，", "它轻声说：“原来，爸爸妈妈比我更辛苦。”"],
    question: "第4页 ❤️ - 看到爸爸妈妈辛苦的样子，乐乐心里感觉怎么样？",
    options: { A: "很难过，心疼他们", B: "很生气，觉得他们不陪自己", C: "没感觉，只想睡觉" },
    correctAnswer: 'A',
    feedback: {
      correct: "✅ 完全正确！“心一酸”就是心疼、难过的感觉。你很能体会别人的感受！",
      incorrect: "🤔 想一想，“心一酸”是什么感觉呢？通常是难过或者感动的时候哦。"
    }
  },
  {
    pageNumber: 5,
    storyText: ["第二天，乐乐找来小松鼠、小鹿和小鸟。", "它说：“我想开一个感恩聚会，", "谢谢爸爸妈妈！”", "小伙伴们一起拍手说：“好主意！”"],
    question: "第5页 💡 - 乐乐第二天决定要做什么来谢谢爸爸妈妈？",
    options: { A: "帮他们做家务", B: "开一个感恩聚会", C: "给他们写一封信" },
    correctAnswer: 'B',
    feedback: {
      correct: "✅ 太棒了！乐乐想到了一个好主意，就是要开一个感恩聚会。",
      incorrect: "🤔 这个想法也不错，但故事里乐乐说的是什么呢？再看看第五页吧。"
    }
  },
  {
    pageNumber: 6,
    storyText: ["他们一起采花、摘果子、烤胡萝卜饼。", "一整天，森林里飘着香香的味道。"],
    question: "第6页 🥕 - 为了准备聚会，乐乐和朋友们做了什么？",
    options: { A: "唱歌跳舞", B: "打扫森林", C: "采花、摘果子、烤胡萝卜饼" },
    correctAnswer: 'C',
    feedback: {
      correct: "✅ 答对了！他们准备了好多好吃好玩的东西，真用心！",
      incorrect: "🤔 好像不是哦，森林里飘着“香香的味道”，你猜他们做了什么？"
    }
  },
  {
    pageNumber: 7,
    storyText: ["傍晚，爸爸妈妈回来了。", "他们看到摆满食物的小桌子，", "还有写着“谢谢”的卡片。"],
    question: "第7页 🎉 - 看到桌上的食物和卡片，你猜爸爸妈妈的心情是？",
    options: { A: "生气和不解", B: "惊讶和开心", C: "害怕和紧张" },
    correctAnswer: 'B',
    feedback: {
      correct: "✅ 你猜得真准！他们一定又惊讶又开心，觉得自己的孩子长大了。",
      incorrect: "🤔 如果你收到这样的惊喜，会是什么心情呢？爸爸妈妈也一样哦。"
    }
  },
  {
    pageNumber: 8,
    storyText: ["妈妈笑了，爸爸也笑了。", "乐乐害羞地说：“我长大了，要学会感恩。”"],
    question: "第8页 🙏 - 乐乐说要“学会感恩”，这是什么意思呢？",
    options: { A: "只要说“谢谢”就可以了", B: "知道别人对自己的好，并用行动去回报", C: "只要记住别人送的礼物" },
    correctAnswer: 'B',
    feedback: {
      correct: "✅ 回答得真好！感恩不止是口头说说，更要用行动来表达哦。",
      incorrect: "🤔 只说谢谢当然很好，但感恩是不是可以做得更多呢？"
    }
  },
  {
    pageNumber: 9,
    storyText: ["妈妈轻轻抱住它：“乐乐，你真懂事。”", "乐乐靠在妈妈怀里，心里暖暖的。"],
    question: "第9页 🥰 - 妈妈夸乐乐“真懂事”，你觉得“懂事”的孩子会怎么做？",
    options: { A: "只听自己的话", B: "能理解父母的辛苦，并关心他们", C: "每天都要礼物" },
    correctAnswer: 'B',
    feedback: {
      correct: "✅ 你说的很对！懂事的孩子能理解家人，也会关心家人，就像乐乐一样。",
      incorrect: "🤔 想一想，一个什么样的孩子会让爸爸妈妈觉得很欣慰、很省心呢？"
    }
  },
  {
    pageNumber: 10,
    storyText: ["那一刻，它明白了——", "关爱家人的感觉，比吃胡萝卜还甜。"],
    question: "第10页 🌟 - 在生活中，做什么事会让你觉得心里“暖暖的”，比吃零食还开心？",
    options: { A: "欺负同学", B: "玩一整天游戏", C: "帮助家人或朋友" },
    correctAnswer: 'C',
    feedback: {
      correct: "✅ 是的！当我们帮助和关爱别人的时候，心里会感到一种特别的快乐和温暖！",
      incorrect: "🤔 想一想，哪件事不仅让你自己快乐，也能让别人感到快乐呢？"
    }
  }
];