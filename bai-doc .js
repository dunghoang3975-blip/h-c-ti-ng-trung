// Dữ liệu bài đọc (Bài khóa) Giáo trình New HSK Course 1 & 2
// Phiên bản chỉ gồm Chữ Hán (nguyên khối) & Pinyin (nguyên khối), không kèm dịch tiếng Việt
// Dùng cho mục Lộ trình -> Phần 3: Bài đọc

const HSK1_READINGS = {
  "1": {
    "bai": 1,
    "zhTitle": "AI小语，你好！",
    "texts": [
      {
        "id": 1,
        "title": "课文 1",
        "type": "dialogue",
        "zhBlock": "王一飞：AI小语，你好！\n小语：王老师，你好！",
        "pyBlock": "Wáng Yīfēi: AI Xiǎoyǔ, nǐ hǎo!\nXiǎoyǔ: Wáng lǎoshī, nǐ hǎo!",
        "lines": [
          {
            "speaker": "王一飞",
            "speakerPy": "Wáng Yīfēi",
            "zh": "AI小语，你好！",
            "py": "AI Xiǎoyǔ, nǐ hǎo!"
          },
          {
            "speaker": "小语",
            "speakerPy": "Xiǎoyǔ",
            "zh": "王老师，你好！",
            "py": "Wáng lǎoshī, nǐ hǎo!"
          }
        ]
      },
      {
        "id": 2,
        "title": "课文 2",
        "type": "dialogue",
        "zhBlock": "王一飞：大家好！\n学生们：老师，您好！\n小语：你们好！\n学生们：你好，小语！",
        "pyBlock": "Wáng Yīfēi: Dàjiā hǎo!\nXuéshēngmen: Lǎoshī, nín hǎo!\nXiǎoyǔ: Nǐmen hǎo!\nXuéshēngmen: Nǐ hǎo, Xiǎoyǔ!",
        "lines": [
          {
            "speaker": "王一飞",
            "speakerPy": "Wáng Yīfēi",
            "zh": "大家好！",
            "py": "Dàjiā hǎo!"
          },
          {
            "speaker": "学生们",
            "speakerPy": "Xuéshēngmen",
            "zh": "老师，您好！",
            "py": "Lǎoshī, nín hǎo!"
          },
          {
            "speaker": "小语",
            "speakerPy": "Xiǎoyǔ",
            "zh": "你们好！",
            "py": "Nǐmen hǎo!"
          },
          {
            "speaker": "学生们",
            "speakerPy": "Xuéshēngmen",
            "zh": "你好，小语！",
            "py": "Nǐ hǎo, Xiǎoyǔ!"
          }
        ]
      },
      {
        "id": 3,
        "title": "课文 3",
        "type": "dialogue",
        "zhBlock": "学生们：谢谢！\n小语：不客气！\n王一飞：同学们，再见！\n学生们：老师，再见！",
        "pyBlock": "Xuéshēngmen: Xièxie!\nXiǎoyǔ: Bú kèqi!\nWáng Yīfēi: Tóngxuémen, zàijiàn!\nXuéshēngmen: Lǎoshī, zàijiàn!",
        "lines": [
          {
            "speaker": "学生们",
            "speakerPy": "Xuéshēngmen",
            "zh": "谢谢！",
            "py": "Xièxie!"
          },
          {
            "speaker": "小语",
            "speakerPy": "Xiǎoyǔ",
            "zh": "不客气！",
            "py": "Bú kèqi!"
          },
          {
            "speaker": "王一飞",
            "speakerPy": "Wáng Yīfēi",
            "zh": "同学们，再见！",
            "py": "Tóngxuémen, zàijiàn!"
          },
          {
            "speaker": "学生们",
            "speakerPy": "Xuéshēngmen",
            "zh": "老师，再见！",
            "py": "Lǎoshī, zàijiàn!"
          }
        ]
      }
    ]
  },
  "2": {
    "bai": 2,
    "zhTitle": "我叫李文",
    "texts": [
      {
        "id": 1,
        "title": "课文 1",
        "type": "dialogue",
        "zhBlock": "王一飞：请问，你叫什么名字？\n陈天中：我叫陈天中。",
        "pyBlock": "Wáng Yīfēi: Qǐngwèn, nǐ jiào shénme míngzi?\nChén Tiānzhōng: Wǒ jiào Chén Tiānzhōng.",
        "lines": [
          {
            "speaker": "王一飞",
            "speakerPy": "Wáng Yīfēi",
            "zh": "请问，你叫什么名字？",
            "py": "Qǐngwèn, nǐ jiào shénme míngzi?"
          },
          {
            "speaker": "陈天中",
            "speakerPy": "Chén Tiānzhōng",
            "zh": "我叫陈天中。",
            "py": "Wǒ jiào Chén Tiānzhōng."
          }
        ]
      },
      {
        "id": 2,
        "title": "课文 2",
        "type": "dialogue",
        "zhBlock": "陈天中：你好，安妮！\n白家月：你好，陈天中！我不是安妮，我是白家月。\n陈天中：对不起！\n白家月：没关系！",
        "pyBlock": "Chén Tiānzhōng: Nǐ hǎo, Ānnī!\nBái Jiāyuè: Nǐ hǎo, Chén Tiānzhōng! Wǒ bú shì Ānnī, wǒ shì Bái Jiāyuè.\nChén Tiānzhōng: Duìbuqǐ!\nBái Jiāyuè: Méi guānxi!",
        "lines": [
          {
            "speaker": "陈天中",
            "speakerPy": "Chén Tiānzhōng",
            "zh": "你好，安妮！",
            "py": "Nǐ hǎo, Ānnī!"
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "你好，陈天中！我不是安妮，我是白家月。",
            "py": "Nǐ hǎo, Chén Tiānzhōng! Wǒ bú shì Ānnī, wǒ shì Bái Jiāyuè."
          },
          {
            "speaker": "陈天中",
            "speakerPy": "Chén Tiānzhōng",
            "zh": "对不起！",
            "py": "Duìbuqǐ!"
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "没关系！",
            "py": "Méi guānxi!"
          }
        ]
      },
      {
        "id": 3,
        "title": "课文 3",
        "type": "dialogue",
        "zhBlock": "李文：你好！我叫李文。\n白家月：你好！我叫白家月。\n李文：很高兴认识你。\n白家月：认识你我也很高兴。",
        "pyBlock": "Lǐ Wén: Nǐ hǎo! Wǒ jiào Lǐ Wén.\nBái Jiāyuè: Nǐ hǎo! Wǒ jiào Bái Jiāyuè.\nLǐ Wén: Hěn gāoxìng rènshi nǐ.\nBái Jiāyuè: Rènshi nǐ wǒ yě hěn gāoxìng.",
        "lines": [
          {
            "speaker": "李文",
            "speakerPy": "Lǐ Wén",
            "zh": "你好！我叫李文。",
            "py": "Nǐ hǎo! Wǒ jiào Lǐ Wén."
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "你好！我叫白家月。",
            "py": "Nǐ hǎo! Wǒ jiào Bái Jiāyuè."
          },
          {
            "speaker": "李文",
            "speakerPy": "Lǐ Wén",
            "zh": "很高兴认识你。",
            "py": "Hěn gāoxìng rènshi nǐ."
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "认识你我也很高兴。",
            "py": "Rènshi nǐ wǒ yě hěn gāoxìng."
          }
        ]
      }
    ]
  },
  "3": {
    "bai": 3,
    "zhTitle": "我是中国人",
    "texts": [
      {
        "id": 1,
        "title": "课文 1",
        "type": "dialogue",
        "zhBlock": "李文：我是中国人。\n白家月：我是法国人。我的中文老师也是中国人。",
        "pyBlock": "Lǐ Wén: Wǒ shì Zhōngguó rén.\nBái Jiāyuè: Wǒ shì Fǎguó rén. Wǒ de Zhōngwén lǎoshī yě shì Zhōngguó rén.",
        "lines": [
          {
            "speaker": "李文",
            "speakerPy": "Lǐ Wén",
            "zh": "我是中国人。",
            "py": "Wǒ shì Zhōngguó rén."
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "我是法国人。我的中文老师也是中国人。",
            "py": "Wǒ shì Fǎguó rén. Wǒ de Zhōngwén lǎoshī yě shì Zhōngguó rén."
          }
        ]
      },
      {
        "id": 2,
        "title": "课文 2",
        "type": "dialogue",
        "zhBlock": "安妮：这是谁？\n陈天中：这是我女朋友。\n安妮：你女朋友是哪国人？\n陈天中：她也是泰国人。",
        "pyBlock": "Ānnī: Zhè shì shéi?\nChén Tiānzhōng: Zhè shì wǒ nǚpéngyou.\nĀnnī: Nǐ nǚpéngyou shì nǎ guó rén?\nChén Tiānzhōng: Tā yě shì Tàiguó rén.",
        "lines": [
          {
            "speaker": "安妮",
            "speakerPy": "Ānnī",
            "zh": "这是谁？",
            "py": "Zhè shì shéi?"
          },
          {
            "speaker": "陈天中",
            "speakerPy": "Chén Tiānzhōng",
            "zh": "这是我女朋友。",
            "py": "Zhè shì wǒ nǚpéngyou."
          },
          {
            "speaker": "安妮",
            "speakerPy": "Ānnī",
            "zh": "你女朋友是哪国人？",
            "py": "Nǐ nǚpéngyou shì nǎ guó rén?"
          },
          {
            "speaker": "陈天中",
            "speakerPy": "Chén Tiānzhōng",
            "zh": "她也是泰国人。",
            "py": "Tā yě shì Tàiguó rén."
          }
        ]
      },
      {
        "id": 3,
        "title": "课文 3",
        "type": "dialogue",
        "zhBlock": "王一雪：喂，一飞！\n王一飞：姐姐！\n王一雪：你工作还忙吗？\n王一飞：对，还很忙。你也很忙吗？\n王一雪：我不太忙。我们很想你。\n王一飞：我也想你们。",
        "pyBlock": "Wáng Yīxuě: Wèi, Yīfēi!\nWáng Yīfēi: Jiějie!\nWáng Yīxuě: Nǐ gōngzuò hái máng ma?\nWáng Yīfēi: Duì, hái hěn máng. Nǐ yě hěn máng ma?\nWáng Yīxuě: Wǒ bú tài máng. Wǒmen hěn xiǎng nǐ.\nWáng Yīfēi: Wǒ yě xiǎng nǐmen.",
        "lines": [
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "喂，一飞！",
            "py": "Wèi, Yīfēi!"
          },
          {
            "speaker": "王一飞",
            "speakerPy": "Wáng Yīfēi",
            "zh": "姐姐！",
            "py": "Jiějie!"
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "你工作还忙吗？",
            "py": "Nǐ gōngzuò hái máng ma?"
          },
          {
            "speaker": "王一飞",
            "speakerPy": "Wáng Yīfēi",
            "zh": "对，还很忙。你也很忙吗？",
            "py": "Duì, hái hěn máng. Nǐ yě hěn máng ma?"
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "我不太忙。我们很想你。",
            "py": "Wǒ bú tài máng. Wǒmen hěn xiǎng nǐ."
          },
          {
            "speaker": "王一飞",
            "speakerPy": "Wáng Yīfēi",
            "zh": "我也想你们。",
            "py": "Wǒ yě xiǎng nǐmen."
          }
        ]
      }
    ]
  },
  "4": {
    "bai": 4,
    "zhTitle": "我有两个孩子",
    "texts": [
      {
        "id": 1,
        "title": "课文 1",
        "type": "dialogue",
        "zhBlock": "刘明：一飞忙吗？\n王一雪：她很忙。\n刘明：她有多少个学生？\n王一雪：她有二十个学生。",
        "pyBlock": "Liú Míng: Yīfēi máng ma?\nWáng Yīxuě: Tā hěn máng.\nLiú Míng: Tā yǒu duōshao gè xuéshēng?\nWáng Yīxuě: Tā yǒu èrshí gè xuéshēng.",
        "lines": [
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "一飞忙吗？",
            "py": "Yīfēi máng ma?"
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "她很忙。",
            "py": "Tā hěn máng."
          },
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "她有多少个学生？",
            "py": "Tā yǒu duōshao gè xuéshēng?"
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "她有二十个学生。",
            "py": "Tā yǒu èrshí gè xuéshēng."
          }
        ]
      },
      {
        "id": 2,
        "title": "课文 2",
        "type": "dialogue",
        "zhBlock": "王一雪：我有两个哥哥，你呢？\n杨同乐：我没有哥哥。\n王一雪：你家有几口人？\n杨同乐：我家有四口人，爸爸、妈妈、妹妹和我。",
        "pyBlock": "Wáng Yīxuě: Wǒ yǒu liǎng gè gēge, nǐ ne?\nYáng Tónglè: Wǒ méiyǒu gēge.\nWáng Yīxuě: Nǐ jiā yǒu jǐ kǒu rén?\nYáng Tónglè: Wǒ jiā yǒu sì kǒu rén, bàba, māma, mèimei hé wǒ.",
        "lines": [
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "我有两个哥哥，你呢？",
            "py": "Wǒ yǒu liǎng gè gēge, nǐ ne?"
          },
          {
            "speaker": "杨同乐",
            "speakerPy": "Yáng Tónglè",
            "zh": "我没有哥哥。",
            "py": "Wǒ méiyǒu gēge."
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "你家有几口人？",
            "py": "Nǐ jiā yǒu jǐ kǒu rén?"
          },
          {
            "speaker": "杨同乐",
            "speakerPy": "Yáng Tónglè",
            "zh": "我家有四口人，爸爸、妈妈、妹妹和我。",
            "py": "Wǒ jiā yǒu sì kǒu rén, bàba, māma, mèimei hé wǒ."
          }
        ]
      },
      {
        "id": 3,
        "title": "课文 3",
        "type": "dialogue",
        "zhBlock": "杨同乐：这是您儿子吗？\n王一雪：是的。我有两个孩子，一个儿子，一个女儿。\n杨同乐：您儿子几岁？\n王一雪：他今年五岁。\n杨同乐：您女儿多大？\n王一雪：她今年十二。",
        "pyBlock": "Yáng Tónglè: Zhè shì nín érzi ma?\nWáng Yīxuě: Shì de. Wǒ yǒu liǎng gè háizi, yí gè érzi, yí gè nǚ'ér.\nYáng Tónglè: Nín érzi jǐ suì?\nWáng Yīxuě: Tā jīnnián wǔ suì.\nYáng Tónglè: Nín nǚ'ér duō dà?\nWáng Yīxuě: Tā jīnnián shí'èr.",
        "lines": [
          {
            "speaker": "杨同乐",
            "speakerPy": "Yáng Tónglè",
            "zh": "这是您儿子吗？",
            "py": "Zhè shì nín érzi ma?"
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "是的。我有两个孩子，一个儿子，一个女儿。",
            "py": "Shì de. Wǒ yǒu liǎng gè háizi, yí gè érzi, yí gè nǚ'ér."
          },
          {
            "speaker": "杨同乐",
            "speakerPy": "Yáng Tónglè",
            "zh": "您儿子几岁？",
            "py": "Nín érzi jǐ suì?"
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "他今年五岁。",
            "py": "Tā jīnnián wǔ suì."
          },
          {
            "speaker": "杨同乐",
            "speakerPy": "Yáng Tónglè",
            "zh": "您女儿多大？",
            "py": "Nín nǚ'ér duō dà?"
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "她今年十二。",
            "py": "Tā jīnnián shí'èr."
          }
        ]
      }
    ]
  },
  "5": {
    "bai": 5,
    "zhTitle": "今天我休息",
    "texts": [
      {
        "id": 1,
        "title": "课文 1",
        "type": "dialogue",
        "zhBlock": "王一雪：今天几号？\n刘明：今天9月8号。\n王一雪：星期几？\n刘明：星期日。今天我休息。",
        "pyBlock": "Wáng Yīxuě: Jīntiān jǐ hào?\nLiú Míng: Jīntiān jiǔ yuè bā hào.\nWáng Yīxuě: Xīngqī jǐ?\nLiú Míng: Xīngqīrì. Jīntiān wǒ xiūxi.",
        "lines": [
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "今天几号？",
            "py": "Jīntiān jǐ hào?"
          },
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "今天9月8号。",
            "py": "Jīntiān jiǔ yuè bā hào."
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "星期几？",
            "py": "Xīngqī jǐ?"
          },
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "星期日。今天我休息。",
            "py": "Xīngqīrì. Jīntiān wǒ xiūxi."
          }
        ]
      },
      {
        "id": 2,
        "title": "课文 2",
        "type": "dialogue",
        "zhBlock": "王一雪：你会做饭吗？\n杨同乐：我会做。\n王一雪：你会做什么？\n杨同乐：我会做面条儿、饺子，也会做一些菜。星期天我也做饭。",
        "pyBlock": "Wáng Yīxuě: Nǐ huì zuò fàn ma?\nYáng Tónglè: Wǒ huì zuò.\nWáng Yīxuě: Nǐ huì zuò shénme?\nYáng Tónglè: Wǒ huì zuò miàntiáor, jiǎozi, yě huì zuò yìxiē cài. Xīngqītiān wǒ yě zuò fàn.",
        "lines": [
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "你会做饭吗？",
            "py": "Nǐ huì zuò fàn ma?"
          },
          {
            "speaker": "杨同乐",
            "speakerPy": "Yáng Tónglè",
            "zh": "我会做。",
            "py": "Wǒ huì zuò."
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "你会做什么？",
            "py": "Nǐ huì zuò shénme?"
          },
          {
            "speaker": "杨同乐",
            "speakerPy": "Yáng Tónglè",
            "zh": "我会做面条儿、饺子，也会做一些菜。星期天我也做饭。",
            "py": "Wǒ huì zuò miàntiáor, jiǎozi, yě huì zuò yìxiē cài. Xīngqītiān wǒ yě zuò fàn."
          }
        ]
      },
      {
        "id": 3,
        "title": "课文 3",
        "type": "dialogue",
        "zhBlock": "王一雪：同乐，下班吗？\n杨同乐：下班。\n王一雪：这是你的新电脑吗？\n杨同乐：是的，是我的新电脑。\n王一雪：真好看！\n杨同乐：我也很喜欢它。",
        "pyBlock": "Wáng Yīxuě: Tónglè, xiàbān ma?\nYáng Tónglè: Xiàbān.\nWáng Yīxuě: Zhè shì nǐ de xīn diànnǎo ma?\nYáng Tónglè: Shì de, shì wǒ de xīn diànnǎo.\nWáng Yīxuě: Zhēn hǎokàn!\nYáng Tónglè: Wǒ yě hěn xǐhuan tā.",
        "lines": [
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "同乐，下班吗？",
            "py": "Tónglè, xiàbān ma?"
          },
          {
            "speaker": "杨同乐",
            "speakerPy": "Yáng Tónglè",
            "zh": "下班。",
            "py": "Xiàbān."
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "这是你的新电脑吗？",
            "py": "Zhè shì nǐ de xīn diànnǎo ma?"
          },
          {
            "speaker": "杨同乐",
            "speakerPy": "Yáng Tónglè",
            "zh": "是的，是我的新电脑。",
            "py": "Shì de, shì wǒ de xīn diànnǎo."
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "真好看！",
            "py": "Zhēn hǎokàn!"
          },
          {
            "speaker": "杨同乐",
            "speakerPy": "Yáng Tónglè",
            "zh": "我也很喜欢它。",
            "py": "Wǒ yě hěn xǐhuan tā."
          }
        ]
      }
    ]
  },
  "6": {
    "bai": 6,
    "zhTitle": "你的手机号是多少？",
    "texts": [
      {
        "id": 1,
        "title": "课文 1",
        "type": "dialogue",
        "zhBlock": "李文：家月，你的手机号是多少？\n白家月：我的手机号是 +33 601493190。\n李文：我的手机号是 +86 13552721160。\n白家月：好的。",
        "pyBlock": "Lǐ Wén: Jiāyuè, nǐ de shǒujīhào shì duōshao?\nBái Jiāyuè: Wǒ de shǒujīhào shì sān sān liù líng yāo sì jiǔ sān yāo jiǔ líng.\nLǐ Wén: Wǒ de shǒujīhào shì bā liù yāo sān wǔ wǔ èr qī èr yāo yāo liù líng.\nBái Jiāyuè: Hǎo de.",
        "lines": [
          {
            "speaker": "李文",
            "speakerPy": "Lǐ Wén",
            "zh": "家月，你的手机号是多少？",
            "py": "Jiāyuè, nǐ de shǒujīhào shì duōshao?"
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "我的手机号是 +33 601493190。",
            "py": "Wǒ de shǒujīhào shì sān sān liù líng yāo sì jiǔ sān yāo jiǔ líng."
          },
          {
            "speaker": "李文",
            "speakerPy": "Lǐ Wén",
            "zh": "我的手机号是 +86 13552721160。",
            "py": "Wǒ de shǒujīhào shì bā liù yāo sān wǔ wǔ èr qī èr yāo yāo liù líng."
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "好的。",
            "py": "Hǎo de."
          }
        ]
      },
      {
        "id": 2,
        "title": "课文 2",
        "type": "dialogue",
        "zhBlock": "陈天中：家月，明天你去哪儿？\n白家月：我想去超市买东西。\n陈天中：你去超市买什么？\n白家月：我想买些牛奶。",
        "pyBlock": "Chén Tiānzhōng: Jiāyuè, míngtiān nǐ qù nǎr?\nBái Jiāyuè: Wǒ xiǎng qù chāoshì mǎi dōngxi.\nChén Tiānzhōng: Nǐ qù chāoshì mǎi shénme?\nBái Jiāyuè: Wǒ xiǎng mǎi xiē niúnǎi.",
        "lines": [
          {
            "speaker": "陈天中",
            "speakerPy": "Chén Tiānzhōng",
            "zh": "家月，明天你去哪儿？",
            "py": "Jiāyuè, míngtiān nǐ qù nǎr?"
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "我想去超市买东西。",
            "py": "Wǒ xiǎng qù chāoshì mǎi dōngxi."
          },
          {
            "speaker": "陈天中",
            "speakerPy": "Chén Tiānzhōng",
            "zh": "你去超市买什么？",
            "py": "Nǐ qù chāoshì mǎi shénme?"
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "我想买些牛奶。",
            "py": "Wǒ xiǎng mǎi xiē niúnǎi."
          }
        ]
      },
      {
        "id": 3,
        "title": "课文 3",
        "type": "dialogue",
        "zhBlock": "王一雪：星期天我们去哪儿吃晚饭？\n刘明：我还想去西安饭店。\n刘小雪：那边的包子非常好吃，我想吃包子。\n刘小明：妈妈，我想吃米饭，不想吃包子。\n王一雪：好的。我们怎么去？\n刘明：坐出租车去。",
        "pyBlock": "Wáng Yīxuě: Xīngqītiān wǒmen qù nǎr chī wǎnfàn?\nLiú Míng: Wǒ hái xiǎng qù Xī'ān Fàndiàn.\nLiú Xiǎoxuě: Nàbiān de bāozi fēicháng hǎochī, wǒ xiǎng chī bāozi.\nLiú Xiǎomíng: Māma, wǒ xiǎng chī mǐfàn, bù xiǎng chī bāozi.\nWáng Yīxuě: Hǎo de. Wǒmen zěnme qù?\nLiú Míng: Zuò chūzūchē qù.",
        "lines": [
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "星期天我们去哪儿吃晚饭？",
            "py": "Xīngqītiān wǒmen qù nǎr chī wǎnfàn?"
          },
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "我还想去西安饭店。",
            "py": "Wǒ hái xiǎng qù Xī'ān Fàndiàn."
          },
          {
            "speaker": "刘小雪",
            "speakerPy": "Liú Xiǎoxuě",
            "zh": "那边的包子非常好吃，我想吃包子。",
            "py": "Nàbiān de bāozi fēicháng hǎochī, wǒ xiǎng chī bāozi."
          },
          {
            "speaker": "刘小明",
            "speakerPy": "Liú Xiǎomíng",
            "zh": "妈妈，我想吃米饭，不想吃包子。",
            "py": "Māma, wǒ xiǎng chī mǐfàn, bù xiǎng chī bāozi."
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "好的。我们怎么去？",
            "py": "Hǎo de. Wǒmen zěnme qù?"
          },
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "坐出租车去。",
            "py": "Zuò chūzūchē qù."
          }
        ]
      }
    ]
  },
  "7": {
    "bai": 7,
    "zhTitle": "我晚上六点半下班",
    "texts": [
      {
        "id": 1,
        "title": "课文 1",
        "type": "dialogue",
        "zhBlock": "白家月：现在几点？\n安妮：早上八点四十。\n白家月：我上午十点十分有课。\n安妮：好的，我们下午两点见吧。",
        "pyBlock": "Bái Jiāyuè: Xiànzài jǐ diǎn?\nĀnnī: Zǎoshang bā diǎn sìshí.\nBái Jiāyuè: Wǒ shàngwǔ shí diǎn shí fēn yǒu kè.\nĀnnī: Hǎo de, wǒmen xiàwǔ liǎng diǎn jiàn ba.",
        "lines": [
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "现在几点？",
            "py": "Xiànzài jǐ diǎn?"
          },
          {
            "speaker": "安妮",
            "speakerPy": "Ānnī",
            "zh": "早上八点四十。",
            "py": "Zǎoshang bā diǎn sìshí."
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "我上午十点十分有课。",
            "py": "Wǒ shàngwǔ shí diǎn shí fēn yǒu kè."
          },
          {
            "speaker": "安妮",
            "speakerPy": "Ānnī",
            "zh": "好的，我们下午两点见吧。",
            "py": "Hǎo de, wǒmen xiàwǔ liǎng diǎn jiàn ba."
          }
        ]
      },
      {
        "id": 2,
        "title": "课文 2",
        "type": "dialogue",
        "zhBlock": "李文：下午我想去电影院看电影，你去吗？\n白家月：我不想去，下午还有事。\n李文：好的。明天呢？\n白家月：我明天下午两点还上课呢，四点半下课。",
        "pyBlock": "Lǐ Wén: Xiàwǔ wǒ xiǎng qù diànyǐngyuàn kàn diànyǐng, nǐ qù ma?\nBái Jiāyuè: Wǒ bù xiǎng qù, xiàwǔ hái yǒu shì.\nLǐ Wén: Hǎo de. Míngtiān ne?\nBái Jiāyuè: Wǒ míngtiān xiàwǔ liǎng diǎn hái shàngkè ne, sì diǎn bàn xiàkè.",
        "lines": [
          {
            "speaker": "李文",
            "speakerPy": "Lǐ Wén",
            "zh": "下午我想去电影院看电影，你去吗？",
            "py": "Xiàwǔ wǒ xiǎng qù diànyǐngyuàn kàn diànyǐng, nǐ qù ma?"
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "我不想去，下午还有事。",
            "py": "Wǒ bù xiǎng qù, xiàwǔ hái yǒu shì."
          },
          {
            "speaker": "李文",
            "speakerPy": "Lǐ Wén",
            "zh": "好的。明天呢？",
            "py": "Hǎo de. Míngtiān ne?"
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "我明天下午两点还上课呢，四点半下课。",
            "py": "Wǒ míngtiān xiàwǔ liǎng diǎn hái shàngkè ne, sì diǎn bàn xiàkè."
          }
        ]
      },
      {
        "id": 3,
        "title": "课文 3",
        "type": "dialogue",
        "zhBlock": "王一雪：喂，你在哪儿呢？\n刘明：我在家里呢。\n王一雪：我晚上六点半下班。\n刘明：我八点去医院上班。\n王一雪：好的，你去店里买些菜吧。\n刘明：好，我十分钟后去。",
        "pyBlock": "Wáng Yīxuě: Wèi, nǐ zài nǎr ne?\nLiú Míng: Wǒ zài jiā li ne.\nWáng Yīxuě: Wǒ wǎnshang liù diǎn bàn xiàbān.\nLiú Míng: Wǒ bā diǎn qù yīyuàn shàngbān.\nWáng Yīxuě: Hǎo de, nǐ qù diàn li mǎi xiē cài ba.\nLiú Míng: Hǎo, wǒ shí fēnzhōng hòu qù.",
        "lines": [
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "喂，你在哪儿呢？",
            "py": "Wèi, nǐ zài nǎr ne?"
          },
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "我在家里呢。",
            "py": "Wǒ zài jiā li ne."
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "我晚上六点半下班。",
            "py": "Wǒ wǎnshang liù diǎn bàn xiàbān."
          },
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "我八点去医院上班。",
            "py": "Wǒ bā diǎn qù yīyuàn shàngbān."
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "好的，你去店里买些菜吧。",
            "py": "Hǎo de, nǐ qù diàn li mǎi xiē cài ba."
          },
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "好，我十分钟后去。",
            "py": "Hǎo, wǒ shí fēnzhōng hòu qù."
          }
        ]
      }
    ]
  },
  "8": {
    "bai": 8,
    "zhTitle": "我爸爸也在医院工作",
    "texts": [
      {
        "id": 1,
        "title": "课文 1",
        "type": "dialogue",
        "zhBlock": "白家月：房间外有一只小猫。\n陈天中：我没看见，它在哪儿呢？\n白家月：它在桌子下呢。\n陈天中：这只小猫真漂亮！",
        "pyBlock": "Bái Jiāyuè: Fángjiān wài yǒu yì zhī xiǎo māo.\nChén Tiānzhōng: Wǒ méi kànjiàn, tā zài nǎr ne?\nBái Jiāyuè: Tā zài zhuōzi xià ne.\nChén Tiānzhōng: Zhè zhī xiǎo māo zhēn piàoliang!",
        "lines": [
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "房间外有一只小猫。",
            "py": "Fángjiān wài yǒu yì zhī xiǎo māo."
          },
          {
            "speaker": "陈天中",
            "speakerPy": "Chén Tiānzhōng",
            "zh": "我没看见，它在哪儿呢？",
            "py": "Wǒ méi kànjiàn, tā zài nǎr ne?"
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "它在桌子下呢。",
            "py": "Tā zài zhuōzi xià ne."
          },
          {
            "speaker": "陈天中",
            "speakerPy": "Chén Tiānzhōng",
            "zh": "这只小猫真漂亮！",
            "py": "Zhè zhī xiǎo māo zhēn piàoliang!"
          }
        ]
      },
      {
        "id": 2,
        "title": "课文 2",
        "type": "dialogue",
        "zhBlock": "白家月：我们在哪儿见呢？\n李文：在学校书店前见吧。\n白家月：好的。下午两点你能到吗？\n李文：我能到。我在学校吃午饭。",
        "pyBlock": "Bái Jiāyuè: Wǒmen zài nǎr jiàn ne?\nLǐ Wén: Zài xuéxiào shūdiàn qián jiàn ba.\nBái Jiāyuè: Hǎo de. Xiàwǔ liǎng diǎn nǐ néng dào ma?\nLǐ Wén: Wǒ néng dào. Wǒ zài xuéxiào chī wǔfàn.",
        "lines": [
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "我们在哪儿见呢？",
            "py": "Wǒmen zài nǎr jiàn ne?"
          },
          {
            "speaker": "李文",
            "speakerPy": "Lǐ Wén",
            "zh": "在学校书店前见吧。",
            "py": "Zài xuéxiào shūdiàn qián jiàn ba."
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "好的。下午两点你能到吗？",
            "py": "Hǎo de. Xiàwǔ liǎng diǎn nǐ néng dào ma?"
          },
          {
            "speaker": "李文",
            "speakerPy": "Lǐ Wén",
            "zh": "我能到。我在学校吃午饭。",
            "py": "Wǒ néng dào. Wǒ zài xuéxiào chī wǔfàn."
          }
        ]
      },
      {
        "id": 3,
        "title": "课文 3",
        "type": "dialogue",
        "zhBlock": "刘明：小胡，还没吃饭呢？\n胡医生：没吃呢。\n刘明：大医院病人多，医生非常忙。\n胡医生：是的。我爸爸也在医院工作，他也非常忙。\n刘明：你家有两个医生？\n胡医生：对。",
        "pyBlock": "Liú Míng: Xiǎo Hú, hái méi chī fàn ne?\nHú yīshēng: Méi chī ne.\nLiú Míng: Dà yīyuàn bìngrén duō, yīshēng fēicháng máng.\nHú yīshēng: Shì de. Wǒ bàba yě zài yīyuàn gōngzuò, tā yě fēicháng máng.\nLiú Míng: Nǐ jiā yǒu liǎng gè yīshēng?\nHú yīshēng: Duì.",
        "lines": [
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "小胡，还没吃饭呢？",
            "py": "Xiǎo Hú, hái méi chī fàn ne?"
          },
          {
            "speaker": "胡医生",
            "speakerPy": "Hú yīshēng",
            "zh": "没吃呢。",
            "py": "Méi chī ne."
          },
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "大医院病人多，医生非常忙。",
            "py": "Dà yīyuàn bìngrén duō, yīshēng fēicháng máng."
          },
          {
            "speaker": "胡医生",
            "speakerPy": "Hú yīshēng",
            "zh": "是的。我爸爸也在医院工作，他也非常忙。",
            "py": "Shì de. Wǒ bàba yě zài yīyuàn gōngzuò, tā yě fēicháng máng."
          },
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "你家有两个医生？",
            "py": "Nǐ jiā yǒu liǎng gè yīshēng?"
          },
          {
            "speaker": "胡医生",
            "speakerPy": "Hú yīshēng",
            "zh": "对。",
            "py": "Duì."
          }
        ]
      }
    ]
  },
  "9": {
    "bai": 9,
    "zhTitle": "我明天上午在学校学习",
    "texts": [
      {
        "id": 1,
        "title": "课文 1",
        "type": "dialogue",
        "zhBlock": "李文：学校前边有一家电影院。\n白家月：对。我们晚上去那个电影院看电影吧。\n李文：好！我们七点在电影院外边见，好吗？\n白家月：好的，晚上七点见！",
        "pyBlock": "Lǐ Wén: Xuéxiào qiánbian yǒu yì jiā diànyǐngyuàn.\nBái Jiāyuè: Duì. Wǒmen wǎnshang qù nàge diànyǐngyuàn kàn diànyǐng ba.\nLǐ Wén: Hǎo! Wǒmen qī diǎn zài diànyǐngyuàn wàibian jiàn, hǎo ma?\nBái Jiāyuè: Hǎo de, wǎnshang qī diǎn jiàn!",
        "lines": [
          {
            "speaker": "李文",
            "speakerPy": "Lǐ Wén",
            "zh": "学校前边有一家电影院。",
            "py": "Xuéxiào qiánbian yǒu yì jiā diànyǐngyuàn."
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "对。我们晚上去那个电影院看电影吧。",
            "py": "Duì. Wǒmen wǎnshang qù nàge diànyǐngyuàn kàn diànyǐng ba."
          },
          {
            "speaker": "李文",
            "speakerPy": "Lǐ Wén",
            "zh": "好！我们七点在电影院外边见，好吗？",
            "py": "Hǎo! Wǒmen qī diǎn zài diànyǐngyuàn wàibian jiàn, hǎo ma?"
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "好的，晚上七点见！",
            "py": "Hǎo de, wǎnshang qī diǎn jiàn!"
          }
        ]
      },
      {
        "id": 2,
        "title": "课文 2",
        "type": "dialogue",
        "zhBlock": "白家月：椅子上有一本中文书，那是谁的书？\n陈天中：是我的书，谢谢。这是我的第二本中文书。\n白家月：不客气。你明天上午在哪儿？\n陈天中：我明天上午在学校学习。",
        "pyBlock": "Bái Jiāyuè: Yǐzi shang yǒu yì běn Zhōngwén shū, nà shì shéi de shū?\nChén Tiānzhōng: Shì wǒ de shū, xièxie. Zhè shì wǒ de dì-èr běn Zhōngwén shū.\nBái Jiāyuè: Bú kèqi. Nǐ míngtiān shàngwǔ zài nǎr?\nChén Tiānzhōng: Wǒ míngtiān shàngwǔ zài xuéxiào xuéxí.",
        "lines": [
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "椅子上有一本中文书，那是谁的书？",
            "py": "Yǐzi shang yǒu yì běn Zhōngwén shū, nà shì shéi de shū?"
          },
          {
            "speaker": "陈天中",
            "speakerPy": "Chén Tiānzhōng",
            "zh": "是我的书，谢谢。这是我的第二本中文书。",
            "py": "Shì wǒ de shū, xièxie. Zhè shì wǒ de dì-èr běn Zhōngwén shū."
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "不客气。你明天上午在哪儿？",
            "py": "Bú kèqi. Nǐ míngtiān shàngwǔ zài nǎr?"
          },
          {
            "speaker": "陈天中",
            "speakerPy": "Chén Tiānzhōng",
            "zh": "我明天上午在学校学习。",
            "py": "Wǒ míngtiān shàngwǔ zài xuéxiào xuéxí."
          }
        ]
      },
      {
        "id": 3,
        "title": "课文 3",
        "type": "dialogue",
        "zhBlock": "王一雪：明天星期六，你做什么？\n杨同乐：我白天在家里读书，晚上和朋友们去外边唱歌。\n王一雪：你唱歌很好听。\n杨同乐：谢谢！您星期六做什么？\n王一雪：我在家里做饭、看电视，和孩子们、小狗玩。\n杨同乐：我也有一只小狗。",
        "pyBlock": "Wáng Yīxuě: Míngtiān Xīngqīliù, nǐ zuò shénme?\nYáng Tónglè: Wǒ báitiān zài jiā li dúshū, wǎnshang hé péngyoumen qù wàibian chàng gē.\nWáng Yīxuě: Nǐ chàng gē hěn hǎotīng.\nYáng Tónglè: Xièxie! Nín Xīngqīliù zuò shénme?\nWáng Yīxuě: Wǒ zài jiā li zuò fàn, kàn diànshì, hé háizimen, xiǎo gǒu wán.\nYáng Tónglè: Wǒ yě yǒu yì zhī xiǎo gǒu.",
        "lines": [
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "明天星期六，你做什么？",
            "py": "Míngtiān Xīngqīliù, nǐ zuò shénme?"
          },
          {
            "speaker": "杨同乐",
            "speakerPy": "Yáng Tónglè",
            "zh": "我白天在家里读书，晚上和朋友们去外边唱歌。",
            "py": "Wǒ báitiān zài jiā li dúshū, wǎnshang hé péngyoumen qù wàibian chàng gē."
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "你唱歌很好听。",
            "py": "Nǐ chàng gē hěn hǎotīng."
          },
          {
            "speaker": "杨同乐",
            "speakerPy": "Yáng Tónglè",
            "zh": "谢谢！您星期六做什么？",
            "py": "Xièxie! Nín Xīngqīliù zuò shénme?"
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "我在家里做饭、看电视，和孩子们、小狗玩。",
            "py": "Wǒ zài jiā li zuò fàn, kàn diànshì, hé háizimen, xiǎo gǒu wán."
          },
          {
            "speaker": "杨同乐",
            "speakerPy": "Yáng Tónglè",
            "zh": "我也有一只小狗。",
            "py": "Wǒ yě yǒu yì zhī xiǎo gǒu."
          }
        ]
      }
    ]
  },
  "10": {
    "bai": 10,
    "zhTitle": "这儿的苹果真便宜！",
    "texts": [
      {
        "id": 1,
        "title": "课文 1",
        "type": "dialogue",
        "zhBlock": "王一雪：请问，有杯子吗？\n售货员：有，杯子在这边。\n王一雪：多少钱一个？\n售货员：这些五块钱一个，那些十块钱一个。\n王一雪：我买这个吧。",
        "pyBlock": "Wáng Yīxuě: Qǐngwèn, yǒu bēizi ma?\nShòuhuòyuán: Yǒu, bēizi zài zhèbiān.\nWáng Yīxuě: Duōshao qián yí gè?\nShòuhuòyuán: Zhèxiē wǔ kuài qián yí gè, nàxiē shí kuài qián yí gè.\nWáng Yīxuě: Wǒ mǎi zhège ba.",
        "lines": [
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "请问，有杯子吗？",
            "py": "Qǐngwèn, yǒu bēizi ma?"
          },
          {
            "speaker": "售货员",
            "speakerPy": "Shòuhuòyuán",
            "zh": "有，杯子在这边。",
            "py": "Yǒu, bēizi zài zhèbiān."
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "多少钱一个？",
            "py": "Duōshao qián yí gè?"
          },
          {
            "speaker": "售货员",
            "speakerPy": "Shòuhuòyuán",
            "zh": "这些五块钱一个，那些十块钱一个。",
            "py": "Zhèxiē wǔ kuài qián yí gè, nàxiē shí kuài qián yí gè."
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "我买这个吧。",
            "py": "Wǒ mǎi zhège ba."
          }
        ]
      },
      {
        "id": 2,
        "title": "课文 2",
        "type": "dialogue",
        "zhBlock": "王一雪：这儿的水果真不少！\n售货员：您想买什么？\n王一雪：我想买两斤苹果。\n售货员：苹果三块五一斤。这些七块二，七块钱吧。\n王一雪：好的，这儿的苹果真便宜！",
        "pyBlock": "Wáng Yīxuě: Zhèr de shuǐguǒ zhēn bù shǎo!\nShòuhuòyuán: Nín xiǎng mǎi shénme?\nWáng Yīxuě: Wǒ xiǎng mǎi liǎng jīn píngguo.\nShòuhuòyuán: Píngguo sān kuài wǔ yì jīn. Zhèxiē qī kuài èr, qī kuài qián ba.\nWáng Yīxuě: Hǎo de, zhèr de píngguo zhēn piányi!",
        "lines": [
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "这儿的水果真不少！",
            "py": "Zhèr de shuǐguǒ zhēn bù shǎo!"
          },
          {
            "speaker": "售货员",
            "speakerPy": "Shòuhuòyuán",
            "zh": "您想买什么？",
            "py": "Nín xiǎng mǎi shénme?"
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "我想买两斤苹果。",
            "py": "Wǒ xiǎng mǎi liǎng jīn píngguo."
          },
          {
            "speaker": "售货员",
            "speakerPy": "Shòuhuòyuán",
            "zh": "苹果三块五一斤。这些七块二，七块钱吧。",
            "py": "Píngguo sān kuài wǔ yì jīn. Zhèxiē qī kuài èr, qī kuài qián ba."
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "好的，这儿的苹果真便宜！",
            "py": "Hǎo de, zhèr de píngguo zhēn piányi!"
          }
        ]
      },
      {
        "id": 3,
        "title": "课文 3",
        "type": "dialogue",
        "zhBlock": "王一雪：这家商店衣服真多！这件一百元，怎么样？\n刘明：好看，也不贵。\n王一雪：小雪能穿，买一件吧。\n刘明：好的。小明能穿吗？\n王一雪：不能。这些是女孩子穿的衣服，男孩子的衣服在那儿。\n刘明：好的。",
        "pyBlock": "Wáng Yīxuě: Zhè jiā shāngdiàn yīfu zhēn duō! Zhè jiàn yìbǎi yuán, zěnmeyàng?\nLiú Míng: Hǎokàn, yě bú guì.\nWáng Yīxuě: Xiǎoxuě néng chuān, mǎi yí jiàn ba.\nLiú Míng: Hǎo de. Xiǎomíng néng chuān ma?\nWáng Yīxuě: Bù néng. Zhèxiē shì nǚ háizi chuān de yīfu, nán háizi de yīfu zài nàr.\nLiú Míng: Hǎo de.",
        "lines": [
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "这家商店衣服真多！这件一百元，怎么样？",
            "py": "Zhè jiā shāngdiàn yīfu zhēn duō! Zhè jiàn yìbǎi yuán, zěnmeyàng?"
          },
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "好看，也不贵。",
            "py": "Hǎokàn, yě bú guì."
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "小雪能穿，买一件吧。",
            "py": "Xiǎoxuě néng chuān, mǎi yí jiàn ba."
          },
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "好的。小明能穿吗？",
            "py": "Hǎo de. Xiǎomíng néng chuān ma?"
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "不能。这些是女孩子穿的衣服，男孩子的衣服在那儿。",
            "py": "Bù néng. Zhèxiē shì nǚ háizi chuān de yīfu, nán háizi de yīfu zài nàr."
          },
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "好的。",
            "py": "Hǎo de."
          }
        ]
      }
    ]
  },
  "11": {
    "bai": 11,
    "zhTitle": "我读大学呢",
    "texts": [
      {
        "id": 1,
        "title": "课文 1",
        "type": "dialogue",
        "zhBlock": "王一飞：喂，李文，你什么时候能到饭店？\n李文：还不知道，正在找呢。它是不是在超市后边？\n王一飞：是的。你开车没开车？\n李文：我没开车，坐车呢。",
        "pyBlock": "Wáng Yīfēi: Wèi, Lǐ Wén, nǐ shénme shíhou néng dào fàndiàn?\nLǐ Wén: Hái bù zhīdào, zhèngzài zhǎo ne. Tā shì bu shì zài chāoshì hòubian?\nWáng Yīfēi: Shì de. Nǐ kāichē méi kāichē?\nLǐ Wén: Wǒ méi kāichē, zuò chē ne.",
        "lines": [
          {
            "speaker": "王一飞",
            "speakerPy": "Wáng Yīfēi",
            "zh": "喂，李文，你什么时候能到饭店？",
            "py": "Wèi, Lǐ Wén, nǐ shénme shíhou néng dào fàndiàn?"
          },
          {
            "speaker": "李文",
            "speakerPy": "Lǐ Wén",
            "zh": "还不知道，正在找呢。它是不是在超市后边？",
            "py": "Hái bù zhīdào, zhèngzài zhǎo ne. Tā shì bu shì zài chāoshì hòubian?"
          },
          {
            "speaker": "王一飞",
            "speakerPy": "Wáng Yīfēi",
            "zh": "是的。你开车没开车？",
            "py": "Shì de. Nǐ kāichē méi kāichē?"
          },
          {
            "speaker": "李文",
            "speakerPy": "Lǐ Wén",
            "zh": "我没开车，坐车呢。",
            "py": "Wǒ méi kāichē, zuò chē ne."
          }
        ]
      },
      {
        "id": 2,
        "title": "课文 2",
        "type": "dialogue",
        "zhBlock": "王一飞：你还在读大学吗？\n李文：对，我读大学呢，还是大学生。\n王一飞：你们学习忙不忙？\n李文：非常忙，我学医，我们的课很多。",
        "pyBlock": "Wáng Yīfēi: Nǐ hái zài dú dàxué ma?\nLǐ Wén: Duì, wǒ dú dàxué ne, hái shì dàxuéshēng.\nWáng Yīfēi: Nǐmen xuéxí máng bu máng?\nLǐ Wén: Fēicháng máng, wǒ xué yī, wǒmen de kè hěn duō.",
        "lines": [
          {
            "speaker": "王一飞",
            "speakerPy": "Wáng Yīfēi",
            "zh": "你还在读大学吗？",
            "py": "Nǐ hái zài dú dàxué ma?"
          },
          {
            "speaker": "李文",
            "speakerPy": "Lǐ Wén",
            "zh": "对，我读大学呢，还是大学生。",
            "py": "Duì, wǒ dú dàxué ne, hái shì dàxuéshēng."
          },
          {
            "speaker": "王一飞",
            "speakerPy": "Wáng Yīfēi",
            "zh": "你们学习忙不忙？",
            "py": "Nǐmen xuéxí máng bu máng?"
          },
          {
            "speaker": "李文",
            "speakerPy": "Lǐ Wén",
            "zh": "非常忙，我学医，我们的课很多。",
            "py": "Fēicháng máng, wǒ xué yī, wǒmen de kè hěn duō."
          }
        ]
      },
      {
        "id": 3,
        "title": "课文 3",
        "type": "dialogue",
        "zhBlock": "刘明：弟弟起床没起床呢？\n刘小雪：没起床呢，还在睡觉。\n刘明：还睡呢？他今天去不去那里？\n刘小雪：去哪里？\n刘明：去超市。\n刘小雪：我昨天问他，他对我说，他不去，他今天要和小朋友玩。",
        "pyBlock": "Liú Míng: Dìdi qǐchuáng méi qǐchuáng ne?\nLiú Xiǎoxuě: Méi qǐchuáng ne, hái zài shuì jiào.\nLiú Míng: Hái shuì ne? Tā jīntiān qù bu qù nàlǐ?\nLiú Xiǎoxuě: Qù nǎlǐ?\nLiú Míng: Qù chāoshì.\nLiú Xiǎoxuě: Wǒ zuótiān wèn tā, tā duì wǒ shuō, tā bú qù, tā jīntiān yào hé xiǎopéngyǒu wán.",
        "lines": [
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "弟弟起床没起床呢？",
            "py": "Dìdi qǐchuáng méi qǐchuáng ne?"
          },
          {
            "speaker": "刘小雪",
            "speakerPy": "Liú Xiǎoxuě",
            "zh": "没起床呢，还在睡觉。",
            "py": "Méi qǐchuáng ne, hái zài shuì jiào."
          },
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "还睡呢？他今天去不去那里？",
            "py": "Hái shuì ne? Tā jīntiān qù bu qù nàlǐ?"
          },
          {
            "speaker": "刘小雪",
            "speakerPy": "Liú Xiǎoxuě",
            "zh": "去哪里？",
            "py": "Qù nǎlǐ?"
          },
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "去超市。",
            "py": "Qù chāoshì."
          },
          {
            "speaker": "刘小雪",
            "speakerPy": "Liú Xiǎoxuě",
            "zh": "我昨天问他，他对我说，他不去，他今天要和小朋友玩。",
            "py": "Wǒ zuótiān wèn tā, tā duì wǒ shuō, tā bú qù, tā jīntiān yào hé xiǎopéngyǒu wán."
          }
        ]
      }
    ]
  },
  "12": {
    "bai": 12,
    "zhTitle": "昨天下雪了",
    "texts": [],
    "note": "Trang ảnh scan trong file PDF gốc chưa có lớp văn bản (OCR). Cần ảnh chụp hoặc file PDF có chữ để bổ sung nguyên văn."
  },
  "13": {
    "bai": 13,
    "zhTitle": "请给我一杯茶",
    "texts": [],
    "note": "Trang ảnh scan trong file PDF gốc chưa có lớp văn bản (OCR). Cần ảnh chụp hoặc file PDF có chữ để bổ sung nguyên văn."
  },
  "14": {
    "bai": 14,
    "zhTitle": "我看了一个电影",
    "texts": [],
    "note": "Trang ảnh scan trong file PDF gốc chưa có lớp văn bản (OCR). Cần ảnh chụp hoặc file PDF có chữ để bổ sung nguyên văn."
  },
  "15": {
    "bai": 15,
    "zhTitle": "大兴机场见！",
    "texts": [],
    "note": "Trang ảnh scan trong file PDF gốc chưa có lớp văn bản (OCR). Cần ảnh chụp hoặc file PDF có chữ để bổ sung nguyên văn."
  }
};

const HSK2_READINGS = {
  "1": {
    "bai": 1,
    "zhTitle": "她请我们吃了北京烤鸭",
    "texts": [
      {
        "id": 1,
        "title": "课文 1",
        "type": "dialogue",
        "zhBlock": "白家月：请问，您是王一飞老师的姐姐吗？\n王一雪：是的，你们就是她的学生吧？\n白家月：对。我是白家月，她是安妮。\n王一雪：你们好，我叫王一雪。一飞给我打电话了，让我来接你们。\n白家月、安妮：谢谢您。\n王一雪：不客气。",
        "pyBlock": "Bái Jiāyuè: Qǐngwèn, nín shì Wáng Yīfēi lǎoshī de jiějie ma?\nWáng Yīxuě: Shì de, nǐmen jiù shì tā de xuéshēng ba?\nBái Jiāyuè: Duì. Wǒ shì Bái Jiāyuè, tā shì Ānnī.\nWáng Yīxuě: Nǐmen hǎo, wǒ jiào Wáng Yīxuě. Yīfēi gěi wǒ dǎ diànhuà le, ràng wǒ lái jiē nǐmen.\nBái Jiāyuè, Ānnī: Xièxie nín.\nWáng Yīxuě: Bú kèqi.",
        "lines": [
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "请问，您是王一飞老师的姐姐吗？",
            "py": "Qǐngwèn, nín shì Wáng Yīfēi lǎoshī de jiějie ma?"
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "是的，你们就是她的学生吧？",
            "py": "Shì de, nǐmen jiù shì tā de xuéshēng ba?"
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "对。我是白家月，她是安妮。",
            "py": "Duì. Wǒ shì Bái Jiāyuè, tā shì Ānnī."
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "你们好，我叫王一雪。一飞给我打电话了，让我来接你们。",
            "py": "Nǐmen hǎo, wǒ jiào Wáng Yīxuě. Yīfēi gěi wǒ dǎ diànhuà le, ràng wǒ lái jiē nǐmen."
          },
          {
            "speaker": "白家月、安妮",
            "speakerPy": "Bái Jiāyuè, Ānnī",
            "zh": "谢谢您。",
            "py": "Xièxie nín."
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "不客气。",
            "py": "Bú kèqi."
          }
        ]
      },
      {
        "id": 2,
        "title": "课文 2",
        "type": "dialogue",
        "zhBlock": "王一雪：你们是第一次来北京吗？\n白家月：是的，我们都是第一次来。\n王一雪：你们是来学中文的吗？\n安妮：不是，我们是来旅游的。\n王一雪：我这几天都不忙，你们有事就找我。\n白家月：好的，谢谢您。",
        "pyBlock": "Wáng Yīxuě: Nǐmen shì dì-yī cì lái Běijīng ma?\nBái Jiāyuè: Shì de, wǒmen dōu shì dì-yī cì lái.\nWáng Yīxuě: Nǐmen shì lái xué Zhōngwén de ma?\nĀnnī: Bú shì, wǒmen shì lái lǚyóu de.\nWáng Yīxuě: Wǒ zhè jǐ tiān dōu bù máng, nǐmen yǒu shì jiù zhǎo wǒ.\nBái Jiāyuè: Hǎo de, xièxie nín.",
        "lines": [
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "你们是第一次来北京吗？",
            "py": "Nǐmen shì dì-yī cì lái Běijīng ma?"
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "是的，我们都是第一次来。",
            "py": "Shì de, wǒmen dōu shì dì-yī cì lái."
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "你们是来学中文的吗？",
            "py": "Nǐmen shì lái xué Zhōngwén de ma?"
          },
          {
            "speaker": "安妮",
            "speakerPy": "Ānnī",
            "zh": "不是，我们是来旅游的。",
            "py": "Bú shì, wǒmen shì lái lǚyóu de."
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "我这几天都不忙，你们有事就找我。",
            "py": "Wǒ zhè jǐ tiān dōu bù máng, nǐmen yǒu shì jiù zhǎo wǒ."
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "好的，谢谢您。",
            "py": "Hǎo de, xièxie nín."
          }
        ]
      },
      {
        "id": 3,
        "title": "课文 3",
        "type": "dialogue",
        "zhBlock": "陈天中：喂，家月，你明天有时间吗？我想请你帮个忙。\n白家月：不好意思，天中，我已经到北京了。\n陈天中：你是什么时候到的？\n白家月：我是今天早上到的。你有事可以叫李文帮忙，他还在学校呢。\n陈天中：好的，那我给他打个电话。\n白家月：好，再见！",
        "pyBlock": "Chén Tiānzhōng: Wèi, Jiāyuè, nǐ míngtiān yǒu shíjiān ma? Wǒ xiǎng qǐng nǐ bāng gè máng.\nBái Jiāyuè: Bù hǎoyìsi, Tiānzhōng, wǒ yǐjīng dào Běijīng le.\nChén Tiānzhōng: Nǐ shì shénme shíhou dào de?\nBái Jiāyuè: Wǒ shì jīntiān zǎoshang dào de. Nǐ yǒu shì kěyǐ jiào Lǐ Wén bāngmáng, tā hái zài xuéxiào ne.\nChén Tiānzhōng: Hǎo de, nà wǒ gěi tā dǎ gè diànhuà.\nBái Jiāyuè: Hǎo, zàijiàn!",
        "lines": [
          {
            "speaker": "陈天中",
            "speakerPy": "Chén Tiānzhōng",
            "zh": "喂，家月，你明天有时间吗？我想请你帮个忙。",
            "py": "Wèi, Jiāyuè, nǐ míngtiān yǒu shíjiān ma? Wǒ xiǎng qǐng nǐ bāng gè máng."
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "不好意思，天中，我已经到北京了。",
            "py": "Bù hǎoyìsi, Tiānzhōng, wǒ yǐjīng dào Běijīng le."
          },
          {
            "speaker": "陈天中",
            "speakerPy": "Chén Tiānzhōng",
            "zh": "你是什么时候到的？",
            "py": "Nǐ shì shénme shíhou dào de?"
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "我是今天早上到的。你有事可以叫李文帮忙，他还在学校呢。",
            "py": "Wǒ shì jīntiān zǎoshang dào de. Nǐ yǒu shì kěyǐ jiào Lǐ Wén bāngmáng, tā hái zài xuéxiào ne."
          },
          {
            "speaker": "陈天中",
            "speakerPy": "Chén Tiānzhōng",
            "zh": "好的，那我给他打个电话。",
            "py": "Hǎo de, nà wǒ gěi tā dǎ gè diànhuà."
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "好，再见！",
            "py": "Hǎo, zàijiàn!"
          }
        ]
      },
      {
        "id": 4,
        "title": "课文 4",
        "type": "narrative",
        "zhBlock": "王老师，我们已经到北京了，是您姐姐来接的我们。她请我们吃了北京烤鸭，还给我们介绍了很多东西。我们的中文不太好，有时不太懂她的意思。",
        "pyBlock": "Wáng lǎoshī, wǒmen yǐjīng dào Běijīng le, shì nín jiějie lái jiē de wǒmen. Tā qǐng wǒmen chīle Běijīng Kǎoyā, hái gěi wǒmen jièshàole hěn duō dōngxi. Wǒmen de Zhōngwén bú tài hǎo, yǒushí bú tài dǒng tā de yìsi.",
        "lines": [
          {
            "speaker": "",
            "speakerPy": "",
            "zh": "王老师，我们已经到北京了，是您姐姐来接的我们。她请我们吃了北京烤鸭，还给我们介绍了很多东西。我们的中文不太好，有时不太懂她的意思。",
            "py": "Wáng lǎoshī, wǒmen yǐjīng dào Běijīng le, shì nín jiějie lái jiē de wǒmen. Tā qǐng wǒmen chīle Běijīng Kǎoyā, hái gěi wǒmen jièshàole hěn duō dōngxi. Wǒmen de Zhōngwén bú tài hǎo, yǒushí bú tài dǒng tā de yìsi."
          }
        ]
      }
    ]
  },
  "2": {
    "bai": 2,
    "zhTitle": "还是打车去北大吧",
    "texts": [
      {
        "id": 1,
        "title": "课文 1",
        "type": "dialogue",
        "zhBlock": "白家月：请问，这儿有到北京大学的公交车吗？\n服务员：有，但车站有点儿远。\n白家月：这儿好打车吗？\n服务员：好打车。\n白家月：谢谢。安妮，我们还是打车去吧。\n安妮：好，没问题。",
        "pyBlock": "Bái Jiāyuè: Qǐngwèn, zhèr yǒu dào Běijīng Dàxué de gōngjiāochē ma?\nFúwùyuán: Yǒu, dàn chēzhàn yǒudiǎnr yuǎn.\nBái Jiāyuè: Zhèr hǎo dǎchē ma?\nFúwùyuán: Hǎo dǎchē.\nBái Jiāyuè: Xièxie. Ānnī, wǒmen háishi dǎchē qù ba.\nĀnnī: Hǎo, méi wèntí.",
        "lines": [
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "请问，这儿有到北京大学的公交车吗？",
            "py": "Qǐngwèn, zhèr yǒu dào Běijīng Dàxué de gōngjiāochē ma?"
          },
          {
            "speaker": "服务员",
            "speakerPy": "Fúwùyuán",
            "zh": "有，但车站有点儿远。",
            "py": "Yǒu, dàn chēzhàn yǒudiǎnr yuǎn."
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "这儿好打车吗？",
            "py": "Zhèr hǎo dǎchē ma?"
          },
          {
            "speaker": "服务员",
            "speakerPy": "Fúwùyuán",
            "zh": "好打车。",
            "py": "Hǎo dǎchē."
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "谢谢。安妮，我们还是打车去吧。",
            "py": "Xièxie. Ānnī, wǒmen háishi dǎchē qù ba."
          },
          {
            "speaker": "安妮",
            "speakerPy": "Ānnī",
            "zh": "好，没问题。",
            "py": "Hǎo, méi wèntí."
          }
        ]
      },
      {
        "id": 2,
        "title": "课文 2",
        "type": "dialogue",
        "zhBlock": "白家月：学校里人真多啊！\n安妮：是啊，北京大学有四万多名学生呢！\n白家月：你是怎么知道的？\n安妮：是网上说的，网上还说北京大学有三千多名外国学生。\n白家月：我也想来这儿学习。\n安妮：那边就有一间教室，我们去看一下吧。",
        "pyBlock": "Bái Jiāyuè: Xuéxiào li rén zhēn duō a!\nĀnnī: Shì a, Běijīng Dàxué yǒu sì wàn duō míng xuéshēng ne!\nBái Jiāyuè: Nǐ shì zěnme zhīdào de?\nĀnnī: Shì wǎngshang shuō de, wǎngshang hái shuō Běijīng Dàxué yǒu sānqiān duō míng wàiguó xuéshēng.\nBái Jiāyuè: Wǒ yě xiǎng lái zhèr xuéxí.\nĀnnī: Nàbiān jiù yǒu yì jiān jiàoshì, wǒmen qù kàn yíxià ba.",
        "lines": [
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "学校里人真多啊！",
            "py": "Xuéxiào li rén zhēn duō a!"
          },
          {
            "speaker": "安妮",
            "speakerPy": "Ānnī",
            "zh": "是啊，北京大学有四万多名学生呢！",
            "py": "Shì a, Běijīng Dàxué yǒu sì wàn duō míng xuéshēng ne!"
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "你是怎么知道的？",
            "py": "Nǐ shì zěnme zhīdào de?"
          },
          {
            "speaker": "安妮",
            "speakerPy": "Ānnī",
            "zh": "是网上说的，网上还说北京大学有三千多名外国学生。",
            "py": "Shì wǎngshang shuō de, wǎngshang hái shuō Běijīng Dàxué yǒu sānqiān duō míng wàiguó xuéshēng."
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "我也想来这儿学习。",
            "py": "Wǒ yě xiǎng lái zhèr xuéxí."
          },
          {
            "speaker": "安妮",
            "speakerPy": "Ānnī",
            "zh": "那边就有一间教室，我们去看一下吧。",
            "py": "Nàbiān jiù yǒu yì jiān jiàoshì, wǒmen qù kàn yíxià ba."
          }
        ]
      },
      {
        "id": 3,
        "title": "课文 3",
        "type": "dialogue",
        "zhBlock": "安妮：家月，你看，学校里有家电影院！\n白家月：是啊，电影院还不小。\n安妮：他们卖的电影票也很便宜。\n白家月：天啊！有的还不到二十块钱。\n安妮：那你想不想去看个电影？\n白家月：还是别看电影了，北京大学就很好看！",
        "pyBlock": "Ānnī: Jiāyuè, nǐ kàn, xuéxiào li yǒu jiā diànyǐngyuàn!\nBái Jiāyuè: Shì a, diànyǐngyuàn hái bù xiǎo.\nĀnnī: Tāmen mài de diànyǐngpiào yě hěn piányi.\nBái Jiāyuè: Tiān a! Yǒude hái bú dào èrshí kuài qián.\nĀnnī: Nà nǐ xiǎng bu xiǎng qù kàn gè diànyǐng?\nBái Jiāyuè: Háishi bié kàn diànyǐng le, Běijīng Dàxué jiù hěn hǎokàn!",
        "lines": [
          {
            "speaker": "安妮",
            "speakerPy": "Ānnī",
            "zh": "家月，你看，学校里有家电影院！",
            "py": "Jiāyuè, nǐ kàn, xuéxiào li yǒu jiā diànyǐngyuàn!"
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "是啊，电影院还不小。",
            "py": "Shì a, diànyǐngyuàn hái bù xiǎo."
          },
          {
            "speaker": "安妮",
            "speakerPy": "Ānnī",
            "zh": "他们卖的电影票也很便宜。",
            "py": "Tāmen mài de diànyǐngpiào yě hěn piányi."
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "天啊！有的还不到二十块钱。",
            "py": "Tiān a! Yǒude hái bú dào èrshí kuài qián."
          },
          {
            "speaker": "安妮",
            "speakerPy": "Ānnī",
            "zh": "那你想不想去看个电影？",
            "py": "Nà nǐ xiǎng bu xiǎng qù kàn gè diànyǐng?"
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "还是别看电影了，北京大学就很好看！",
            "py": "Háishi bié kàn diànyǐng le, Běijīng Dàxué jiù hěn hǎokàn!"
          }
        ]
      },
      {
        "id": 4,
        "title": "课文 4",
        "type": "narrative",
        "zhBlock": "北京大学很大，有四万多名学生。学校很漂亮，里边还有家电影院，电影票也不贵，我们有时间还想再过来看个电影。",
        "pyBlock": "Běijīng Dàxué hěn dà, yǒu sì wàn duō míng xuéshēng. Xuéxiào hěn piàoliang, lǐbian hái yǒu jiā diànyǐngyuàn, diànyǐngpiào yě bú guì, wǒmen yǒu shíjiān hái xiǎng zài guòlái kàn gè diànyǐng.",
        "lines": [
          {
            "speaker": "",
            "speakerPy": "",
            "zh": "北京大学很大，有四万多名学生。学校很漂亮，里边还有家电影院，电影票也不贵，我们有时间还想再过来看个电影。",
            "py": "Běijīng Dàxué hěn dà, yǒu sì wàn duō míng xuéshēng. Xuéxiào hěn piàoliang, lǐbian hái yǒu jiā diànyǐngyuàn, diànyǐngpiào yě bú guì, wǒmen yǒu shíjiān hái xiǎng zài guòlái kàn gè diànyǐng."
          }
        ]
      }
    ]
  },
  "3": {
    "bai": 3,
    "zhTitle": "我想去西安旅游",
    "texts": [
      {
        "id": 1,
        "title": "课文 1",
        "type": "dialogue",
        "zhBlock": "王一雪：今天回来这么晚啊！\n刘明：工作太多了，下班的时候没做完。\n王一雪：菜都做好了，过来吃饭吧。\n刘明：我想休息一下，喝杯水。\n王一雪：好的。",
        "pyBlock": "Wáng Yīxuě: Jīntiān huílái zhème wǎn a!\nLiú Míng: Gōngzuò tài duō le, xiàbān de shíhou méi zuòwán.\nWáng Yīxuě: Cài dōu zuòhǎo le, guòlái chī fàn ba.\nLiú Míng: Wǒ xiǎng xiūxi yíxià, hē bēi shuǐ.\nWáng Yīxuě: Hǎo de.",
        "lines": [
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "今天回来这么晚啊！",
            "py": "Jīntiān huílái zhème wǎn a!"
          },
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "工作太多了，下班的时候没做完。",
            "py": "Gōngzuò tài duō le, xiàbān de shíhou méi zuòwán."
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "菜都做好了，过来吃饭吧。",
            "py": "Cài dōu zuòhǎo le, guòlái chī fàn ba."
          },
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "我想休息一下，喝杯水。",
            "py": "Wǒ xiǎng xiūxi yíxià, hē bēi shuǐ."
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "好的。",
            "py": "Hǎo de."
          }
        ]
      },
      {
        "id": 2,
        "title": "课文 2",
        "type": "dialogue",
        "zhBlock": "刘明：我们找个时间去旅游，怎么样？\n王一雪：好啊，我也很想一起出去玩。\n刘明：你想去哪儿？\n王一雪：我还没想好呢。\n刘明：那你再想一想，你想好了，我来买票。",
        "pyBlock": "Liú Míng: Wǒmen zhǎo gè shíjiān qù lǚyóu, zěnmeyàng?\nWáng Yīxuě: Hǎo a, wǒ yě hěn xiǎng yìqǐ chūqù wán.\nLiú Míng: Nǐ xiǎng qù nǎr?\nWáng Yīxuě: Wǒ hái méi xiǎnghǎo ne.\nLiú Míng: Nà nǐ zài xiǎng yi xiǎng, nǐ xiǎnghǎo le, wǒ lái mǎi piào.",
        "lines": [
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "我们找个时间去旅游，怎么样？",
            "py": "Wǒmen zhǎo gè shíjiān qù lǚyóu, zěnmeyàng?"
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "好啊，我也很想一起出去玩。",
            "py": "Hǎo a, wǒ yě hěn xiǎng yìqǐ chūqù wán."
          },
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "你想去哪儿？",
            "py": "Nǐ xiǎng qù nǎr?"
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "我还没想好呢。",
            "py": "Wǒ hái méi xiǎnghǎo ne."
          },
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "那你再想一想，你想好了，我来买票。",
            "py": "Nà nǐ zài xiǎng yi xiǎng, nǐ xiǎnghǎo le, wǒ lái mǎi piào."
          }
        ]
      },
      {
        "id": 3,
        "title": "课文 3",
        "type": "dialogue",
        "zhBlock": "刘明：吃个苹果吧，我都洗好了。\n王一雪：好的。\n刘明：就在桌子上，你自己拿。\n王一雪：我去洗洗手。对了，我们去西安旅游，怎么样？\n刘明：为什么想去西安？\n王一雪：我看了看网上的介绍，这个时候去西安很不错！",
        "pyBlock": "Liú Míng: Chī gè píngguo ba, wǒ dōu xǐhǎo le.\nWáng Yīxuě: Hǎo de.\nLiú Míng: Jiù zài zhuōzi shang, nǐ zìjǐ ná.\nWáng Yīxuě: Wǒ qù xǐxi shǒu. Duìle, wǒmen qù Xī'ān lǚyóu, zěnmeyàng?\nLiú Míng: Wèi shénme xiǎng qù Xī'ān?\nWáng Yīxuě: Wǒ kànle kan wǎngshang de jièshào, zhège shíhou qù Xī'ān hěn búcuò!",
        "lines": [
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "吃个苹果吧，我都洗好了。",
            "py": "Chī gè píngguo ba, wǒ dōu xǐhǎo le."
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "好的。",
            "py": "Hǎo de."
          },
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "就在桌子上，你自己拿。",
            "py": "Jiù zài zhuōzi shang, nǐ zìjǐ ná."
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "我去洗洗手。对了，我们去西安旅游，怎么样？",
            "py": "Wǒ qù xǐxi shǒu. Duìle, wǒmen qù Xī'ān lǚyóu, zěnmeyàng?"
          },
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "为什么想去西安？",
            "py": "Wèi shénme xiǎng qù Xī'ān?"
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "我看了看网上的介绍，这个时候去西安很不错！",
            "py": "Wǒ kànle kan wǎngshang de jièshào, zhège shíhou qù Xī'ān hěn búcuò!"
          }
        ]
      },
      {
        "id": 4,
        "title": "课文 4",
        "type": "narrative",
        "zhBlock": "早上，刘明开车送孩子去学校，送完孩子回家后，医院就来电话了，让他回去上班。我觉得他这个月每天都很累，真想让他休息休息。",
        "pyBlock": "Zǎoshang, Liú Míng kāichē sòng háizi qù xuéxiào, sòngwán háizi huí jiā hòu, yīyuàn jiù lái diànhuà le, ràng tā huíqù shàngbān. Wǒ juéde tā zhège yuè měi tiān dōu hěn lèi, zhēn xiǎng ràng tā xiūxi xiūxi.",
        "lines": [
          {
            "speaker": "",
            "speakerPy": "",
            "zh": "早上，刘明开车送孩子去学校，送完孩子回家后，医院就来电话了，让他回去上班。我觉得他这个月每天都很累，真想让他休息休息。",
            "py": "Zǎoshang, Liú Míng kāichē sòng háizi qù xuéxiào, sòngwán háizi huí jiā hòu, yīyuàn jiù lái diànhuà le, ràng tā huíqù shàngbān. Wǒ juéde tā zhège yuè měi tiān dōu hěn lèi, zhēn xiǎng ràng tā xiūxi xiūxi."
          }
        ]
      }
    ]
  },
  "4": {
    "bai": 4,
    "zhTitle": "你穿红色的很好看",
    "texts": [
      {
        "id": 1,
        "title": "课文 1",
        "type": "dialogue",
        "zhBlock": "刘小雪：妈妈，我们来过这家商场吗？\n王一雪：没来过，这是新开的。\n刘小雪：我们进去看看吧。\n王一雪：好啊！你想买点儿什么？\n刘小雪：我想买条裤子。\n王一雪：没问题。",
        "pyBlock": "Liú Xiǎoxuě: Māma, wǒmen láiguo zhè jiā shāngchǎng ma?\nWáng Yīxuě: Méi láiguo, zhè shì xīn kāi de.\nLiú Xiǎoxuě: Wǒmen jìnqù kànkan ba.\nWáng Yīxuě: Hǎo a! Nǐ xiǎng mǎi diǎnr shénme?\nLiú Xiǎoxuě: Wǒ xiǎng mǎi tiáo kùzi.\nWáng Yīxuě: Méi wèntí.",
        "lines": [
          {
            "speaker": "刘小雪",
            "speakerPy": "Liú Xiǎoxuě",
            "zh": "妈妈，我们来过这家商场吗？",
            "py": "Māma, wǒmen láiguo zhè jiā shāngchǎng ma?"
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "没来过，这是新开的。",
            "py": "Méi láiguo, zhè shì xīn kāi de."
          },
          {
            "speaker": "刘小雪",
            "speakerPy": "Liú Xiǎoxuě",
            "zh": "我们进去看看吧。",
            "py": "Wǒmen jìnqù kànkan ba."
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "好啊！你想买点儿什么？",
            "py": "Hǎo a! Nǐ xiǎng mǎi diǎnr shénme?"
          },
          {
            "speaker": "刘小雪",
            "speakerPy": "Liú Xiǎoxuě",
            "zh": "我想买条裤子。",
            "py": "Wǒ xiǎng mǎi tiáo kùzi."
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "没问题。",
            "py": "Méi wèntí."
          }
        ]
      },
      {
        "id": 2,
        "title": "课文 2",
        "type": "dialogue",
        "zhBlock": "刘小雪：妈妈，我想买这条白色的裤子。\n王一雪：你有很多白色的衣服，为什么还买白色的？\n刘小雪：因为我喜欢白色啊！\n王一雪：我觉得这条白色的不太好看，你试试那条红色的吧。\n刘小雪：我没穿过红色的，红色的好看吗？\n王一雪：就是因为没穿过，所以要试试啊！",
        "pyBlock": "Liú Xiǎoxuě: Māma, wǒ xiǎng mǎi zhè tiáo báisè de kùzi.\nWáng Yīxuě: Nǐ yǒu hěn duō báisè de yīfu, wèi shénme hái mǎi báisè de?\nLiú Xiǎoxuě: Yīnwèi wǒ xǐhuan báisè a!\nWáng Yīxuě: Wǒ juéde zhè tiáo báisè de bú tài hǎokàn, nǐ shìshi nà tiáo hóngsè de ba.\nLiú Xiǎoxuě: Wǒ méi chuānguo hóngsè de, hóngsè de hǎokàn ma?\nWáng Yīxuě: Jiù shì yīnwèi méi chuānguo, suǒyǐ yào shìshi a!",
        "lines": [
          {
            "speaker": "刘小雪",
            "speakerPy": "Liú Xiǎoxuě",
            "zh": "妈妈，我想买这条白色的裤子。",
            "py": "Māma, wǒ xiǎng mǎi zhè tiáo báisè de kùzi."
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "你有很多白色的衣服，为什么还买白色的？",
            "py": "Nǐ yǒu hěn duō báisè de yīfu, wèi shénme hái mǎi báisè de?"
          },
          {
            "speaker": "刘小雪",
            "speakerPy": "Liú Xiǎoxuě",
            "zh": "因为我喜欢白色啊！",
            "py": "Yīnwèi wǒ xǐhuan báisè a!"
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "我觉得这条白色的不太好看，你试试那条红色的吧。",
            "py": "Wǒ juéde zhè tiáo báisè de bú tài hǎokàn, nǐ shìshi nà tiáo hóngsè de ba."
          },
          {
            "speaker": "刘小雪",
            "speakerPy": "Liú Xiǎoxuě",
            "zh": "我没穿过红色的，红色的好看吗？",
            "py": "Wǒ méi chuānguo hóngsè de, hóngsè de hǎokàn ma?"
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "就是因为没穿过，所以要试试啊！",
            "py": "Jiù shì yīnwèi méi chuānguo, suǒyǐ yào shìshi a!"
          }
        ]
      },
      {
        "id": 3,
        "title": "课文 3",
        "type": "dialogue",
        "zhBlock": "刘小雪：妈妈，我想买个新书包。\n王一雪：好，那边卖书包，我们过去看看吧。\n刘小雪：这么多漂亮的书包！\n王一雪：红色的、绿色的、黑色的，你想买哪个？\n刘小雪：绿色的吧。\n王一雪：不错，我也觉得绿色的更好看。",
        "pyBlock": "Liú Xiǎoxuě: Māma, wǒ xiǎng mǎi gè xīn shūbāo.\nWáng Yīxuě: Hǎo, nàbiān mài shūbāo, wǒmen guòqù kànkan ba.\nLiú Xiǎoxuě: Zhème duō piàoliang de shūbāo!\nWáng Yīxuě: Hóngsè de, lǜsè de, hēisè de, nǐ xiǎng mǎi nǎge?\nLiú Xiǎoxuě: Lǜsè de ba.\nWáng Yīxuě: Búcuò, wǒ yě juéde lǜsè de gèng hǎokàn.",
        "lines": [
          {
            "speaker": "刘小雪",
            "speakerPy": "Liú Xiǎoxuě",
            "zh": "妈妈，我想买个新书包。",
            "py": "Māma, wǒ xiǎng mǎi gè xīn shūbāo."
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "好，那边卖书包，我们过去看看吧。",
            "py": "Hǎo, nàbiān mài shūbāo, wǒmen guòqù kànkan ba."
          },
          {
            "speaker": "刘小雪",
            "speakerPy": "Liú Xiǎoxuě",
            "zh": "这么多漂亮的书包！",
            "py": "Zhème duō piàoliang de shūbāo!"
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "红色的、绿色的、黑色的，你想买哪个？",
            "py": "Hóngsè de, lǜsè de, hēisè de, nǐ xiǎng mǎi nǎge?"
          },
          {
            "speaker": "刘小雪",
            "speakerPy": "Liú Xiǎoxuě",
            "zh": "绿色的吧。",
            "py": "Lǜsè de ba."
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "不错，我也觉得绿色的更好看。",
            "py": "Búcuò, wǒ yě juéde lǜsè de gèng hǎokàn."
          }
        ]
      },
      {
        "id": 4,
        "title": "课文 4",
        "type": "narrative",
        "zhBlock": "我和妈妈去了一家商场。因为是新开的，所以这几天东西很便宜。商场里的衣服颜色很多。我没穿过红色的裤子，妈妈让我试了试，我觉得我穿红色的也很好看。",
        "pyBlock": "Wǒ hé māma qùle yì jiā shāngchǎng. Yīnwèi shì xīn kāi de, suǒyǐ zhè jǐ tiān dōngxi hěn piányi. Shāngchǎng li de yīfu yánsè hěn duō. Wǒ méi chuānguo hóngsè de kùzi, māma ràng wǒ shìle shì, wǒ juéde wǒ chuān hóngsè de yě hěn hǎokàn.",
        "lines": [
          {
            "speaker": "",
            "speakerPy": "",
            "zh": "我和妈妈去了一家商场。因为是新开的，所以这几天东西很便宜。商场里的衣服颜色很多。我没穿过红色的裤子，妈妈让我试了试，我觉得我穿红色的也很好看。",
            "py": "Wǒ hé māma qùle yì jiā shāngchǎng. Yīnwèi shì xīn kāi de, suǒyǐ zhè jǐ tiān dōngxi hěn piányi. Shāngchǎng li de yīfu yánsè hěn duō. Wǒ méi chuānguo hóngsè de kùzi, māma ràng wǒ shìle shì, wǒ juéde wǒ chuān hóngsè de yě hěn hǎokàn."
          }
        ]
      }
    ]
  },
  "5": {
    "bai": 5,
    "zhTitle": "第一次去中国朋友家",
    "texts": [
      {
        "id": 1,
        "title": "课文 1",
        "type": "dialogue",
        "zhBlock": "安妮：家月，快下来吧，第一次去中国朋友家，别晚了。\n白家月：还有时间，你上来吧。\n安妮：我不上去了，就在下面等你。\n白家月：那我一会儿就下去。\n安妮：你快点儿吧。\n白家月：没事，一雪姐说11点前到就可以。",
        "pyBlock": "Ānnī: Jiāyuè, kuài xiàlái ba, dì-yī cì qù Zhōngguó péngyou jiā, bié wǎn le.\nBái Jiāyuè: Hái yǒu shíjiān, nǐ shànglái ba.\nĀnnī: Wǒ bú shàngqù le, jiù zài xiàmiàn děng nǐ.\nBái Jiāyuè: Nà wǒ yíhuìr jiù xiàqù.\nĀnnī: Nǐ kuài diǎnr ba.\nBái Jiāyuè: Méishì, Yīxuě jiě shuō shíyī diǎn qián dào jiù kěyǐ.",
        "lines": [
          {
            "speaker": "安妮",
            "speakerPy": "Ānnī",
            "zh": "家月，快下来吧，第一次去中国朋友家，别晚了。",
            "py": "Jiāyuè, kuài xiàlái ba, dì-yī cì qù Zhōngguó péngyou jiā, bié wǎn le."
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "还有时间，你上来吧。",
            "py": "Hái yǒu shíjiān, nǐ shànglái ba."
          },
          {
            "speaker": "安妮",
            "speakerPy": "Ānnī",
            "zh": "我不上去了，就在下面等你。",
            "py": "Wǒ bú shàngqù le, jiù zài xiàmiàn děng nǐ."
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "那我一会儿就下去。",
            "py": "Nà wǒ yíhuìr jiù xiàqù."
          },
          {
            "speaker": "安妮",
            "speakerPy": "Ānnī",
            "zh": "你快点儿吧。",
            "py": "Nǐ kuài diǎnr ba."
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "没事，一雪姐说11点前到就可以。",
            "py": "Méishì, Yīxuě jiě shuō shíyī diǎn qián dào jiù kěyǐ."
          }
        ]
      },
      {
        "id": 2,
        "title": "课文 2",
        "type": "dialogue",
        "zhBlock": "王一雪：家月、安妮，快进来！我给你们介绍一下，这是孩子们的爷爷、奶奶。\n白家月、安妮：你们好！\n王一雪：爸，妈，这是白家月，这是安妮。她们都是一飞的学生。\n刘爷爷：家月、安妮，你们好！\n白家月：这是送你们的礼物。\n刘爷爷：你们太客气了，还拿这么多礼物来！\n白家月：一雪姐，这是给孩子们准备的礼物。\n王一雪：谢谢！你们别客气，快坐吧！",
        "pyBlock": "Wáng Yīxuě: Jiāyuè, Ānnī, kuài jìnlái! Wǒ gěi nǐmen jièshào yíxià, zhè shì háizimen de yéye, nǎinai.\nBái Jiāyuè, Ānnī: Nǐmen hǎo!\nWáng Yīxuě: Bà, mā, zhè shì Bái Jiāyuè, zhè shì Ānnī. Tāmen dōu shì Yīfēi de xuéshēng.\nLiú yéye: Jiāyuè, Ānnī, nǐmen hǎo!\nBái Jiāyuè: Zhè shì sòng nǐmen de lǐwù.\nLiú yéye: Nǐmen tài kèqi le, hái ná zhème duō lǐwù lái!\nBái Jiāyuè: Yīxuě jiě, zhè shì gěi háizimen zhǔnbèi de lǐwù.\nWáng Yīxuě: Xièxie! Nǐmen bié kèqi, kuài zuò ba!",
        "lines": [
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "家月、安妮，快进来！我给你们介绍一下，这是孩子们的爷爷、奶奶。",
            "py": "Jiāyuè, Ānnī, kuài jìnlái! Wǒ gěi nǐmen jièshào yíxià, zhè shì háizimen de yéye, nǎinai."
          },
          {
            "speaker": "白家月、安妮",
            "speakerPy": "Bái Jiāyuè, Ānnī",
            "zh": "你们好！",
            "py": "Nǐmen hǎo!"
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "爸，妈，这是白家月，这是安妮。她们都是一飞的学生。",
            "py": "Bà, mā, zhè shì Bái Jiāyuè, zhè shì Ānnī. Tāmen dōu shì Yīfēi de xuéshēng."
          },
          {
            "speaker": "刘爷爷",
            "speakerPy": "Liú yéye",
            "zh": "家月、安妮，你们好！",
            "py": "Jiāyuè, Ānnī, nǐmen hǎo!"
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "这是送你们的礼物。",
            "py": "Zhè shì sòng nǐmen de lǐwù."
          },
          {
            "speaker": "刘爷爷",
            "speakerPy": "Liú yéye",
            "zh": "你们太客气了，还拿这么多礼物来！",
            "py": "Nǐmen tài kèqi le, hái ná zhème duō lǐwù lái!"
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "一雪姐，这是给孩子们准备的礼物。",
            "py": "Yīxuě jiě, zhè shì gěi háizimen zhǔnbèi de lǐwù."
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "谢谢！你们别客气，快坐吧！",
            "py": "Xièxie! Nǐmen bié kèqi, kuài zuò ba!"
          }
        ]
      },
      {
        "id": 3,
        "title": "课文 3",
        "type": "dialogue",
        "zhBlock": "王一雪：都12点了，我们吃饭吧。\n白家月：这么多好吃的，您太客气了！\n王一雪：都是我自己做的，你们多吃点儿。\n白家月：奶茶也很好喝，是您自己做的吗？\n王一雪：不是，奶茶是爷爷买的。\n白家月：在哪儿买的？我还没喝过这么好喝的奶茶。\n王一雪：就在前边的商场，吃完饭你们可以跟我去看看。",
        "pyBlock": "Wáng Yīxuě: Dōu shí'èr diǎn le, wǒmen chī fàn ba.\nBái Jiāyuè: Zhème duō hǎochī de, nín tài kèqi le!\nWáng Yīxuě: Dōu shì wǒ zìjǐ zuò de, nǐmen duō chī diǎnr.\nBái Jiāyuè: Nǎichá yě hěn hǎohē, shì nín zìjǐ zuò de ma?\nWáng Yīxuě: Bú shì, nǎichá shì yéye mǎi de.\nBái Jiāyuè: Zài nǎr mǎi de? Wǒ hái méi hēguo zhème hǎohē de nǎichá.\nWáng Yīxuě: Jiù zài qiánbian de shāngchǎng, chīwán fàn nǐmen kěyǐ gēn wǒ qù kànkan.",
        "lines": [
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "都12点了，我们吃饭吧。",
            "py": "Dōu shí'èr diǎn le, wǒmen chī fàn ba."
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "这么多好吃的，您太客气了！",
            "py": "Zhème duō hǎochī de, nín tài kèqi le!"
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "都是我自己做的，你们多吃点儿。",
            "py": "Dōu shì wǒ zìjǐ zuò de, nǐmen duō chī diǎnr."
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "奶茶也很好喝，是您自己做的吗？",
            "py": "Nǎichá yě hěn hǎohē, shì nín zìjǐ zuò de ma?"
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "不是，奶茶是爷爷买的。",
            "py": "Bú shì, nǎichá shì yéye mǎi de."
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "在哪儿买的？我还没喝过这么好喝的奶茶。",
            "py": "Zài nǎr mǎi de? Wǒ hái méi hēguo zhème hǎohē de nǎichá."
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "就在前边的商场，吃完饭你们可以跟我去看看。",
            "py": "Jiù zài qiánbian de shāngchǎng, chīwán fàn nǐmen kěyǐ gēn wǒ qù kànkan."
          }
        ]
      },
      {
        "id": 4,
        "title": "课文 4",
        "type": "narrative",
        "zhBlock": "回国前一天，我们去一雪姐家了。到她家的时候，饭菜都做好了。刘爷爷还准备了奶茶。因为吃了太多东西，我们吃完饭是走回酒店的。",
        "pyBlock": "Huí guó qián yì tiān, wǒmen qù Yīxuě jiě jiā le. Dào tā jiā de shíhou, fàncài dōu zuòhǎo le. Liú yéye hái zhǔnbèile nǎichá. Yīnwèi chīle tài duō dōngxi, wǒmen chīwán fàn shì zǒuhuí jiǔdiàn de.",
        "lines": [
          {
            "speaker": "",
            "speakerPy": "",
            "zh": "回国前一天，我们去一雪姐家了。到她家的时候，饭菜都做好了。刘爷爷还准备了奶茶。因为吃了太多东西，我们吃完饭是走回酒店的。",
            "py": "Huí guó qián yì tiān, wǒmen qù Yīxuě jiě jiā le. Dào tā jiā de shíhou, fàncài dōu zuòhǎo le. Liú yéye hái zhǔnbèile nǎichá. Yīnwèi chīle tài duō dōngxi, wǒmen chīwán fàn shì zǒuhuí jiǔdiàn de."
          }
        ]
      }
    ]
  },
  "6": {
    "bai": 6,
    "zhTitle": "小雪，生日快乐！",
    "texts": [
      {
        "id": 1,
        "title": "课文 1",
        "type": "dialogue",
        "zhBlock": "王一雪：明天就是女儿的生日了。\n刘明：你不说，我还真忘了。我们给她准备个什么礼物呢？\n王一雪：她喜欢画画，你觉得画笔怎么样？\n刘明：就送画笔吧！\n王一雪：那我明天上午就去买。\n刘明：好的！我再给她买个大大的生日蛋糕。",
        "pyBlock": "Wáng Yīxuě: Míngtiān jiù shì nǚ'ér de shēngrì le.\nLiú Míng: Nǐ bù shuō, wǒ hái zhēn wàng le. Wǒmen gěi tā zhǔnbèi gè shénme lǐwù ne?\nWáng Yīxuě: Tā xǐhuan huà huà, nǐ juéde huàbǐ zěnmeyàng?\nLiú Míng: Jiù sòng huàbǐ ba!\nWáng Yīxuě: Nà wǒ míngtiān shàngwǔ jiù qù mǎi.\nLiú Míng: Hǎo de! Wǒ zài gěi tā mǎi gè dàdà de shēngrì dàngāo.",
        "lines": [
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "明天就是女儿的生日了。",
            "py": "Míngtiān jiù shì nǚ'ér de shēngrì le."
          },
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "你不说，我还真忘了。我们给她准备个什么礼物呢？",
            "py": "Nǐ bù shuō, wǒ hái zhēn wàng le. Wǒmen gěi tā zhǔnbèi gè shénme lǐwù ne?"
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "她喜欢画画，你觉得画笔怎么样？",
            "py": "Tā xǐhuan huà huà, nǐ juéde huàbǐ zěnmeyàng?"
          },
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "就送画笔吧！",
            "py": "Jiù sòng huàbǐ ba!"
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "那我明天上午就去买。",
            "py": "Nà wǒ míngtiān shàngwǔ jiù qù mǎi."
          },
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "好的！我再给她买个大大的生日蛋糕。",
            "py": "Hǎo de! Wǒ zài gěi tā mǎi gè dàdà de shēngrì dàngāo."
          }
        ]
      },
      {
        "id": 2,
        "title": "课文 2",
        "type": "dialogue",
        "zhBlock": "刘明：小雪，生日快乐！\n刘小明：姐姐，生日快乐！\n王一雪：小雪，这是爸爸、妈妈送你的礼物。\n刘明：你打开看看喜欢不喜欢。\n刘小雪：画笔！我很喜欢！\n王一雪：那你想画点儿什么？\n刘小雪：画我们的家！有爸爸、妈妈、弟弟，还有黑色的狗、白色的猫什么的。\n刘小明：那我要画一个穿白色衣服的姐姐。",
        "pyBlock": "Liú Míng: Xiǎoxuě, shēngrì kuàilè!\nLiú Xiǎomíng: Jiějie, shēngrì kuàilè!\nWáng Yīxuě: Xiǎoxuě, zhè shì bàba, māma sòng nǐ de lǐwù.\nLiú Míng: Nǐ dǎkāi kànkan xǐhuan bu xǐhuan.\nLiú Xiǎoxuě: Huàbǐ! Wǒ hěn xǐhuan!\nWáng Yīxuě: Nà nǐ xiǎng huà diǎnr shénme?\nLiú Xiǎoxuě: Huà wǒmen de jiā! Yǒu bàba, māma, dìdi, hái yǒu hēisè de gǒu, báisè de māo shénmede.\nLiú Xiǎomíng: Nà wǒ yào huà yí gè chuān báisè yīfu de jiějie.",
        "lines": [
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "小雪，生日快乐！",
            "py": "Xiǎoxuě, shēngrì kuàilè!"
          },
          {
            "speaker": "刘小明",
            "speakerPy": "Liú Xiǎomíng",
            "zh": "姐姐，生日快乐！",
            "py": "Jiějie, shēngrì kuàilè!"
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "小雪，这是爸爸、妈妈送你的礼物。",
            "py": "Xiǎoxuě, zhè shì bàba, māma sòng nǐ de lǐwù."
          },
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "你打开看看喜欢不喜欢。",
            "py": "Nǐ dǎkāi kànkan xǐhuan bu xǐhuan."
          },
          {
            "speaker": "刘小雪",
            "speakerPy": "Liú Xiǎoxuě",
            "zh": "画笔！我很喜欢！",
            "py": "Huàbǐ! Wǒ hěn xǐhuan!"
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "那你想画点儿什么？",
            "py": "Nà nǐ xiǎng huà diǎnr shénme?"
          },
          {
            "speaker": "刘小雪",
            "speakerPy": "Liú Xiǎoxuě",
            "zh": "画我们的家！有爸爸、妈妈、弟弟，还有黑色的狗、白色的猫什么的。",
            "py": "Huà wǒmen de jiā! Yǒu bàba, māma, dìdi, hái yǒu hēisè de gǒu, báisè de māo shénmede."
          },
          {
            "speaker": "刘小明",
            "speakerPy": "Liú Xiǎomíng",
            "zh": "那我要画一个穿白色衣服的姐姐。",
            "py": "Nà wǒ yào huà yí gè chuān báisè yīfu de jiějie."
          }
        ]
      },
      {
        "id": 3,
        "title": "课文 3",
        "type": "dialogue",
        "zhBlock": "刘明：小雪，看看今天有什么好吃的。\n刘小雪：长长的面条儿，大大的蛋糕。\n刘明：你看，还有鱼啊肉啊什么的，都是你喜欢吃的。\n刘小雪：谢谢爸爸、妈妈！\n王一雪：快去叫弟弟过来吃饭吧，吃完饭我们还要出去玩呢。\n刘小雪：过生日真好啊！\n王一雪：是的，过生日就要吃好吃的，还要高高兴兴地玩。",
        "pyBlock": "Liú Míng: Xiǎoxuě, kànkan jīntiān yǒu shénme hǎochī de.\nLiú Xiǎoxuě: Chángcháng de miàntiáor, dàdà de dàngāo.\nLiú Míng: Nǐ kàn, hái yǒu yú a ròu a shénmede, dōu shì nǐ xǐhuan chī de.\nLiú Xiǎoxuě: Xièxie bàba, māma!\nWáng Yīxuě: Kuài qù jiào dìdi guòlái chī fàn ba, chīwán fàn wǒmen hái yào chūqù wán ne.\nLiú Xiǎoxuě: Guò shēngrì zhēn hǎo a!\nWáng Yīxuě: Shì de, guò shēngrì jiù yào chī hǎochī de, hái yào gāogāoxìngxìng de wán.",
        "lines": [
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "小雪，看看今天有什么好吃的。",
            "py": "Xiǎoxuě, kànkan jīntiān yǒu shénme hǎochī de."
          },
          {
            "speaker": "刘小雪",
            "speakerPy": "Liú Xiǎoxuě",
            "zh": "长长的面条儿，大大的蛋糕。",
            "py": "Chángcháng de miàntiáor, dàdà de dàngāo."
          },
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "你看，还有鱼啊肉啊什么的，都是你喜欢吃的。",
            "py": "Nǐ kàn, hái yǒu yú a ròu a shénmede, dōu shì nǐ xǐhuan chī de."
          },
          {
            "speaker": "刘小雪",
            "speakerPy": "Liú Xiǎoxuě",
            "zh": "谢谢爸爸、妈妈！",
            "py": "Xièxie bàba, māma!"
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "快去叫弟弟过来吃饭吧，吃完饭我们还要出去玩呢。",
            "py": "Kuài qù jiào dìdi guòlái chī fàn ba, chīwán fàn wǒmen hái yào chūqù wán ne."
          },
          {
            "speaker": "刘小雪",
            "speakerPy": "Liú Xiǎoxuě",
            "zh": "过生日真好啊！",
            "py": "Guò shēngrì zhēn hǎo a!"
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "是的，过生日就要吃好吃的，还要高高兴兴地玩。",
            "py": "Shì de, guò shēngrì jiù yào chī hǎochī de, hái yào gāogāoxìngxìng de wán."
          }
        ]
      },
      {
        "id": 4,
        "title": "课文 4",
        "type": "narrative",
        "zhBlock": "今天是女儿的生日。我们买了蛋糕，做了面条儿，还做了鱼啊肉啊什么的。吃完晚饭，一家人去看了个电影。回家后，孩子们早早地就上床了。明天不上学，他们说要舒舒服服地睡一觉，让我们晚点儿叫他们起床。这是很忙、很累，但很快乐的一天。",
        "pyBlock": "Jīntiān shì nǚ'ér de shēngrì. Wǒmen mǎile dàngāo, zuòle miàntiáor, hái zuòle yú a ròu a shénmede. Chīwán wǎnfàn, yì jiā rén qù kànle gè diànyǐng. Huí jiā hòu, háizimen zǎozǎo de jiù shàng chuáng le. Míngtiān bú shàngxué, tāmen shuō yào shūshūfúfú de shuì yí jiào, ràng wǒmen wǎn diǎnr jiào tāmen qǐchuáng. Zhè shì hěn máng, hěn lèi, dàn hěn kuàilè de yì tiān.",
        "lines": [
          {
            "speaker": "",
            "speakerPy": "",
            "zh": "今天是女儿的生日。我们买了蛋糕，做了面条儿，还做了鱼啊肉啊什么的。吃完晚饭，一家人去看了个电影。回家后，孩子们早早地就上床了。明天不上学，他们说要舒舒服服地睡一觉，让我们晚点儿叫他们起床。这是很忙、很累，但很快乐的一天。",
            "py": "Jīntiān shì nǚ'ér de shēngrì. Wǒmen mǎile dàngāo, zuòle miàntiáor, hái zuòle yú a ròu a shénmede. Chīwán wǎnfàn, yì jiā rén qù kànle gè diànyǐng. Huí jiā hòu, háizimen zǎozǎo de jiù shàng chuáng le. Míngtiān bú shàngxué, tāmen shuō yào shūshūfúfú de shuì yí jiào, ràng wǒmen wǎn diǎnr jiào tāmen qǐchuáng. Zhè shì hěn máng, hěn lèi, dàn hěn kuàilè de yì tiān."
          }
        ]
      }
    ]
  },
  "7": {
    "bai": 7,
    "zhTitle": "他篮球打得很好",
    "texts": [
      {
        "id": 1,
        "title": "课文 1",
        "type": "dialogue",
        "zhBlock": "陈天中：安妮，你是什么时候从北京回来的？\n安妮：昨天下午。天中，你怎么一下课就往外跑？\n陈天中：我跟同学说好了，一起去打篮球。\n安妮：我也想跟你们一起玩。\n陈天中：没问题，走吧。",
        "pyBlock": "Chén Tiānzhōng: Ānnī, nǐ shì shénme shíhou cóng Běijīng huílái de?\nĀnnī: Zuótiān xiàwǔ. Tiānzhōng, nǐ zěnme yí xiàkè jiù wǎng wài pǎo?\nChén Tiānzhōng: Wǒ gēn tóngxué shuōhǎo le, yìqǐ qù dǎ lánqiú.\nĀnnī: Wǒ yě xiǎng gēn nǐmen yìqǐ wán.\nChén Tiānzhōng: Méi wèntí, zǒu ba.",
        "lines": [
          {
            "speaker": "陈天中",
            "speakerPy": "Chén Tiānzhōng",
            "zh": "安妮，你是什么时候从北京回来的？",
            "py": "Ānnī, nǐ shì shénme shíhou cóng Běijīng huílái de?"
          },
          {
            "speaker": "安妮",
            "speakerPy": "Ānnī",
            "zh": "昨天下午。天中，你怎么一下课就往外跑？",
            "py": "Zuótiān xiàwǔ. Tiānzhōng, nǐ zěnme yí xiàkè jiù wǎng wài pǎo?"
          },
          {
            "speaker": "陈天中",
            "speakerPy": "Chén Tiānzhōng",
            "zh": "我跟同学说好了，一起去打篮球。",
            "py": "Wǒ gēn tóngxué shuōhǎo le, yìqǐ qù dǎ lánqiú."
          },
          {
            "speaker": "安妮",
            "speakerPy": "Ānnī",
            "zh": "我也想跟你们一起玩。",
            "py": "Wǒ yě xiǎng gēn nǐmen yìqǐ wán."
          },
          {
            "speaker": "陈天中",
            "speakerPy": "Chén Tiānzhōng",
            "zh": "没问题，走吧。",
            "py": "Méi wèntí, zǒu ba."
          }
        ]
      },
      {
        "id": 2,
        "title": "课文 2",
        "type": "dialogue",
        "zhBlock": "安妮：天中，你是不是很喜欢打篮球？\n陈天中：没错。\n安妮：你还喜欢什么运动？\n陈天中：我还喜欢踢足球，一到星期天就跟朋友们去踢球。\n安妮：你踢得怎么样？\n陈天中：我踢得还可以。",
        "pyBlock": "Ānnī: Tiānzhōng, nǐ shì bu shì hěn xǐhuan dǎ lánqiú?\nChén Tiānzhōng: Méi cuò.\nĀnnī: Nǐ hái xǐhuan shénme yùndòng?\nChén Tiānzhōng: Wǒ hái xǐhuan tī zúqiú, yí dào Xīngqītiān jiù gēn péngyoumen qù tī qiú.\nĀnnī: Nǐ tī de zěnmeyàng?\nChén Tiānzhōng: Wǒ tī de hái kěyǐ.",
        "lines": [
          {
            "speaker": "安妮",
            "speakerPy": "Ānnī",
            "zh": "天中，你是不是很喜欢打篮球？",
            "py": "Tiānzhōng, nǐ shì bu shì hěn xǐhuan dǎ lánqiú?"
          },
          {
            "speaker": "陈天中",
            "speakerPy": "Chén Tiānzhōng",
            "zh": "没错。",
            "py": "Méi cuò."
          },
          {
            "speaker": "安妮",
            "speakerPy": "Ānnī",
            "zh": "你还喜欢什么运动？",
            "py": "Nǐ hái xǐhuan shénme yùndòng?"
          },
          {
            "speaker": "陈天中",
            "speakerPy": "Chén Tiānzhōng",
            "zh": "我还喜欢踢足球，一到星期天就跟朋友们去踢球。",
            "py": "Wǒ hái xǐhuan tī zúqiú, yí dào Xīngqītiān jiù gēn péngyoumen qù tī qiú."
          },
          {
            "speaker": "安妮",
            "speakerPy": "Ānnī",
            "zh": "你踢得怎么样？",
            "py": "Nǐ tī de zěnmeyàng?"
          },
          {
            "speaker": "陈天中",
            "speakerPy": "Chén Tiānzhōng",
            "zh": "我踢得还可以。",
            "py": "Wǒ tī de hái kěyǐ."
          }
        ]
      },
      {
        "id": 3,
        "title": "课文 3",
        "type": "dialogue",
        "zhBlock": "陈天中：你篮球打得怎么样？\n安妮：打得还可以。\n陈天中：跑步呢？你跑得快不快？\n安妮：我跑得不快，也不太喜欢跑步。\n陈天中：那你喜欢游泳吗？\n安妮：喜欢，但我游泳游得不快。",
        "pyBlock": "Chén Tiānzhōng: Nǐ lánqiú dǎ de zěnmeyàng?\nĀnnī: Dǎ de hái kěyǐ.\nChén Tiānzhōng: Pǎobù ne? Nǐ pǎo de kuài bu kuài?\nĀnnī: Wǒ pǎo de bú kuài, yě bú tài xǐhuan pǎobù.\nChén Tiānzhōng: Nà nǐ xǐhuan yóuyǒng ma?\nĀnnī: Xǐhuan, dàn wǒ yóuyǒng yóu de bú kuài.",
        "lines": [
          {
            "speaker": "陈天中",
            "speakerPy": "Chén Tiānzhōng",
            "zh": "你篮球打得怎么样？",
            "py": "Nǐ lánqiú dǎ de zěnmeyàng?"
          },
          {
            "speaker": "安妮",
            "speakerPy": "Ānnī",
            "zh": "打得还可以。",
            "py": "Dǎ de hái kěyǐ."
          },
          {
            "speaker": "陈天中",
            "speakerPy": "Chén Tiānzhōng",
            "zh": "跑步呢？你跑得快不快？",
            "py": "Pǎobù ne? Nǐ pǎo de kuài bu kuài?"
          },
          {
            "speaker": "安妮",
            "speakerPy": "Ānnī",
            "zh": "我跑得不快，也不太喜欢跑步。",
            "py": "Wǒ pǎo de bú kuài, yě bú tài xǐhuan pǎobù."
          },
          {
            "speaker": "陈天中",
            "speakerPy": "Chén Tiānzhōng",
            "zh": "那你喜欢游泳吗？",
            "py": "Nà nǐ xǐhuan yóuyǒng ma?"
          },
          {
            "speaker": "安妮",
            "speakerPy": "Ānnī",
            "zh": "喜欢，但我游泳游得不快。",
            "py": "Xǐhuan, dàn wǒ yóuyǒng yóu de bú kuài."
          }
        ]
      },
      {
        "id": 4,
        "title": "课文 4",
        "type": "narrative",
        "zhBlock": "我的爱好是运动。从上小学开始，我每天都跟爸爸去运动。现在我篮球打得很好，足球踢得不错，游泳游得也很快。我一有时间就去运动。",
        "pyBlock": "Wǒ de àihào shì yùndòng. Cóng shàng xiǎoxué kāishǐ, wǒ měi tiān dōu gēn bàba qù yùndòng. Xiànzài wǒ lánqiú dǎ de hěn hǎo, zúqiú tī de búcuò, yóuyǒng yóu de yě hěn kuài. Wǒ yì yǒu shíjiān jiù qù yùndòng.",
        "lines": [
          {
            "speaker": "",
            "speakerPy": "",
            "zh": "我的爱好是运动。从上小学开始，我每天都跟爸爸去运动。现在我篮球打得很好，足球踢得不错，游泳游得也很快。我一有时间就去运动。",
            "py": "Wǒ de àihào shì yùndòng. Cóng shàng xiǎoxué kāishǐ, wǒ měi tiān dōu gēn bàba qù yùndòng. Xiànzài wǒ lánqiú dǎ de hěn hǎo, zúqiú tī de búcuò, yóuyǒng yóu de yě hěn kuài. Wǒ yì yǒu shíjiān jiù qù yùndòng."
          }
        ]
      }
    ]
  },
  "8": {
    "bai": 8,
    "zhTitle": "虽然你忘了，但是我记得",
    "texts": [
      {
        "id": 1,
        "title": "课文 1",
        "type": "dialogue",
        "zhBlock": "王一雪：你看，这两块手表怎么样？\n刘明：都不错！\n王一雪：我喜欢左边这个。\n刘明：我也觉得左边的比右边的好看。\n王一雪：你看看要多少钱！\n刘明：真不便宜！八千八！",
        "pyBlock": "Wáng Yīxuě: Nǐ kàn, zhè liǎng kuài shǒubiǎo zěnmeyàng?\nLiú Míng: Dōu búcuò!\nWáng Yīxuě: Wǒ xǐhuan zuǒbian zhège.\nLiú Míng: Wǒ yě juéde zuǒbian de bǐ yòubian de hǎokàn.\nWáng Yīxuě: Nǐ kànkan yào duōshao qián!\nLiú Míng: Zhēn bù piányi! Bā qiān bā!",
        "lines": [
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "你看，这两块手表怎么样？",
            "py": "Nǐ kàn, zhè liǎng kuài shǒubiǎo zěnmeyàng?"
          },
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "都不错！",
            "py": "Dōu búcuò!"
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "我喜欢左边这个。",
            "py": "Wǒ xǐhuan zuǒbian zhège."
          },
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "我也觉得左边的比右边的好看。",
            "py": "Wǒ yě juéde zuǒbian de bǐ yòubian de hǎokàn."
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "你看看要多少钱！",
            "py": "Nǐ kànkan yào duōshao qián!"
          },
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "真不便宜！八千八！",
            "py": "Zhēn bù piányi! Bā qiān bā!"
          }
        ]
      },
      {
        "id": 2,
        "title": "课文 2",
        "type": "dialogue",
        "zhBlock": "刘明：今天有不少电影，我们看个电影吧。\n王一雪：好啊！我们看哪个？\n刘明：我记得你喜欢看爱情片，我们看那个爱情片，怎么样？\n王一雪：还是看这个吧，我看网上说这个电影比那个爱情片更有意思。\n刘明：好。我去买票。\n王一雪：到网上买吧，网上买比在这里买便宜。",
        "pyBlock": "Liú Míng: Jīntiān yǒu bù shǎo diànyǐng, wǒmen kàn gè diànyǐng ba.\nWáng Yīxuě: Hǎo a! Wǒmen kàn nǎge?\nLiú Míng: Wǒ jìde nǐ xǐhuan kàn àiqíngpiàn, wǒmen kàn nàge àiqíngpiàn, zěnmeyàng?\nWáng Yīxuě: Háishi kàn zhège ba, wǒ kàn wǎngshang shuō zhège diànyǐng bǐ nàge àiqíngpiàn gèng yǒu yìsi.\nLiú Míng: Hǎo. Wǒ qù mǎi piào.\nWáng Yīxuě: Dào wǎngshang mǎi ba, wǎngshang mǎi bǐ zài zhèlǐ mǎi piányi.",
        "lines": [
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "今天有不少电影，我们看个电影吧。",
            "py": "Jīntiān yǒu bù shǎo diànyǐng, wǒmen kàn gè diànyǐng ba."
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "好啊！我们看哪个？",
            "py": "Hǎo a! Wǒmen kàn nǎge?"
          },
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "我记得你喜欢看爱情片，我们看那个爱情片，怎么样？",
            "py": "Wǒ jìde nǐ xǐhuan kàn àiqíngpiàn, wǒmen kàn nàge àiqíngpiàn, zěnmeyàng?"
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "还是看这个吧，我看网上说这个电影比那个爱情片更有意思。",
            "py": "Háishi kàn zhège ba, wǒ kàn wǎngshang shuō zhège diànyǐng bǐ nàge àiqíngpiàn gèng yǒu yìsi."
          },
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "好。我去买票。",
            "py": "Hǎo. Wǒ qù mǎi piào."
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "到网上买吧，网上买比在这里买便宜。",
            "py": "Dào wǎngshang mǎi ba, wǎngshang mǎi bǐ zài zhèlǐ mǎi piányi."
          }
        ]
      },
      {
        "id": 3,
        "title": "课文 3",
        "type": "dialogue",
        "zhBlock": "刘明：您好！就要这几个菜吧，谢谢！\n王一雪：怎么点这么多菜？\n刘明：你想想，今天是几月几号？\n王一雪：8月27号。啊！我的生日！\n刘明：生日快乐！虽然你忘了，但是我记得。看看这是什么？\n王一雪：手表！吃饭、看电影、买手表，今天花了不少钱吧？\n刘明：虽然花了一些钱，但是我们过了一个快乐的生日。",
        "pyBlock": "Liú Míng: Nín hǎo! Jiù yào zhè jǐ gè cài ba, xièxie!\nWáng Yīxuě: Zěnme diǎn zhème duō cài?\nLiú Míng: Nǐ xiǎngxiang, jīntiān shì jǐ yuè jǐ hào?\nWáng Yīxuě: Bā yuè èrshíqī hào. À! Wǒ de shēngrì!\nLiú Míng: Shēngrì kuàilè! Suīrán nǐ wàng le, dànshì wǒ jìde. Kànkan zhè shì shénme?\nWáng Yīxuě: Shǒubiǎo! Chī fàn, kàn diànyǐng, mǎi shǒubiǎo, jīntiān huāle bù shǎo qián ba?\nLiú Míng: Suīrán huāle yìxiē qián, dànshì wǒmen guòle yí gè kuàilè de shēngrì.",
        "lines": [
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "您好！就要这几个菜吧，谢谢！",
            "py": "Nín hǎo! Jiù yào zhè jǐ gè cài ba, xièxie!"
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "怎么点这么多菜？",
            "py": "Zěnme diǎn zhème duō cài?"
          },
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "你想想，今天是几月几号？",
            "py": "Nǐ xiǎngxiang, jīntiān shì jǐ yuè jǐ hào?"
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "8月27号。啊！我的生日！",
            "py": "Bā yuè èrshíqī hào. À! Wǒ de shēngrì!"
          },
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "生日快乐！虽然你忘了，但是我记得。看看这是什么？",
            "py": "Shēngrì kuàilè! Suīrán nǐ wàng le, dànshì wǒ jìde. Kànkan zhè shì shénme?"
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "手表！吃饭、看电影、买手表，今天花了不少钱吧？",
            "py": "Shǒubiǎo! Chī fàn, kàn diànyǐng, mǎi shǒubiǎo, jīntiān huāle bù shǎo qián ba?"
          },
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "虽然花了一些钱，但是我们过了一个快乐的生日。",
            "py": "Suīrán huāle yìxiē qián, dànshì wǒmen guòle yí gè kuàilè de shēngrì."
          }
        ]
      },
      {
        "id": 4,
        "title": "课文 4",
        "type": "narrative",
        "zhBlock": "虽然妻子忘了今天是自己的生日，但是丈夫记得。丈夫请妻子去饭馆吃饭、去电影院看电影，还给妻子买了一块非常漂亮的手表。妻子觉得今天很快乐。",
        "pyBlock": "Suīrán qīzi wàngle jīntiān shì zìjǐ de shēngrì, dànshì zhàngfu jìde. Zhàngfu qǐng qīzi qù fànguǎn chī fàn, qù diànyǐngyuàn kàn diànyǐng, hái gěi qīzi mǎile yí kuài fēicháng piàoliang de shǒubiǎo. Qīzi juéde jīntiān hěn kuàilè.",
        "lines": [
          {
            "speaker": "",
            "speakerPy": "",
            "zh": "虽然妻子忘了今天是自己的生日，但是丈夫记得。丈夫请妻子去饭馆吃饭、去电影院看电影，还给妻子买了一块非常漂亮的手表。妻子觉得今天很快乐。",
            "py": "Suīrán qīzi wàngle jīntiān shì zìjǐ de shēngrì, dànshì zhàngfu jìde. Zhàngfu qǐng qīzi qù fànguǎn chī fàn, qù diànyǐngyuàn kàn diànyǐng, hái gěi qīzi mǎile yí kuài fēicháng piàoliang de shǒubiǎo. Qīzi juéde jīntiān hěn kuàilè."
          }
        ]
      }
    ]
  },
  "9": {
    "bai": 9,
    "zhTitle": "我去买杯奶茶",
    "texts": [
      {
        "id": 1,
        "title": "课文 1",
        "type": "dialogue",
        "zhBlock": "王一雪：儿子的裤子坏了，我们给他买条新的吧。\n刘明：好啊。\n王一雪：你看这条黑色的怎么样？\n刘明：没有你上次买的那条好看。\n王一雪：旁边那个男孩儿就穿了这样的裤子，我觉得很好看啊！\n刘明：儿子的个子没有他那么高，穿上就不会太好看。\n王一雪：好吧，我们再去那边看看。",
        "pyBlock": "Wáng Yīxuě: Érzi de kùzi huài le, wǒmen gěi tā mǎi tiáo xīn de ba.\nLiú Míng: Hǎo a.\nWáng Yīxuě: Nǐ kàn zhè tiáo hēisè de zěnmeyàng?\nLiú Míng: Méiyǒu nǐ shàng cì mǎi de nà tiáo hǎokàn.\nWáng Yīxuě: Pángbiān nàge nánháir jiù chuānle zhèyàng de kùzi, wǒ juéde hěn hǎokàn a!\nLiú Míng: Érzi de gèzi méiyǒu tā nàme gāo, chuānshàng jiù bú huì tài hǎokàn.\nWáng Yīxuě: Hǎo ba, wǒmen zài qù nàbiān kànkan.",
        "lines": [
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "儿子的裤子坏了，我们给他买条新的吧。",
            "py": "Érzi de kùzi huài le, wǒmen gěi tā mǎi tiáo xīn de ba."
          },
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "好啊。",
            "py": "Hǎo a."
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "你看这条黑色的怎么样？",
            "py": "Nǐ kàn zhè tiáo hēisè de zěnmeyàng?"
          },
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "没有你上次买的那条好看。",
            "py": "Méiyǒu nǐ shàng cì mǎi de nà tiáo hǎokàn."
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "旁边那个男孩儿就穿了这样的裤子，我觉得很好看啊！",
            "py": "Pángbiān nàge nánháir jiù chuānle zhèyàng de kùzi, wǒ juéde hěn hǎokàn a!"
          },
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "儿子的个子没有他那么高，穿上就不会太好看。",
            "py": "Érzi de gèzi méiyǒu tā nàme gāo, chuānshàng jiù bú huì tài hǎokàn."
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "好吧，我们再去那边看看。",
            "py": "Hǎo ba, wǒmen zài qù nàbiān kànkan."
          }
        ]
      },
      {
        "id": 2,
        "title": "课文 2",
        "type": "dialogue",
        "zhBlock": "王一雪：门口有家奶茶店。你想喝杯奶茶吗？\n刘明：我想喝咖啡，还是去咖啡店吧。\n王一雪：咖啡店离这儿有点儿远。\n刘明：没关系，那家店的咖啡很好喝。\n王一雪：那你等一下，我去买杯奶茶。\n刘明：你不想喝咖啡吗？\n王一雪：喝了咖啡，晚上就别想睡觉了。",
        "pyBlock": "Wáng Yīxuě: Ménkǒu yǒu jiā nǎichádiàn. Nǐ xiǎng hē bēi nǎichá ma?\nLiú Míng: Wǒ xiǎng hē kāfēi, háishi qù kāfēidiàn ba.\nWáng Yīxuě: Kāfēidiàn lí zhèr yǒudiǎnr yuǎn.\nLiú Míng: Méi guānxi, nà jiā diàn de kāfēi hěn hǎohē.\nWáng Yīxuě: Nà nǐ děng yíxià, wǒ qù mǎi bēi nǎichá.\nLiú Míng: Nǐ bù xiǎng hē kāfēi ma?\nWáng Yīxuě: Hēle kāfēi, wǎnshang jiù bié xiǎng shuì jiào le.",
        "lines": [
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "门口有家奶茶店。你想喝杯奶茶吗？",
            "py": "Ménkǒu yǒu jiā nǎichádiàn. Nǐ xiǎng hē bēi nǎichá ma?"
          },
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "我想喝咖啡，还是去咖啡店吧。",
            "py": "Wǒ xiǎng hē kāfēi, háishi qù kāfēidiàn ba."
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "咖啡店离这儿有点儿远。",
            "py": "Kāfēidiàn lí zhèr yǒudiǎnr yuǎn."
          },
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "没关系，那家店的咖啡很好喝。",
            "py": "Méi guānxi, nà jiā diàn de kāfēi hěn hǎohē."
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "那你等一下，我去买杯奶茶。",
            "py": "Nà nǐ děng yíxià, wǒ qù mǎi bēi nǎichá."
          },
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "你不想喝咖啡吗？",
            "py": "Nǐ bù xiǎng hē kāfēi ma?"
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "喝了咖啡，晚上就别想睡觉了。",
            "py": "Hēle kāfēi, wǎnshang jiù bié xiǎng shuì jiào le."
          }
        ]
      },
      {
        "id": 3,
        "title": "课文 3",
        "type": "dialogue",
        "zhBlock": "刘明：我们打车回去吧。\n王一雪：这里离家很近，还是走路吧。\n刘明：要走多长时间？\n王一雪：走半个多小时就到了。\n刘明：好的。每天上下班都坐车，今天运动运动吧。",
        "pyBlock": "Liú Míng: Wǒmen dǎchē huíqù ba.\nWáng Yīxuě: Zhèlǐ lí jiā hěn jìn, háishi zǒulù ba.\nLiú Míng: Yào zǒu duō cháng shíjiān?\nWáng Yīxuě: Zǒu bàn gè duō xiǎoshí jiù dào le.\nLiú Míng: Hǎo de. Měi tiān shàng xià bān dōu zuò chē, jīntiān yùndòng yùndòng ba.",
        "lines": [
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "我们打车回去吧。",
            "py": "Wǒmen dǎchē huíqù ba."
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "这里离家很近，还是走路吧。",
            "py": "Zhèlǐ lí jiā hěn jìn, háishi zǒulù ba."
          },
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "要走多长时间？",
            "py": "Yào zǒu duō cháng shíjiān?"
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "走半个多小时就到了。",
            "py": "Zǒu bàn gè duō xiǎoshí jiù dào le."
          },
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "好的。每天上下班都坐车，今天运动运动吧。",
            "py": "Hǎo de. Měi tiān shàng xià bān dōu zuò chē, jīntiān yùndòng yùndòng ba."
          }
        ]
      },
      {
        "id": 4,
        "title": "课文 4",
        "type": "narrative",
        "zhBlock": "这周刘明休息，我下班后跟他去了一家商店。商店里边的衣服没有大商场里的好看。我们没有买到喜欢的衣服，从商店出来就到咖啡店坐了坐。因为想运动运动，所以喝完东西，我们就走回家了。",
        "pyBlock": "Zhè zhōu Liú Míng xiūxi, wǒ xiàbān hòu gēn tā qùle yì jiā shāngdiàn. Shāngdiàn lǐbian de yīfu méiyǒu dà shāngchǎng li de hǎokàn. Wǒmen méiyǒu mǎidào xǐhuan de yīfu, cóng shāngdiàn chūlái jiù dào kāfēidiàn zuòle zuò. Yīnwèi xiǎng yùndòng yùndòng, suǒyǐ hēwán dōngxi, wǒmen jiù zǒuhuí jiā le.",
        "lines": [
          {
            "speaker": "",
            "speakerPy": "",
            "zh": "这周刘明休息，我下班后跟他去了一家商店。商店里边的衣服没有大商场里的好看。我们没有买到喜欢的衣服，从商店出来就到咖啡店坐了坐。因为想运动运动，所以喝完东西，我们就走回家了。",
            "py": "Zhè zhōu Liú Míng xiūxi, wǒ xiàbān hòu gēn tā qùle yì jiā shāngdiàn. Shāngdiàn lǐbian de yīfu méiyǒu dà shāngchǎng li de hǎokàn. Wǒmen méiyǒu mǎidào xǐhuan de yīfu, cóng shāngdiàn chūlái jiù dào kāfēidiàn zuòle zuò. Yīnwèi xiǎng yùndòng yùndòng, suǒyǐ hēwán dōngxi, wǒmen jiù zǒuhuí jiā le."
          }
        ]
      }
    ]
  },
  "10": {
    "bai": 10,
    "zhTitle": "就要考试了",
    "texts": [
      {
        "id": 1,
        "title": "课文 1",
        "type": "dialogue",
        "zhBlock": "刘明：小明，你们明天开学，你准备好了吗？\n刘小明：明天就开学啊？爸爸，我的书包你看见了吗？\n刘明：书包在门后面。\n刘小明：书在哪儿呢？笔呢？\n刘明：书在床上，笔在桌子上。\n刘小明：太好了！现在都准备好了。\n刘明：这次爸爸帮你，下次你自己准备，好不好？",
        "pyBlock": "Liú Míng: Xiǎomíng, nǐmen míngtiān kāixué, nǐ zhǔnbèi hǎo le ma?\nLiú Xiǎomíng: Míngtiān jiù kāixué a? Bàba, wǒ de shūbāo nǐ kànjiànle ma?\nLiú Míng: Shūbāo zài mén hòumiàn.\nLiú Xiǎomíng: Shū zài nǎr ne? Bǐ ne?\nLiú Míng: Shū zài chuáng shang, bǐ zài zhuōzi shang.\nLiú Xiǎomíng: Tài hǎo le! Xiànzài dōu zhǔnbèi hǎo le.\nLiú Míng: Zhè cì bàba bāng nǐ, xià cì nǐ zìjǐ zhǔnbèi, hǎo bu hǎo?",
        "lines": [
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "小明，你们明天开学，你准备好了吗？",
            "py": "Xiǎomíng, nǐmen míngtiān kāixué, nǐ zhǔnbèi hǎo le ma?"
          },
          {
            "speaker": "刘小明",
            "speakerPy": "Liú Xiǎomíng",
            "zh": "明天就开学啊？爸爸，我的书包你看见了吗？",
            "py": "Míngtiān jiù kāixué a? Bàba, wǒ de shūbāo nǐ kànjiànle ma?"
          },
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "书包在门后面。",
            "py": "Shūbāo zài mén hòumiàn."
          },
          {
            "speaker": "刘小明",
            "speakerPy": "Liú Xiǎomíng",
            "zh": "书在哪儿呢？笔呢？",
            "py": "Shū zài nǎr ne? Bǐ ne?"
          },
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "书在床上，笔在桌子上。",
            "py": "Shū zài chuáng shang, bǐ zài zhuōzi shang."
          },
          {
            "speaker": "刘小明",
            "speakerPy": "Liú Xiǎomíng",
            "zh": "太好了！现在都准备好了。",
            "py": "Tài hǎo le! Xiànzài dōu zhǔnbèi hǎo le."
          },
          {
            "speaker": "刘明",
            "speakerPy": "Liú Míng",
            "zh": "这次爸爸帮你，下次你自己准备，好不好？",
            "py": "Zhè cì bàba bāng nǐ, xià cì nǐ zìjǐ zhǔnbèi, hǎo bu hǎo?"
          }
        ]
      },
      {
        "id": 2,
        "title": "课文 2",
        "type": "dialogue",
        "zhBlock": "王一雪：小雪，你在做什么呢？\n刘小雪：明天考试，我在看书呢。\n王一雪：这些词要好好看看。\n刘小雪：我看过了，意思都懂了。\n王一雪：你的本子呢？本子上做错的题也要看一看。\n刘小雪：妈妈，是您准备考试还是我准备考试？",
        "pyBlock": "Wáng Yīxuě: Xiǎoxuě, nǐ zài zuò shénme ne?\nLiú Xiǎoxuě: Míngtiān kǎoshì, wǒ zài kàn shū ne.\nWáng Yīxuě: Zhèxiē cí yào hǎohǎo kànkan.\nLiú Xiǎoxuě: Wǒ kànguo le, yìsi dōu dǒng le.\nWáng Yīxuě: Nǐ de běnzi ne? Běnzi shang zuòcuò de tí yě yào kàn yi kàn.\nLiú Xiǎoxuě: Māma, shì nín zhǔnbèi kǎoshì háishi wǒ zhǔnbèi kǎoshì?",
        "lines": [
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "小雪，你在做什么呢？",
            "py": "Xiǎoxuě, nǐ zài zuò shénme ne?"
          },
          {
            "speaker": "刘小雪",
            "speakerPy": "Liú Xiǎoxuě",
            "zh": "明天考试，我在看书呢。",
            "py": "Míngtiān kǎoshì, wǒ zài kàn shū ne."
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "这些词要好好看看。",
            "py": "Zhèxiē cí yào hǎohǎo kànkan."
          },
          {
            "speaker": "刘小雪",
            "speakerPy": "Liú Xiǎoxuě",
            "zh": "我看过了，意思都懂了。",
            "py": "Wǒ kànguo le, yìsi dōu dǒng le."
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "你的本子呢？本子上做错的题也要看一看。",
            "py": "Nǐ de běnzi ne? Běnzi shang zuòcuò de tí yě yào kàn yi kàn."
          },
          {
            "speaker": "刘小雪",
            "speakerPy": "Liú Xiǎoxuě",
            "zh": "妈妈，是您准备考试还是我准备考试？",
            "py": "Māma, shì nín zhǔnbèi kǎoshì háishi wǒ zhǔnbèi kǎoshì?"
          }
        ]
      },
      {
        "id": 3,
        "title": "课文 3",
        "type": "dialogue",
        "zhBlock": "刘小雪：妈妈，我回来了！\n王一雪：我买了奶茶，就在桌子上，你自己拿。\n刘小雪：谢谢妈妈！\n王一雪：今天考试考得怎么样？\n刘小雪：我觉得比上次好。\n王一雪：真不错！饭菜快要做好了，你叫弟弟一起去洗手吧。\n刘小明：妈妈，我是第一名，姐姐还没洗完呢。\n王一雪：你洗得真快啊！",
        "pyBlock": "Liú Xiǎoxuě: Māma, wǒ huílái le!\nWáng Yīxuě: Wǒ mǎile nǎichá, jiù zài zhuōzi shang, nǐ zìjǐ ná.\nLiú Xiǎoxuě: Xièxie māma!\nWáng Yīxuě: Jīntiān kǎoshì kǎo de zěnmeyàng?\nLiú Xiǎoxuě: Wǒ juéde bǐ shàng cì hǎo.\nWáng Yīxuě: Zhēn búcuò! Fàncài kuàiyào zuòhǎo le, nǐ jiào dìdi yìqǐ qù xǐshǒu ba.\nLiú Xiǎomíng: Māma, wǒ shì dì-yī míng, jiějie hái méi xǐwán ne.\nWáng Yīxuě: Nǐ xǐ de zhēn kuài a!",
        "lines": [
          {
            "speaker": "刘小雪",
            "speakerPy": "Liú Xiǎoxuě",
            "zh": "妈妈，我回来了！",
            "py": "Māma, wǒ huílái le!"
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "我买了奶茶，就在桌子上，你自己拿。",
            "py": "Wǒ mǎile nǎichá, jiù zài zhuōzi shang, nǐ zìjǐ ná."
          },
          {
            "speaker": "刘小雪",
            "speakerPy": "Liú Xiǎoxuě",
            "zh": "谢谢妈妈！",
            "py": "Xièxie māma!"
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "今天考试考得怎么样？",
            "py": "Jīntiān kǎoshì kǎo de zěnmeyàng?"
          },
          {
            "speaker": "刘小雪",
            "speakerPy": "Liú Xiǎoxuě",
            "zh": "我觉得比上次好。",
            "py": "Wǒ juéde bǐ shàng cì hǎo."
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "真不错！饭菜快要做好了，你叫弟弟一起去洗手吧。",
            "py": "Zhēn búcuò! Fàncài kuàiyào zuòhǎo le, nǐ jiào dìdi yìqǐ qù xǐshǒu ba."
          },
          {
            "speaker": "刘小明",
            "speakerPy": "Liú Xiǎomíng",
            "zh": "妈妈，我是第一名，姐姐还没洗完呢。",
            "py": "Māma, wǒ shì dì-yī míng, jiějie hái méi xǐwán ne."
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "你洗得真快啊！",
            "py": "Nǐ xǐ de zhēn kuài a!"
          }
        ]
      },
      {
        "id": 4,
        "title": "课文 4",
        "type": "narrative",
        "zhBlock": "快要开学了，爸爸帮弟弟准备书包、本子和笔。就要考试了，妈妈让我看书、看做错的题。我们上学，爸爸、妈妈比我们还忙。我问他们：“是我和弟弟上学还是你们上学？”我问完，他们都笑了。",
        "pyBlock": "Kuàiyào kāixué le, bàba bāng dìdi zhǔnbèi shūbāo, běnzi hé bǐ. Jiù yào kǎoshì le, māma ràng wǒ kàn shū, kàn zuòcuò de tí. Wǒmen shàngxué, bàba, māma bǐ wǒmen hái máng. Wǒ wèn tāmen: “Shì wǒ hé dìdi shàngxué háishi nǐmen shàngxué?” Wǒ wènwán, tāmen dōu xiào le.",
        "lines": [
          {
            "speaker": "",
            "speakerPy": "",
            "zh": "快要开学了，爸爸帮弟弟准备书包、本子和笔。就要考试了，妈妈让我看书、看做错的题。我们上学，爸爸、妈妈比我们还忙。我问他们：“是我和弟弟上学还是你们上学？”我问完，他们都笑了。",
            "py": "Kuàiyào kāixué le, bàba bāng dìdi zhǔnbèi shūbāo, běnzi hé bǐ. Jiù yào kǎoshì le, māma ràng wǒ kàn shū, kàn zuòcuò de tí. Wǒmen shàngxué, bàba, māma bǐ wǒmen hái máng. Wǒ wèn tāmen: “Shì wǒ hé dìdi shàngxué háishi nǐmen shàngxué?” Wǒ wènwán, tāmen dōu xiào le."
          }
        ]
      }
    ]
  },
  "11": {
    "bai": 11,
    "zhTitle": "我最喜欢吃中国菜",
    "texts": [
      {
        "id": 1,
        "title": "课文 1",
        "type": "dialogue",
        "zhBlock": "王一飞：家月，都下课了，你怎么还不回家？\n白家月：我头疼，不太舒服。\n王一飞：你这几天经常头疼，去医院看看吧。\n白家月：我想休息一下，现在不能动，一动就疼。\n王一飞：那你在这儿坐着，我去开车，一会儿送你去医院。\n白家月：谢谢王老师。",
        "pyBlock": "Wáng Yīfēi: Jiāyuè, dōu xiàkè le, nǐ zěnme hái bù huí jiā?\nBái Jiāyuè: Wǒ tóuténg, bú tài shūfu.\nWáng Yīfēi: Nǐ zhè jǐ tiān jīngcháng tóuténg, qù yīyuàn kànkan ba.\nBái Jiāyuè: Wǒ xiǎng xiūxi yíxià, xiànzài bù néng dòng, yí dòng jiù téng.\nWáng Yīfēi: Nà nǐ zài zhèr zuòzhe, wǒ qù kāichē, yíhuìr sòng nǐ qù yīyuàn.\nBái Jiāyuè: Xièxie Wáng lǎoshī.",
        "lines": [
          {
            "speaker": "王一飞",
            "speakerPy": "Wáng Yīfēi",
            "zh": "家月，都下课了，你怎么还不回家？",
            "py": "Jiāyuè, dōu xiàkè le, nǐ zěnme hái bù huí jiā?"
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "我头疼，不太舒服。",
            "py": "Wǒ tóuténg, bú tài shūfu."
          },
          {
            "speaker": "王一飞",
            "speakerPy": "Wáng Yīfēi",
            "zh": "你这几天经常头疼，去医院看看吧。",
            "py": "Nǐ zhè jǐ tiān jīngcháng tóuténg, qù yīyuàn kànkan ba."
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "我想休息一下，现在不能动，一动就疼。",
            "py": "Wǒ xiǎng xiūxi yíxià, xiànzài bù néng dòng, yí dòng jiù téng."
          },
          {
            "speaker": "王一飞",
            "speakerPy": "Wáng Yīfēi",
            "zh": "那你在这儿坐着，我去开车，一会儿送你去医院。",
            "py": "Nà nǐ zài zhèr zuòzhe, wǒ qù kāichē, yíhuìr sòng nǐ qù yīyuàn."
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "谢谢王老师。",
            "py": "Xièxie Wáng lǎoshī."
          }
        ]
      },
      {
        "id": 2,
        "title": "课文 2",
        "type": "dialogue",
        "zhBlock": "王一飞：现在路上车多，还下着雪，我开慢一点儿。\n白家月：没问题，现在头没那么疼了。\n王一飞：好。李文来电话了，你帮我接一下。\n白家月：喂，李文，王老师开着车呢，你找她有事吗？\n李文：没什么事。今天雪这么大，你们开车去哪儿啊？\n白家月：去医院，我头有点儿疼。\n李文：那我一会儿去看看你。",
        "pyBlock": "Wáng Yīfēi: Xiànzài lùshang chē duō, hái xiàzhe xuě, wǒ kāi màn yìdiǎnr.\nBái Jiāyuè: Méi wèntí, xiànzài tóu méi nàme téng le.\nWáng Yīfēi: Hǎo. Lǐ Wén lái diànhuà le, nǐ bāng wǒ jiē yíxià.\nBái Jiāyuè: Wèi, Lǐ Wén, Wáng lǎoshī kāizhe chē ne, nǐ zhǎo tā yǒu shì ma?\nLǐ Wén: Méi shénme shì. Jīntiān xuě zhème dà, nǐmen kāichē qù nǎr a?\nBái Jiāyuè: Qù yīyuàn, wǒ tóu yǒudiǎnr téng.\nLǐ Wén: Nà wǒ yíhuìr qù kànkan nǐ.",
        "lines": [
          {
            "speaker": "王一飞",
            "speakerPy": "Wáng Yīfēi",
            "zh": "现在路上车多，还下着雪，我开慢一点儿。",
            "py": "Xiànzài lùshang chē duō, hái xiàzhe xuě, wǒ kāi màn yìdiǎnr."
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "没问题，现在头没那么疼了。",
            "py": "Méi wèntí, xiànzài tóu méi nàme téng le."
          },
          {
            "speaker": "王一飞",
            "speakerPy": "Wáng Yīfēi",
            "zh": "好。李文来电话了，你帮我接一下。",
            "py": "Hǎo. Lǐ Wén lái diànhuà le, nǐ bāng wǒ jiē yíxià."
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "喂，李文，王老师开着车呢，你找她有事吗？",
            "py": "Wèi, Lǐ Wén, Wáng lǎoshī kāizhe chē ne, nǐ zhǎo tā yǒu shì ma?"
          },
          {
            "speaker": "李文",
            "speakerPy": "Lǐ Wén",
            "zh": "没什么事。今天雪这么大，你们开车去哪儿啊？",
            "py": "Méi shénme shì. Jīntiān xuě zhème dà, nǐmen kāichē qù nǎr a?"
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "去医院，我头有点儿疼。",
            "py": "Qù yīyuàn, wǒ tóu yǒudiǎnr téng."
          },
          {
            "speaker": "李文",
            "speakerPy": "Lǐ Wén",
            "zh": "那我一会儿去看看你。",
            "py": "Nà wǒ yíhuìr qù kànkan nǐ."
          }
        ]
      },
      {
        "id": 3,
        "title": "课文 3",
        "type": "dialogue",
        "zhBlock": "王一飞：李文，快请进！\n李文：家月，你怎么样了？头还疼吗？\n白家月：不那么疼了。医生开了一些药，吃完就好多了。\n李文：那就好！\n王一飞：家月，你想不想吃点儿东西？\n李文：吃点儿吧，身体不舒服时更要好好吃饭。\n王一飞：吃点儿什么呢？你最喜欢吃中国菜，我做几个中国菜吧。\n白家月：好的，谢谢王老师。",
        "pyBlock": "Wáng Yīfēi: Lǐ Wén, kuài qǐng jìn!\nLǐ Wén: Jiāyuè, nǐ zěnmeyàng le? Tóu hái téng ma?\nBái Jiāyuè: Bú nàme téng le. Yīshēng kāile yìxiē yào, chīwán jiù hǎoduō le.\nLǐ Wén: Nà jiù hǎo!\nWáng Yīfēi: Jiāyuè, nǐ xiǎng bu xiǎng chī diǎnr dōngxi?\nLǐ Wén: Chī diǎnr ba, shēntǐ bù shūfu shí gèng yào hǎohǎo chī fàn.\nWáng Yīfēi: Chī diǎnr shénme ne? Nǐ zuì xǐhuan chī Zhōngguó cài, wǒ zuò jǐ gè Zhōngguó cài ba.\nBái Jiāyuè: Hǎo de, xièxie Wáng lǎoshī.",
        "lines": [
          {
            "speaker": "王一飞",
            "speakerPy": "Wáng Yīfēi",
            "zh": "李文，快请进！",
            "py": "Lǐ Wén, kuài qǐng jìn!"
          },
          {
            "speaker": "李文",
            "speakerPy": "Lǐ Wén",
            "zh": "家月，你怎么样了？头还疼吗？",
            "py": "Jiāyuè, nǐ zěnmeyàng le? Tóu hái téng ma?"
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "不那么疼了。医生开了一些药，吃完就好多了。",
            "py": "Bú nàme téng le. Yīshēng kāile yìxiē yào, chīwán jiù hǎoduō le."
          },
          {
            "speaker": "李文",
            "speakerPy": "Lǐ Wén",
            "zh": "那就好！",
            "py": "Nà jiù hǎo!"
          },
          {
            "speaker": "王一飞",
            "speakerPy": "Wáng Yīfēi",
            "zh": "家月，你想不想吃点儿东西？",
            "py": "Jiāyuè, nǐ xiǎng bu xiǎng chī diǎnr dōngxi?"
          },
          {
            "speaker": "李文",
            "speakerPy": "Lǐ Wén",
            "zh": "吃点儿吧，身体不舒服时更要好好吃饭。",
            "py": "Chī diǎnr ba, shēntǐ bù shūfu shí gèng yào hǎohǎo chī fàn."
          },
          {
            "speaker": "王一飞",
            "speakerPy": "Wáng Yīfēi",
            "zh": "吃点儿什么呢？你最喜欢吃中国菜，我做几个中国菜吧。",
            "py": "Chī diǎnr shénme ne? Nǐ zuì xǐhuan chī Zhōngguó cài, wǒ zuò jǐ gè Zhōngguó cài ba."
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "好的，谢谢王老师。",
            "py": "Hǎo de, xièxie Wáng lǎoshī."
          }
        ]
      },
      {
        "id": 4,
        "title": "课文 4",
        "type": "narrative",
        "zhBlock": "我这几天经常头疼，从药店买了点儿药，没去医院。今天下课后，王老师看我不舒服，就送我去医院了。从医院回来，李文也来看我了。现在他们都回去了，我也要睡觉了。",
        "pyBlock": "Wǒ zhè jǐ tiān jīngcháng tóuténg, cóng yàodiàn mǎile diǎnr yào, méi qù yīyuàn. Jīntiān xiàkè hòu, Wáng lǎoshī kàn wǒ bù shūfu, jiù sòng wǒ qù yīyuàn le. Cóng yīyuàn huílái, Lǐ Wén yě lái kàn wǒ le. Xiànzài tāmen dōu huíqù le, wǒ yě yào shuì jiào le.",
        "lines": [
          {
            "speaker": "",
            "speakerPy": "",
            "zh": "我这几天经常头疼，从药店买了点儿药，没去医院。今天下课后，王老师看我不舒服，就送我去医院了。从医院回来，李文也来看我了。现在他们都回去了，我也要睡觉了。",
            "py": "Wǒ zhè jǐ tiān jīngcháng tóuténg, cóng yàodiàn mǎile diǎnr yào, méi qù yīyuàn. Jīntiān xiàkè hòu, Wáng lǎoshī kàn wǒ bù shūfu, jiù sòng wǒ qù yīyuàn le. Cóng yīyuàn huílái, Lǐ Wén yě lái kàn wǒ le. Xiànzài tāmen dōu huíqù le, wǒ yě yào shuì jiào le."
          }
        ]
      }
    ]
  },
  "12": {
    "bai": 12,
    "zhTitle": "这里比北京冷多了",
    "texts": [
      {
        "id": 1,
        "title": "课文 1",
        "type": "dialogue",
        "zhBlock": "王一雪：喂，家月，是你啊！有什么事情吗？\n白家月：没什么事，就想跟您说说话。\n王一雪：好啊。你今天没课吗？\n白家月：下午有课。您那里天气怎么样？\n王一雪：北京这几天虽然是晴天，但是有点儿冷。\n白家月：我这里比北京冷多了，外边还正下着雪呢！",
        "pyBlock": "Wáng Yīxuě: Wèi, Jiāyuè, shì nǐ a! Yǒu shénme shìqing ma?\nBái Jiāyuè: Méi shénme shì, jiù xiǎng gēn nín shuōshuo huà.\nWáng Yīxuě: Hǎo a. Nǐ jīntiān méi kè ma?\nBái Jiāyuè: Xiàwǔ yǒu kè. Nín nàlǐ tiānqì zěnmeyàng?\nWáng Yīxuě: Běijīng zhè jǐ tiān suīrán shì qíngtiān, dànshì yǒudiǎnr lěng.\nBái Jiāyuè: Wǒ zhèlǐ bǐ Běijīng lěng duō le, wàibian hái zhèng xiàzhe xuě ne!",
        "lines": [
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "喂，家月，是你啊！有什么事情吗？",
            "py": "Wèi, Jiāyuè, shì nǐ a! Yǒu shénme shìqing ma?"
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "没什么事，就想跟您说说话。",
            "py": "Méi shénme shì, jiù xiǎng gēn nín shuōshuo huà."
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "好啊。你今天没课吗？",
            "py": "Hǎo a. Nǐ jīntiān méi kè ma?"
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "下午有课。您那里天气怎么样？",
            "py": "Xiàwǔ yǒu kè. Nín nàlǐ tiānqì zěnmeyàng?"
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "北京这几天虽然是晴天，但是有点儿冷。",
            "py": "Běijīng zhè jǐ tiān suīrán shì qíngtiān, dànshì yǒudiǎnr lěng."
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "我这里比北京冷多了，外边还正下着雪呢！",
            "py": "Wǒ zhèlǐ bǐ Běijīng lěng duō le, wàibian hái zhèng xiàzhe xuě ne!"
          }
        ]
      },
      {
        "id": 2,
        "title": "课文 2",
        "type": "dialogue",
        "zhBlock": "王一雪：喂，一飞，听家月说你那边下雪了，下得大不大？\n王一飞：今天不大，昨天比今天下得大。\n王一雪：天气不好，你去外面的时候多穿点儿衣服。\n王一飞：这几天我在网上上课，没出去过。\n王一雪：那就好，有事记得给我打电话。\n王一飞：好的。现在不下雪了，我出去买点儿吃的。\n王一雪：一次多买点儿，阴天下雪什么的就少出去吧。",
        "pyBlock": "Wáng Yīxuě: Wèi, Yīfēi, tīng Jiāyuè shuō nǐ nàbiān xià xuě le, xià de dà bu dà?\nWáng Yīfēi: Jīntiān bú dà, zuótiān bǐ jīntiān xià de dà.\nWáng Yīxuě: Tiānqì bù hǎo, nǐ qù wàimiàn de shíhou duō chuān diǎnr yīfu.\nWáng Yīfēi: Zhè jǐ tiān wǒ zài wǎngshang shàngkè, méi chūqùguo.\nWáng Yīxuě: Nà jiù hǎo, yǒu shì jìde gěi wǒ dǎ diànhuà.\nWáng Yīfēi: Hǎo de. Xiànzài bú xià xuě le, wǒ chūqù mǎi diǎnr chī de.\nWáng Yīxuě: Yí cì duō mǎi diǎnr, yīntiān xià xuě shénmede jiù shǎo chūqù ba.",
        "lines": [
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "喂，一飞，听家月说你那边下雪了，下得大不大？",
            "py": "Wèi, Yīfēi, tīng Jiāyuè shuō nǐ nàbiān xià xuě le, xià de dà bu dà?"
          },
          {
            "speaker": "王一飞",
            "speakerPy": "Wáng Yīfēi",
            "zh": "今天不大，昨天比今天下得大。",
            "py": "Jīntiān bú dà, zuótiān bǐ jīntiān xià de dà."
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "天气不好，你去外面的时候多穿点儿衣服。",
            "py": "Tiānqì bù hǎo, nǐ qù wàimiàn de shíhou duō chuān diǎnr yīfu."
          },
          {
            "speaker": "王一飞",
            "speakerPy": "Wáng Yīfēi",
            "zh": "这几天我在网上上课，没出去过。",
            "py": "Zhè jǐ tiān wǒ zài wǎngshang shàngkè, méi chūqùguo."
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "那就好，有事记得给我打电话。",
            "py": "Nà jiù hǎo, yǒu shì jìde gěi wǒ dǎ diànhuà."
          },
          {
            "speaker": "王一飞",
            "speakerPy": "Wáng Yīfēi",
            "zh": "好的。现在不下雪了，我出去买点儿吃的。",
            "py": "Hǎo de. Xiànzài bú xià xuě le, wǒ chūqù mǎi diǎnr chī de."
          },
          {
            "speaker": "王一雪",
            "speakerPy": "Wáng Yīxuě",
            "zh": "一次多买点儿，阴天下雪什么的就少出去吧。",
            "py": "Yí cì duō mǎi diǎnr, yīntiān xià xuě shénmede jiù shǎo chūqù ba."
          }
        ]
      },
      {
        "id": 3,
        "title": "课文 3",
        "type": "dialogue",
        "zhBlock": "李文：喂，家月，今天天气不错，我们去跑步吧。\n白家月：你跑步跑得比我快，我们能一起跑吗？\n李文：可以的，我慢慢跑，等着你。\n白家月：好吧。你真爱跑步啊！\n李文：我从小就经常跟爸爸跑步，跑步能让人快乐！\n白家月：好，那我准备一下。\n李文：我现在坐地铁去找你，一会儿楼下见。",
        "pyBlock": "Lǐ Wén: Wèi, Jiāyuè, jīntiān tiānqì búcuò, wǒmen qù pǎobù ba.\nBái Jiāyuè: Nǐ pǎobù pǎo de bǐ wǒ kuài, wǒmen néng yìqǐ pǎo ma?\nLǐ Wén: Kěyǐ de, wǒ mànman pǎo, děngzhe nǐ.\nBái Jiāyuè: Hǎo ba. Nǐ zhēn ài pǎobù a!\nLǐ Wén: Wǒ cóngxiǎo jiù jīngcháng gēn bàba pǎobù, pǎobù néng ràng rén kuàilè!\nBái Jiāyuè: Hǎo, nà wǒ zhǔnbèi yíxià.\nLǐ Wén: Wǒ xiànzài zuò dìtiě qù zhǎo nǐ, yíhuìr lóu xià jiàn.",
        "lines": [
          {
            "speaker": "李文",
            "speakerPy": "Lǐ Wén",
            "zh": "喂，家月，今天天气不错，我们去跑步吧。",
            "py": "Wèi, Jiāyuè, jīntiān tiānqì búcuò, wǒmen qù pǎobù ba."
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "你跑步跑得比我快，我们能一起跑吗？",
            "py": "Nǐ pǎobù pǎo de bǐ wǒ kuài, wǒmen néng yìqǐ pǎo ma?"
          },
          {
            "speaker": "李文",
            "speakerPy": "Lǐ Wén",
            "zh": "可以的，我慢慢跑，等着你。",
            "py": "Kěyǐ de, wǒ mànman pǎo, děngzhe nǐ."
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "好吧。你真爱跑步啊！",
            "py": "Hǎo ba. Nǐ zhēn ài pǎobù a!"
          },
          {
            "speaker": "李文",
            "speakerPy": "Lǐ Wén",
            "zh": "我从小就经常跟爸爸跑步，跑步能让人快乐！",
            "py": "Wǒ cóngxiǎo jiù jīngcháng gēn bàba pǎobù, pǎobù néng ràng rén kuàilè!"
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "好，那我准备一下。",
            "py": "Hǎo, nà wǒ zhǔnbèi yíxià."
          },
          {
            "speaker": "李文",
            "speakerPy": "Lǐ Wén",
            "zh": "我现在坐地铁去找你，一会儿楼下见。",
            "py": "Wǒ xiànzài zuò dìtiě qù zhǎo nǐ, yíhuìr lóu xià jiàn."
          }
        ]
      },
      {
        "id": 4,
        "title": "课文 4",
        "type": "narrative",
        "zhBlock": "[Chữ Hán nằm trong khung ảnh scan của PDF gốc — cần bổ sung từ ảnh chụp trang 109 giáo trình]",
        "pyBlock": "",
        "lines": [
          {
            "speaker": "",
            "speakerPy": "",
            "zh": "[Chữ Hán nằm trong khung ảnh scan của PDF gốc — cần bổ sung từ ảnh chụp trang 109 giáo trình]",
            "py": ""
          }
        ]
      }
    ]
  },
  "13": {
    "bai": 13,
    "zhTitle": "我们爱上中文课",
    "texts": [
      {
        "id": 1,
        "title": "课文 1",
        "type": "dialogue",
        "zhBlock": "白家月：时间过得真快啊！新年就要到了。\n陈天中：这一年王老师教我们中文，每天工作都很累。\n白家月：是啊，她教得很好。因为她，我们都非常爱上中文课。\n陈天中：我们给她准备个新年礼物吧。你觉得送给她什么好呢？\n白家月：王老师喜欢花，就送给她花吧。\n陈天中：那我们去花店看看，现在买花的人多，希望花店还有漂亮的花。",
        "pyBlock": "Bái Jiāyuè: Shíjiān guò de zhēn kuài a! Xīnnián jiù yào dào le.\nChén Tiānzhōng: Zhè yì nián Wáng lǎoshī jiāo wǒmen Zhōngwén, měi tiān gōngzuò dōu hěn lèi.\nBái Jiāyuè: Shì a, tā jiāo de hěn hǎo. Yīnwèi tā, wǒmen dōu fēicháng ài shàng Zhōngwén kè.\nChén Tiānzhōng: Wǒmen gěi tā zhǔnbèi gè xīnnián lǐwù ba. Nǐ juéde sòng gěi tā shénme hǎo ne?\nBái Jiāyuè: Wáng lǎoshī xǐhuan huā, jiù sòng gěi tā huā ba.\nChén Tiānzhōng: Nà wǒmen qù huādiàn kànkan, xiànzài mǎi huā de rén duō, xīwàng huādiàn hái yǒu piàoliang de huā.",
        "lines": [
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "时间过得真快啊！新年就要到了。",
            "py": "Shíjiān guò de zhēn kuài a! Xīnnián jiù yào dào le."
          },
          {
            "speaker": "陈天中",
            "speakerPy": "Chén Tiānzhōng",
            "zh": "这一年王老师教我们中文，每天工作都很累。",
            "py": "Zhè yì nián Wáng lǎoshī jiāo wǒmen Zhōngwén, měi tiān gōngzuò dōu hěn lèi."
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "是啊，她教得很好。因为她，我们都非常爱上中文课。",
            "py": "Shì a, tā jiāo de hěn hǎo. Yīnwèi tā, wǒmen dōu fēicháng ài shàng Zhōngwén kè."
          },
          {
            "speaker": "陈天中",
            "speakerPy": "Chén Tiānzhōng",
            "zh": "我们给她准备个新年礼物吧。你觉得送给她什么好呢？",
            "py": "Wǒmen gěi tā zhǔnbèi gè xīnnián lǐwù ba. Nǐ juéde sòng gěi tā shénme hǎo ne?"
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "王老师喜欢花，就送给她花吧。",
            "py": "Wáng lǎoshī xǐhuan huā, jiù sòng gěi tā huā ba."
          },
          {
            "speaker": "陈天中",
            "speakerPy": "Chén Tiānzhōng",
            "zh": "那我们去花店看看，现在买花的人多，希望花店还有漂亮的花。",
            "py": "Nà wǒmen qù huādiàn kànkan, xiànzài mǎi huā de rén duō, xīwàng huādiàn hái yǒu piàoliang de huā."
          }
        ]
      },
      {
        "id": 2,
        "title": "课文 2",
        "type": "dialogue",
        "zhBlock": "白家月：王老师，今天的词比昨天多了十个。\n王一飞：是啊！你们都学会了吗？\n安妮：学会了，没有问题。\n王一飞：好。现在我来说，你们在本子上面写。\n王一飞：同学们，“洗手间”的“间”字写错了，它的里面是“日”，不是“口”。\n白家月：“日”比“口”多一笔，写“口”就是“问题”的“问”了。\n王一飞：没错，你说得很对。",
        "pyBlock": "Bái Jiāyuè: Wáng lǎoshī, jīntiān de cí bǐ zuótiān duōle shí gè.\nWáng Yīfēi: Shì a! Nǐmen dōu xuéhuìle ma?\nĀnnī: Xuéhuì le, méiyǒu wèntí.\nWáng Yīfēi: Hǎo. Xiànzài wǒ lái shuō, nǐmen zài běnzi shàngmiàn xiě.\nWáng Yīfēi: Tóngxuémen, “xǐshǒujiān” de “jiān” zì xiěcuò le, tā de lǐmiàn shì “rì”, bú shì “kǒu”.\nBái Jiāyuè: “Rì” bǐ “kǒu” duō yì bǐ, xiě “kǒu” jiù shì “wèntí” de “wèn” le.\nWáng Yīfēi: Méicuò, nǐ shuō de hěn duì.",
        "lines": [
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "王老师，今天的词比昨天多了十个。",
            "py": "Wáng lǎoshī, jīntiān de cí bǐ zuótiān duōle shí gè."
          },
          {
            "speaker": "王一飞",
            "speakerPy": "Wáng Yīfēi",
            "zh": "是啊！你们都学会了吗？",
            "py": "Shì a! Nǐmen dōu xuéhuìle ma?"
          },
          {
            "speaker": "安妮",
            "speakerPy": "Ānnī",
            "zh": "学会了，没有问题。",
            "py": "Xuéhuì le, méiyǒu wèntí."
          },
          {
            "speaker": "王一飞",
            "speakerPy": "Wáng Yīfēi",
            "zh": "好。现在我来说，你们在本子上面写。",
            "py": "Hǎo. Xiànzài wǒ lái shuō, nǐmen zài běnzi shàngmiàn xiě."
          },
          {
            "speaker": "王一飞",
            "speakerPy": "Wáng Yīfēi",
            "zh": "同学们，“洗手间”的“间”字写错了，它的里面是“日”，不是“口”。",
            "py": "Tóngxuémen, “xǐshǒujiān” de “jiān” zì xiěcuò le, tā de lǐmiàn shì “rì”, bú shì “kǒu”."
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "“日”比“口”多一笔，写“口”就是“问题”的“问”了。",
            "py": "“Rì” bǐ “kǒu” duō yì bǐ, xiě “kǒu” jiù shì “wèntí” de “wèn” le."
          },
          {
            "speaker": "王一飞",
            "speakerPy": "Wáng Yīfēi",
            "zh": "没错，你说得很对。",
            "py": "Méicuò, nǐ shuō de hěn duì."
          }
        ]
      },
      {
        "id": 3,
        "title": "课文 3",
        "type": "dialogue",
        "zhBlock": "安妮：家月，你觉得这个本子怎么样？\n白家月：很漂亮，多少钱一个？\n安妮：比我们一起买的那个本子贵一点儿。\n白家月：这么漂亮的本子，不可能贵一点儿吧？\n安妮：我是上网买的，真没那么贵。我买了两个，送给你一个。\n白家月：谢谢！那我送给你什么呢？\n安妮：咖啡杯吧，我最喜欢喝咖啡了！\n白家月：好，那样我们就都有新年礼物了！",
        "pyBlock": "Ānnī: Jiāyuè, nǐ juéde zhège běnzi zěnmeyàng?\nBái Jiāyuè: Hěn piàoliang, duōshao qián yí gè?\nĀnnī: Bǐ wǒmen yìqǐ mǎi de nàge běnzi guì yìdiǎnr.\nBái Jiāyuè: Zhème piàoliang de běnzi, bù kěnéng guì yìdiǎnr ba?\nĀnnī: Wǒ shì shàngwǎng mǎi de, zhēn méi nàme guì. Wǒ mǎile liǎng gè, sòng gěi nǐ yí gè.\nBái Jiāyuè: Xièxie! Nà wǒ sòng gěi nǐ shénme ne?\nĀnnī: Kāfēibēi ba, wǒ zuì xǐhuan hē kāfēi le!\nBái Jiāyuè: Hǎo, nàyàng wǒmen jiù dōu yǒu xīnnián lǐwù le!",
        "lines": [
          {
            "speaker": "安妮",
            "speakerPy": "Ānnī",
            "zh": "家月，你觉得这个本子怎么样？",
            "py": "Jiāyuè, nǐ juéde zhège běnzi zěnmeyàng?"
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "很漂亮，多少钱一个？",
            "py": "Hěn piàoliang, duōshao qián yí gè?"
          },
          {
            "speaker": "安妮",
            "speakerPy": "Ānnī",
            "zh": "比我们一起买的那个本子贵一点儿。",
            "py": "Bǐ wǒmen yìqǐ mǎi de nàge běnzi guì yìdiǎnr."
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "这么漂亮的本子，不可能贵一点儿吧？",
            "py": "Zhème piàoliang de běnzi, bù kěnéng guì yìdiǎnr ba?"
          },
          {
            "speaker": "安妮",
            "speakerPy": "Ānnī",
            "zh": "我是上网买的，真没那么贵。我买了两个，送给你一个。",
            "py": "Wǒ shì shàngwǎng mǎi de, zhēn méi nàme guì. Wǒ mǎile liǎng gè, sòng gěi nǐ yí gè."
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "谢谢！那我送给你什么呢？",
            "py": "Xièxie! Nà wǒ sòng gěi nǐ shénme ne?"
          },
          {
            "speaker": "安妮",
            "speakerPy": "Ānnī",
            "zh": "咖啡杯吧，我最喜欢喝咖啡了！",
            "py": "Kāfēibēi ba, wǒ zuì xǐhuan hē kāfēi le!"
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "好，那样我们就都有新年礼物了！",
            "py": "Hǎo, nàyàng wǒmen jiù dōu yǒu xīnnián lǐwù le!"
          }
        ]
      },
      {
        "id": 4,
        "title": "课文 4",
        "type": "narrative",
        "zhBlock": "新年就要到了，安妮送给我一个新本子。她告诉我是在网上买的，比我的本子贵一点儿。我们班同学也送了王老师漂亮的花，希望她高高兴兴地过个新年。",
        "pyBlock": "Xīnnián jiù yào dào le, Ānnī sòng gěi wǒ yí gè xīn běnzi. Tā gàosu wǒ shì zài wǎngshang mǎi de, bǐ wǒ de běnzi guì yìdiǎnr. Wǒmen bān tóngxué yě sòngle Wáng lǎoshī piàoliang de huā, xīwàng tā gāogāoxìngxìng de guò gè xīnnián.",
        "lines": [
          {
            "speaker": "",
            "speakerPy": "",
            "zh": "新年就要到了，安妮送给我一个新本子。她告诉我是在网上买的，比我的本子贵一点儿。我们班同学也送了王老师漂亮的花，希望她高高兴兴地过个新年。",
            "py": "Xīnnián jiù yào dào le, Ānnī sòng gěi wǒ yí gè xīn běnzi. Tā gàosu wǒ shì zài wǎngshang mǎi de, bǐ wǒ de běnzi guì yìdiǎnr. Wǒmen bān tóngxué yě sòngle Wáng lǎoshī piàoliang de huā, xīwàng tā gāogāoxìngxìng de guò gè xīnnián."
          }
        ]
      }
    ]
  },
  "14": {
    "bai": 14,
    "zhTitle": "一个人过年多没意思啊",
    "texts": [
      {
        "id": 1,
        "title": "课文 1",
        "type": "dialogue",
        "zhBlock": "李文：王老师，你家楼下站着一个人。\n王一飞：我家楼下？我看看。\n李文：那个人穿着黑色的裤子，手里还拿着一个黑色的包。\n王一飞：我看见那个人了，他是我男朋友。\n李文：那我们快过去吧。",
        "pyBlock": "Lǐ Wén: Wáng lǎoshī, nǐ jiā lóu xià zhànzhe yí gè rén.\nWáng Yīfēi: Wǒ jiā lóu xià? Wǒ kànkan.\nLǐ Wén: Nàge rén chuānzhe hēisè de kùzi, shǒuli hái názhe yí gè hēisè de bāo.\nWáng Yīfēi: Wǒ kànjiàn nàge rén le, tā shì wǒ nánpéngyou.\nLǐ Wén: Nà wǒmen kuài guòqù ba.",
        "lines": [
          {
            "speaker": "李文",
            "speakerPy": "Lǐ Wén",
            "zh": "王老师，你家楼下站着一个人。",
            "py": "Wáng lǎoshī, nǐ jiā lóu xià zhànzhe yí gè rén."
          },
          {
            "speaker": "王一飞",
            "speakerPy": "Wáng Yīfēi",
            "zh": "我家楼下？我看看。",
            "py": "Wǒ jiā lóu xià? Wǒ kànkan."
          },
          {
            "speaker": "李文",
            "speakerPy": "Lǐ Wén",
            "zh": "那个人穿着黑色的裤子，手里还拿着一个黑色的包。",
            "py": "Nàge rén chuānzhe hēisè de kùzi, shǒuli hái názhe yí gè hēisè de bāo."
          },
          {
            "speaker": "王一飞",
            "speakerPy": "Wáng Yīfēi",
            "zh": "我看见那个人了，他是我男朋友。",
            "py": "Wǒ kànjiàn nàge rén le, tā shì wǒ nánpéngyou."
          },
          {
            "speaker": "李文",
            "speakerPy": "Lǐ Wén",
            "zh": "那我们快过去吧。",
            "py": "Nà wǒmen kuài guòqù ba."
          }
        ]
      },
      {
        "id": 2,
        "title": "课文 2",
        "type": "dialogue",
        "zhBlock": "王一飞：同乐，真是你啊！上次打电话，你说有时间过来看我，没想到这么快就来了！\n杨同乐：就要过年了，你一个人在这儿多没意思啊，所以我就早早过来了。\n王一飞：你能来，我太高兴了！\n杨同乐：一飞，你旁边这位是？\n王一飞：同乐，这是李文，他在我们学校学医。李文，这是我男朋友杨同乐。\n杨同乐：李文，很高兴认识你！\n李文：认识你我也很高兴！我家就在前面那个楼，有时间来玩。",
        "pyBlock": "Wáng Yīfēi: Tónglè, zhēn shì nǐ a! Shàng cì dǎ diànhuà, nǐ shuō yǒu shíjiān guòlái kàn wǒ, méi xiǎngdào zhème kuài jiù lái le!\nYáng Tónglè: Jiù yào guònián le, nǐ yí gè rén zài zhèr duō méi yìsi a, suǒyǐ wǒ jiù zǎozǎo guòlái le.\nWáng Yīfēi: Nǐ néng lái, wǒ tài gāoxìng le!\nYáng Tónglè: Yīfēi, nǐ pángbiān zhè wèi shì?\nWáng Yīfēi: Tónglè, zhè shì Lǐ Wén, tā zài wǒmen xuéxiào xué yī. Lǐ Wén, zhè shì wǒ nánpéngyou Yáng Tónglè.\nYáng Tónglè: Lǐ Wén, hěn gāoxìng rènshi nǐ!\nLǐ Wén: Rènshi nǐ wǒ yě hěn gāoxìng! Wǒ jiā jiù zài qiánmiàn nàge lóu, yǒu shíjiān lái wán.",
        "lines": [
          {
            "speaker": "王一飞",
            "speakerPy": "Wáng Yīfēi",
            "zh": "同乐，真是你啊！上次打电话，你说有时间过来看我，没想到这么快就来了！",
            "py": "Tónglè, zhēn shì nǐ a! Shàng cì dǎ diànhuà, nǐ shuō yǒu shíjiān guòlái kàn wǒ, méi xiǎngdào zhème kuài jiù lái le!"
          },
          {
            "speaker": "杨同乐",
            "speakerPy": "Yáng Tónglè",
            "zh": "就要过年了，你一个人在这儿多没意思啊，所以我就早早过来了。",
            "py": "Jiù yào guònián le, nǐ yí gè rén zài zhèr duō méi yìsi a, suǒyǐ wǒ jiù zǎozǎo guòlái le."
          },
          {
            "speaker": "王一飞",
            "speakerPy": "Wáng Yīfēi",
            "zh": "你能来，我太高兴了！",
            "py": "Nǐ néng lái, wǒ tài gāoxìng le!"
          },
          {
            "speaker": "杨同乐",
            "speakerPy": "Yáng Tónglè",
            "zh": "一飞，你旁边这位是？",
            "py": "Yīfēi, nǐ pángbiān zhè wèi shì?"
          },
          {
            "speaker": "王一飞",
            "speakerPy": "Wáng Yīfēi",
            "zh": "同乐，这是李文，他在我们学校学医。李文，这是我男朋友杨同乐。",
            "py": "Tónglè, zhè shì Lǐ Wén, tā zài wǒmen xuéxiào xué yī. Lǐ Wén, zhè shì wǒ nánpéngyou Yáng Tónglè."
          },
          {
            "speaker": "杨同乐",
            "speakerPy": "Yáng Tónglè",
            "zh": "李文，很高兴认识你！",
            "py": "Lǐ Wén, hěn gāoxìng rènshi nǐ!"
          },
          {
            "speaker": "李文",
            "speakerPy": "Lǐ Wén",
            "zh": "认识你我也很高兴！我家就在前面那个楼，有时间来玩。",
            "py": "Rènshi nǐ wǒ yě hěn gāoxìng! Wǒ jiā jiù zài qiánmiàn nàge lóu, yǒu shíjiān lái wán."
          }
        ]
      },
      {
        "id": 3,
        "title": "课文 3",
        "type": "dialogue",
        "zhBlock": "杨同乐：一飞，你住的房子真不错，很大，离学校也不远。\n王一飞：是啊！我楼下还住着一家中国人，他们人很好。\n杨同乐：这样你有事情就可以找他们帮忙。\n王一飞：对，我也帮他们家的小孩儿学中文。\n杨同乐：我记得你跟我说过，是个女孩儿，学得也很好。\n王一飞：没错，她经常跑上来找我玩。\n杨同乐：你问问他们什么时候有时间，我请他们吃个饭。",
        "pyBlock": "Yáng Tónglè: Yīfēi, nǐ zhù de fángzi zhēn búcuò, hěn dà, lí xuéxiào yě bù yuǎn.\nWáng Yīfēi: Shì a! Wǒ lóu xià hái zhùzhe yì jiā Zhōngguó rén, tāmen rén hěn hǎo.\nYáng Tónglè: Zhèyàng nǐ yǒu shìqing jiù kěyǐ zhǎo tāmen bāngmáng.\nWáng Yīfēi: Duì, wǒ yě bāng tāmen jiā de xiǎoháir xué Zhōngwén.\nYáng Tónglè: Wǒ jìde nǐ gēn wǒ shuōguo, shì gè nǚháir, xué de yě hěn hǎo.\nWáng Yīfēi: Méi cuò, tā jīngcháng pǎo shànglái zhǎo wǒ wán.\nYáng Tónglè: Nǐ wènwen tāmen shénme shíhou yǒu shíjiān, wǒ qǐng tāmen chī gè fàn.",
        "lines": [
          {
            "speaker": "杨同乐",
            "speakerPy": "Yáng Tónglè",
            "zh": "一飞，你住的房子真不错，很大，离学校也不远。",
            "py": "Yīfēi, nǐ zhù de fángzi zhēn búcuò, hěn dà, lí xuéxiào yě bù yuǎn."
          },
          {
            "speaker": "王一飞",
            "speakerPy": "Wáng Yīfēi",
            "zh": "是啊！我楼下还住着一家中国人，他们人很好。",
            "py": "Shì a! Wǒ lóu xià hái zhùzhe yì jiā Zhōngguó rén, tāmen rén hěn hǎo."
          },
          {
            "speaker": "杨同乐",
            "speakerPy": "Yáng Tónglè",
            "zh": "这样你有事情就可以找他们帮忙。",
            "py": "Zhèyàng nǐ yǒu shìqing jiù kěyǐ zhǎo tāmen bāngmáng."
          },
          {
            "speaker": "王一飞",
            "speakerPy": "Wáng Yīfēi",
            "zh": "对，我也帮他们家的小孩儿学中文。",
            "py": "Duì, wǒ yě bāng tāmen jiā de xiǎoháir xué Zhōngwén."
          },
          {
            "speaker": "杨同乐",
            "speakerPy": "Yáng Tónglè",
            "zh": "我记得你跟我说过，是个女孩儿，学得也很好。",
            "py": "Wǒ jìde nǐ gēn wǒ shuōguo, shì gè nǚháir, xué de yě hěn hǎo."
          },
          {
            "speaker": "王一飞",
            "speakerPy": "Wáng Yīfēi",
            "zh": "没错，她经常跑上来找我玩。",
            "py": "Méi cuò, tā jīngcháng pǎo shànglái zhǎo wǒ wán."
          },
          {
            "speaker": "杨同乐",
            "speakerPy": "Yáng Tónglè",
            "zh": "你问问他们什么时候有时间，我请他们吃个饭。",
            "py": "Nǐ wènwen tāmen shénme shíhou yǒu shíjiān, wǒ qǐng tāmen chī gè fàn."
          }
        ]
      },
      {
        "id": 4,
        "title": "课文 4",
        "type": "narrative",
        "zhBlock": "我男朋友姓杨，叫杨同乐。他高个子、大眼睛，唱歌唱得很好，跳舞跳得也不错。他和我姐姐一起工作，是姐姐介绍我们认识的。他告诉我，从见到我的第一天开始，他就喜欢上我了。",
        "pyBlock": "Wǒ nánpéngyou xìng Yáng, jiào Yáng Tónglè. Tā gāo gèzi, dà yǎnjing, chànggē chàng de hěn hǎo, tiàowǔ tiào de yě búcuò. Tā hé wǒ jiějie yìqǐ gōngzuò, shì jiějie jièshào wǒmen rènshi de. Tā gàosu wǒ, cóng jiàndào wǒ de dì-yī tiān kāishǐ, tā jiù xǐhuan shàng wǒ le.",
        "lines": [
          {
            "speaker": "",
            "speakerPy": "",
            "zh": "我男朋友姓杨，叫杨同乐。他高个子、大眼睛，唱歌唱得很好，跳舞跳得也不错。他和我姐姐一起工作，是姐姐介绍我们认识的。他告诉我，从见到我的第一天开始，他就喜欢上我了。",
            "py": "Wǒ nánpéngyou xìng Yáng, jiào Yáng Tónglè. Tā gāo gèzi, dà yǎnjing, chànggē chàng de hěn hǎo, tiàowǔ tiào de yě búcuò. Tā hé wǒ jiějie yìqǐ gōngzuò, shì jiějie jièshào wǒmen rènshi de. Tā gàosu wǒ, cóng jiàndào wǒ de dì-yī tiān kāishǐ, tā jiù xǐhuan shàng wǒ le."
          }
        ]
      }
    ]
  },
  "15": {
    "bai": 15,
    "zhTitle": "我想再去一次中国",
    "texts": [
      {
        "id": 1,
        "title": "课文 1",
        "type": "dialogue",
        "zhBlock": "王一飞：考试就要开始了，请大家写上姓名，写好后就可以做题了。\n白家月：老师，我做完了。\n陈天中：老师，我也做完了。\n王一飞：对了，你们考完试要做什么？\n白家月：我很想去中国，虽然去过一次，但是很想再去一次。\n王一飞：不错，到中国后你就可以经常说中文了。",
        "pyBlock": "Wáng Yīfēi: Kǎoshì jiù yào kāishǐ le, qǐng dàjiā xiě shàng xìngmíng, xiěhǎo hòu jiù kěyǐ zuò tí le.\nBái Jiāyuè: Lǎoshī, wǒ zuòwán le.\nChén Tiānzhōng: Lǎoshī, wǒ yě zuòwán le.\nWáng Yīfēi: Duìle, nǐmen kǎowán shì yào zuò shénme?\nBái Jiāyuè: Wǒ hěn xiǎng qù Zhōngguó, suīrán qùguo yí cì, dànshì hěn xiǎng zài qù yí cì.\nWáng Yīfēi: Búcuò, dào Zhōngguó hòu nǐ jiù kěyǐ jīngcháng shuō Zhōngwén le.",
        "lines": [
          {
            "speaker": "王一飞",
            "speakerPy": "Wáng Yīfēi",
            "zh": "考试就要开始了，请大家写上姓名，写好后就可以做题了。",
            "py": "Kǎoshì jiù yào kāishǐ le, qǐng dàjiā xiě shàng xìngmíng, xiěhǎo hòu jiù kěyǐ zuò tí le."
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "老师，我做完了。",
            "py": "Lǎoshī, wǒ zuòwán le."
          },
          {
            "speaker": "陈天中",
            "speakerPy": "Chén Tiānzhōng",
            "zh": "老师，我也做完了。",
            "py": "Lǎoshī, wǒ yě zuòwán le."
          },
          {
            "speaker": "王一飞",
            "speakerPy": "Wáng Yīfēi",
            "zh": "对了，你们考完试要做什么？",
            "py": "Duìle, nǐmen kǎowán shì yào zuò shénme?"
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "我很想去中国，虽然去过一次，但是很想再去一次。",
            "py": "Wǒ hěn xiǎng qù Zhōngguó, suīrán qùguo yí cì, dànshì hěn xiǎng zài qù yí cì."
          },
          {
            "speaker": "王一飞",
            "speakerPy": "Wáng Yīfēi",
            "zh": "不错，到中国后你就可以经常说中文了。",
            "py": "Búcuò, dào Zhōngguó hòu nǐ jiù kěyǐ jīngcháng shuō Zhōngwén le."
          }
        ]
      },
      {
        "id": 2,
        "title": "课文 2",
        "type": "dialogue",
        "zhBlock": "白家月：考完试了，我现在可以出国旅游了。\n李文：你要去哪儿？\n白家月：我要再去一次北京。\n李文：为什么还去北京？\n白家月：因为我想再吃一次烤鸭，再喝一次奶茶，再去北京大学看一次电影……\n李文：你想做的事情很多啊！\n白家月：是啊，你看，我还在网上买好颐和园的门票了呢。\n李文：我的高中同学就在颐和园上班，可以让他给你好好介绍介绍。\n白家月：太好了！出门旅游，多个朋友多条路。",
        "pyBlock": "Bái Jiāyuè: Kǎowán shì le, wǒ xiànzài kěyǐ chūguó lǚyóu le.\nLǐ Wén: Nǐ yào qù nǎr?\nBái Jiāyuè: Wǒ yào zài qù yí cì Běijīng.\nLǐ Wén: Wèi shénme hái qù Běijīng?\nBái Jiāyuè: Yīnwèi wǒ xiǎng zài chī yí cì kǎoyā, zài hē yí cì nǎichá, zài qù Běijīng Dàxué kàn yí cì diànyǐng……\nLǐ Wén: Nǐ xiǎng zuò de shìqing hěn duō a!\nBái Jiāyuè: Shì a, nǐ kàn, wǒ hái zài wǎngshang mǎihǎo Yíhéyuán de ménpiào le ne.\nLǐ Wén: Wǒ de gāozhōng tóngxué jiù zài Yíhéyuán shàngbān, kěyǐ ràng tā gěi nǐ hǎohǎo jièshào jièshào.\nBái Jiāyuè: Tài hǎo le! Chūmén lǚyóu, duō gè péngyou duō tiáo lù.",
        "lines": [
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "考完试了，我现在可以出国旅游了。",
            "py": "Kǎowán shì le, wǒ xiànzài kěyǐ chūguó lǚyóu le."
          },
          {
            "speaker": "李文",
            "speakerPy": "Lǐ Wén",
            "zh": "你要去哪儿？",
            "py": "Nǐ yào qù nǎr?"
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "我要再去一次北京。",
            "py": "Wǒ yào zài qù yí cì Běijīng."
          },
          {
            "speaker": "李文",
            "speakerPy": "Lǐ Wén",
            "zh": "为什么还去北京？",
            "py": "Wèi shénme hái qù Běijīng?"
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "因为我想再吃一次烤鸭，再喝一次奶茶，再去北京大学看一次电影……",
            "py": "Yīnwèi wǒ xiǎng zài chī yí cì kǎoyā, zài hē yí cì nǎichá, zài qù Běijīng Dàxué kàn yí cì diànyǐng……"
          },
          {
            "speaker": "李文",
            "speakerPy": "Lǐ Wén",
            "zh": "你想做的事情很多啊！",
            "py": "Nǐ xiǎng zuò de shìqing hěn duō a!"
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "是啊，你看，我还在网上买好颐和园的门票了呢。",
            "py": "Shì a, nǐ kàn, wǒ hái zài wǎngshang mǎihǎo Yíhéyuán de ménpiào le ne."
          },
          {
            "speaker": "李文",
            "speakerPy": "Lǐ Wén",
            "zh": "我的高中同学就在颐和园上班，可以让他给你好好介绍介绍。",
            "py": "Wǒ de gāozhōng tóngxué jiù zài Yíhéyuán shàngbān, kěyǐ ràng tā gěi nǐ hǎohǎo jièshào jièshào."
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "太好了！出门旅游，多个朋友多条路。",
            "py": "Tài hǎo le! Chūmén lǚyóu, duō gè péngyou duō tiáo lù."
          }
        ]
      },
      {
        "id": 3,
        "title": "课文 3",
        "type": "dialogue",
        "zhBlock": "白家月：李文，你有一年没回国了吧？\n李文：不到一年。我六月的时候回去了一次。\n白家月：我怎么忘了？还是我送你去的机场呢。\n李文：是啊。\n白家月：我记得你那次的机票很便宜。\n李文：没错，可能因为那个时候去北京的人不多吧。\n白家月：这次的机票虽然有点儿贵，但想到就要飞北京了，我还是很高兴的。",
        "pyBlock": "Bái Jiāyuè: Lǐ Wén, nǐ yǒu yì nián méi huí guó le ba?\nLǐ Wén: Bú dào yì nián. Wǒ liùyuè de shíhou huíqùle yí cì.\nBái Jiāyuè: Wǒ zěnme wàng le? Hái shì wǒ sòng nǐ qù de jīchǎng ne.\nLǐ Wén: Shì a.\nBái Jiāyuè: Wǒ jìde nǐ nà cì de jīpiào hěn piányi.\nLǐ Wén: Méi cuò, kěnéng yīnwèi nàge shíhou qù Běijīng de rén bù duō ba.\nBái Jiāyuè: Zhè cì de jīpiào suīrán yǒudiǎnr guì, dàn xiǎngdào jiù yào fēi Běijīng le, wǒ háishi hěn gāoxìng de.",
        "lines": [
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "李文，你有一年没回国了吧？",
            "py": "Lǐ Wén, nǐ yǒu yì nián méi huí guó le ba?"
          },
          {
            "speaker": "李文",
            "speakerPy": "Lǐ Wén",
            "zh": "不到一年。我六月的时候回去了一次。",
            "py": "Bú dào yì nián. Wǒ liùyuè de shíhou huíqùle yí cì."
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "我怎么忘了？还是我送你去的机场呢。",
            "py": "Wǒ zěnme wàng le? Hái shì wǒ sòng nǐ qù de jīchǎng ne."
          },
          {
            "speaker": "李文",
            "speakerPy": "Lǐ Wén",
            "zh": "是啊。",
            "py": "Shì a."
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "我记得你那次的机票很便宜。",
            "py": "Wǒ jìde nǐ nà cì de jīpiào hěn piányi."
          },
          {
            "speaker": "李文",
            "speakerPy": "Lǐ Wén",
            "zh": "没错，可能因为那个时候去北京的人不多吧。",
            "py": "Méi cuò, kěnéng yīnwèi nàge shíhou qù Běijīng de rén bù duō ba."
          },
          {
            "speaker": "白家月",
            "speakerPy": "Bái Jiāyuè",
            "zh": "这次的机票虽然有点儿贵，但想到就要飞北京了，我还是很高兴的。",
            "py": "Zhè cì de jīpiào suīrán yǒudiǎnr guì, dàn xiǎngdào jiù yào fēi Běijīng le, wǒ háishi hěn gāoxìng de."
          }
        ]
      },
      {
        "id": 4,
        "title": "课文 4",
        "type": "narrative",
        "zhBlock": "[Đoạn bài đọc nằm trong khung ảnh scan của PDF gốc (trang 137 giáo trình) — cần bổ sung từ ảnh chụp sách]",
        "pyBlock": "",
        "lines": [
          {
            "speaker": "",
            "speakerPy": "",
            "zh": "[Đoạn bài đọc nằm trong khung ảnh scan của PDF gốc (trang 137 giáo trình) — cần bổ sung từ ảnh chụp sách]",
            "py": ""
          }
        ]
      }
    ]
  }
};
