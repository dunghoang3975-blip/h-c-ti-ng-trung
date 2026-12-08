// Dữ liệu ngữ pháp Giáo trình New HSK Course 1 & 2 (15 bài mỗi cấp)
// Dùng cho mục Lộ trình -> Phần 2: Ngữ pháp

const HSK1_GRAMMAR = {
  "1": {
    "bai": 1,
    "zhTitle": "AI小语，你好！",
    "viTitle": "Xin chào AI Tiểu Ngữ!",
    "points": [
      {
        "title": "Cách chào hỏi, cảm ơn, tạm biệt & Kính ngữ “您”",
        "structure": "你好 / 您好 / 大家好 / 你们好；谢谢 — 不客气；再见",
        "explanation": "Bài 1 không có mục ngữ pháp riêng trong Tiểu Ngữ Giảng Đường (小语讲堂), tập trung vào các mẫu giao tiếp lịch sự cơ bản. Đại từ “您” (nín) là kính ngữ dùng khi xưng hô với người lớn tuổi hoặc người đáng kính (như thầy cô giáo). Hậu tố “们” (men) đứng sau đại từ hoặc danh từ chỉ người để biểu thị số nhiều (ví dụ: 学生们, 同学们, 你们).",
        "examples": [
          {
            "zh": "老师，您好！",
            "py": "Lǎoshī, nín hǎo!",
            "vi": "Em chào thầy/cô ạ!"
          },
          {
            "zh": "大家好！",
            "py": "Dàjiā hǎo!",
            "vi": "Xin chào mọi người!"
          },
          {
            "zh": "谢谢！— 不客气！",
            "py": "Xièxie! — Bú kèqi!",
            "vi": "Cảm ơn! — Không có gì!"
          },
          {
            "zh": "同学们，再见！",
            "py": "Tóngxuémen, zàijiàn!",
            "vi": "Tạm biệt các em học sinh!"
          }
        ]
      }
    ]
  },
  "2": {
    "bai": 2,
    "zhTitle": "我叫李文",
    "viTitle": "Tôi tên là Lý Văn",
    "points": [
      {
        "title": "Trật tự từ cơ bản trong tiếng Trung (汉语的基本语序)",
        "structure": "Chủ ngữ (主语) + Vị ngữ (谓语) + Tân ngữ (宾语)",
        "explanation": "Trật tự câu trần thuật cơ bản trong tiếng Trung theo thứ tự Chủ ngữ + Động từ vị ngữ + Tân ngữ. Khi đặt câu hỏi với từ nghi vấn (như 什么), từ nghi vấn giữ nguyên vị trí của thành phần cần hỏi, không đảo ngữ. Ngoài ra, họ tên người Trung Quốc theo trật tự Họ (姓) + Tên (名).",
        "examples": [
          {
            "zh": "你叫什么名字？",
            "py": "Nǐ jiào shénme míngzi?",
            "vi": "Bạn tên là gì?"
          },
          {
            "zh": "我叫白家月。",
            "py": "Wǒ jiào Bái Jiāyuè.",
            "vi": "Tôi tên là Bạch Gia Nguyệt."
          },
          {
            "zh": "我是学生。",
            "py": "Wǒ shì xuéshēng.",
            "vi": "Tôi là học sinh."
          }
        ]
      }
    ]
  },
  "3": {
    "bai": 3,
    "zhTitle": "我是中国人",
    "viTitle": "Tôi là người Trung Quốc",
    "points": [
      {
        "title": "Câu chữ “是” (“是”字句)",
        "structure": "Khẳng định: A + 是 + B  |  Phủ định: A + 不是 + B",
        "explanation": "Dùng để biểu thị người hoặc sự vật tương đương với cái gì hoặc thuộc loại nào (quốc tịch, nghề nghiệp, danh tính...). Dạng phủ định thêm “不” trước “是” thành “不是” (bú shì).",
        "examples": [
          {
            "zh": "我是法国人。",
            "py": "Wǒ shì Fǎguó rén.",
            "vi": "Tôi là người Pháp."
          },
          {
            "zh": "她是中文老师。",
            "py": "Tā shì Zhōngwén lǎoshī.",
            "vi": "Cô ấy là giáo viên tiếng Trung."
          },
          {
            "zh": "我老师不是法国人。",
            "py": "Wǒ lǎoshī bú shì Fǎguó rén.",
            "vi": "Giáo viên của tôi không phải người Pháp."
          }
        ]
      },
      {
        "title": "Trợ từ kết cấu “的” (结构助词“的”)",
        "structure": "Định ngữ (定语) + 的 + Trung tâm ngữ (中心语)",
        "explanation": "Đứng giữa định ngữ và trung tâm ngữ để biểu thị quan hệ sở hữu. Lưu ý: Nếu trước “的” là đại từ nhân xưng và sau “的” là danh từ chỉ quan hệ thân thuộc hoặc chỉ người gần gũi thì có thể lược bỏ “的” (ví dụ: 我老师, 我妈妈, 你同学).",
        "examples": [
          {
            "zh": "白家月的中文老师",
            "py": "Bái Jiāyuè de Zhōngwén lǎoshī",
            "vi": "Giáo viên tiếng Trung của Bạch Gia Nguyệt"
          },
          {
            "zh": "你的名字",
            "py": "nǐ de míngzi",
            "vi": "tên của bạn"
          },
          {
            "zh": "我老师 / 我妈妈 / 你同学",
            "py": "wǒ lǎoshī / wǒ māma / nǐ tóngxué",
            "vi": "thầy tôi / mẹ tôi / bạn học của bạn (lược bỏ 的)"
          }
        ]
      },
      {
        "title": "Câu hỏi Có/Không dùng “吗” (用“吗”的是非问句)",
        "structure": "Câu trần thuật + 吗？",
        "explanation": "“吗” là trợ từ ngữ khí đặt ở cuối câu trần thuật để tạo thành câu hỏi Có/Không (nghi vấn thị phi).",
        "examples": [
          {
            "zh": "你也很忙吗？",
            "py": "Nǐ yě hěn máng ma?",
            "vi": "Bạn cũng rất bận phải không?"
          },
          {
            "zh": "你是他的中文老师吗？",
            "py": "Nǐ shì tā de Zhōngwén lǎoshī ma?",
            "vi": "Bạn là giáo viên tiếng Trung của anh ấy à?"
          },
          {
            "zh": "你有姐姐吗？",
            "py": "Nǐ yǒu jiějie ma?",
            "vi": "Bạn có chị gái không?"
          }
        ]
      }
    ]
  },
  "4": {
    "bai": 4,
    "zhTitle": "我有两个孩子",
    "viTitle": "Tôi có hai người con",
    "points": [
      {
        "title": "Câu chữ “有” (1) (“有”字句(1))",
        "structure": "Khẳng định: A + 有 + B  |  Phủ định: A + 没(有) + B",
        "explanation": "Biểu thị sự sở hữu người hoặc vật. Hình thức phủ định dùng “没” hoặc “没有” (không dùng “不有”).",
        "examples": [
          {
            "zh": "她有二十个学生。",
            "py": "Tā yǒu èrshí gè xuéshēng.",
            "vi": "Cô ấy có 20 học sinh."
          },
          {
            "zh": "她有一个姐姐。",
            "py": "Tā yǒu yí gè jiějie.",
            "vi": "Cô ấy có một người chị gái."
          },
          {
            "zh": "我没/没有姐姐。",
            "py": "Wǒ méi/méiyǒu jiějie.",
            "vi": "Tôi không có chị gái."
          }
        ]
      },
      {
        "title": "Cách biểu đạt số đếm (数字的表达)",
        "structure": "0–99; hàng trăm (百), hàng nghìn (千); phân biệt 二 và 两",
        "explanation": "Số đếm có thể viết bằng chữ số Ả Rập hoặc chữ Hán. Khi có chữ số 0 ở giữa (như 208) phải đọc “零” (二百零八). Số “2” đọc là “二 (èr)” trong số đếm/số thứ tự (十二, 第二), và dùng “两 (liǎng)” khi đứng trước lượng từ (两个人, 两口人, 两本书).",
        "examples": [
          {
            "zh": "二十二 / 二百零八",
            "py": "èrshí'èr / èrbǎi líng bā",
            "vi": "22 / 208"
          },
          {
            "zh": "一千五百二十八",
            "py": "yìqiān wǔbǎi èrshíbā",
            "vi": "1528"
          },
          {
            "zh": "两个人 / 两口人 / 两本书",
            "py": "liǎng gè rén / liǎng kǒu rén / liǎng běn shū",
            "vi": "hai người / hai nhân khẩu / hai quyển sách"
          }
        ]
      },
      {
        "title": "Trợ từ ngữ khí “呢” (1) (语气助词“呢”(1))",
        "structure": "A……，B 呢？",
        "explanation": "Đặt ở cuối câu để hỏi ngược lại về tình huống vừa được nhắc đến ở vế trước (tương đương “còn B thì sao?”).",
        "examples": [
          {
            "zh": "我有两个哥哥，你呢？",
            "py": "Wǒ yǒu liǎng gè gēge, nǐ ne?",
            "vi": "Tôi có hai anh trai, còn bạn thì sao?"
          },
          {
            "zh": "我叫白家月，你呢？",
            "py": "Wǒ jiào Bái Jiāyuè, nǐ ne?",
            "vi": "Tôi tên là Bạch Gia Nguyệt, còn bạn?"
          },
          {
            "zh": "我是中国人，你呢？",
            "py": "Wǒ shì Zhōngguó rén, nǐ ne?",
            "vi": "Tôi là người Trung Quốc, còn bạn?"
          }
        ]
      },
      {
        "title": "Danh lượng từ và kết cấu số lượng (名量词和名量结构)",
        "structure": "Số từ (数词) + Lượng từ (量词) + (Danh từ)",
        "explanation": "Khi biểu thị số lượng người hoặc vật, sau số từ thường phải có lượng từ tương ứng như “口” (dùng cho nhân khẩu gia đình), “个” (lượng từ phổ thông). Ngoài ra, hỏi tuổi trẻ dưới 10 tuổi dùng “几岁”, trên 10 tuổi dùng “多大”.",
        "examples": [
          {
            "zh": "我家有四口人。",
            "py": "Wǒ jiā yǒu sì kǒu rén.",
            "vi": "Nhà tôi có bốn người."
          },
          {
            "zh": "两个学生",
            "py": "liǎng gè xuéshēng",
            "vi": "hai học sinh"
          },
          {
            "zh": "您儿子几岁？— 他今年五岁。",
            "py": "Nín érzi jǐ suì? — Tā jīnnián wǔ suì.",
            "vi": "Con trai chị mấy tuổi? — Cháu năm nay 5 tuổi."
          }
        ]
      }
    ]
  },
  "5": {
    "bai": 5,
    "zhTitle": "今天我休息",
    "viTitle": "Hôm nay tôi nghỉ",
    "points": [
      {
        "title": "Cách biểu đạt thời gian (1) — Ngày tháng, thứ (时间的表达(1))",
        "structure": "Năm (年) → Tháng (月) → Ngày (日/号) → Thứ (星期)",
        "explanation": "Trật tự thời gian trong tiếng Trung đi từ đơn vị lớn đến đơn vị nhỏ. Trong văn nói thường dùng “号” (hào) và “星期天”, văn viết dùng “日” (rì) và “星期日”. Năm đọc từng chữ số một.",
        "examples": [
          {
            "zh": "1992年5月16日/号，星期六",
            "py": "yī jiǔ jiǔ èr nián wǔ yuè shíliù rì/hào, Xīngqīliù",
            "vi": "Thứ Bảy, ngày 16 tháng 5 năm 1992"
          },
          {
            "zh": "今天9月8号。",
            "py": "Jīntiān jiǔ yuè bā hào.",
            "vi": "Hôm nay là ngày 8 tháng 9."
          },
          {
            "zh": "明天是2024年8月18号，星期天。",
            "py": "Míngtiān shì èr líng èr sì nián bā yuè shíbā hào, Xīngqītiān.",
            "vi": "Ngày mai là Chủ Nhật, ngày 18 tháng 8 năm 2024."
          }
        ]
      },
      {
        "title": "Câu vị ngữ danh từ (名词谓语句)",
        "structure": "Chủ ngữ + Danh từ / Cụm danh từ (không cần “是”)",
        "explanation": "Thành phần vị ngữ chỉ gồm danh từ hoặc cụm danh từ, thường dùng để nói về thời gian, ngày tháng, tuổi tác, giá cả...",
        "examples": [
          {
            "zh": "今天几号？— 今天5月1号。",
            "py": "Jīntiān jǐ hào? — Jīntiān wǔ yuè yī hào.",
            "vi": "Hôm nay ngày mấy? — Hôm nay mùng 1 tháng 5."
          },
          {
            "zh": "我妹妹12岁。",
            "py": "Wǒ mèimei shí'èr suì.",
            "vi": "Em gái tôi 12 tuổi."
          }
        ]
      },
      {
        "title": "Động từ năng nguyện “会” (能愿动词“会”)",
        "structure": "Chủ ngữ + (不)会 + Động từ + (Tân ngữ)",
        "explanation": "Đứng trước động từ, biểu thị kỹ năng biết làm hoặc có khả năng làm việc gì đó thông qua học tập. Phủ định là “不会”.",
        "examples": [
          {
            "zh": "你会做饭吗？",
            "py": "Nǐ huì zuò fàn ma?",
            "vi": "Bạn biết nấu cơm không?"
          },
          {
            "zh": "我会做面条儿。",
            "py": "Wǒ huì zuò miàntiáor.",
            "vi": "Tôi biết nấu mì sợi."
          },
          {
            "zh": "我不会做菜。",
            "py": "Wǒ bú huì zuò cài.",
            "vi": "Tôi không biết nấu món ăn."
          }
        ]
      }
    ]
  },
  "6": {
    "bai": 6,
    "zhTitle": "你的手机号是多少？",
    "viTitle": "Số điện thoại của bạn là bao nhiêu?",
    "points": [
      {
        "title": "Động từ năng nguyện “想” (能愿动词“想”)",
        "structure": "Chủ ngữ + (不)想 + Động từ + (Tân ngữ)",
        "explanation": "Đứng trước động từ để biểu thị mong muốn, dự định làm gì. Phủ định là “不想”. (Lưu ý: Khi đọc số điện thoại, đọc từng chữ số và số 1 đọc là “yāo”).",
        "examples": [
          {
            "zh": "我想去超市。",
            "py": "Wǒ xiǎng qù chāoshì.",
            "vi": "Tôi muốn đi siêu thị."
          },
          {
            "zh": "我哥哥不想休息。",
            "py": "Wǒ gēge bù xiǎng xiūxi.",
            "vi": "Anh trai tôi không muốn nghỉ ngơi."
          }
        ]
      },
      {
        "title": "Câu liên động (1) (连动句(1))",
        "structure": "Chủ ngữ + Động từ 1 (+ Tân ngữ 1) + Động từ 2 (+ Tân ngữ 2)",
        "explanation": "Vị ngữ gồm hai cụm động từ trở lên nối tiếp nhau theo trật tự thời gian/logic, biểu thị hai ý nghĩa chính: (1) Mục đích của hành động (đi đâu làm gì); (2) Phương thức/phương tiện của hành động (đi bằng gì đến đâu).",
        "examples": [
          {
            "zh": "我想去超市买东西。",
            "py": "Wǒ xiǎng qù chāoshì mǎi dōngxi.",
            "vi": "Tôi muốn đi siêu thị mua đồ. (mục đích)"
          },
          {
            "zh": "我们去西安饭店吃晚饭。",
            "py": "Wǒmen qù Xī'ān Fàndiàn chī wǎnfàn.",
            "vi": "Chúng tôi đến nhà hàng Tây An ăn tối. (mục đích)"
          },
          {
            "zh": "我们坐出租车去西安饭店。",
            "py": "Wǒmen zuò chūzūchē qù Xī'ān Fàndiàn.",
            "vi": "Chúng tôi đi taxi đến nhà hàng Tây An. (phương thức)"
          }
        ]
      },
      {
        "title": "Đại từ nghi vấn “怎么” (疑问代词“怎么”)",
        "structure": "Chủ ngữ + 怎么 + Động từ + (Tân ngữ)？",
        "explanation": "Đứng trước động từ để hỏi về phương thức, cách thức thực hiện hành động (“làm thế nào / đi bằng cách nào”).",
        "examples": [
          {
            "zh": "我们怎么去？",
            "py": "Wǒmen zěnme qù?",
            "vi": "Chúng ta đi bằng cách nào?"
          },
          {
            "zh": "她怎么去超市？",
            "py": "Tā zěnme qù chāoshì?",
            "vi": "Cô ấy đi siêu thị bằng cách nào?"
          }
        ]
      }
    ]
  },
  "7": {
    "bai": 7,
    "zhTitle": "我晚上六点半下班",
    "viTitle": "Tôi tan làm lúc 6 rưỡi tối",
    "points": [
      {
        "title": "Cách biểu đạt thời gian (2) — Giờ, phút, buổi (时间的表达(2))",
        "structure": "(Buổi: 上午/中午/下午/晚上) + Số giờ + 点 + (Số phút + 分 / 半)",
        "explanation": "Giờ chẵn dùng “点”, có phút dùng “分” (có thể lược bỏ “分”, trừ trường hợp đúng 10 phút như “二十一点十分”). Dưới 10 phút phải đọc thêm “零” (như “二十二点零五”). Danh từ chỉ buổi đứng trước giờ cụ thể.",
        "examples": [
          {
            "zh": "九点 / 二十点",
            "py": "jiǔ diǎn / èrshí diǎn",
            "vi": "9:00 / 20:00"
          },
          {
            "zh": "二十一点十分 / 二十二点零五",
            "py": "èrshíyī diǎn shí fēn / èrshí'èr diǎn líng wǔ",
            "vi": "21:10 / 22:05"
          },
          {
            "zh": "下午两点半 / 晚上九点十分",
            "py": "xiàwǔ liǎng diǎn bàn / wǎnshang jiǔ diǎn shí fēn",
            "vi": "2 giờ rưỡi chiều / 9 giờ 10 tối"
          }
        ]
      },
      {
        "title": "Trợ từ ngữ khí “吧” (1) (语气助词“吧”(1))",
        "structure": "Câu trần thuật / cầu khiến + 吧。",
        "explanation": "Đọc thanh nhẹ (ba), đặt ở cuối câu để biểu thị ngữ khí đề nghị, thương lượng, khuyên nhủ hoặc yêu cầu nhẹ nhàng.",
        "examples": [
          {
            "zh": "我们下午三点见吧。",
            "py": "Wǒmen xiàwǔ sān diǎn jiàn ba.",
            "vi": "Chiều nay 3 giờ chúng ta gặp nhau nhé."
          },
          {
            "zh": "你去超市买吧。",
            "py": "Nǐ qù chāoshì mǎi ba.",
            "vi": "Bạn ra siêu thị mua đi."
          },
          {
            "zh": "我们去西安饭店吃晚饭吧。",
            "py": "Wǒmen qù Xī'ān Fàndiàn chī wǎnfàn ba.",
            "vi": "Chúng ta đến nhà hàng Tây An ăn tối đi."
          }
        ]
      },
      {
        "title": "Vị trí của phó từ và từ ngữ chỉ thời gian làm trạng ngữ (副词、时间词语作状语的位置)",
        "structure": "Chủ ngữ + Thời gian + Phó từ + Động từ / Tính từ",
        "explanation": "Trong tiếng Trung, phó từ (不, 很, 也...) và từ ngữ chỉ thời gian khi làm trạng ngữ phải đặt trước động từ hoặc tính từ. Từ chỉ thời gian cũng có thể đứng đầu câu trước chủ ngữ.",
        "examples": [
          {
            "zh": "我不想去。",
            "py": "Wǒ bù xiǎng qù.",
            "vi": "Tôi không muốn đi."
          },
          {
            "zh": "妹妹很高兴。",
            "py": "Mèimei hěn gāoxìng.",
            "vi": "Em gái rất vui."
          },
          {
            "zh": "她上午十点半上课。",
            "py": "Tā shàngwǔ shí diǎn bàn shàngkè.",
            "vi": "Cô ấy vào học lúc 10 rưỡi sáng."
          }
        ]
      },
      {
        "title": "Trợ từ ngữ khí “呢” (2) (语气助词“呢”(2))",
        "structure": "Câu trần thuật + 呢。",
        "explanation": "Đặt ở cuối câu trần thuật để nhấn mạnh, xác nhận một sự thật (mang sắc thái nhắc nhở hoặc giải thích).",
        "examples": [
          {
            "zh": "我明天下午两点还上课呢。",
            "py": "Wǒ míngtiān xiàwǔ liǎng diǎn hái shàngkè ne.",
            "vi": "2 giờ chiều mai tôi vẫn còn đang lên lớp đấy."
          },
          {
            "zh": "妹妹会做两个菜呢。",
            "py": "Mèimei huì zuò liǎng gè cài ne.",
            "vi": "Em gái biết nấu hai món đấy."
          },
          {
            "zh": "李文晚上还有事呢。",
            "py": "Lǐ Wén wǎnshang hái yǒu shì ne.",
            "vi": "Tối nay Lý Văn vẫn còn có việc đấy."
          }
        ]
      }
    ]
  },
  "8": {
    "bai": 8,
    "zhTitle": "我爸爸也在医院工作",
    "viTitle": "Bố tôi cũng làm việc ở bệnh viện",
    "points": [
      {
        "title": "Phương vị từ (方位词)",
        "structure": "Danh từ + 上 / 下 / 里 / 外 / 前 / 后 / 外边",
        "explanation": "Các từ chỉ phương hướng, vị trí: 上 (trên), 下 (dưới), 里 (trong), 外 (ngoài), 前 (trước), 后 (sau), 外边 (bên ngoài). Khi đứng sau danh từ, “里” và “上” thường đọc thanh nhẹ (家里, 桌子上).",
        "examples": [
          {
            "zh": "房间里有一只小猫。",
            "py": "Fángjiān li yǒu yì zhī xiǎo māo.",
            "vi": "Trong phòng có một con mèo nhỏ."
          },
          {
            "zh": "我们去书店外吧。",
            "py": "Wǒmen qù shūdiàn wài ba.",
            "vi": "Chúng ta ra ngoài hiệu sách đi."
          },
          {
            "zh": "小雪的手机在桌子上呢。",
            "py": "Xiǎoxuě de shǒujī zài zhuōzi shang ne.",
            "vi": "Điện thoại của Tiểu Tuyết đang ở trên bàn đấy."
          }
        ]
      },
      {
        "title": "Giới từ “在” (介词“在”)",
        "structure": "Chủ ngữ + 在 + Địa điểm/Vị trí + Động từ + (Tân ngữ)",
        "explanation": "Giới từ “在” kết hợp với từ ngữ chỉ địa điểm/phương vị, đặt TRƯỚC động từ để biểu thị hành động xảy ra tại đâu.",
        "examples": [
          {
            "zh": "我在学校吃午饭。",
            "py": "Wǒ zài xuéxiào chī wǔfàn.",
            "vi": "Tôi ăn cơm trưa ở trường."
          },
          {
            "zh": "他爸爸在医院工作。",
            "py": "Tā bàba zài yīyuàn gōngzuò.",
            "vi": "Bố anh ấy làm việc ở bệnh viện."
          },
          {
            "zh": "你在哪儿买菜？",
            "py": "Nǐ zài nǎr mǎi cài?",
            "vi": "Bạn mua rau ở đâu?"
          }
        ]
      },
      {
        "title": "Động từ năng nguyện “能” (能愿动词“能”)",
        "structure": "Chủ ngữ + (不)能 + Động từ + (Tân ngữ)",
        "explanation": "Đặt trước động từ, biểu thị có năng lực, có điều kiện khách quan hoặc khả năng làm một việc gì đó. Phủ định là “不能”.",
        "examples": [
          {
            "zh": "下午两点你能到吗？",
            "py": "Xiàwǔ liǎng diǎn nǐ néng dào ma?",
            "vi": "2 giờ chiều bạn có thể đến được không?"
          },
          {
            "zh": "爸爸能去。",
            "py": "Bàba néng qù.",
            "vi": "Bố có thể đi được."
          },
          {
            "zh": "我不能去学校吃午饭。",
            "py": "Wǒ bù néng qù xuéxiào chī wǔfàn.",
            "vi": "Tôi không thể đến trường ăn trưa được."
          }
        ]
      }
    ]
  },
  "9": {
    "bai": 9,
    "zhTitle": "我明天上午在学校学习",
    "viTitle": "Sáng mai tôi học ở trường",
    "points": [
      {
        "title": "Câu tồn hiện (1) (存现句(1))",
        "structure": "Địa điểm/Phương vị + 有 / 是 + Người/Vật  |  Phủ định: Địa điểm + 没有 / 不是 + Người/Vật",
        "explanation": "Biểu thị sự tồn tại của người hoặc vật tại một địa điểm, vị trí nào đó, dùng động từ “有” hoặc “是”. Lưu ý: Khi phủ định với “没有”, trước tân ngữ không dùng cụm số lượng từ.",
        "examples": [
          {
            "zh": "学校前边有一家电影院。",
            "py": "Xuéxiào qiánbian yǒu yì jiā diànyǐngyuàn.",
            "vi": "Phía trước trường có một rạp chiếu phim."
          },
          {
            "zh": "电影院前边是一家超市。",
            "py": "Diànyǐngyuàn qiánbian shì yì jiā chāoshì.",
            "vi": "Phía trước rạp chiếu phim là một siêu thị."
          },
          {
            "zh": "桌子上没有小猫。",
            "py": "Zhuōzi shang méiyǒu xiǎo māo.",
            "vi": "Trên bàn không có mèo con."
          }
        ]
      },
      {
        "title": "Trật tự khi Thời gian và Địa điểm cùng làm trạng ngữ (时间词语和处所词语同时作状语的顺序)",
        "structure": "Chủ ngữ + Thời gian + 在 + Địa điểm + Động từ + (Tân ngữ)",
        "explanation": "Khi từ ngữ chỉ thời gian và từ ngữ chỉ địa điểm cùng xuất hiện làm trạng ngữ trong câu, từ chỉ thời gian luôn đứng trước từ chỉ địa điểm.",
        "examples": [
          {
            "zh": "我们七点在电影院外边见。",
            "py": "Wǒmen qī diǎn zài diànyǐngyuàn wàibian jiàn.",
            "vi": "7 giờ chúng ta gặp nhau bên ngoài rạp chiếu phim."
          },
          {
            "zh": "安妮下午在家里学中文。",
            "py": "Ānnī xiàwǔ zài jiā li xué Zhōngwén.",
            "vi": "Chiều nay Annie học tiếng Trung ở nhà."
          },
          {
            "zh": "陈天中明天中午在学校吃午饭。",
            "py": "Chén Tiānzhōng míngtiān zhōngwǔ zài xuéxiào chī wǔfàn.",
            "vi": "Trưa mai Trần Thiên Trung ăn trưa ở trường."
          }
        ]
      },
      {
        "title": "Tiền tố “第” biểu thị số thứ tự (表示序数的“第”)",
        "structure": "第 + Số nguyên (+ Lượng từ + Danh từ)",
        "explanation": "Đặt trước số nguyên để tạo thành số thứ tự (“thứ nhất, thứ hai...”).",
        "examples": [
          {
            "zh": "第一，第二，第三",
            "py": "dì-yī, dì-èr, dì-sān",
            "vi": "thứ nhất, thứ hai, thứ ba"
          },
          {
            "zh": "第一个，第一本",
            "py": "dì-yī gè, dì-yī běn",
            "vi": "cái thứ nhất, quyển thứ nhất"
          },
          {
            "zh": "这是我的第二本中文书。",
            "py": "Zhè shì wǒ de dì-èr běn Zhōngwén shū.",
            "vi": "Đây là quyển sách tiếng Trung thứ hai của tôi."
          }
        ]
      }
    ]
  },
  "10": {
    "bai": 10,
    "zhTitle": "这儿的苹果真便宜！",
    "viTitle": "Táo ở đây rẻ thật!",
    "points": [
      {
        "title": "Cách biểu đạt số tiền (钱数的表达)",
        "structure": "Văn viết: 元 → 角 → 分  |  Khẩu ngữ: 块 → 毛 → 分",
        "explanation": "Đơn vị tiền tệ Trung Quốc (Nhân dân tệ) xếp từ lớn đến nhỏ là 元/块 (tệ) → 角/毛 (hào) → 分 (xu). Đơn vị cuối cùng sau đơn vị liền kề có thể lược bỏ trong văn nói (như 三块二 = 3.2 tệ).",
        "examples": [
          {
            "zh": "0.02元 → 两分  |  0.2元 → 两毛",
            "py": "liǎng fēn | liǎng máo",
            "vi": "2 xu | 2 hào"
          },
          {
            "zh": "3.2元 → 三块二",
            "py": "sān kuài èr",
            "vi": "3 tệ 2 hào"
          },
          {
            "zh": "6.02元 → 六块零两分",
            "py": "liù kuài líng liǎng fēn",
            "vi": "6 tệ linh 2 xu"
          },
          {
            "zh": "202.2元 → 二百零二块两毛",
            "py": "èrbǎi líng èr kuài liǎng máo",
            "vi": "202 tệ 2 hào"
          }
        ]
      },
      {
        "title": "Câu vị ngữ tính từ (形容词谓语句)",
        "structure": "Chủ ngữ + (Phó từ mức độ / Phó từ phủ định) + Tính từ",
        "explanation": "Tính từ có thể trực tiếp làm vị ngữ mà KHÔNG dùng “是”. Trước tính từ thường có phó từ mức độ (很, 真, 非常...) hoặc phó từ phủ định (不).",
        "examples": [
          {
            "zh": "这儿的水果真不少！",
            "py": "Zhèr de shuǐguǒ zhēn bù shǎo!",
            "vi": "Hoa quả ở đây thật không ít!"
          },
          {
            "zh": "我的房间不大。",
            "py": "Wǒ de fángjiān bú dà.",
            "vi": "Phòng của tôi không lớn."
          },
          {
            "zh": "那个苹果好吃。",
            "py": "Nàge píngguo hǎochī.",
            "vi": "Quả táo kia ngon."
          }
        ]
      },
      {
        "title": "Đại từ nghi vấn “怎么样” (疑问代词“怎么样”)",
        "structure": "Chủ ngữ + 怎么样？",
        "explanation": "Dùng để hỏi ý kiến, đánh giá hoặc hỏi thăm tình hình, trạng thái của người/sự vật (“như thế nào / ra sao”).",
        "examples": [
          {
            "zh": "这个杯子怎么样？— 我很喜欢，也不贵。",
            "py": "Zhège bēizi zěnmeyàng? — Wǒ hěn xǐhuan, yě bú guì.",
            "vi": "Cái cốc này thế nào? — Tôi rất thích, cũng không đắt."
          },
          {
            "zh": "这本书怎么样？— 很好看。",
            "py": "Zhè běn shū zěnmeyàng? — Hěn hǎokàn.",
            "vi": "Quyển sách này thế nào? — Rất hay."
          },
          {
            "zh": "这个菜怎么样？— 不太好吃。",
            "py": "Zhège cài zěnmeyàng? — Bú tài hǎochī.",
            "vi": "Món này thế nào? — Không ngon lắm."
          }
        ]
      }
    ]
  },
  "11": {
    "bai": 11,
    "zhTitle": "我读大学呢",
    "viTitle": "Tôi đang học đại học",
    "points": [
      {
        "title": "Câu hỏi chính phản (正反问)",
        "structure": "Chủ ngữ + V + 不/没 + V  |  Chủ ngữ + Adj + 不 + Adj",
        "explanation": "Ghép dạng khẳng định và phủ định của động từ hoặc tính từ để đặt câu hỏi (không dùng thêm “吗” ở cuối câu). Với động từ dùng “不” (hiện tại/tương lai) hoặc “没” (quá khứ); với tính từ dùng “不”.",
        "examples": [
          {
            "zh": "它是不是在超市后边？",
            "py": "Tā shì bu shì zài chāoshì hòubian?",
            "vi": "Nó có phải ở phía sau siêu thị không?"
          },
          {
            "zh": "昨天你去没去书店？— 我没去。",
            "py": "Zuótiān nǐ qù méi qù shūdiàn? — Wǒ méi qù.",
            "vi": "Hôm qua bạn có đi hiệu sách không? — Tôi không đi."
          },
          {
            "zh": "这件衣服好看不好看？",
            "py": "Zhè jiàn yīfu hǎokàn bù hǎokàn?",
            "vi": "Bộ quần áo này có đẹp không?"
          }
        ]
      },
      {
        "title": "Phó từ thời gian “在/正在” (时间副词“在/正在”)",
        "structure": "(1) 在/正在 + V  |  (2) 在/正在 + V + 呢  |  (3) V + 呢  |  Phủ định: 没(有) + (在) + V",
        "explanation": "Biểu thị hành động đang diễn ra hoặc trạng thái đang tiếp diễn. Có 3 cấu trúc khẳng định tương đương; phủ định dùng “没(有)” (không dùng “不”) và lược bỏ “呢”.",
        "examples": [
          {
            "zh": "你还在读大学吗？",
            "py": "Nǐ hái zài dú dàxué ma?",
            "vi": "Bạn vẫn đang học đại học à?"
          },
          {
            "zh": "学生们在/正在上课呢。",
            "py": "Xuéshēngmen zài/zhèngzài shàngkè ne.",
            "vi": "Các học sinh đang lên lớp."
          },
          {
            "zh": "你在买菜吗？— 我没买菜，买水果呢。",
            "py": "Nǐ zài mǎi cài ma? — Wǒ méi mǎi cài, mǎi shuǐguǒ ne.",
            "vi": "Bạn đang mua rau à? — Tôi không mua rau, đang mua hoa quả."
          }
        ]
      },
      {
        "title": "Động từ năng nguyện “要” (能愿动词“要”)",
        "structure": "Chủ ngữ + 要 + Động từ + (Tân ngữ)",
        "explanation": "Đứng trước động từ để biểu thị ý muốn, dự định hoặc kế hoạch sẽ làm gì (mức độ quyết tâm rõ hơn “想”).",
        "examples": [
          {
            "zh": "他今天要和小朋友玩。",
            "py": "Tā jīntiān yào hé xiǎopéngyou wán.",
            "vi": "Hôm nay bé ấy muốn/định chơi với các bạn nhỏ."
          },
          {
            "zh": "妈妈要去超市。",
            "py": "Māma yào qù chāoshì.",
            "vi": "Mẹ định đi siêu thị."
          },
          {
            "zh": "白家月要在家里学中文。",
            "py": "Bái Jiāyuè yào zài jiā li xué Zhōngwén.",
            "vi": "Bạch Gia Nguyệt định ở nhà học tiếng Trung."
          }
        ]
      }
    ]
  },
  "12": {
    "bai": 12,
    "zhTitle": "昨天下雪了",
    "viTitle": "Hôm qua có tuyết rơi",
    "points": [
      {
        "title": "Câu phi chủ vị (非主谓句)",
        "structure": "Động từ / Cụm động từ / Cụm danh từ (không có chủ ngữ rõ ràng)",
        "explanation": "Câu không có cấu trúc Chủ ngữ – Vị ngữ đầy đủ, thường dùng để miêu tả hiện tượng tự nhiên, thời tiết (mưa, tuyết) hoặc câu cảm thán, chào hỏi ngắn gọn.",
        "examples": [
          {
            "zh": "昨天下雪了。",
            "py": "Zuótiān xià xuě le.",
            "vi": "Hôm qua có tuyết rơi."
          },
          {
            "zh": "下雨了！",
            "py": "Xià yǔ le!",
            "vi": "Trời mưa rồi!"
          },
          {
            "zh": "好冷啊！",
            "py": "Hǎo lěng a!",
            "vi": "Lạnh quá đi!"
          }
        ]
      },
      {
        "title": "Trợ từ ngữ khí “了(1)” (语气助词“了(1)”)",
        "structure": "Câu trần thuật + 了。",
        "explanation": "Đặt ở cuối câu để biểu thị một sự việc đã xảy ra hoặc một tình huống/trạng thái đã có sự thay đổi mới.",
        "examples": [
          {
            "zh": "昨天下雪了。",
            "py": "Zuótiān xià xuě le.",
            "vi": "Hôm qua đã có tuyết rơi."
          },
          {
            "zh": "现在不冷了。",
            "py": "Xiànzài bù lěng le.",
            "vi": "Bây giờ không lạnh nữa rồi."
          },
          {
            "zh": "他去医院了。",
            "py": "Tā qù yīyuàn le.",
            "vi": "Anh ấy đi bệnh viện rồi."
          }
        ]
      },
      {
        "title": "Cấu trúc “太……了” (“太……了”格式)",
        "structure": "太 + Tính từ / Động từ tâm lý + 了",
        "explanation": "Biểu thị mức độ rất cao, quá mức hoặc mang sắc thái cảm thán (khen ngợi hoặc phàn nàn). Phủ định là “不太 + Tính từ” (không thêm “了”).",
        "examples": [
          {
            "zh": "今天太冷了！",
            "py": "Jīntiān tài lěng le!",
            "vi": "Hôm nay lạnh quá!"
          },
          {
            "zh": "这件衣服太好看了！",
            "py": "Zhè jiàn yīfu tài hǎokàn le!",
            "vi": "Bộ quần áo này đẹp quá đi!"
          },
          {
            "zh": "今天不太热。",
            "py": "Jīntiān bú tài rè.",
            "vi": "Hôm nay không nóng lắm."
          }
        ]
      }
    ]
  },
  "13": {
    "bai": 13,
    "zhTitle": "请给我一杯茶",
    "viTitle": "Xin cho tôi một tách trà",
    "points": [
      {
        "title": "Động từ năng nguyện “可以” (能愿动词“可以”)",
        "structure": "Chủ ngữ + 可以 + Động từ + (Tân ngữ)  |  Phủ định: 不可以 / 不能",
        "explanation": "Đứng trước động từ, biểu thị sự cho phép, thỉnh cầu lịch sự hoặc khả năng thực hiện được.",
        "examples": [
          {
            "zh": "我可以坐这儿吗？",
            "py": "Wǒ kěyǐ zuò zhèr ma?",
            "vi": "Tôi có thể ngồi đây không?"
          },
          {
            "zh": "你可以喝一杯茶。",
            "py": "Nǐ kěyǐ hē yì bēi chá.",
            "vi": "Bạn có thể uống một tách trà."
          },
          {
            "zh": "这里不可以开车。",
            "py": "Zhèlǐ bù kěyǐ kāichē.",
            "vi": "Ở đây không được phép lái xe."
          }
        ]
      },
      {
        "title": "Kết cấu “Động từ + 一下” (“动词+一下”结构)",
        "structure": "Động từ + 一下 + (Tân ngữ)",
        "explanation": "Biểu thị động tác diễn ra trong thời gian ngắn, nhẹ nhàng, mang tính thử hoặc làm dịu ngữ khí đề nghị, yêu cầu.",
        "examples": [
          {
            "zh": "请等一下。",
            "py": "Qǐng děng yíxià.",
            "vi": "Xin đợi một chút."
          },
          {
            "zh": "我去看一下。",
            "py": "Wǒ qù kàn yíxià.",
            "vi": "Tôi đi xem một chút."
          },
          {
            "zh": "我想休息一下。",
            "py": "Wǒ xiǎng xiūxi yíxià.",
            "vi": "Tôi muốn nghỉ ngơi một lát."
          }
        ]
      },
      {
        "title": "Câu hai tân ngữ (1) (双宾语句(1))",
        "structure": "Chủ ngữ + Động từ (给, 教, 问...) + Tân ngữ 1 (chỉ người) + Tân ngữ 2 (chỉ sự vật)",
        "explanation": "Một động từ mang cùng lúc hai tân ngữ: tân ngữ gián tiếp (chỉ người) đứng trước, tân ngữ trực tiếp (chỉ vật/nội dung) đứng sau.",
        "examples": [
          {
            "zh": "请给我一杯茶。",
            "py": "Qǐng gěi wǒ yì bēi chá.",
            "vi": "Xin cho tôi một tách trà."
          },
          {
            "zh": "王老师教我们中文。",
            "py": "Wáng lǎoshī jiāo wǒmen Zhōngwén.",
            "vi": "Cô Vương dạy chúng tôi tiếng Trung."
          },
          {
            "zh": "我问他一个问题。",
            "py": "Wǒ wèn tā yí gè wèntí.",
            "vi": "Tôi hỏi anh ấy một câu hỏi."
          }
        ]
      }
    ]
  },
  "14": {
    "bai": 14,
    "zhTitle": "我看了一个电影",
    "viTitle": "Tôi đã xem một bộ phim",
    "points": [
      {
        "title": "Trợ từ động thái “了(2)” (动态助词“了(2)”)",
        "structure": "Chủ ngữ + Động từ + 了 + (Định ngữ/Số lượng) + Tân ngữ  |  Phủ định: 没(有) + Động từ",
        "explanation": "Đặt ngay sau động từ để biểu thị động tác đã hoàn thành. Khi động từ có “了(2)” và mang tân ngữ, trước tân ngữ thường phải có số lượng từ hoặc định ngữ. Khi phủ định dùng “没(有)” và bỏ “了”.",
        "examples": [
          {
            "zh": "我看了一个电影。",
            "py": "Wǒ kànle yí gè diànyǐng.",
            "vi": "Tôi đã xem một bộ phim."
          },
          {
            "zh": "她买了两斤苹果。",
            "py": "Tā mǎile liǎng jīn píngguo.",
            "vi": "Cô ấy đã mua hai cân táo."
          },
          {
            "zh": "昨天我没看电影。",
            "py": "Zuótiān wǒ méi kàn diànyǐng.",
            "vi": "Hôm qua tôi không xem phim."
          }
        ]
      },
      {
        "title": "Từ ly hợp (1) (离合词(1))",
        "structure": "AB → A + thành phần xen giữa (了 / số lượng / định ngữ) + B",
        "explanation": "Từ ly hợp (như 睡觉, 唱歌, 做饭, 上课, 吃饭) có kết cấu Động từ + Tân ngữ nên không thể mang trực tiếp tân ngữ phía sau, và có thể tách đôi để chèn “了”, lượng từ hoặc định ngữ vào giữa.",
        "examples": [
          {
            "zh": "唱了一个歌",
            "py": "chàngle yí gè gē",
            "vi": "đã hát một bài hát"
          },
          {
            "zh": "睡了一觉",
            "py": "shuìle yí jiào",
            "vi": "đã ngủ một giấc"
          },
          {
            "zh": "上了两节课",
            "py": "shàngle liǎng jié kè",
            "vi": "đã học hai tiết học"
          }
        ]
      },
      {
        "title": "Phó từ phạm vi “都” (范围副词“都”)",
        "structure": "Chủ ngữ (số nhiều) + 都 + Động từ / Tính từ",
        "explanation": "Biểu thị bao hàm toàn bộ các đối tượng đứng trước nó (“đều”). Lưu ý phân biệt: “都不” (đều không — phủ định toàn bộ) khác với “不都” (không phải tất cả đều — phủ định bộ phận).",
        "examples": [
          {
            "zh": "我们都是学生。",
            "py": "Wǒmen dōu shì xuéshēng.",
            "vi": "Chúng tôi đều là học sinh."
          },
          {
            "zh": "他们都不去。",
            "py": "Tāmen dōu bú qù.",
            "vi": "Họ đều không đi."
          },
          {
            "zh": "这些苹果都很好吃。",
            "py": "Zhèxiē píngguo dōu hěn hǎochī.",
            "vi": "Những quả táo này đều rất ngon."
          }
        ]
      }
    ]
  },
  "15": {
    "bai": 15,
    "zhTitle": "大兴机场见！",
    "viTitle": "Hẹn gặp ở sân bay Đại Hưng!",
    "points": [
      {
        "title": "Câu phức đẳng lập “……，还/也……” (并列复句“……，还/也……”)",
        "structure": "Vế 1，还 / 也 + Vế 2",
        "explanation": "Dùng phó từ “还” (còn) hoặc “也” (cũng) để nối hai vế câu có quan hệ song song, bổ sung thêm thông tin cùng loại hoặc các hành động diễn ra song hành.",
        "examples": [
          {
            "zh": "我会做面条儿、饺子，也会做一些菜。",
            "py": "Wǒ huì zuò miàntiáor, jiǎozi, yě huì zuò yìxiē cài.",
            "vi": "Tôi biết làm mì sợi, sủi cảo, cũng biết nấu một vài món ăn."
          },
          {
            "zh": "她买了水果，还买了一些牛奶。",
            "py": "Tā mǎile shuǐguǒ, hái mǎile yìxiē niúnǎi.",
            "vi": "Cô ấy đã mua hoa quả, còn mua thêm một ít sữa."
          },
          {
            "zh": "北京很大，也很漂亮。",
            "py": "Běijīng hěn dà, yě hěn piàoliang.",
            "vi": "Bắc Kinh rất lớn, cũng rất đẹp."
          }
        ]
      }
    ]
  }
};

const HSK2_GRAMMAR = {
  "1": {
    "bai": 1,
    "zhTitle": "她请我们吃了北京烤鸭",
    "viTitle": "Cô ấy mời chúng tôi ăn vịt quay Bắc Kinh",
    "points": [
      {
        "title": "Trợ từ ngữ khí “吧” (2) (语气助词“吧”(2))",
        "structure": "Câu nghi vấn + 吧？",
        "explanation": "Đặt ở cuối câu nghi vấn để biểu thị ngữ khí suy đoán, ước lượng (“chắc là… phải không?”).",
        "examples": [
          {
            "zh": "你们就是她的学生吧？",
            "py": "Nǐmen jiù shì tā de xuéshēng ba?",
            "vi": "Các bạn chính là học sinh của cô ấy phải không?"
          },
          {
            "zh": "她唱歌很好听吧？",
            "py": "Tā chàng gē hěn hǎotīng ba?",
            "vi": "Cô ấy hát rất hay nhỉ?"
          },
          {
            "zh": "陈天中是泰国人吧？",
            "py": "Chén Tiānzhōng shì Tàiguó rén ba?",
            "vi": "Trần Thiên Trung là người Thái Lan phải không?"
          }
        ]
      },
      {
        "title": "Câu nhấn mạnh “是……的” (“是……的”句)",
        "structure": "Chủ ngữ + (是) + Thời gian / Địa điểm / Phương thức / Mục đích / Chủ thể + Động từ + 的",
        "explanation": "Dùng để nhấn mạnh thời gian, địa điểm, phương thức, người thực hiện hoặc mục đích của một sự việc đã xảy ra. Trong câu khẳng định và nghi vấn có thể lược bỏ “是”, nhưng trong câu phủ định (“不是……的”) KHÔNG được lược bỏ “是”.",
        "examples": [
          {
            "zh": "我们是来旅游的。",
            "py": "Wǒmen shì lái lǚyóu de.",
            "vi": "Chúng tôi đến để du lịch."
          },
          {
            "zh": "苹果在哪儿买的？",
            "py": "Píngguo zài nǎr mǎi de?",
            "vi": "Táo mua ở đâu thế?"
          },
          {
            "zh": "我们不是坐出租车去的。",
            "py": "Wǒmen bú shì zuò chūzūchē qù de.",
            "vi": "Chúng tôi không phải đi taxi đến đâu."
          }
        ]
      },
      {
        "title": "Câu kiêm ngữ (兼语句)",
        "structure": "Chủ ngữ + 请 / 让 / 叫 + Tân ngữ (đồng thời là Chủ ngữ 2) + Động từ / Cụm động từ",
        "explanation": "Vị ngữ gồm hai cụm động từ, trong đó tân ngữ của động từ thứ nhất đồng thời là chủ ngữ của động từ thứ hai. Khi động từ 1 là “请” (mời/nhờ), “让” (bảo/để), “叫” (gọi/bảo), câu biểu thị yêu cầu hoặc nhờ ai đó làm việc gì.",
        "examples": [
          {
            "zh": "我想请你帮个忙。",
            "py": "Wǒ xiǎng qǐng nǐ bāng gè máng.",
            "vi": "Tôi muốn nhờ bạn giúp một việc."
          },
          {
            "zh": "王老师让我们说中文。",
            "py": "Wáng lǎoshī ràng wǒmen shuō Zhōngwén.",
            "vi": "Cô Vương bảo chúng tôi nói tiếng Trung."
          },
          {
            "zh": "妈妈叫孩子们回家。",
            "py": "Māma jiào háizimen huí jiā.",
            "vi": "Mẹ gọi các con về nhà."
          }
        ]
      }
    ]
  },
  "2": {
    "bai": 2,
    "zhTitle": "还是打车去北大吧",
    "viTitle": "Hay là bắt taxi đi Đại học Bắc Kinh nhé",
    "points": [
      {
        "title": "Cấu trúc cố định “还是……吧” (固定格式“还是……吧”)",
        "structure": "Chủ ngữ + 还是 + Cụm động từ + 吧。",
        "explanation": "Biểu thị sự lựa chọn có khuynh hướng sau khi cân nhắc, mang nghĩa “hay là làm thế này thì tốt hơn”.",
        "examples": [
          {
            "zh": "我们还是打车去吧。",
            "py": "Wǒmen háishi dǎchē qù ba.",
            "vi": "Chúng ta hay là đi taxi nhé."
          },
          {
            "zh": "那件衣服很好看，还是买那件吧。",
            "py": "Nà jiàn yīfu hěn hǎokàn, háishi mǎi nà jiàn ba.",
            "vi": "Bộ quần áo kia rất đẹp, hay là mua bộ đó đi."
          },
          {
            "zh": "你第一次去北京，还是找个人接你吧。",
            "py": "Nǐ dì-yī cì qù Běijīng, háishi zhǎo gè rén jiē nǐ ba.",
            "vi": "Bạn lần đầu đến Bắc Kinh, hay là tìm người ra đón nhé."
          }
        ]
      },
      {
        "title": "Dùng “多” biểu thị số ước lượng (用“多”表达概数)",
        "structure": "Số chẵn chục (10, 20, 100...): Số từ + 多 + Lượng từ + N  |  Số lẻ (<10 hoặc có lẻ): Số từ + Lượng từ + 多 + N",
        "explanation": "“多” đứng sau số từ hoặc cụm số lượng để biểu thị số lượng lớn hơn con số nêu ra một chút (có số lẻ). Quy tắc vị trí: nếu là bội số của 10 thì “多” đứng ngay sau số từ; nếu không phải bội số của 10 thì “多” đứng sau lượng từ.",
        "examples": [
          {
            "zh": "北京大学有四万多名学生呢！",
            "py": "Běijīng Dàxué yǒu sì wàn duō míng xuéshēng ne!",
            "vi": "Đại học Bắc Kinh có hơn bốn vạn sinh viên đấy!"
          },
          {
            "zh": "教室里有二十多个学生。",
            "py": "Jiàoshì li yǒu èrshí duō gè xuéshēng.",
            "vi": "Trong lớp có hơn hai mươi học sinh."
          },
          {
            "zh": "这两个苹果五块多钱。",
            "py": "Zhè liǎng gè píngguo wǔ kuài duō qián.",
            "vi": "Hai quả táo này hơn năm tệ."
          }
        ]
      },
      {
        "title": "Động từ, cụm động từ, cụm chủ-vị làm định ngữ (动词或动词性短语、主谓短语作定语)",
        "structure": "(Động từ / Cụm động từ / Cụm C–V) + 的 + Danh từ",
        "explanation": "Đặt trước danh từ và nối bằng trợ từ “的” để miêu tả đặc trưng, trạng thái hoặc tính chất của danh từ đó.",
        "examples": [
          {
            "zh": "他们卖的电影票也很便宜。",
            "py": "Tāmen mài de diànyǐngpiào yě hěn piányi.",
            "vi": "Vé xem phim họ bán cũng rất rẻ."
          },
          {
            "zh": "现在学中文的学生很多。",
            "py": "Xiànzài xué Zhōngwén de xuéshēng hěn duō.",
            "vi": "Hiện nay học sinh học tiếng Trung rất nhiều."
          },
          {
            "zh": "这是朋友给我的杯子。",
            "py": "Zhè shì péngyou gěi wǒ de bēizi.",
            "vi": "Đây là cái cốc bạn tặng tôi."
          }
        ]
      }
    ]
  },
  "3": {
    "bai": 3,
    "zhTitle": "我想去西安旅游",
    "viTitle": "Tôi muốn đi Tây An du lịch",
    "points": [
      {
        "title": "Bổ ngữ kết quả (结果补语)",
        "structure": "Khẳng định: V + Kết quả (完/好/懂/见/错/对/晚...) + 了  |  Phủ định: 没(有) + V + Kết quả (bỏ 了)",
        "explanation": "Một số động từ hoặc tính từ đứng ngay sau động từ chính để biểu thị kết quả của hành động. Dạng nghi vấn có 3 cách: (1) thêm “了吗” cuối câu; (2) thêm “(了)没有” cuối câu; (3) V + 没 + V + Bổ ngữ kết quả.",
        "examples": [
          {
            "zh": "菜都做好了。 / 我吃完饭了。",
            "py": "Cài dōu zuòhǎo le. / Wǒ chīwán fàn le.",
            "vi": "Thức ăn đều làm xong rồi. / Tôi ăn cơm xong rồi."
          },
          {
            "zh": "我没吃完饭。 / 小雪没来晚。",
            "py": "Wǒ méi chīwán fàn. / Xiǎoxuě méi láiwǎn.",
            "vi": "Tôi chưa ăn xong cơm. / Tiểu Tuyết không đến muộn."
          },
          {
            "zh": "你吃完饭了吗？ / 你学没学会？",
            "py": "Nǐ chīwán fàn le ma? / Nǐ xué méi xuéhuì?",
            "vi": "Bạn ăn cơm xong chưa? / Bạn đã học được chưa?"
          }
        ]
      },
      {
        "title": "Động từ lặp lại (1) — Hành động chưa xảy ra (动词重叠(1))",
        "structure": "Đơn âm tiết: A(一)A  |  Song âm tiết: ABAB  |  Từ ly hợp: AAB",
        "explanation": "Dùng với động từ chỉ hành động có thể lặp lại/kéo dài để biểu thị thời gian ngắn, số lượng ít, làm thử, mang ngữ khí nhẹ nhàng thoải mái (dùng nhiều trong khẩu ngữ).",
        "examples": [
          {
            "zh": "那你再想一想，你想好了，我来买票。",
            "py": "Nà nǐ zài xiǎng yi xiǎng, nǐ xiǎnghǎo le, wǒ lái mǎi piào.",
            "vi": "Vậy em cứ nghĩ thêm chút nữa, nghĩ xong rồi anh sẽ đi mua vé."
          },
          {
            "zh": "我有点儿累，现在想休息休息。",
            "py": "Wǒ yǒudiǎnr lèi, xiànzài xiǎng xiūxi xiūxi.",
            "vi": "Tôi hơi mệt, giờ muốn nghỉ ngơi một chút."
          },
          {
            "zh": "你能过来帮帮忙吗？",
            "py": "Nǐ néng guòlái bāngbang máng ma?",
            "vi": "Bạn có thể qua đây giúp một tay không?"
          }
        ]
      },
      {
        "title": "Động từ lặp lại (2) — Hành động đã xảy ra (动词重叠(2))",
        "structure": "Đơn âm tiết: A了A  |  Song âm tiết: AB了一下  |  Từ ly hợp: A了AB",
        "explanation": "Khi biểu đạt động tác ngắn/làm thử ĐÃ xảy ra trong quá khứ: động từ 1 âm tiết dùng “A了A”; động từ 2 âm tiết không lặp lại mà dùng “AB了一下”; từ ly hợp dùng “A了AB”.",
        "examples": [
          {
            "zh": "我看了看网上的介绍。",
            "py": "Wǒ kànle kan wǎngshang de jièshào.",
            "vi": "Tôi đã xem qua phần giới thiệu trên mạng."
          },
          {
            "zh": "我休息了一下，现在觉得不累了。",
            "py": "Wǒ xiūxile yíxià, xiànzài juéde bú lèi le.",
            "vi": "Tôi đã nghỉ một lát, giờ thấy hết mệt rồi."
          },
          {
            "zh": "他昨天来帮了帮忙。",
            "py": "Tā zuótiān lái bāngle bāngmáng.",
            "vi": "Hôm qua anh ấy đã đến giúp một tay."
          }
        ]
      }
    ]
  },
  "4": {
    "bai": 4,
    "zhTitle": "你穿红色的很好看",
    "viTitle": "Con mặc màu đỏ rất đẹp",
    "points": [
      {
        "title": "Trợ từ động thái “过” (动态助词“过”)",
        "structure": "Khẳng định: S + V + 过 + O  |  Phủ định: S + 没(有) + V + 过 + O",
        "explanation": "Đứng sau động từ để biểu thị một trải nghiệm từng xảy ra trong quá khứ nhưng không kéo dài đến hiện tại. Nghi vấn có 3 dạng: thêm “吗”, thêm “没有” cuối câu, hoặc “V + 没 + V + 过”.",
        "examples": [
          {
            "zh": "她去过中国。 / 她没去过中国。",
            "py": "Tā qùguo Zhōngguó. / Tā méi qùguo Zhōngguó.",
            "vi": "Cô ấy từng đi Trung Quốc. / Cô ấy chưa từng đi Trung Quốc."
          },
          {
            "zh": "我吃过饺子，很好吃。",
            "py": "Wǒ chīguo jiǎozi, hěn hǎochī.",
            "vi": "Tôi từng ăn sủi cảo rồi, rất ngon."
          },
          {
            "zh": "陈天中吃过饺子没有？ / 你看没看过那个电影？",
            "py": "Chén Tiānzhōng chīguo jiǎozi méiyǒu? / Nǐ kàn méi kànguo nàge diànyǐng?",
            "vi": "Trần Thiên Trung từng ăn sủi cảo chưa? / Bạn đã từng xem phim đó chưa?"
          }
        ]
      },
      {
        "title": "Câu phức nhân quả “因为……，所以……” (因果复句“因为……，所以……”)",
        "structure": "因为 + Nguyên nhân，所以 + Kết quả",
        "explanation": "Biểu thị quan hệ nguyên nhân – kết quả. “因为” và “所以” có thể dùng theo cặp hoặc chỉ dùng một trong hai vế.",
        "examples": [
          {
            "zh": "就是因为没穿过，所以要试试啊！",
            "py": "Jiù shì yīnwèi méi chuānguo, suǒyǐ yào shìshi a!",
            "vi": "Chính vì chưa từng mặc nên mới phải thử chứ!"
          },
          {
            "zh": "因为我生病了，今天没去上班。",
            "py": "Yīnwèi wǒ shēngbìng le, jīntiān méi qù shàngbān.",
            "vi": "Vì tôi bị ốm nên hôm nay không đi làm."
          },
          {
            "zh": "我没去过他家，所以让他来车站接我。",
            "py": "Wǒ méi qùguo tā jiā, suǒyǐ ràng tā lái chēzhàn jiē wǒ.",
            "vi": "Tôi chưa từng đến nhà anh ấy nên bảo anh ấy ra bến xe đón tôi."
          }
        ]
      },
      {
        "title": "Cụm từ chữ “的” (“的”字短语)",
        "structure": "Danh từ / Đại từ / Động từ / Tính từ + 的 (lược bỏ danh từ trung tâm)",
        "explanation": "Trợ từ “的” đứng sau danh từ, đại từ, động từ, tính từ tạo thành cụm từ có chức năng tương đương một cụm danh từ (khi ngữ cảnh đã rõ đối tượng được nhắc đến).",
        "examples": [
          {
            "zh": "红色的、绿色的、黑色的，你想买哪个？",
            "py": "Hóngsè de, lǜsè de, hēisè de, nǐ xiǎng mǎi nǎge?",
            "vi": "Cái màu đỏ, màu xanh, màu đen, con muốn mua cái nào? (= 红色的书包...)"
          },
          {
            "zh": "这个面包是爸爸买的，妈妈买的在那儿。",
            "py": "Zhège miànbāo shì bàba mǎi de, māma mǎi de zài nàr.",
            "vi": "Cái bánh mì này bố mua, cái mẹ mua ở đằng kia."
          },
          {
            "zh": "这件衣服太贵了，还是买那件便宜的吧。",
            "py": "Zhè jiàn yīfu tài guì le, háishi mǎi nà jiàn piányi de ba.",
            "vi": "Bộ này đắt quá, hay là mua bộ rẻ kia đi."
          }
        ]
      }
    ]
  },
  "5": {
    "bai": 5,
    "zhTitle": "第一次去中国朋友家",
    "viTitle": "Lần đầu đến nhà bạn Trung Quốc",
    "points": [
      {
        "title": "Bổ ngữ xu hướng đơn giản (1) (简单趋向补语(1))",
        "structure": "Động từ (上/下/进/出/回/过/起 hoặc 拿/送/买/叫...) + 来 / 去",
        "explanation": "“来” chỉ hành động hướng về phía người nói; “去” chỉ hành động rời xa người nói. Cách dùng đặc biệt “起来” (qǐlái) biểu thị thức dậy hoặc hướng lên trên.",
        "examples": [
          {
            "zh": "我不上去了，就在下面等你。",
            "py": "Wǒ bú shàngqù le, jiù zài xiàmiàn děng nǐ.",
            "vi": "Tớ không lên nữa đâu, đợi cậu ở dưới này thôi."
          },
          {
            "zh": "我在外边呢，你出来吧。",
            "py": "Wǒ zài wàibian ne, nǐ chūlái ba.",
            "vi": "Tớ đang ở ngoài đây, cậu ra đi."
          },
          {
            "zh": "她拿来一本中文书。 / 今天早上5点她就起来了。",
            "py": "Tā nálái yì běn Zhōngwén shū. / Jīntiān zǎoshang wǔ diǎn tā jiù qǐlái le.",
            "vi": "Cô ấy mang đến một cuốn sách tiếng Trung. / 5 giờ sáng nay cô ấy đã dậy rồi."
          }
        ]
      },
      {
        "title": "Bổ ngữ xu hướng đơn giản (2) — Vị trí tân ngữ (简单趋向补语(2))",
        "structure": "Tân ngữ nơi chốn: V + Tân ngữ + 来/去  |  Tân ngữ sự vật: V + 来/去 + O hoặc V + O + 来/去",
        "explanation": "Khi động từ mang cả bổ ngữ xu hướng đơn và tân ngữ: nếu tân ngữ là danh từ chỉ địa điểm thì BẮT BUỘC đặt trước “来/去”; nếu là danh từ chỉ sự vật thì đặt trước hay sau “来/去” đều được. Ngoài ra, nhóm động từ 买/拿/送/走... + 上/下/进/出/回/过 thì tân ngữ đặt sau bổ ngữ.",
        "examples": [
          {
            "zh": "上课了，你们快进教室来吧。",
            "py": "Shàngkè le, nǐmen kuài jìn jiàoshì lái ba.",
            "vi": "Vào học rồi, các em mau vào lớp đi. (tân ngữ địa điểm)"
          },
          {
            "zh": "你们太客气了，还拿这么多礼物来！ / 家月给我送来了一本书。",
            "py": "Nǐmen tài kèqi le, hái ná zhème duō lǐwù lái! / Jiāyuè gěi wǒ sòngláile yì běn shū.",
            "vi": "Các cháu khách sáo quá, còn mang bao nhiêu quà đến! / Gia Nguyệt mang tặng tôi một cuốn sách."
          },
          {
            "zh": "爸爸今天买回了很多水果。",
            "py": "Bàba jīntiān mǎihuíle hěn duō shuǐguǒ.",
            "vi": "Hôm nay bố mua về rất nhiều hoa quả."
          }
        ]
      },
      {
        "title": "Cấu trúc cố định “都……了” (固定格式“都……了”)",
        "structure": "都 + Thời gian / Tình huống + 了",
        "explanation": "Biểu thị sự việc “đã, đã đến mức... rồi”, thường mang ngữ khí nhấn mạnh, thúc giục hoặc hơi không hài lòng.",
        "examples": [
          {
            "zh": "都12点了，我们吃饭吧。",
            "py": "Dōu shí'èr diǎn le, wǒmen chī fàn ba.",
            "vi": "Đã 12 giờ rồi, chúng ta ăn cơm thôi."
          },
          {
            "zh": "都8点半了，你还不起床吗？",
            "py": "Dōu bā diǎn bàn le, nǐ hái bù qǐchuáng ma?",
            "vi": "Đã 8 rưỡi rồi mà con vẫn chưa dậy à?"
          },
          {
            "zh": "我都去过北京了，不想再去了。",
            "py": "Wǒ dōu qùguo Běijīng le, bù xiǎng zài qù le.",
            "vi": "Tôi đã từng đi Bắc Kinh rồi, không muốn đi nữa."
          }
        ]
      }
    ]
  },
  "6": {
    "bai": 6,
    "zhTitle": "小雪，生日快乐！",
    "viTitle": "Tiểu Tuyết, chúc mừng sinh nhật!",
    "points": [
      {
        "title": "Tính từ lặp lại (形容词重叠)",
        "structure": "Tính từ 1 âm tiết: AA(的)  |  Tính từ 2 âm tiết: AABB(的)",
        "explanation": "Biểu thị mức độ cao hơn hoặc bộc lộ tình cảm yêu thích, thân mật (lưu ý: không dùng thêm “很” trước tính từ lặp lại).",
        "examples": [
          {
            "zh": "我再给她买个大大的生日蛋糕。",
            "py": "Wǒ zài gěi tā mǎi gè dàdà de shēngrì dàngāo.",
            "vi": "Anh sẽ mua thêm cho con một cái bánh sinh nhật thật to."
          },
          {
            "zh": "这只猫小小的，真让人喜欢。",
            "py": "Zhè zhī māo xiǎoxiǎo de, zhēn ràng rén xǐhuan.",
            "vi": "Con mèo này nhỏ nhắn xinh xắn, thật đáng yêu."
          },
          {
            "zh": "一雪的女儿每天都漂漂亮亮的。",
            "py": "Yīxuě de nǚ'ér měi tiān dōu piàopiaoliàngliàng de.",
            "vi": "Con gái Nhất Tuyết ngày nào cũng xinh xắn."
          }
        ]
      },
      {
        "title": "Cụm từ cố định “什么的” (固定短语“什么的”)",
        "structure": "Danh từ / Cụm từ 1、Danh từ / Cụm từ 2 + 什么的",
        "explanation": "Mang nghĩa “vân vân / đại loại như thế”, dùng để liệt kê chưa hết các sự vật cùng loại.",
        "examples": [
          {
            "zh": "有爸爸、妈妈、弟弟，还有黑色的狗、白色的猫什么的。",
            "py": "Yǒu bàba, māma, dìdi, hái yǒu hēisè de gǒu, báisè de māo shénmede.",
            "vi": "Có bố, mẹ, em trai, còn có chó đen, mèo trắng các thứ."
          },
          {
            "zh": "桌子上有电脑、杯子、书和画笔什么的。",
            "py": "Zhuōzi shang yǒu diànnǎo, bēizi, shū hé huàbǐ shénmede.",
            "vi": "Trên bàn có máy tính, cốc, sách và bút vẽ vân vân."
          },
          {
            "zh": "她拿来了一些水、面包和苹果什么的。",
            "py": "Tā náláile yìxiē shuǐ, miànbāo hé píngguo shénmede.",
            "vi": "Cô ấy mang tới ít nước, bánh mì và táo các thứ."
          }
        ]
      },
      {
        "title": "Trợ từ kết cấu “地” (结构助词“地”)",
        "structure": "Tính từ / Cụm tính từ (thường ở dạng lặp lại hoặc có phó từ) + 地 (de) + Động từ",
        "explanation": "Đứng giữa trạng ngữ (tính từ) và động từ để miêu tả trạng thái, cách thức thực hiện hành động.",
        "examples": [
          {
            "zh": "过生日就要吃好吃的，还要高高兴兴地玩。",
            "py": "Guò shēngrì jiù yào chī hǎochī de, hái yào gāogāoxìngxìng de wán.",
            "vi": "Đón sinh nhật là phải ăn đồ ngon, còn phải chơi thật vui vẻ."
          },
          {
            "zh": "老师早早地到了教室。",
            "py": "Lǎoshī zǎozǎo de dàole jiàoshì.",
            "vi": "Cô giáo đã đến lớp từ rất sớm."
          },
          {
            "zh": "爸爸很快地吃完早饭，就去上班了。",
            "py": "Bàba hěn kuài de chīwán zǎofàn, jiù qù shàngbān le.",
            "vi": "Bố ăn sáng rất nhanh rồi đi làm ngay."
          }
        ]
      }
    ]
  },
  "7": {
    "bai": 7,
    "zhTitle": "他篮球打得很好",
    "viTitle": "Cậu ấy chơi bóng rổ rất giỏi",
    "points": [
      {
        "title": "Câu phức tỉnh lược “一……就……” (紧缩复句“一……就……”)",
        "structure": "Cùng chủ ngữ: S + 一 + V1 + 就 + V2  |  Khác chủ ngữ: S1 + 一 + V1，S2 + 就 + V2",
        "explanation": "Biểu thị hai hành động xảy ra nối tiếp ngay lập tức (“hễ… là… / vừa… liền…”), hoặc vế 1 là điều kiện/nguyên nhân dẫn tới kết quả ở vế 2.",
        "examples": [
          {
            "zh": "你怎么一下课就往外跑？",
            "py": "Nǐ zěnme yí xiàkè jiù wǎng wài pǎo?",
            "vi": "Sao cậu vừa tan học đã chạy ra ngoài thế?"
          },
          {
            "zh": "我一到家，妈妈就打来电话了。",
            "py": "Wǒ yí dào jiā, māma jiù dǎlái diànhuà le.",
            "vi": "Tôi vừa về đến nhà thì mẹ gọi điện tới ngay."
          },
          {
            "zh": "一到星期六，陈天中就跟同学去打篮球。",
            "py": "Yí dào Xīngqīliù, Chén Tiānzhōng jiù gēn tóngxué qù dǎ lánqiú.",
            "vi": "Hễ đến thứ Bảy là Trần Thiên Trung lại đi chơi bóng rổ với bạn học."
          }
        ]
      },
      {
        "title": "Bổ ngữ trạng thái (1) (状态补语(1))",
        "structure": "Khẳng định: V + 得 + Cụm tính từ  |  Phủ định: V + 得 + 不 + Tính từ",
        "explanation": "Đứng sau động từ (nối bằng “得”) để miêu tả, đánh giá trạng thái/mức độ của hành động. Nghi vấn có 3 dạng: thêm “吗”, “V + 得 + Adj + 不 + Adj”, hoặc “V + 得 + 怎么样”.",
        "examples": [
          {
            "zh": "我踢得还可以。 / 他们玩得很高兴。",
            "py": "Wǒ tī de hái kěyǐ. / Tāmen wán de hěn gāoxìng.",
            "vi": "Tôi đá cũng tàm tạm. / Họ chơi rất vui."
          },
          {
            "zh": "白家月跑得不快。",
            "py": "Bái Jiāyuè pǎo de bú kuài.",
            "vi": "Bạch Gia Nguyệt chạy không nhanh."
          },
          {
            "zh": "你跑得快吗？ / 他来得早不早？ / 他们玩得怎么样？",
            "py": "Nǐ pǎo de kuài ma? / Tā lái de zǎo bu zǎo? / Tāmen wán de zěnmeyàng?",
            "vi": "Bạn chạy có nhanh không? / Anh ấy đến sớm không? / Họ chơi thế nào?"
          }
        ]
      },
      {
        "title": "Bổ ngữ trạng thái (2) — Khi có tân ngữ hoặc từ ly hợp (状态补语(2))",
        "structure": "Lặp lại động từ: S + V + O + V + 得 + Adj  |  Hoặc đảo tân ngữ: S + O + V + 得 + Adj",
        "explanation": "Trong câu có bổ ngữ trạng thái, nếu động từ mang tân ngữ thì phải lặp lại động từ hoặc đưa tân ngữ lên trước động từ. Nếu là từ ly hợp (như 游泳, 唱歌, 跑步) thì lặp lại thành tố động từ.",
        "examples": [
          {
            "zh": "我游泳游得不快。",
            "py": "Wǒ yóuyǒng yóu de bú kuài.",
            "vi": "Tôi bơi không nhanh."
          },
          {
            "zh": "你篮球打得怎么样？",
            "py": "Nǐ lánqiú dǎ de zěnmeyàng?",
            "vi": "Cậu chơi bóng rổ thế nào?"
          },
          {
            "zh": "白家月写汉字写得很好看。",
            "py": "Bái Jiāyuè xiě Hànzì xiě de hěn hǎokàn.",
            "vi": "Bạch Gia Nguyệt viết chữ Hán rất đẹp."
          }
        ]
      }
    ]
  },
  "8": {
    "bai": 8,
    "zhTitle": "虽然你忘了，但是我记得",
    "viTitle": "Tuy em quên nhưng anh vẫn nhớ",
    "points": [
      {
        "title": "Câu so sánh (1) — Câu chữ “比” cơ bản (比较句(1))",
        "structure": "A + 比 + B + Tính từ / Cụm tính từ",
        "explanation": "Dùng giới từ “比” để so sánh sự khác biệt về tính chất, trạng thái giữa A và B (A hơn B ở điểm nào đó).",
        "examples": [
          {
            "zh": "我也觉得左边的比右边的好看。",
            "py": "Wǒ yě juéde zuǒbian de bǐ yòubian de hǎokàn.",
            "vi": "Anh cũng thấy cái bên trái đẹp hơn cái bên phải."
          },
          {
            "zh": "今天比昨天冷。",
            "py": "Jīntiān bǐ zuótiān lěng.",
            "vi": "Hôm nay lạnh hơn hôm qua."
          },
          {
            "zh": "他觉得踢足球比打篮球有意思。",
            "py": "Tā juéde tī zúqiú bǐ dǎ lánqiú yǒu yìsi.",
            "vi": "Cậu ấy thấy đá bóng thú vị hơn chơi bóng rổ."
          }
        ]
      },
      {
        "title": "Câu so sánh (2) — Dùng “更 / 还” trong câu chữ “比” (比较句(2))",
        "structure": "A + 比 + B + 更 / 还 + Tính từ",
        "explanation": "Trong câu chữ “比”, KHÔNG được dùng “很”, “非常” trước tính từ; muốn nhấn mạnh mức độ cao hơn nữa (B vốn đã có tính chất đó, A còn hơn thế) thì dùng “更” hoặc “还”.",
        "examples": [
          {
            "zh": "这个电影比那个爱情片更有意思。",
            "py": "Zhège diànyǐng bǐ nàge àiqíngpiàn gèng yǒu yìsi.",
            "vi": "Bộ phim này còn thú vị hơn phim tình cảm kia."
          },
          {
            "zh": "今天比昨天更热。",
            "py": "Jīntiān bǐ zuótiān gèng rè.",
            "vi": "Hôm nay còn nóng hơn hôm qua."
          },
          {
            "zh": "我觉得奶茶比牛奶还好喝。",
            "py": "Wǒ juéde nǎichá bǐ niúnǎi hái hǎohē.",
            "vi": "Tôi thấy trà sữa còn ngon hơn sữa bò."
          }
        ]
      },
      {
        "title": "Câu phức chuyển ngoặt “虽然……，但是……” (转折复句“虽然……，但是……”)",
        "structure": "虽然 + Vế 1，但是 + Vế 2",
        "explanation": "Biểu thị quan hệ tương phản, chuyển ngoặt (“tuy… nhưng…”). Có thể dùng đủ cả cặp hoặc chỉ dùng một trong hai vế.",
        "examples": [
          {
            "zh": "虽然你忘了，但是我记得。",
            "py": "Suīrán nǐ wàng le, dànshì wǒ jìde.",
            "vi": "Tuy em quên rồi nhưng anh vẫn nhớ."
          },
          {
            "zh": "外边下雪了，但是不太冷。",
            "py": "Wàibian xià xuě le, dànshì bú tài lěng.",
            "vi": "Bên ngoài tuyết rơi rồi nhưng không lạnh lắm."
          },
          {
            "zh": "虽然觉得有点儿累，我还是走回家了。",
            "py": "Suīrán juéde yǒudiǎnr lèi, wǒ háishi zǒuhuí jiā le.",
            "vi": "Tuy thấy hơi mệt nhưng tôi vẫn đi bộ về nhà."
          }
        ]
      }
    ]
  },
  "9": {
    "bai": 9,
    "zhTitle": "我去买杯奶茶",
    "viTitle": "Em đi mua cốc trà sữa",
    "points": [
      {
        "title": "Câu so sánh (3) — So sánh kém với “没有” (比较句(3))",
        "structure": "Phủ định: A + 没有 + B + (这么/那么) + Adj  |  Nghi vấn: A + 有 + B + Adj + 吗？",
        "explanation": "“没有” trong câu so sánh mang nghĩa “không bằng / không… như”. Trước tính từ có thể thêm “这么/那么” để nhấn mạnh mức độ cao của B. Dạng khẳng định “有” thường dùng trong câu hỏi so sánh.",
        "examples": [
          {
            "zh": "儿子的个子没有他那么高。",
            "py": "Érzi de gèzi méiyǒu tā nàme gāo.",
            "vi": "Dáng người con trai không cao bằng cậu bé ấy."
          },
          {
            "zh": "昨天没有今天这么冷。 / 这块手表没有那块好看。",
            "py": "Zuótiān méiyǒu jīntiān zhème lěng. / Zhè kuài shǒubiǎo méiyǒu nà kuài hǎokàn.",
            "vi": "Hôm qua không lạnh như hôm nay. / Chiếc đồng hồ này không đẹp bằng chiếc kia."
          },
          {
            "zh": "妹妹有姐姐高吗？",
            "py": "Mèimei yǒu jiějie gāo ma?",
            "vi": "Em gái có cao bằng chị gái không?"
          }
        ]
      },
      {
        "title": "Động từ “离” (动词“离”)",
        "structure": "A + 离 + B + Khoảng cách / Thời gian / 很近 / 很远",
        "explanation": "Biểu thị khoảng cách về không gian (địa điểm) hoặc thời gian giữa A và B.",
        "examples": [
          {
            "zh": "咖啡店离这儿有点儿远。",
            "py": "Kāfēidiàn lí zhèr yǒudiǎnr yuǎn.",
            "vi": "Quán cà phê cách đây hơi xa."
          },
          {
            "zh": "学校离医院不远。",
            "py": "Xuéxiào lí yīyuàn bù yuǎn.",
            "vi": "Trường học cách bệnh viện không xa."
          },
          {
            "zh": "现在离我的生日还有三天。",
            "py": "Xiànzài lí wǒ de shēngrì hái yǒu sān tiān.",
            "vi": "Bây giờ còn ba ngày nữa mới đến sinh nhật tôi."
          }
        ]
      },
      {
        "title": "Bổ ngữ thời lượng (1) (时量补语(1))",
        "structure": "S + V + (了) + Thời lượng  |  Có O sự vật: V + Thời lượng + O  |  Có O đại từ/tên riêng: V + O + Thời lượng",
        "explanation": "Từ ngữ chỉ khoảng thời gian đứng sau động từ để nói rõ hành động kéo dài bao lâu. Có thể lặp lại động từ (V + O + V + Thời lượng), bắt buộc lặp lại với từ ly hợp. Nếu có cả “了” sau động từ và “了” cuối câu, biểu thị hành động vẫn đang tiếp diễn.",
        "examples": [
          {
            "zh": "走半个多小时就到了。 / 他们学了两年。",
            "py": "Zǒu bàn gè duō xiǎoshí jiù dào le. / Tāmen xuéle liǎng nián.",
            "vi": "Đi bộ hơn nửa tiếng là tới. / Họ đã học hai năm."
          },
          {
            "zh": "我看了一个晚上电视。 / 李文等了她一个小时。",
            "py": "Wǒ kànle yí gè wǎnshang diànshì. / Lǐ Wén děngle tā yí gè xiǎoshí.",
            "vi": "Tôi xem tivi cả một buổi tối. / Lý Văn đợi cô ấy một tiếng đồng hồ."
          },
          {
            "zh": "安妮游泳游了一个下午。 / 他写了半个小时汉字了。",
            "py": "Ānnī yóuyǒng yóule yí gè xiàwǔ. / Tā xiěle bàn gè xiǎoshí Hànzì le.",
            "vi": "Annie bơi cả một buổi chiều. / Cậu ấy đã viết chữ Hán được nửa tiếng rồi (và vẫn đang viết)."
          }
        ]
      }
    ]
  },
  "10": {
    "bai": 10,
    "zhTitle": "就要考试了",
    "viTitle": "Sắp thi rồi",
    "points": [
      {
        "title": "Câu vị ngữ chủ-vị (主谓谓语句)",
        "structure": "Chủ ngữ lớn (Chủ đề) + [Chủ ngữ nhỏ + Vị ngữ]",
        "explanation": "Cả một cụm Chủ–Vị làm thành phần vị ngữ để miêu tả hoặc giải thích cho chủ ngữ lớn (thường chủ ngữ nhỏ là một bộ phận hoặc có liên quan mật thiết tới chủ ngữ lớn).",
        "examples": [
          {
            "zh": "我的书包你看见了吗？",
            "py": "Wǒ de shūbāo nǐ kànjiànle ma?",
            "vi": "Cặp sách của con bố có nhìn thấy không?"
          },
          {
            "zh": "弟弟手很小。",
            "py": "Dìdi shǒu hěn xiǎo.",
            "vi": "Tay của em trai rất nhỏ."
          },
          {
            "zh": "这件事他知道。",
            "py": "Zhè jiàn shì tā zhīdào.",
            "vi": "Chuyện này anh ấy biết."
          }
        ]
      },
      {
        "title": "Câu hỏi lựa chọn (选择问句)",
        "structure": "(是) A + 还是 + B？",
        "explanation": "Dùng liên từ “还是” (hay là) trong câu nghi vấn để người nghe chọn một trong các phương án đưa ra (không dùng “吗” cuối câu).",
        "examples": [
          {
            "zh": "妈妈，是您准备考试还是我准备考试？",
            "py": "Māma, shì nín zhǔnbèi kǎoshì háishi wǒ zhǔnbèi kǎoshì?",
            "vi": "Mẹ ơi, là mẹ chuẩn bị thi hay con chuẩn bị thi vậy?"
          },
          {
            "zh": "你更喜欢打篮球、踢足球还是游泳？",
            "py": "Nǐ gèng xǐhuan dǎ lánqiú, tī zúqiú háishi yóuyǒng?",
            "vi": "Bạn thích chơi bóng rổ, đá bóng hay bơi lội hơn?"
          },
          {
            "zh": "我们什么时候去看电影？今天还是明天？",
            "py": "Wǒmen shénme shíhou qù kàn diànyǐng? Jīntiān háishi míngtiān?",
            "vi": "Khi nào chúng ta đi xem phim? Hôm nay hay ngày mai?"
          }
        ]
      },
      {
        "title": "Cấu trúc cố định “要/快/快要/就要……了” (固定格式“要/快/快要/就要……了”)",
        "structure": "Chủ ngữ + (Thời gian) + 要 / 快 / 快要 / 就要 + V/Adj + 了",
        "explanation": "Biểu thị sự việc sắp sửa xảy ra. Lưu ý quan trọng: Nếu trong câu có từ ngữ chỉ thời gian cụ thể làm trạng ngữ (như 下星期, 明天), thường phải dùng “就要……了” (không dùng “快/快要”).",
        "examples": [
          {
            "zh": "饭菜快要做好了。",
            "py": "Fàncài kuàiyào zuòhǎo le.",
            "vi": "Cơm canh sắp làm xong rồi."
          },
          {
            "zh": "火车快开了。",
            "py": "Huǒchē kuài kāi le.",
            "vi": "Tàu hỏa sắp chạy rồi."
          },
          {
            "zh": "我们下星期就要考试了。",
            "py": "Wǒmen xià xīngqī jiù yào kǎoshì le.",
            "vi": "Tuần sau chúng tôi sắp thi rồi."
          }
        ]
      }
    ]
  },
  "11": {
    "bai": 11,
    "zhTitle": "我最喜欢吃中国菜",
    "viTitle": "Tôi thích ăn món Trung Quốc nhất",
    "points": [
      {
        "title": "Trợ từ động thái “着” (1) (动态助词“着”(1))",
        "structure": "Khẳng định: S + V + 着  |  Phủ định: S + 没(有) + V + 着",
        "explanation": "Đứng sau động từ để biểu thị trạng thái tĩnh đang duy trì hoặc động tác đang tiếp diễn. Phủ định thêm “没(有)” trước động từ (vẫn giữ “着”).",
        "examples": [
          {
            "zh": "那你在这儿坐着。",
            "py": "Nà nǐ zài zhèr zuòzhe.",
            "vi": "Vậy em cứ ngồi đây đi."
          },
          {
            "zh": "教室的门开着。",
            "py": "Jiàoshì de mén kāizhe.",
            "vi": "Cửa lớp học đang mở."
          },
          {
            "zh": "教室的门没开着。",
            "py": "Jiàoshì de mén méi kāizhe.",
            "vi": "Cửa lớp học không mở."
          }
        ]
      },
      {
        "title": "Trợ từ động thái “着” (2) — Tân ngữ & Nghi vấn (动态助词“着”(2))",
        "structure": "S + V + 着 + Tân ngữ  |  Nghi vấn: …着吗？ / …着没有？ / V + 没 + V + 着？",
        "explanation": "Khi động từ mang tân ngữ, tân ngữ đặt ngay sau “着”. Câu nghi vấn có 3 dạng tương tự câu chữ “过”.",
        "examples": [
          {
            "zh": "现在路上车多，还下着雪，我开慢一点儿。",
            "py": "Xiànzài lùshang chē duō, hái xiàzhe xuě, wǒ kāi màn yìdiǎnr.",
            "vi": "Bây giờ trên đường nhiều xe, trời lại đang có tuyết rơi, tôi lái chậm chút."
          },
          {
            "zh": "她穿着白色的裤子。 / 陈天中没拿着咖啡。",
            "py": "Tā chuānzhe báisè de kùzi. / Chén Tiānzhōng méi názhe kāfēi.",
            "vi": "Cô ấy đang mặc chiếc quần trắng. / Trần Thiên Trung không cầm cà phê."
          },
          {
            "zh": "教室的门开着吗？ / 白家月坐着没有？ / 她拿没拿着手机？",
            "py": "Jiàoshì de mén kāizhe ma? / Bái Jiāyuè zuòzhe méiyǒu? / Tā ná méi názhe shǒujī?",
            "vi": "Cửa lớp có đang mở không? / Bạch Gia Nguyệt có đang ngồi không? / Cô ấy có đang cầm điện thoại không?"
          }
        ]
      },
      {
        "title": "Phó từ mức độ “最” (程度副词“最”)",
        "structure": "最 + Tính từ / Động từ tâm lý (喜欢, 爱, 想...)",
        "explanation": "Biểu thị mức độ cao nhất, vượt trội hơn tất cả các đối tượng cùng loại (“nhất”).",
        "examples": [
          {
            "zh": "你最喜欢吃中国菜。",
            "py": "Nǐ zuì xǐhuan chī Zhōngguó cài.",
            "vi": "Bạn thích ăn món Trung Quốc nhất."
          },
          {
            "zh": "在我们家，爸爸最高。",
            "py": "Zài wǒmen jiā, bàba zuì gāo.",
            "vi": "Trong nhà chúng tôi, bố cao nhất."
          },
          {
            "zh": "你们班谁说中文说得最好？",
            "py": "Nǐmen bān shéi shuō Zhōngwén shuō de zuì hǎo?",
            "vi": "Trong lớp các bạn ai nói tiếng Trung giỏi nhất?"
          }
        ]
      }
    ]
  },
  "12": {
    "bai": 12,
    "zhTitle": "这里比北京冷多了",
    "viTitle": "Ở đây lạnh hơn Bắc Kinh nhiều",
    "points": [
      {
        "title": "Câu so sánh (4) — Chênh lệch lớn “多了 / 得多” (比较句(4))",
        "structure": "A + 比 + B + Tính từ + 多了 / 得多",
        "explanation": "Đặt “多了” hoặc “得多” sau tính từ trong câu chữ “比” để biểu thị sự chênh lệch rất lớn giữa A và B.",
        "examples": [
          {
            "zh": "我这里比北京冷多了。",
            "py": "Wǒ zhèlǐ bǐ Běijīng lěng duō le.",
            "vi": "Chỗ tôi lạnh hơn Bắc Kinh nhiều."
          },
          {
            "zh": "坐飞机比坐火车快得多。",
            "py": "Zuò fēijī bǐ zuò huǒchē kuài de duō.",
            "vi": "Đi máy bay nhanh hơn đi tàu hỏa nhiều."
          },
          {
            "zh": "他觉得红茶比绿茶好喝得多。",
            "py": "Tā juéde hóngchá bǐ lǜchá hǎohē de duō.",
            "vi": "Anh ấy thấy hồng trà ngon hơn trà xanh nhiều."
          }
        ]
      },
      {
        "title": "Câu so sánh (5) — Câu chữ “比” kèm bổ ngữ trạng thái (比较句(5))",
        "structure": "A + 比 + B + V + 得 + Adj  |  Hoặc: A + V + 得 + 比 + B + Adj",
        "explanation": "Khi động từ trong câu so sánh chữ “比” mang bổ ngữ trạng thái, cụm “比 B” có thể đặt trước động từ hoặc đặt sau “V + 得”.",
        "examples": [
          {
            "zh": "昨天比今天下得大。",
            "py": "Zuótiān bǐ jīntiān xià de dà.",
            "vi": "Hôm qua tuyết rơi to hơn hôm nay."
          },
          {
            "zh": "妈妈比我睡得晚。",
            "py": "Māma bǐ wǒ shuì de wǎn.",
            "vi": "Mẹ ngủ muộn hơn tôi."
          },
          {
            "zh": "李文跑得比白家月快。",
            "py": "Lǐ Wén pǎo de bǐ Bái Jiāyuè kuài.",
            "vi": "Lý Văn chạy nhanh hơn Bạch Gia Nguyệt."
          }
        ]
      },
      {
        "title": "Câu so sánh (6) — Câu chữ “比” có cả tân ngữ và bổ ngữ trạng thái (比较句(6))",
        "structure": "A + O + V + 得 + 比 + B + Adj  |  Hoặc: A + V + O + V + 得 + 比 + B + Adj (hoặc 比 B đứng trước V2)",
        "explanation": "Nếu động từ vừa mang tân ngữ vừa mang bổ ngữ trạng thái trong câu chữ “比”, ta đưa tân ngữ lên trước hoặc lặp lại động từ (từ ly hợp lặp lại thành tố động từ).",
        "examples": [
          {
            "zh": "你跑步跑得比我快。",
            "py": "Nǐ pǎobù pǎo de bǐ wǒ kuài.",
            "vi": "Cậu chạy bộ nhanh hơn tớ."
          },
          {
            "zh": "白家月汉字写得比陈天中好。",
            "py": "Bái Jiāyuè Hànzì xiě de bǐ Chén Tiānzhōng hǎo.",
            "vi": "Bạch Gia Nguyệt viết chữ Hán đẹp hơn Trần Thiên Trung."
          },
          {
            "zh": "他踢足球比我踢得好。",
            "py": "Tā tī zúqiú bǐ wǒ tī de hǎo.",
            "vi": "Cậu ấy đá bóng giỏi hơn tôi."
          }
        ]
      }
    ]
  },
  "13": {
    "bai": 13,
    "zhTitle": "我们爱上中文课",
    "viTitle": "Chúng tôi thích học tiết tiếng Trung",
    "points": [
      {
        "title": "Câu hai tân ngữ (2) — Động từ + 给 (双宾语句(2))",
        "structure": "Chủ ngữ + 拿 / 送 / 卖 + 给 + Tân ngữ 1 (người) + Tân ngữ 2 (vật)",
        "explanation": "Các động từ mang ý nghĩa chuyển giao như “拿” (cầm/đưa), “送” (tặng), “卖” (bán) kết hợp với “给” để tạo thành câu hai tân ngữ (tân ngữ chỉ người đứng trước, chỉ vật đứng sau).",
        "examples": [
          {
            "zh": "王老师喜欢花，就送给她花吧。",
            "py": "Wáng lǎoshī xǐhuan huā, jiù sòng gěi tā huā ba.",
            "vi": "Cô Vương thích hoa, vậy tặng hoa cho cô ấy đi."
          },
          {
            "zh": "她拿给我一杯水。",
            "py": "Tā ná gěi wǒ yì bēi shuǐ.",
            "vi": "Cô ấy đưa cho tôi một cốc nước."
          },
          {
            "zh": "他卖给我一本中文书。",
            "py": "Tā mài gěi wǒ yì běn Zhōngwén shū.",
            "vi": "Anh ấy bán cho tôi một quyển sách tiếng Trung."
          }
        ]
      },
      {
        "title": "Câu so sánh (7) — Chênh lệch cụ thể bằng số lượng (比较句(7))",
        "structure": "A + 比 + B + Tính từ + (了) + Cụm số lượng",
        "explanation": "Đặt cụm số lượng từ ngay sau tính từ trong câu chữ “比” để nói rõ mức độ chênh lệch cụ thể (hơn bao nhiêu tuổi, bao nhiêu cái, bao nhiêu giờ...).",
        "examples": [
          {
            "zh": "今天的词比昨天多了十个。",
            "py": "Jīntiān de cí bǐ zuótiān duōle shí gè.",
            "vi": "Từ mới hôm nay nhiều hơn hôm qua mười từ."
          },
          {
            "zh": "姐姐比我大三岁。",
            "py": "Jiějie bǐ wǒ dà sān suì.",
            "vi": "Chị gái lớn hơn tôi ba tuổi."
          },
          {
            "zh": "坐飞机比坐火车快五个多小时。",
            "py": "Zuò fēijī bǐ zuò huǒchē kuài wǔ gè duō xiǎoshí.",
            "vi": "Đi máy bay nhanh hơn đi tàu hỏa hơn năm tiếng đồng hồ."
          }
        ]
      },
      {
        "title": "Câu so sánh (8) — Chênh lệch ít “一点儿 / 一些” (比较句(8))",
        "structure": "A + 比 + B + Tính từ + 一点儿 / 一些",
        "explanation": "Đặt “一点儿” hoặc “一些” sau tính từ trong câu chữ “比” để biểu thị sự chênh lệch không lớn (“hơn một chút”).",
        "examples": [
          {
            "zh": "比我们一起买的那个本子贵一点儿。",
            "py": "Bǐ wǒmen yìqǐ mǎi de nàge běnzi guì yìdiǎnr.",
            "vi": "Đắt hơn quyển sổ chúng mình mua cùng nhau một chút."
          },
          {
            "zh": "姐姐比我高一点儿。",
            "py": "Jiějie bǐ wǒ gāo yìdiǎnr.",
            "vi": "Chị gái cao hơn tôi một chút."
          },
          {
            "zh": "那间教室比这间大一些。",
            "py": "Nà jiān jiàoshì bǐ zhè jiān dà yìxiē.",
            "vi": "Phòng học kia rộng hơn phòng này một chút."
          }
        ]
      }
    ]
  },
  "14": {
    "bai": 14,
    "zhTitle": "一个人过年多没意思啊",
    "viTitle": "Đón Tết một mình chán biết bao",
    "points": [
      {
        "title": "Câu tồn hiện (2) — Dùng “着” (存现句(2))",
        "structure": "Địa điểm + Động từ + 着 + Người / Vật (không xác định, thường có số lượng từ)",
        "explanation": "Dùng trợ từ “着” sau động từ để tạo câu tồn hiện, miêu tả trạng thái tồn tại của người/vật tại một địa điểm nhất định.",
        "examples": [
          {
            "zh": "你家楼下站着一个人。",
            "py": "Nǐ jiā lóu xià zhànzhe yí gè rén.",
            "vi": "Dưới nhà cô có một người đang đứng."
          },
          {
            "zh": "爸爸手里拿着一杯咖啡。",
            "py": "Bàba shǒuli názhe yì bēi kāfēi.",
            "vi": "Trong tay bố đang cầm một cốc cà phê."
          },
          {
            "zh": "那间教室里坐着不少学生。",
            "py": "Nà jiān jiàoshì li zuòzhe bù shǎo xuéshēng.",
            "vi": "Trong phòng học kia có không ít học sinh đang ngồi."
          }
        ]
      },
      {
        "title": "Phó từ mức độ “多” (程度副词“多”)",
        "structure": "多 + Tính từ / Cụm tính từ + (啊)！",
        "explanation": "Dùng trong câu cảm thán để biểu thị mức độ rất cao (“biết bao / quá trời”).",
        "examples": [
          {
            "zh": "你一个人在这儿多没意思啊！",
            "py": "Nǐ yí gè rén zài zhèr duō méi yìsi a!",
            "vi": "Em ở đây một mình chán biết bao!"
          },
          {
            "zh": "我们一起去多好啊！",
            "py": "Wǒmen yìqǐ qù duō hǎo a!",
            "vi": "Chúng ta cùng đi thì tốt biết mấy!"
          },
          {
            "zh": "多好看啊！买这件吧。",
            "py": "Duō hǎokàn a! Mǎi zhè jiàn ba.",
            "vi": "Đẹp quá đi! Mua bộ này đi."
          }
        ]
      },
      {
        "title": "Bổ ngữ xu hướng kép (复合趋向补语)",
        "structure": "V + 上/下/进/出/回/过 + 来/去  (hoặc V + 起来)",
        "explanation": "Ghép động từ chỉ phương hướng (上, 下, 进, 出, 回, 过) với “来/去” (hoặc dùng “起来”) đặt sau động từ chính để diễn tả hướng di chuyển chi tiết. Quy tắc tân ngữ: tân ngữ địa điểm đứng TRƯỚC “来/去”; tân ngữ sự vật đứng trước hoặc sau “来/去” đều được.",
        "examples": [
          {
            "zh": "她经常跑上来找我玩。 / 楼不高，我们走上去吧。",
            "py": "Tā jīngcháng pǎo shànglái zhǎo wǒ wán. / Lóu bù gāo, wǒmen zǒu shàngqù ba.",
            "vi": "Bé ấy thường chạy lên tìm tôi chơi. / Tầng không cao, chúng ta đi bộ lên nhé."
          },
          {
            "zh": "一听到老师叫他的名字，他就站起来了。",
            "py": "Yì tīngdào lǎoshī jiào tā de míngzi, tā jiù zhàn qǐlái le.",
            "vi": "Vừa nghe thầy gọi tên, cậu ấy liền đứng dậy."
          },
          {
            "zh": "同学们都走出教室去了。 / 妈妈让我买回一些菜来。",
            "py": "Tóngxuémen dōu zǒuchū jiàoshì qù le. / Māma ràng wǒ mǎihuí yìxiē cài lái.",
            "vi": "Các bạn học đều đi ra khỏi lớp rồi. / Mẹ bảo tôi mua ít rau về."
          }
        ]
      }
    ]
  },
  "15": {
    "bai": 15,
    "zhTitle": "我想再去一次中国",
    "viTitle": "Tôi muốn đi Trung Quốc thêm một lần nữa",
    "points": [
      {
        "title": "Bổ ngữ động lượng (1) (动量补语(1))",
        "structure": "S + V + (了/过) + Số từ + 次  |  Có O là tên người/địa danh: đặt trước hoặc sau “Số từ + 次” đều được",
        "explanation": "“Số từ + 次” (hoặc động lượng từ khác) đứng sau động từ để biểu thị số lần hành động xảy ra. Khi tân ngữ là tên người hoặc địa danh, tân ngữ có thể đứng trước hoặc sau bổ ngữ động lượng.",
        "examples": [
          {
            "zh": "虽然去过一次，但是很想再去一次。",
            "py": "Suīrán qùguo yí cì, dànshì hěn xiǎng zài qù yí cì.",
            "vi": "Tuy đã từng đi một lần rồi nhưng rất muốn đi thêm lần nữa."
          },
          {
            "zh": "安妮去过一次北京。",
            "py": "Ānnī qùguo yí cì Běijīng.",
            "vi": "Annie từng đi Bắc Kinh một lần."
          },
          {
            "zh": "李文见了杨同乐两次。",
            "py": "Lǐ Wén jiànle Yáng Tónglè liǎng cì.",
            "vi": "Lý Văn đã gặp Dương Đồng Lạc hai lần."
          }
        ]
      },
      {
        "title": "Bổ ngữ động lượng (2) — Vị trí tân ngữ sự vật & đại từ (动量补语(2))",
        "structure": "Tân ngữ sự vật: V + (了/过) + Số từ + 次 + O  |  Tân ngữ đại từ: V + (了/过) + Đại từ + Số từ + 次",
        "explanation": "Nếu tân ngữ là danh từ chỉ sự vật thông thường, đặt SAU bổ ngữ động lượng. Nếu tân ngữ là đại từ (我, 你, 他, 这儿, 那儿...), BẮT BUỘC đặt TRƯỚC bổ ngữ động lượng.",
        "examples": [
          {
            "zh": "因为我想再吃一次烤鸭，再喝一次奶茶。",
            "py": "Yīnwèi wǒ xiǎng zài chī yí cì kǎoyā, zài hē yí cì nǎichá.",
            "vi": "Bởi vì tôi muốn ăn vịt quay thêm một lần nữa, uống trà sữa thêm một lần nữa."
          },
          {
            "zh": "我想找他一次。",
            "py": "Wǒ xiǎng zhǎo tā yí cì.",
            "vi": "Tôi muốn tìm anh ấy một lần."
          },
          {
            "zh": "安妮来过这儿两次。",
            "py": "Ānnī láiguo zhèr liǎng cì.",
            "vi": "Annie đã từng đến đây hai lần."
          }
        ]
      },
      {
        "title": "Câu chữ “有” (2) — Biểu thị đạt mức số lượng ( “有”字句(2))",
        "structure": "Chủ ngữ + 有 + Cụm số lượng (+ Động từ / Tính từ)",
        "explanation": "“有 + Cụm số lượng” dùng để biểu thị thời gian, tuổi tác, giá cả, độ dài... đã đạt tới một mức số lượng nhất định (thường dùng trong câu ước lượng hoặc nghi vấn).",
        "examples": [
          {
            "zh": "你有一年没回国了吧？",
            "py": "Nǐ yǒu yì nián méi huí guó le ba?",
            "vi": "Cậu đã có một năm chưa về nước rồi nhỉ?"
          },
          {
            "zh": "你女儿今年有10岁了吗？",
            "py": "Nǐ nǚ'ér jīnnián yǒu shí suì le ma?",
            "vi": "Con gái bạn năm nay được 10 tuổi chưa?"
          },
          {
            "zh": "我有一个月没给家里打电话了。",
            "py": "Wǒ yǒu yí gè yuè méi gěi jiā li dǎ diànhuà le.",
            "vi": "Tôi đã có một tháng chưa gọi điện về nhà rồi."
          }
        ]
      }
    ]
  }
};
