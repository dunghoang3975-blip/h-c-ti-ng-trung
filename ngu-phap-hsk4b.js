// Dữ liệu ngữ pháp Giáo trình New HSK Course 4B (Bài 11–20 · 40 điểm ngữ pháp)
// Dùng cho mục Lộ trình HSK 4B -> Phần 2: Ngữ pháp

const HSK4B_GRAMMAR = {
  "11": {
    "bai": 11,
    "zhTitle": "活到老学到老",
    "viTitle": "Học đến già",
    "points": [
      {
        "title": "Câu phức nhượng bộ “即使……，也……” (让步复句“即使……，也……”)",
        "structure": "即使 + Giả thiết (thường bất lợi/cực đoan)，(Chủ ngữ) + 也 + Kết quả không đổi",
        "explanation": "Vế trước nêu một giả thiết bất lợi hoặc cực đoan (“cho dù / ngay cả khi”), vế sau dùng “也” khẳng định kết quả vẫn không thay đổi hoặc không bị ảnh hưởng.",
        "examples": [
          {
            "zh": "有些人即使年龄大了，也坚持去老年班学习。",
            "py": "Yǒuxiē rén jíshǐ niánlíng dà le, yě jiānchí qù lǎoniánbān xuéxí.",
            "vi": "Có những người cho dù tuổi đã cao vẫn kiên trì đi học lớp người cao tuổi."
          },
          {
            "zh": "即使明天下大雨，我们也会按时出发。",
            "py": "Jíshǐ míngtiān xià dàyǔ, wǒmen yě huì ànshí chūfā.",
            "vi": "Cho dù ngày mai trời mưa to, chúng tôi cũng sẽ xuất phát đúng giờ."
          },
          {
            "zh": "即使大家都说很难，我也要试一试。",
            "py": "Jíshǐ dàjiā dōu shuō hěn nán, wǒ yě yào shì yi shì.",
            "vi": "Cho dù mọi người đều nói rất khó, tôi cũng muốn thử một lần."
          }
        ]
      },
      {
        "title": "Câu phức nhượng bộ “就是……，也……” (让步复句“就是……，也……”)",
        "structure": "(Chủ ngữ) + 就是 + Giả thiết cực đoan，也 + Kết quả / Thái độ kiên định",
        "explanation": "Liên từ “就是” mang nghĩa tương đương “即使”, thường dùng trong khẩu ngữ. Vế trước nêu điều kiện giả thiết cực đoan, vế sau khẳng định kết quả hoặc thái độ vẫn không thay đổi.",
        "examples": [
          {
            "zh": "我就是不在教室，也可以学习中文，和同学一起练口语。",
            "py": "Wǒ jiùshì bú zài jiàoshì, yě kěyǐ xuéxí Zhōngwén, hé tóngxué yìqǐ liàn kǒuyǔ.",
            "vi": "Mình cho dù không ở trong lớp cũng có thể học tiếng Trung và luyện khẩu ngữ cùng bạn bè."
          },
          {
            "zh": "锻炼身体很重要，就是再忙，也要坚持运动。",
            "py": "Duànliàn shēntǐ hěn zhòngyào, jiùshì zài máng, yě yào jiānchí yùndòng.",
            "vi": "Rèn luyện sức khỏe rất quan trọng, cho dù bận đến mấy cũng phải kiên trì tập luyện."
          },
          {
            "zh": "明天开会需要这份材料，我就是今晚不睡觉，也要把它改完。",
            "py": "Míngtiān kāihuì xūyào zhè fèn cáiliào, wǒ jiùshì jīnwǎn bú shuì jiào, yě yào bǎ tā gǎiwán.",
            "vi": "Cuộc họp ngày mai cần tài liệu này, tối nay tôi có thức trắng đêm cũng phải sửa xong."
          }
        ]
      },
      {
        "title": "Câu phức đẳng lập “不是……，而是……” (并列复句“不是……，而是……”)",
        "structure": "Chủ ngữ + 不是 + A，而是 + B",
        "explanation": "Phủ định vế trước và khẳng định vế sau, nhấn mạnh sự khác biệt hoặc đối lập giữa hai đối tượng/tình huống (“không phải…, mà là…”).",
        "examples": [
          {
            "zh": "教育的目的不是让孩子考高分，而是帮助孩子养成好习惯。",
            "py": "Jiàoyù de mùdì bú shì ràng háizi kǎo gāofēn, érshì bāngzhù háizi yǎngchéng hǎo xíguàn.",
            "vi": "Mục đích của giáo dục không phải là để trẻ thi điểm cao, mà là giúp trẻ hình thành thói quen tốt."
          },
          {
            "zh": "我不是想喝茶，而是想喝水。",
            "py": "Wǒ bú shì xiǎng hē chá, érshì xiǎng hē shuǐ.",
            "vi": "Tôi không phải muốn uống trà mà là muốn uống nước."
          },
          {
            "zh": "我放学后不是直接回家，而是先去超市买笔。",
            "py": "Wǒ fàngxué hòu bú shì zhíjiē huí jiā, érshì xiān qù chāoshì mǎi bǐ.",
            "vi": "Tan học tôi không về thẳng nhà mà ra siêu thị mua bút trước."
          }
        ]
      },
      {
        "title": "Cụm từ cố định “就是说” (固定短语“就是说”)",
        "structure": "Nội dung 1，就是说，+ Giải thích rõ hơn / Cách diễn đạt khác",
        "explanation": "Dùng để giải thích rõ hơn, nói lại theo cách dễ hiểu hơn cho nội dung vừa trình bày phía trước (“tức là / nói cách khác”).",
        "examples": [
          {
            "zh": "人要一直坚持学习，就是说，学习是人一生的事情，要活到老学到老。",
            "py": "Rén yào yìzhí jiānchí xuéxí, jiùshì shuō, xuéxí shì rén yìshēng de shìqing, yào huódào lǎo xuédào lǎo.",
            "vi": "Con người phải luôn kiên trì học tập, tức là học tập là việc cả đời, phải học đến già."
          },
          {
            "zh": "别着急写，就是说，别着急动笔，想好后再写。",
            "py": "Bié zháojí xiě, jiùshì shuō, bié zháojí dòngbǐ, xiǎnghǎo hòu zài xiě.",
            "vi": "Đừng vội viết, tức là đừng vội đặt bút, nghĩ kỹ rồi hãy viết."
          },
          {
            "zh": "这份工作的工资是根据你工作的完成情况来发的，就是说，你完成得越多，工资越高。",
            "py": "Zhè fèn gōngzuò de gōngzī shì gēnjù nǐ gōngzuò de wánchéng qíngkuàng lái fā de, jiùshì shuō, nǐ wánchéng de yuè duō, gōngzī yuè gāo.",
            "vi": "Lương công việc này trả theo mức độ hoàn thành của bạn, nghĩa là bạn làm càng nhiều thì lương càng cao."
          }
        ]
      }
    ]
  },
  "12": {
    "bai": 12,
    "zhTitle": "幸福的家庭",
    "viTitle": "Gia đình hạnh phúc",
    "points": [
      {
        "title": "Cụm từ cố định “不怎么” (固定短语“不怎么”)",
        "structure": "Chủ ngữ + 不怎么 + Tính từ / Động từ",
        "explanation": "Biểu thị mức độ thấp hoặc tần suất ít, tương đương “不太 / 不很 / 不常” (“không… lắm / không hay…”).",
        "examples": [
          {
            "zh": "样子不错，就是颜色好像不怎么适合她。",
            "py": "Yàngzi búcuò, jiùshì yánsè hǎoxiàng bù zěnme shìhé tā.",
            "vi": "Kiểu dáng khá đẹp, chỉ là màu sắc hình như không hợp với mẹ lắm."
          },
          {
            "zh": "他总是在图书馆看书，不怎么出去玩。",
            "py": "Tā zǒngshì zài túshūguǎn kàn shū, bù zěnme chūqù wán.",
            "vi": "Cậu ấy cứ đọc sách suốt ở thư viện, chẳng mấy khi ra ngoài chơi."
          },
          {
            "zh": "我爱吃饺子、包子，不怎么喜欢吃米饭。",
            "py": "Wǒ ài chī jiǎozi, bāozi, bù zěnme xǐhuan chī mǐfàn.",
            "vi": "Tôi thích ăn sủi cảo, bánh bao, không thích ăn cơm lắm."
          }
        ]
      },
      {
        "title": "Phủ định kép (双重否定)",
        "structure": "不是不 / 不能不 / 不得不 + Động từ",
        "explanation": "Dùng hai từ phủ định liên tiếp để biểu đạt ý khẳng định với ngữ khí mạnh hơn câu khẳng định thông thường (“không phải không / không thể không / buộc phải”).",
        "examples": [
          {
            "zh": "他也不是不知道自己错了，我批评他以后，他马上说放学回来就向奶奶道歉。",
            "py": "Tā yě bú shì bù zhīdào zìjǐ cuò le, wǒ pīpíng tā yǐhòu, tā mǎshàng shuō fàngxué huílái jiù xiàng nǎinai dàoqiàn.",
            "vi": "Nó cũng không phải không biết mình sai, sau khi em phê bình, nó nói ngay tan học về sẽ xin lỗi bà."
          },
          {
            "zh": "今天是我们毕业后第一次同学聚餐，你又是班长，不能不来啊！",
            "py": "Jīntiān shì wǒmen bìyè hòu dì-yī cì tóngxué jùcān, nǐ yòu shì bānzhǎng, bù néng bù lái a!",
            "vi": "Hôm nay là buổi họp lớp ăn uống đầu tiên sau khi tốt nghiệp, cậu lại là lớp trưởng, không thể không đến đâu!"
          },
          {
            "zh": "由于天气不好，飞机不能起飞，爸爸不得不改变计划，明天再去上海。",
            "py": "Yóuyú tiānqì bù hǎo, fēijī bù néng qǐfēi, bàba bùdébù gǎibiàn jìhuà, míngtiān zài qù Shànghǎi.",
            "vi": "Do thời tiết xấu máy bay không cất cánh được, bố buộc phải đổi kế hoạch, ngày mai mới đi Thượng Hải."
          }
        ]
      },
      {
        "title": "Câu phức điều kiện “无论……，都/也……” (条件复句“无论……，都/也……”)",
        "structure": "无论 + Điều kiện (đại từ nghi vấn / A还是B)，(Chủ ngữ) + 都 / 也 + Kết quả không đổi",
        "explanation": "Biểu thị trong bất kỳ điều kiện hay hoàn cảnh nào thì kết quả cũng không thay đổi (“bất luận… đều/cũng…”), sắc thái trang trọng hơn “不管”.",
        "examples": [
          {
            "zh": "杨同乐很关心父母，无论平时工作有多忙，他每个周末都会给父母打电话。",
            "py": "Yáng Tónglè hěn guānxīn fùmǔ, wúlùn píngshí gōngzuò yǒu duō máng, tā měi gè zhōumò dōu huì gěi fùmǔ dǎ diànhuà.",
            "vi": "Dương Đồng Lạc rất quan tâm bố mẹ, bất kể ngày thường bận đến mấy, cuối tuần nào anh ấy cũng gọi điện cho bố mẹ."
          },
          {
            "zh": "只要你努力了，无论你考多少分，你在我们眼里都是最优秀的。",
            "py": "Zhǐyào nǐ nǔlì le, wúlùn nǐ kǎo duōshao fēn, nǐ zài wǒmen yǎn li dōu shì zuì yōuxiù de.",
            "vi": "Chỉ cần con đã cố gắng, bất kể con thi được bao nhiêu điểm, trong mắt bố mẹ con vẫn luôn là người xuất sắc nhất."
          },
          {
            "zh": "无论你遇到什么困难，我都会在你身边。",
            "py": "Wúlùn nǐ yùdào shénme kùnnan, wǒ dōu huì zài nǐ shēnbiān.",
            "vi": "Bất kể em gặp khó khăn gì, anh đều sẽ ở bên cạnh em."
          }
        ]
      },
      {
        "title": "Cấu trúc cố định “为了……而……” (固定格式“为了……而……”)",
        "structure": "Chủ ngữ + 为了 + Mục đích / Mục tiêu + 而 + Hành động",
        "explanation": "“为了……” nêu rõ mục đích hoặc mục tiêu, “而……” dẫn ra hành động được thực hiện để đạt mục tiêu đó (“vì… mà…”).",
        "examples": [
          {
            "zh": "父母总是担心她为了节约时间而不好好吃饭。",
            "py": "Fùmǔ zǒngshì dānxīn tā wèile jiéyuē shíjiān ér bù hǎohǎo chī fàn.",
            "vi": "Bố mẹ luôn lo cô ấy vì tiết kiệm thời gian mà không chịu ăn uống tử tế."
          },
          {
            "zh": "我们都在为了生活幸福而努力工作着。",
            "py": "Wǒmen dōu zài wèile shēnghuó xìngfú ér nǔlì gōngzuòzhe.",
            "vi": "Chúng ta đều đang nỗ lực làm việc vì một cuộc sống hạnh phúc."
          },
          {
            "zh": "他们为了保护环境而拒绝使用纸杯。",
            "py": "Tāmen wèile bǎohù huánjìng ér jùjué shǐyòng zhǐbēi.",
            "vi": "Họ từ chối dùng cốc giấy để bảo vệ môi trường."
          }
        ]
      }
    ]
  },
  "13": {
    "bai": 13,
    "zhTitle": "美好的日子",
    "viTitle": "Những ngày tươi đẹp",
    "points": [
      {
        "title": "Cấu trúc cố định “怎么都/也+不/没……” (固定格式“怎么都/也+不/没……”)",
        "structure": "Chủ ngữ + 怎么 + 都 / 也 + 不 / 没 + Động từ",
        "explanation": "Biểu thị dù đã dùng hết cách cũng không đạt được kết quả mong muốn (“thế nào cũng không…”), hoặc biểu thị sự kinh ngạc, không ngờ tới (“không tài nào ngờ được”).",
        "examples": [
          {
            "zh": "我知道北京野生动物园很大，可怎么也没想到这么大！",
            "py": "Wǒ zhīdào Běijīng Yěshēng Dòngwùyuán hěn dà, kě zěnme yě méi xiǎngdào zhème dà!",
            "vi": "Anh biết Công viên Động vật hoang dã Bắc Kinh rất lớn, nhưng không tài nào ngờ được nó lại lớn thế này!"
          },
          {
            "zh": "她在包里找了半天，怎么都没找到，真奇怪。",
            "py": "Tā zài bāo li zhǎole bàntiān, zěnme dōu méi zhǎodào, zhēn qíguài.",
            "vi": "Cô ấy tìm mãi trong túi mà tìm thế nào cũng không thấy, thật kỳ lạ."
          },
          {
            "zh": "我们想看那只熊猫，在动物园等了两个多小时，可是它怎么都不出来。",
            "py": "Wǒmen xiǎng kàn nà zhī xióngmāo, zài dòngwùyuán děngle liǎng gè duō xiǎoshí, kěshì tā zěnme dōu bù chūlái.",
            "vi": "Chúng tôi muốn xem con gấu trúc đó, đợi hơn hai tiếng ở sở thú mà nó nhất quyết không chịu ra."
          }
        ]
      },
      {
        "title": "Cấu trúc cố định “一+Lượng từ+比+一+Lượng từ” (固定格式“一+量词+比+一+量词”)",
        "structure": "一 + Lượng từ + 比 + 一 + Lượng từ + Tính từ",
        "explanation": "Dùng để so sánh nhiều sự vật hoặc các mốc thời gian liên tiếp, nhấn mạnh cái sau có mức độ sâu sắc hơn cái trước (“càng lúc càng / mỗi năm một… / cái sau … hơn cái trước”).",
        "examples": [
          {
            "zh": "在中国，每年中秋节都会举办很多活动，而且这几年一年比一年热闹。",
            "py": "Zài Zhōngguó, měi nián Zhōngqiūjié dōu huì jǔbàn hěn duō huódòng, érqiě zhè jǐ nián yì nián bǐ yì nián rènao.",
            "vi": "Ở Trung Quốc, Trung thu hằng năm đều tổ chức rất nhiều hoạt động, hơn nữa mấy năm nay năm sau càng náo nhiệt hơn năm trước."
          },
          {
            "zh": "夏天快到了，天气也一天比一天热。",
            "py": "Xiàtiān kuài dào le, tiānqì yě yì tiān bǐ yì tiān rè.",
            "vi": "Mùa hè sắp đến rồi, thời tiết cũng ngày một nóng hơn."
          },
          {
            "zh": "这家店里的杯子一个比一个漂亮，我都不知道选哪个了。",
            "py": "Zhè jiā diàn li de bēizi yí gè bǐ yí gè piàoliang, wǒ dōu bù zhīdào xuǎn nǎge le.",
            "vi": "Cốc trong tiệm này cái nào cũng đẹp hơn cái kia, tôi chẳng biết chọn cái nào nữa."
          }
        ]
      },
      {
        "title": "Biểu đạt số ước lượng bằng “大约” và “左右” (用“大约”“左右”表示概数)",
        "structure": "大约 + Từ chỉ thời gian/số lượng  |  Từ chỉ thời gian/số lượng + 左右",
        "explanation": "Đều mang nghĩa “khoảng chừng / tầm”. Lưu ý vị trí: “大约” đứng TRƯỚC từ chỉ thời gian/số lượng, còn “左右” đứng SAU từ chỉ thời gian/số lượng.",
        "examples": [
          {
            "zh": "早上五点左右他们就坐上了高铁，大约七点就来到了儿子工作的城市。",
            "py": "Zǎoshang wǔ diǎn zuǒyòu tāmen jiù zuòshàngle gāotiě, dàyuē qī diǎn jiù láidàole érzi gōngzuò de chéngshì.",
            "vi": "Khoảng 5 giờ sáng họ đã lên tàu cao tốc, tầm 7 giờ đã đến thành phố nơi con trai làm việc."
          },
          {
            "zh": "我中午十二点左右到你们学校，和大家一起去食堂吃饭。",
            "py": "Wǒ zhōngwǔ shí'èr diǎn zuǒyòu dào nǐmen xuéxiào, hé dàjiā yìqǐ qù shítáng chī fàn.",
            "vi": "Khoảng 12 giờ trưa tôi đến trường các bạn, cùng mọi người ra nhà ăn ăn cơm."
          },
          {
            "zh": "昨天飞机晚点，我晚上大约十点半才到家。",
            "py": "Zuótiān fēijī wǎndiǎn, wǒ wǎnshang dàyuē shí diǎn bàn cái dào jiā.",
            "vi": "Hôm qua máy bay bị trễ, tối tầm 10 giờ rưỡi tôi mới về đến nhà."
          }
        ]
      },
      {
        "title": "Giới từ “作为” (介词“作为”)",
        "structure": "作为 + Danh từ chỉ thân phận / tính chất，+ Vế chính",
        "explanation": "Nêu rõ thân phận của người hoặc tính chất, vai trò của sự vật (“với tư cách là / là một…”). Không thể đứng độc lập mà phải kết hợp với danh từ phía sau.",
        "examples": [
          {
            "zh": "作为一年里最重要的传统节日，春节对中国人来说有着特别的意义。",
            "py": "Zuòwéi yì nián li zuì zhòngyào de chuántǒng jiérì, Chūnjié duì Zhōngguó rén láishuō yǒuzhe tèbié de yìyì.",
            "vi": "Là ngày lễ truyền thống quan trọng nhất trong năm, Tết Nguyên Đán mang ý nghĩa đặc biệt đối với người Trung Quốc."
          },
          {
            "zh": "作为新产品，这个手机不仅样子好看，价格也不高。",
            "py": "Zuòwéi xīn chǎnpǐn, zhège shǒujī bùjǐn yàngzi hǎokàn, jiàgé yě bù gāo.",
            "vi": "Là một sản phẩm mới, chiếc điện thoại này không chỉ kiểu dáng đẹp mà giá cũng không cao."
          },
          {
            "zh": "作为好朋友，我们一直互相关心、互相帮助。",
            "py": "Zuòwéi hǎo péngyou, wǒmen yìzhí hùxiāng guānxīn, hùxiāng bāngzhù.",
            "vi": "Với tư cách là bạn tốt, chúng tôi luôn quan tâm và giúp đỡ lẫn nhau."
          }
        ]
      }
    ]
  },
  "14": {
    "bai": 14,
    "zhTitle": "合适才买",
    "viTitle": "Phù hợp mới mua",
    "points": [
      {
        "title": "Phó từ ngữ khí “究竟” (语气副词“究竟”)",
        "structure": "Chủ ngữ + 究竟 + Từ nghi vấn / Câu hỏi lựa chọn...？",
        "explanation": "Dùng trong câu hỏi (câu có đại từ nghi vấn, câu hỏi chính phản hoặc câu hỏi lựa chọn) để nhấn mạnh sự truy vấn, muốn biết rõ câu trả lời xác thực (“rốt cuộc / tóm lại”).",
        "examples": [
          {
            "zh": "这里茶叶这么多，究竟买哪种好呢？",
            "py": "Zhèlǐ cháyè zhème duō, jiūjìng mǎi nǎ zhǒng hǎo ne?",
            "vi": "Trà ở đây nhiều thế này, rốt cuộc nên mua loại nào thì tốt nhỉ?"
          },
          {
            "zh": "我一直没找到他，他究竟去哪里了呢？",
            "py": "Wǒ yìzhí méi zhǎodào tā, tā jiūjìng qù nǎlǐ le ne?",
            "vi": "Tôi tìm mãi không thấy cậu ấy, rốt cuộc cậu ấy đi đâu rồi nhỉ?"
          },
          {
            "zh": "究竟是对还是错？我现在也不清楚。",
            "py": "Jiūjìng shì duì háishi cuò? Wǒ xiànzài yě bù qīngchu.",
            "vi": "Rốt cuộc là đúng hay sai? Giờ tôi cũng không rõ nữa."
          }
        ]
      },
      {
        "title": "Câu phức nối tiếp “首先……，然后/其次……” (承接复句“首先……，然后/其次……”)",
        "structure": "首先 + Vế 1，然后 / 其次 + Vế 2",
        "explanation": "Biểu thị trình tự trước – sau của hành động (“trước tiên…, sau đó…”) hoặc phân chia ý chính – phụ khi liệt kê (“thứ nhất…, thứ hai…”).",
        "examples": [
          {
            "zh": "首先看样子喜不喜欢，然后再看质量怎么样、价格合适不合适。",
            "py": "Shǒuxiān kàn yàngzi xǐ bu xǐhuan, ránhòu zài kàn zhìliàng zěnmeyàng, jiàgé héshì bu héshì.",
            "vi": "Trước tiên xem kiểu dáng có thích không, sau đó mới xem chất lượng thế nào, giá cả có hợp lý không."
          },
          {
            "zh": "遇到问题，首先想想问题为什么出现，然后再积极想办法解决。",
            "py": "Yùdào wèntí, shǒuxiān xiǎngxiang wèntí wèi shénme chūxiàn, ránhòu zài jījí xiǎng bànfǎ jiějué.",
            "vi": "Gặp vấn đề, trước tiên hãy nghĩ xem tại sao nó phát sinh, sau đó mới tích cực tìm cách giải quyết."
          },
          {
            "zh": "请大家首先读一遍课文，然后根据课文完成课后练习。",
            "py": "Qǐng dàjiā shǒuxiān dú yí biàn kèwén, ránhòu gēnjù kèwén wánchéng kèhòu liànxí.",
            "vi": "Mời mọi người đọc qua bài khóa một lượt trước, sau đó dựa vào bài khóa hoàn thành bài tập sau bài."
          }
        ]
      },
      {
        "title": "Liên từ “加上” (连词“加上”)",
        "structure": "Nguyên nhân / Điều kiện 1，加上 + Nguyên nhân / Điều kiện 2，+ Kết quả",
        "explanation": "Nối tiếp vế trước để bổ sung thêm một nhân tố, điều kiện nữa, từ đó dẫn đến kết quả ở vế cuối (“cộng thêm / thêm vào đó”).",
        "examples": [
          {
            "zh": "小店虽然小，但东西适合年轻人，加上店员态度友好，使得小店的生意越来越好。",
            "py": "Xiǎodiàn suīrán xiǎo, dàn dōngxi shìhé niánqīngrén, jiāshàng diànyuán tàidù yǒuhǎo, shǐde xiǎodiàn de shēngyi yuèláiyuè hǎo.",
            "vi": "Cửa hàng tuy nhỏ nhưng đồ hợp với giới trẻ, cộng thêm thái độ nhân viên thân thiện, khiến việc kinh doanh ngày càng phát đạt."
          },
          {
            "zh": "虽然这里是郊区，但周围交通很方便，加上房租便宜，所以很多年轻人都在这里租房子。",
            "py": "Suīrán zhèlǐ shì jiāoqū, dàn zhōuwéi jiāotōng hěn fāngbiàn, jiāshàng fángzū piányi, suǒyǐ hěn duō niánqīngrén dōu zài zhèlǐ zū fángzi.",
            "vi": "Tuy đây là ngoại ô nhưng giao thông quanh đây rất thuận tiện, cộng thêm tiền thuê rẻ nên rất nhiều bạn trẻ thuê nhà ở đây."
          },
          {
            "zh": "他很聪明，加上一直非常努力，所以最后考上了理想的大学。",
            "py": "Tā hěn cōngming, jiāshàng yìzhí fēicháng nǔlì, suǒyǐ zuìhòu kǎoshàngle lǐxiǎng de dàxué.",
            "vi": "Cậu ấy rất thông minh, cộng thêm luôn nỗ lực hết mình nên cuối cùng đã đỗ vào trường đại học mơ ước."
          }
        ]
      },
      {
        "title": "Giới từ “对于” (介词“对于”)",
        "structure": "对于 + Người / Sự việc / Đối tượng，+ Thái độ / Quan điểm / Hành động",
        "explanation": "Dẫn ra đối tượng cụ thể mà hành động, thái độ hoặc nhận định hướng tới (“đối với…”).",
        "examples": [
          {
            "zh": "对于想买的东西，她不光看质量，还看价格。",
            "py": "Duìyú xiǎng mǎi de dōngxi, tā bùguāng kàn zhìliàng, hái kàn jiàgé.",
            "vi": "Đối với những món đồ muốn mua, cô ấy không chỉ xem chất lượng mà còn xem giá cả."
          },
          {
            "zh": "对于他的做法，大家都很支持。",
            "py": "Duìyú tā de zuòfǎ, dàjiā dōu hěn zhīchí.",
            "vi": "Đối với cách làm của anh ấy, mọi người đều rất ủng hộ."
          },
          {
            "zh": "对于你们提的这个建议，我们一定好好研究。",
            "py": "Duìyú nǐmen tí de zhège jiànyì, wǒmen yídìng hǎohǎo yánjiū.",
            "vi": "Đối với đề xuất này của các bạn, chúng tôi nhất định sẽ nghiên cứu kỹ."
          }
        ]
      }
    ]
  },
  "15": {
    "bai": 15,
    "zhTitle": "我去应聘了",
    "viTitle": "Mình đã đi ứng tuyển rồi",
    "points": [
      {
        "title": "Cấu trúc cố định “再也不/没……” (固定格式“再也不/没……”)",
        "structure": "再也不 + V (tương lai không lặp lại nữa)  |  再也没 + V (+ 过) (từ quá khứ đến nay chưa từng lặp lại)",
        "explanation": "“再也不” biểu thị quyết tâm hoặc khẳng định trong tương lai sẽ không bao giờ làm lại việc gì nữa; “再也没” biểu thị từ một mốc quá khứ đến hiện tại không còn xảy ra nữa.",
        "examples": [
          {
            "zh": "期中考试后就再也没见过你了。",
            "py": "Qīzhōng kǎoshì hòu jiù zài yě méi jiànguo nǐ le.",
            "vi": "Sau kỳ thi giữa kỳ thì chẳng còn gặp cậu lần nào nữa."
          },
          {
            "zh": "对不起，我以后再也不迟到了。",
            "py": "Duìbuqǐ, wǒ yǐhòu zài yě bù chídào le.",
            "vi": "Xin lỗi, sau này tôi sẽ không bao giờ đến muộn nữa."
          },
          {
            "zh": "我出国以后就再也没给他打过电话。",
            "py": "Wǒ chūguó yǐhòu jiù zài yě méi gěi tā dǎguo diànhuà.",
            "vi": "Sau khi ra nước ngoài tôi chưa từng gọi điện cho anh ấy thêm lần nào nữa."
          }
        ]
      },
      {
        "title": "Giới từ “由” (介词“由”)",
        "structure": "Sự việc + (是) + 由 + Người / Tổ chức thực hiện + (来) + Động từ (+ 的)",
        "explanation": "Dùng để dẫn ra chủ thể đảm nhiệm hoặc trực tiếp thực hiện hành động (“do ai phụ trách / thực hiện”).",
        "examples": [
          {
            "zh": "那天是由部门负责人来面试的，我有点儿紧张。",
            "py": "Nà tiān shì yóu bùmén fùzérén lái miànshì de, wǒ yǒudiǎnr jǐnzhāng.",
            "vi": "Hôm đó là do trưởng bộ phận trực tiếp phỏng vấn nên mình hơi hồi hộp."
          },
          {
            "zh": "这个问题究竟由谁来负责解决？",
            "py": "Zhège wèntí jiūjìng yóu shéi lái fùzé jiějué?",
            "vi": "Vấn đề này rốt cuộc do ai chịu trách nhiệm giải quyết?"
          },
          {
            "zh": "这次活动是由他们公司来安排的。",
            "py": "Zhè cì huódòng shì yóu tāmen gōngsī lái ānpái de.",
            "vi": "Hoạt động lần này là do công ty họ sắp xếp."
          }
        ]
      },
      {
        "title": "Câu chữ “把” kèm động từ lặp lại (主语+把+宾语+动词(+一/了)+动词)",
        "structure": "Chủ ngữ + 把 + Tân ngữ + VV / V一V / V了V",
        "explanation": "Trong câu chữ “把”, động từ lặp lại dưới dạng VV, V一V hoặc V了V để biểu thị hành động diễn ra trong thời gian ngắn, mức độ nhẹ nhàng hoặc mang tính thử nghiệm.",
        "examples": [
          {
            "zh": "他去理发店把头发理了理。",
            "py": "Tā qù lǐfàdiàn bǎ tóufa lǐle lǐ.",
            "vi": "Cậu ấy ra tiệm cắt tóc tỉa tót lại mái tóc."
          },
          {
            "zh": "你先把作业检查检查，然后再交给老师。",
            "py": "Nǐ xiān bǎ zuòyè jiǎnchá jiǎnchá, ránhòu zài jiāo gěi lǎoshī.",
            "vi": "Cậu kiểm tra qua bài tập trước rồi hãy nộp cho cô giáo."
          },
          {
            "zh": "上课前，我把今天要学习的内容看了看。",
            "py": "Shàngkè qián, wǒ bǎ jīntiān yào xuéxí de nèiróng kànle kàn.",
            "vi": "Trước giờ học, tôi đã xem qua nội dung sẽ học hôm nay."
          }
        ]
      },
      {
        "title": "Câu so sánh “A不如B(+Tính từ)” (比较句“A不如B(+形容词)”)",
        "structure": "A + 不如 + B + (Tính từ / Cụm vị ngữ)",
        "explanation": "Biểu thị A không tốt bằng B. Nếu có tính từ phía sau thì chỉ rõ A kém hơn B ở phương diện nào đó.",
        "examples": [
          {
            "zh": "有些事情，在课本上学不如自己做一遍。",
            "py": "Yǒuxiē shìqing, zài kèběn shang xué bùrú zìjǐ zuò yí biàn.",
            "vi": "Có những việc học trong sách vở không bằng tự mình làm thử một lần."
          },
          {
            "zh": "这家店不如那家店环境好。",
            "py": "Zhè jiā diàn bùrú nà jiā diàn huánjìng hǎo.",
            "vi": "Quán này không gian không đẹp bằng quán kia."
          },
          {
            "zh": "我觉得坐公交不如坐地铁方便。",
            "py": "Wǒ juéde zuò gōngjiāo bùrú zuò dìtiě fāngbiàn.",
            "vi": "Tôi thấy đi xe buýt không tiện bằng đi tàu điện ngầm."
          }
        ]
      }
    ]
  },
  "16": {
    "bai": 16,
    "zhTitle": "计划赶不上变化",
    "viTitle": "Kế hoạch không theo kịp thay đổi",
    "points": [
      {
        "title": "Câu chữ “把” dạng “主语+把+宾语+动词+了” (“把”字句)",
        "structure": "Chủ ngữ + 把 + Tân ngữ xác định + Động từ + 了",
        "explanation": "Biểu thị thực hiện một động tác xử lý lên người hoặc sự vật xác định và đã tạo ra kết quả hoàn tất rõ ràng.",
        "examples": [
          {
            "zh": "我已经把机票和酒店取消了。",
            "py": "Wǒ yǐjīng bǎ jīpiào hé jiǔdiàn qǔxiāo le.",
            "vi": "Em đã hủy vé máy bay và khách sạn rồi."
          },
          {
            "zh": "你把灯关了吧，我想睡觉了。",
            "py": "Nǐ bǎ dēng guān le ba, wǒ xiǎng shuì jiào le.",
            "vi": "Anh tắt đèn đi nhé, em muốn ngủ rồi."
          },
          {
            "zh": "你别忘了把衣服洗了，明天还得穿呢。",
            "py": "Nǐ bié wàngle bǎ yīfu xǐ le, míngtiān hái děi chuān ne.",
            "vi": "Cậu đừng quên giặt quần áo nhé, ngày mai còn phải mặc đấy."
          }
        ]
      },
      {
        "title": "Câu phức tăng tiến “……，并且……” (递进复句“……，并且……”)",
        "structure": "Động tác / Tình huống 1，并且 + Động tác / Tình huống 2 (bổ sung, tăng tiến)",
        "explanation": "Liên từ “并且” nối hai động tác hoặc hai vế câu có quan hệ tăng tiến hoặc cùng tồn tại (“hơn nữa / đồng thời / và”).",
        "examples": [
          {
            "zh": "再检查一下有没有细节上的错误，并且试着增加一些例子。",
            "py": "Zài jiǎnchá yíxià yǒu méiyǒu xìjié shang de cuòwù, bìngqiě shìzhe zēngjiā yìxiē lìzi.",
            "vi": "Kiểm tra lại xem có lỗi chi tiết nào không, đồng thời thử bổ sung thêm vài ví dụ nữa."
          },
          {
            "zh": "他按时完成了任务，并且做得很好。",
            "py": "Tā ànshí wánchéngle rènwù, bìngqiě zuò de hěn hǎo.",
            "vi": "Anh ấy đã hoàn thành nhiệm vụ đúng hạn, hơn nữa còn làm rất tốt."
          },
          {
            "zh": "人们的生活水平提高了，并且生活方式也发生了很大的变化。",
            "py": "Rénmen de shēnghuó shuǐpíng tígāo le, bìngqiě shēnghuó fāngshì yě fāshēngle hěn dà de biànhuà.",
            "vi": "Mức sống của người dân đã được nâng cao, đồng thời lối sống cũng có nhiều thay đổi lớn."
          }
        ]
      },
      {
        "title": "Cụm từ cố định “说不定” (固定短语“说不定”)",
        "structure": "(Chủ ngữ) + 说不定 + Tình huống / Kết quả suy đoán",
        "explanation": "Biểu thị sự suy đoán, ước chừng về một khả năng hoặc kết quả có thể xảy ra (“biết đâu / có khi / không chừng”).",
        "examples": [
          {
            "zh": "不做计划，说不定也会带来新的发现。",
            "py": "Bú zuò jìhuà, shuōbudìng yě huì dàilái xīn de fāxiàn.",
            "vi": "Không lập kế hoạch, biết đâu cũng sẽ mang lại những phát hiện mới."
          },
          {
            "zh": "今天这么阴，说不定会下雨。",
            "py": "Jīntiān zhème yīn, shuōbudìng huì xià yǔ.",
            "vi": "Hôm nay trời âm u thế này, không chừng sẽ mưa đấy."
          },
          {
            "zh": "你再试一次，说不定就成功了。",
            "py": "Nǐ zài shì yí cì, shuōbudìng jiù chénggōng le.",
            "vi": "Bạn thử lại lần nữa xem, biết đâu lại thành công."
          }
        ]
      },
      {
        "title": "Phó từ liên kết “却” (关联副词“却”)",
        "structure": "Vế 1，Chủ ngữ + 却 + Vế 2 (tương phản / trái dự đoán)",
        "explanation": "Biểu thị sự chuyển ngoặt, tương phản mạnh (“nhưng lại / trái lại”). Lưu ý: “却” là phó từ nên bắt buộc phải đứng SAU chủ ngữ và TRƯỚC động từ/tính từ.",
        "examples": [
          {
            "zh": "你准备好了一切，却突然出现了新情况，让你不得不改变计划。",
            "py": "Nǐ zhǔnbèihǎole yíqiè, què tūrán chūxiànle xīn qíngkuàng, ràng nǐ bùdébù gǎibiàn jìhuà.",
            "vi": "Bạn đã chuẩn bị xong xuôi mọi thứ nhưng đột nhiên lại xuất hiện tình huống mới, khiến bạn buộc phải đổi kế hoạch."
          },
          {
            "zh": "他通过了面试，却一点儿也不激动。",
            "py": "Tā tōngguòle miànshì, què yìdiǎnr yě bù jīdòng.",
            "vi": "Cậu ấy vượt qua vòng phỏng vấn nhưng lại chẳng hề xúc động chút nào."
          },
          {
            "zh": "她长得很像她姐姐，性格却完全不同。",
            "py": "Tā zhǎng de hěn xiàng tā jiějie, xìnggé què wánquán bùtóng.",
            "vi": "Cô ấy trông rất giống chị gái, nhưng tính cách lại hoàn toàn khác nhau."
          }
        ]
      }
    ]
  },
  "17": {
    "bai": 17,
    "zhTitle": "运动让我更健康",
    "viTitle": "Vận động giúp tôi khỏe mạnh hơn",
    "points": [
      {
        "title": "Cấu trúc cố định “你×你的吧” (固定格式“你×你的吧”)",
        "structure": "Đại từ nhân xưng (你/您/你们) + V + Đại từ nhân xưng + 的 + 吧",
        "explanation": "Biểu thị ai làm việc nấy, không cần phải đi cùng hay chờ nhau, thường dùng để từ chối một lời mời hoặc đề nghị giúp đỡ một cách lịch sự (“chị cứ đi việc của chị đi / bạn cứ bận việc của bạn đi”).",
        "examples": [
          {
            "zh": "您走您的吧，我一会儿还要去一趟健身房。",
            "py": "Nín zǒu nín de ba, wǒ yíhuìr hái yào qù yí tàng jiànshēnfáng.",
            "vi": "Chị cứ về trước đi ạ, lát nữa em còn phải qua phòng gym một chuyến."
          },
          {
            "zh": "你忙你的吧，我自己就能完成。",
            "py": "Nǐ máng nǐ de ba, wǒ zìjǐ jiù néng wánchéng.",
            "vi": "Cậu cứ bận việc của cậu đi, tự mình làm xong được mà."
          },
          {
            "zh": "你们玩你们的吧，我今天想在家休息。",
            "py": "Nǐmen wán nǐmen de ba, wǒ jīntiān xiǎng zài jiā xiūxi.",
            "vi": "Các bạn cứ chơi vui nhé, hôm nay tôi muốn ở nhà nghỉ ngơi."
          }
        ]
      },
      {
        "title": "Cụm từ cố định “一A一B” (固定短语“一A一B”)",
        "structure": "一 + A + 一 + B (A, B là từ đơn âm tiết đối xứng hoặc tương ứng nhau)",
        "explanation": "Biểu thị hai mặt đối xứng hoặc hai động tác, đơn vị đi đôi với nhau (như 一来一回, 一字一句, 一问一答).",
        "examples": [
          {
            "zh": "一来一回得半个小时，太浪费时间了。",
            "py": "Yì lái yì huí děi bàn gè xiǎoshí, tài làngfèi shíjiān le.",
            "vi": "Một lượt đi một lượt về mất nửa tiếng đồng hồ, phí thời gian quá."
          },
          {
            "zh": "她说话的声音不大，但是一字一句说得很清楚。",
            "py": "Tā shuōhuà de shēngyīn bú dà, dànshì yí zì yí jù shuō de hěn qīngchu.",
            "vi": "Giọng cô ấy nói không lớn nhưng từng chữ từng câu đều rất rõ ràng."
          },
          {
            "zh": "记者和运动员一问一答，谈到了很多比赛中的事情。",
            "py": "Jìzhě hé yùndòngyuán yí wèn yì dá, tándàole hěn duō bǐsài zhōng de shìqing.",
            "vi": "Phóng viên và vận động viên kẻ hỏi người đáp, nhắc đến rất nhiều chuyện trong trận đấu."
          }
        ]
      },
      {
        "title": "Câu kiêm ngữ với “表扬 / 批评” (兼语句“主语+表扬/批评+宾语1+动词+宾语2”)",
        "structure": "Chủ ngữ + 表扬 / 批评 + Tân ngữ 1 (người) + Động từ + Tân ngữ 2 (việc đã làm)",
        "explanation": "Dùng để khen ngợi hoặc phê bình một người về việc cụ thể mà họ đã làm.",
        "examples": [
          {
            "zh": "教练也表扬他取得了很大的进步。",
            "py": "Jiàoliàn yě biǎoyáng tā qǔdéle hěn dà de jìnbù.",
            "vi": "Huấn luyện viên cũng khen anh ấy đã đạt được tiến bộ lớn."
          },
          {
            "zh": "老师表扬白家月坚持每天学习中文。",
            "py": "Lǎoshī biǎoyáng Bái Jiāyuè jiānchí měi tiān xuéxí Zhōngwén.",
            "vi": "Cô giáo khen ngợi Bạch Gia Nguyệt kiên trì học tiếng Trung mỗi ngày."
          },
          {
            "zh": "经理批评他没有按时完成工作。",
            "py": "Jīnglǐ pīpíng tā méiyǒu ànshí wánchéng gōngzuò.",
            "vi": "Giám đốc phê bình anh ấy không hoàn thành công việc đúng hạn."
          }
        ]
      },
      {
        "title": "Câu phức tăng tiến “连……也/都……，更……” (递进复句“连……也/都……，更……”)",
        "structure": "连 + Ví dụ cực đoan + 也 / 都 + ...，... + 更 + ...",
        "explanation": "Nêu ra một ví dụ cực đoan ở vế trước (“ngay cả… cũng…”) để làm nổi bật mức độ sâu hơn ở vế sau (“huống chi / lại càng…”).",
        "examples": [
          {
            "zh": "连一些年龄比较大的老人都坚持打球，年轻人更是把它作为一种日常锻炼的方式。",
            "py": "Lián yìxiē niánlíng bǐjiào dà de lǎorén dōu jiānchí dǎ qiú, niánqīngrén gèng shì bǎ tā zuòwéi yì zhǒng rìcháng duànliàn de fāngshì.",
            "vi": "Ngay cả nhiều cụ già lớn tuổi cũng kiên trì chơi bóng, giới trẻ lại càng coi đó là một cách rèn luyện hằng ngày."
          },
          {
            "zh": "我有时候连老师说的话也听不懂，听广播就更难了。",
            "py": "Wǒ yǒushíhou lián lǎoshī shuō de huà yě tīng bu dǒng, tīng guǎngbō jiù gèng nán le.",
            "vi": "Đôi khi ngay cả lời thầy giáo nói tôi cũng không nghe hiểu, nghe đài phát thanh lại càng khó hơn."
          },
          {
            "zh": "今天早上他连脸都没来得及洗，更没有时间准备早饭了。",
            "py": "Jīntiān zǎoshang tā lián liǎn dōu méi láidejí xǐ, gèng méiyǒu shíjiān zhǔnbèi zǎofàn le.",
            "vi": "Sáng nay anh ấy ngay cả mặt cũng chưa kịp rửa, lại càng không có thời gian chuẩn bị bữa sáng."
          }
        ]
      }
    ]
  },
  "18": {
    "bai": 18,
    "zhTitle": "科技改变生活",
    "viTitle": "Công nghệ thay đổi cuộc sống",
    "points": [
      {
        "title": "Cấu trúc “Số từ + Tính từ + Lượng từ” (“数词+形容词+量词”结构)",
        "structure": "一 + 大 / 小 + Lượng từ (thường là danh lượng từ lâm thời) + Danh từ",
        "explanation": "Mang ngữ khí phóng đại, nhấn mạnh cảm nhận chủ quan về lượng lớn hay nhỏ (“một tô to đùng / một gói lớn / một đoạn ngắn”), rất hay dùng trong khẩu ngữ.",
        "examples": [
          {
            "zh": "快到那边那个出口时又推了一小段。",
            "py": "Kuài dào nàbiān nàge chūkǒu shí yòu tuīle yì xiǎo duàn.",
            "vi": "Lúc gần tới lối ra bên kia mình lại dắt bộ thêm một đoạn ngắn."
          },
          {
            "zh": "今天早上我没吃饭就去上班了，中午饿极了，吃了一大碗面条儿。",
            "py": "Jīntiān zǎoshang wǒ méi chī fàn jiù qù shàngbān le, zhōngwǔ è jí le, chīle yí dà wǎn miàntiáor.",
            "vi": "Sáng nay tôi chưa ăn sáng đã đi làm, trưa đói lả nên ăn liền một tô mì to đùng."
          },
          {
            "zh": "我今天又收到了妈妈寄来的快递，打开一看，除了衣服外，里边还有一大包巧克力。",
            "py": "Wǒ jīntiān yòu shōudàole māma jìlái de kuàidì, dǎkāi yí kàn, chúle yīfu wài, lǐbian hái yǒu yí dà bāo qiǎokèlì.",
            "vi": "Hôm nay tôi lại nhận được bưu phẩm mẹ gửi, mở ra xem ngoài quần áo còn có cả một gói sô-cô-la to tướng."
          }
        ]
      },
      {
        "title": "Câu bị động với “让 / 叫” (被动句“主语+让/叫+宾语+动词+其他成分”)",
        "structure": "Chủ ngữ (chịu tác động) + 让 / 叫 + Tân ngữ (gây tác động — BẮT BUỘC có) + Động từ + (给/bổ ngữ/了)",
        "explanation": "Diễn đạt ý bị động trong khẩu ngữ. Lưu ý khác với “被”: sau “让” và “叫” bắt buộc phải nêu rõ tân ngữ gây ra hành động.",
        "examples": [
          {
            "zh": "后来这个视频让我同学放到了互联网上。",
            "py": "Hòulái zhège shìpín ràng wǒ tóngxué fàngdàole hùliánwǎng shang.",
            "vi": "Sau đó đoạn video này được bạn học của mình đăng lên mạng internet."
          },
          {
            "zh": "门叫小明给关上了。",
            "py": "Mén jiào Xiǎomíng gěi guānshàng le.",
            "vi": "Cửa đã bị Tiểu Minh đóng lại rồi."
          },
          {
            "zh": "不好意思，月饼都让我吃了。",
            "py": "Bù hǎoyìsi, yuèbǐng dōu ràng wǒ chī le.",
            "vi": "Ngại quá, bánh trung thu bị mình ăn hết rồi."
          }
        ]
      },
      {
        "title": "Phó từ ngữ khí “到底” (语气副词“到底”)",
        "structure": "Chủ ngữ + 到底 + Câu hỏi (đại từ nghi vấn / chính phản / lựa chọn)...？",
        "explanation": "Dùng trong câu hỏi (chủ yếu trong khẩu ngữ) để truy hỏi sâu, nhấn mạnh sự sốt ruột muốn biết câu trả lời dứt khoát (“rốt cuộc thì…”).",
        "examples": [
          {
            "zh": "科技到底对世界产生了怎样的影响？",
            "py": "Kējì dàodǐ duì shìjiè chǎnshēngle zěnyàng de yǐngxiǎng?",
            "vi": "Công nghệ rốt cuộc đã tạo ra những ảnh hưởng như thế nào đối với thế giới?"
          },
          {
            "zh": "你们到底还来不来？",
            "py": "Nǐmen dàodǐ hái lái bu lái?",
            "vi": "Các bạn rốt cuộc có đến nữa không đấy?"
          },
          {
            "zh": "你到底是怎么想的？为什么不同意？",
            "py": "Nǐ dàodǐ shì zěnme xiǎng de? Wèi shénme bù tóngyì?",
            "vi": "Rốt cuộc cậu nghĩ thế nào? Tại sao lại không đồng ý?"
          }
        ]
      },
      {
        "title": "Câu phức chuyển ngoặt “……，然而……” (转折复句“……，然而……”)",
        "structure": "Vế 1，然而 + Vế 2 (tương phản hoặc trái với kỳ vọng)",
        "explanation": "Liên từ “然而” đứng đầu vế sau để biểu thị sự chuyển ngoặt rõ rệt, thường dùng trong văn viết (“tuy nhiên / thế nhưng”).",
        "examples": [
          {
            "zh": "由于工作等原因，她需要经常出差，然而又很担心猫的安全。",
            "py": "Yóuyú gōngzuò děng yuányīn, tā xūyào jīngcháng chūchāi, rán'ér yòu hěn dānxīn māo de ānquán.",
            "vi": "Do công việc và các lý do khác, cô ấy thường phải đi công tác, thế nhưng lại rất lo cho sự an toàn của con mèo."
          },
          {
            "zh": "毕业旅行现在越来越流行，然而由于学生没什么社会和生活经验，可能会遇到各种问题。",
            "py": "Bìyè lǚxíng xiànzài yuèláiyuè liúxíng, rán'ér yóuyú xuéshēng méi shénme shèhuì hé shēnghuó jīngyàn, kěnéng huì yùdào gèzhǒng wèntí.",
            "vi": "Du lịch tốt nghiệp ngày càng phổ biến, tuy nhiên do sinh viên chưa có nhiều kinh nghiệm sống nên có thể gặp đủ thứ vấn đề."
          },
          {
            "zh": "春天应该是花开的季节，然而由于前一段时间下大雪，现在花都没开。",
            "py": "Chūntiān yīnggāi shì huā kāi de jìjié, rán'ér yóuyú qián yí duàn shíjiān xià dàxuě, xiànzài huā dōu méi kāi.",
            "vi": "Mùa xuân đáng lẽ là mùa hoa nở, thế nhưng do thời gian trước có tuyết rơi lớn nên giờ hoa vẫn chưa nở."
          }
        ]
      }
    ]
  },
  "19": {
    "bai": 19,
    "zhTitle": "他们都很棒",
    "viTitle": "Họ đều rất tuyệt vời",
    "points": [
      {
        "title": "Câu phức lựa chọn “不是……，就是……” (选择复句“不是……，就是……”)",
        "structure": "Chủ ngữ + 不是 + Khả năng 1，就是 + Khả năng 2",
        "explanation": "Biểu thị quan hệ lựa chọn trong phạm vi hai khả năng: nếu không phải trường hợp này thì chắc chắn là trường hợp kia (“không phải… thì cũng là…”).",
        "examples": [
          {
            "zh": "有时候不是忘词，就是忘记做动作。",
            "py": "Yǒushíhou bú shì wàng cí, jiùshì wàngjì zuò dòngzuò.",
            "vi": "Có lúc không quên lời thoại thì cũng quên làm động tác."
          },
          {
            "zh": "周末的时候，小文不是在家看书，就是出去看演出。",
            "py": "Zhōumò de shíhou, Xiǎo Wén bú shì zài jiā kàn shū, jiùshì chūqù kàn yǎnchū.",
            "vi": "Vào cuối tuần, Tiểu Văn không đọc sách ở nhà thì cũng ra ngoài xem biểu diễn."
          },
          {
            "zh": "杨同乐最近很忙，不是去外地出差，就是在公司加班。",
            "py": "Yáng Tónglè zuìjìn hěn máng, bú shì qù wàidì chūchāi, jiùshì zài gōngsī jiābān.",
            "vi": "Dương Đồng Lạc dạo này bận lắm, không đi công tác tỉnh khác thì cũng tăng ca ở công ty."
          }
        ]
      },
      {
        "title": "Cấu trúc cố định “Động từ + 一×是一×” (固定格式“动词+一×是一×”)",
        "structure": "Động từ + 一 + Lượng từ / Danh từ + 是 + 一 + Lượng từ / Danh từ",
        "explanation": "Nhấn mạnh tinh thần cố gắng làm được bao nhiêu hay bấy nhiêu trong điều kiện hiện có (“được chút nào hay chút nấy / làm được phần nào chắc phần nấy”).",
        "examples": [
          {
            "zh": "咱们先做做功课，提前了解下，能懂一点儿是一点儿。",
            "py": "Zánmen xiān zuòzuo gōngkè, tíqián liǎojiě xià, néng dǒng yìdiǎnr shì yìdiǎnr.",
            "vi": "Chúng mình cứ tìm hiểu trước đi, hiểu được chút nào hay chút nấy."
          },
          {
            "zh": "虽然这本书很厚，但是我还是要看，看一页是一页，最后一定能看完。",
            "py": "Suīrán zhè běn shū hěn hòu, dànshì wǒ háishi yào kàn, kàn yí yè shì yí yè, zuìhòu yídìng néng kànwán.",
            "vi": "Tuy quyển sách này rất dày nhưng tôi vẫn sẽ đọc, đọc được trang nào hay trang nấy, cuối cùng nhất định sẽ đọc xong."
          },
          {
            "zh": "你能多吃一点儿是一点儿，这样身体才能好起来。",
            "py": "Nǐ néng duō chī yìdiǎnr shì yìdiǎnr, zhèyàng shēntǐ cái néng hǎo qǐlái.",
            "vi": "Cậu cố ăn thêm được chút nào hay chút nấy, như vậy sức khỏe mới hồi phục được."
          }
        ]
      },
      {
        "title": "Câu chữ “把” kèm bổ ngữ động lượng (主语+把+宾语+动词+动量补语)",
        "structure": "Chủ ngữ + 把 + Tân ngữ + Động từ + (了) + Số từ + Động lượng từ (遍, 次, 下...)",
        "explanation": "Nhấn mạnh số lần hoặc tần suất thực hiện động tác lên tân ngữ xác định.",
        "examples": [
          {
            "zh": "因为李文他们提前把故事了解了一遍，所以差不多都看懂了。",
            "py": "Yīnwèi Lǐ Wén tāmen tíqián bǎ gùshi liǎojiěle yí biàn, suǒyǐ chàbuduō dōu kàndǒng le.",
            "vi": "Vì Lý Văn và mọi người đã tìm hiểu trước cốt truyện một lượt nên gần như đều xem hiểu hết."
          },
          {
            "zh": "他把这个动作做了好几次，最后终于做对了。",
            "py": "Tā bǎ zhège dòngzuò zuòle hǎo jǐ cì, zuìhòu zhōngyú zuòduì le.",
            "vi": "Anh ấy tập động tác này liền mấy lần, cuối cùng cũng làm đúng."
          },
          {
            "zh": "白家月又把这本书看了几遍，越看越喜欢。",
            "py": "Bái Jiāyuè yòu bǎ zhè běn shū kànle jǐ biàn, yuè kàn yuè xǐhuan.",
            "vi": "Bạch Gia Nguyệt lại đọc quyển sách này thêm mấy lượt, càng đọc càng thích."
          }
        ]
      },
      {
        "title": "Câu chữ “把” kèm bổ ngữ thời lượng (主语+把+宾语+动词+时量补语)",
        "structure": "Chủ ngữ + 把 + Tân ngữ + Động từ + (了) + Cụm từ chỉ thời lượng",
        "explanation": "Nhấn mạnh khoảng thời gian kéo dài của động tác mà chủ ngữ tác động lên tân ngữ xác định.",
        "examples": [
          {
            "zh": "（我）到家后又把这本书看了两天。",
            "py": "(Wǒ) dào jiā hòu yòu bǎ zhè běn shū kànle liǎng tiān.",
            "vi": "Về đến nhà tôi lại đọc quyển sách này thêm hai ngày nữa."
          },
          {
            "zh": "王老师把这个问题又讲了十分钟，大家才明白。",
            "py": "Wáng lǎoshī bǎ zhège wèntí yòu jiǎngle shí fēnzhōng, dàjiā cái míngbai.",
            "vi": "Cô Vương giảng lại vấn đề này thêm mười phút nữa thì mọi người mới hiểu."
          },
          {
            "zh": "陈天中把这个动作又练了一小时。",
            "py": "Chén Tiānzhōng bǎ zhège dòngzuò yòu liànle yì xiǎoshí.",
            "vi": "Trần Thiên Trung lại tập động tác này thêm một tiếng nữa."
          }
        ]
      }
    ]
  },
  "20": {
    "bai": 20,
    "zhTitle": "看不完也读不完",
    "viTitle": "Xem không hết, đọc cũng không hết",
    "points": [
      {
        "title": "Phó từ ngữ khí “难道” (语气副词“难道”)",
        "structure": "难道 + Mệnh đề khẳng định/phủ định + 吗？",
        "explanation": "Biểu thị ngữ khí suy đoán hoặc dùng trong câu hỏi tu từ “难道……吗？” để nhấn mạnh: hình thức khẳng định biểu thị ý phủ định; hình thức phủ định biểu thị ý khẳng định (“lẽ nào… sao?”).",
        "examples": [
          {
            "zh": "难道你买的是无座票吗？",
            "py": "Nándào nǐ mǎi de shì wúzuòpiào ma?",
            "vi": "Lẽ nào cậu mua vé không có chỗ ngồi sao?"
          },
          {
            "zh": "车快开了他还没到，难道他不去了？",
            "py": "Chē kuài kāi le tā hái méi dào, nándào tā bú qù le?",
            "vi": "Tàu sắp chạy rồi mà anh ấy vẫn chưa tới, lẽ nào anh ấy không đi nữa?"
          },
          {
            "zh": "难道我们不应该保护环境吗？",
            "py": "Nándào wǒmen bù yīnggāi bǎohù huánjìng ma?",
            "vi": "Lẽ nào chúng ta không nên bảo vệ môi trường sao? (= Chúng ta rất nên bảo vệ môi trường.)"
          }
        ]
      },
      {
        "title": "Câu hỏi tu từ tạo bởi đại từ nghi vấn (由疑问代词构成的反问句)",
        "structure": "谁 / 什么 / 怎么 / 哪里 / 为什么 + ... (+ 呢/啊)？",
        "explanation": "Dùng đại từ nghi vấn để nhấn mạnh ngữ khí chứ không nhằm hỏi thông tin: dạng khẳng định mang nghĩa phủ định; dạng phủ định mang nghĩa khẳng định.",
        "examples": [
          {
            "zh": "谁说不是呢？",
            "py": "Shéi shuō bú shì ne?",
            "vi": "Ai bảo không phải chứ? (= Đúng quá còn gì nữa!)"
          },
          {
            "zh": "这里离苏州这么近，我们为什么不去苏州玩玩呢？",
            "py": "Zhèlǐ lí Sūzhōu zhème jìn, wǒmen wèi shénme bú qù Sūzhōu wánwan ne?",
            "vi": "Ở đây gần Tô Châu thế này, sao chúng mình không sang Tô Châu chơi một chuyến nhỉ?"
          },
          {
            "zh": "我们连手机都没有，怎么能查到这些信息啊？",
            "py": "Wǒmen lián shǒujī dōu méiyǒu, zěnme néng chádào zhèxiē xìnxī a?",
            "vi": "Chúng tôi ngay cả điện thoại cũng không có, làm sao tra được những thông tin này chứ?"
          }
        ]
      },
      {
        "title": "Cấu trúc cố định “×就×(点儿)吧” (固定格式“×就×(点儿)吧”)",
        "structure": "Tính từ / Động từ + 就 + Tính từ / Động từ + (点儿) + 吧",
        "explanation": "Biểu thị sự thỏa hiệp, nhượng bộ, chấp nhận tình huống không hoàn hảo lắm (“…thì… một chút cũng được / đành chấp nhận vậy”), hay dùng trong khẩu ngữ.",
        "examples": [
          {
            "zh": "累就累点儿吧，花更少的钱去看更多的地方，很值得。",
            "py": "Lèi jiù lèi diǎnr ba, huā gèng shǎo de qián qù kàn gèng duō de dìfang, hěn zhídé.",
            "vi": "Mệt thì mệt một chút cũng được, tốn ít tiền hơn mà đi xem được nhiều nơi hơn, rất đáng."
          },
          {
            "zh": "我租的房子离公司有些远，我想，远就远吧，至少房租便宜。",
            "py": "Wǒ zū de fángzi lí gōngsī yǒuxiē yuǎn, wǒ xiǎng, yuǎn jiù yuǎn ba, zhìshǎo fángzū piányi.",
            "vi": "Nhà tôi thuê hơi xa công ty, tôi nghĩ xa thì xa vậy, ít nhất tiền thuê rẻ."
          },
          {
            "zh": "慢就慢点儿吧，安全最重要。",
            "py": "Màn jiù màn diǎnr ba, ānquán zuì zhòngyào.",
            "vi": "Chậm thì chậm một chút cũng được, an toàn là quan trọng nhất."
          }
        ]
      },
      {
        "title": "Câu phức giả thiết “要是……，(就)……，否则……” (假设复句“要是……，(就)……，否则……”)",
        "structure": "要是 + Giả thiết，(就) + Hành động cần làm，否则 + Hậu quả nếu không làm theo",
        "explanation": "Kết hợp giả thiết và hậu quả: “要是……，(就)……” nêu điều kiện và việc nên làm, “否则……” nêu hậu quả không mong muốn nếu làm ngược lại.",
        "examples": [
          {
            "zh": "你们要是想多了解中国，就不能只通过读书，还要多出门旅行，否则只能认识课本里的中国。",
            "py": "Nǐmen yàoshi xiǎng duō liǎojiě Zhōngguó, jiù bù néng zhǐ tōngguò dúshū, hái yào duō chūmén lǚxíng, fǒuzé zhǐ néng rènshi kèběn li de Zhōngguó.",
            "vi": "Các em nếu muốn hiểu thêm về Trung Quốc thì không thể chỉ qua đọc sách mà còn phải đi du lịch nhiều, nếu không chỉ biết được Trung Quốc trong sách vở thôi."
          },
          {
            "zh": "要是出去的话，咱们就爬山，否则我哪儿都不去。",
            "py": "Yàoshi chūqù de huà, zánmen jiù pá shān, fǒuzé wǒ nǎr dōu bú qù.",
            "vi": "Nếu ra ngoài thì chúng mình đi leo núi, còn không thì tôi chẳng đi đâu cả."
          },
          {
            "zh": "要是你同意的话，这个计划就通过，否则可能需要重新讨论。",
            "py": "Yàoshi nǐ tóngyì de huà, zhège jìhuà jiù tōngguò, fǒuzé kěnéng xūyào chóngxīn tǎolùn.",
            "vi": "Nếu bạn đồng ý thì kế hoạch này được thông qua, nếu không có lẽ phải thảo luận lại."
          }
        ]
      }
    ]
  }
};
