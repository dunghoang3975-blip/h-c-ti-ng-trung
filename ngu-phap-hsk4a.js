// Dữ liệu ngữ pháp Giáo trình New HSK Course 4A (Bài 1–10 · 40 điểm ngữ pháp)
// Dùng cho mục Lộ trình HSK 4A -> Phần 2: Ngữ pháp

const HSK4A_GRAMMAR = {
  "1": {
    "bai": 1,
    "zhTitle": "我们来中国学习了",
    "viTitle": "Chúng tôi đã đến Trung Quốc học tập",
    "points": [
      {
        "title": "Đại từ chỉ thị “任何” (指示代词“任何”)",
        "structure": "任何 + Danh từ (không thêm 的) + ... + 都 / 也 + Vị ngữ",
        "explanation": "Mang nghĩa “bất kỳ / bất cứ”. Khi bổ nghĩa cho danh từ thường không mang “的”, phía sau hay đi kèm phó từ “都” hoặc “也”.",
        "examples": [
          {
            "zh": "你们以后有任何问题都可以来找我。",
            "py": "Nǐmen yǐhòu yǒu rènhé wèntí dōu kěyǐ lái zhǎo wǒ.",
            "vi": "Sau này các em có bất kỳ vấn đề gì đều có thể đến tìm cô."
          },
          {
            "zh": "明天我们8点出发，任何人也不能迟到。",
            "py": "Míngtiān wǒmen bā diǎn chūfā, rènhé rén yě bù néng chídào.",
            "vi": "Ngày mai 8 giờ chúng ta xuất phát, bất cứ ai cũng không được đến muộn."
          },
          {
            "zh": "学校有任何通知，我都会第一时间告诉你。",
            "py": "Xuéxiào yǒu rènhé tōngzhī, wǒ dōu huì dì-yī shíjiān gàosu nǐ.",
            "vi": "Trường có bất kỳ thông báo nào, tôi đều sẽ báo cho bạn ngay lập tức."
          }
        ]
      },
      {
        "title": "Câu phức giả thiết “要是……，就……” (假设复句“要是……，就……”)",
        "structure": "要是 + Giả thiết，(Chủ ngữ 2) + 就 + Kết quả",
        "explanation": "Vế trước đưa ra giả thiết, vế sau biểu thị kết quả phát sinh nếu giả thiết đó thành hiện thực (“nếu… thì…”), dùng nhiều trong khẩu ngữ.",
        "examples": [
          {
            "zh": "要是申请到奖学金，就能减轻不少经济压力。",
            "py": "Yàoshi shēnqǐngdào jiǎngxuéjīn, jiù néng jiǎnqīng bù shǎo jīngjì yālì.",
            "vi": "Nếu xin được học bổng thì có thể giảm bớt không ít áp lực kinh tế."
          },
          {
            "zh": "你要是明天有时间，就跟我一起去爬山吧。",
            "py": "Nǐ yàoshi míngtiān yǒu shíjiān, jiù gēn wǒ yìqǐ qù pá shān ba.",
            "vi": "Nếu ngày mai cậu rảnh thì đi leo núi cùng mình nhé."
          },
          {
            "zh": "要是她不愿意参加比赛，我们就再问问别人。",
            "py": "Yàoshi tā bú yuànyì cānjiā bǐsài, wǒmen jiù zài wènwen biérén.",
            "vi": "Nếu cô ấy không muốn tham gia thi đấu, chúng ta sẽ hỏi thêm người khác."
          }
        ]
      },
      {
        "title": "Giới từ “随着” (介词“随着”)",
        "structure": "随着 + Cụm từ / Mệnh đề chỉ sự biến đổi，+ Kết quả biến đổi kèm theo",
        "explanation": "Phía sau “随着” thường là từ ngữ hoặc mệnh đề chỉ sự thay đổi, phát triển, làm điều kiện kéo theo sự thay đổi ở vế sau (“cùng với / theo sự…”).",
        "examples": [
          {
            "zh": "随着中国的发展，越来越多的外国学生来到中国的大学学习。",
            "py": "Suízhe Zhōngguó de fāzhǎn, yuèláiyuè duō de wàiguó xuéshēng láidào Zhōngguó de dàxué xuéxí.",
            "vi": "Cùng với sự phát triển của Trung Quốc, ngày càng nhiều lưu học sinh nước ngoài đến học tại các trường đại học Trung Quốc."
          },
          {
            "zh": "随着中文水平的提高，我现在能看懂中文报纸了。",
            "py": "Suízhe Zhōngwén shuǐpíng de tígāo, wǒ xiànzài néng kàndǒng Zhōngwén bàozhǐ le.",
            "vi": "Cùng với việc trình độ tiếng Trung được nâng cao, giờ tôi đã đọc hiểu được báo tiếng Trung rồi."
          },
          {
            "zh": "随着小区的环境越来越好，来这里买房子的人也变多了。",
            "py": "Suízhe xiǎoqū de huánjìng yuèláiyuè hǎo, lái zhèlǐ mǎi fángzi de rén yě biànduō le.",
            "vi": "Theo đà môi trường khu dân cư ngày càng đẹp, người đến đây mua nhà cũng nhiều lên."
          }
        ]
      },
      {
        "title": "Câu phức đẳng lập “一方面……，另一方面……” (并列复句“一方面……，另一方面……”)",
        "structure": "一方面 + Vế 1，另一方面 + Vế 2",
        "explanation": "Dùng để trình bày hai khía cạnh, hai nguyên nhân hoặc hai tình huống tồn tại song song cùng lúc (“một mặt…, mặt khác…”).",
        "examples": [
          {
            "zh": "来到中国留学，一方面是为了学习语言和知识，另一方面也是为将来的工作和生活做准备。",
            "py": "Láidào Zhōngguó liúxué, yì fāngmiàn shì wèile xuéxí yǔyán hé zhīshi, lìng yì fāngmiàn yě shì wèi jiānglái de gōngzuò hé shēnghuó zuò zhǔnbèi.",
            "vi": "Sang Trung Quốc du học, một mặt là để học ngôn ngữ và kiến thức, mặt khác cũng là để chuẩn bị cho công việc và cuộc sống tương lai."
          },
          {
            "zh": "他经常在网上买东西，一方面因为便宜，另一方面因为方便。",
            "py": "Tā jīngcháng zài wǎngshang mǎi dōngxi, yì fāngmiàn yīnwèi piányi, lìng yì fāngmiàn yīnwèi fāngbiàn.",
            "vi": "Anh ấy hay mua đồ trên mạng, một mặt vì rẻ, mặt khác vì tiện lợi."
          },
          {
            "zh": "多做运动一方面能让身体更健康，另一方面也能减轻压力。",
            "py": "Duō zuò yùndòng yì fāngmiàn néng ràng shēntǐ gèng jiànkāng, lìng yì fāngmiàn yě néng jiǎnqīng yālì.",
            "vi": "Vận động nhiều một mặt giúp cơ thể khỏe mạnh hơn, mặt khác cũng có thể giảm bớt áp lực."
          }
        ]
      }
    ]
  },
  "2": {
    "bai": 2,
    "zhTitle": "租到了合适的房子",
    "viTitle": "Đã thuê được căn nhà phù hợp",
    "points": [
      {
        "title": "Cấu trúc cố định “×就是了” (固定格式“×就是了”)",
        "structure": "V / Cụm động từ + 就是了",
        "explanation": "Dùng ở cuối câu trong khẩu ngữ để biểu thị sự khẳng định dứt khoát, trấn an hoặc đề nghị đơn giản (“cứ… là được thôi”).",
        "examples": [
          {
            "zh": "如果决定租了，告诉我就是了。",
            "py": "Rúguǒ juédìng zū le, gàosu wǒ jiùshì le.",
            "vi": "Nếu quyết định thuê rồi thì cứ báo tôi là được thôi."
          },
          {
            "zh": "我一定能办到，您放心就是了。",
            "py": "Wǒ yídìng néng bàndào, nín fàngxīn jiùshì le.",
            "vi": "Tôi nhất định làm được, bác cứ yên tâm đi."
          },
          {
            "zh": "这次考得不好没关系，下次努力就是了。",
            "py": "Zhè cì kǎo de bù hǎo méi guānxi, xià cì nǔlì jiùshì le.",
            "vi": "Lần này thi không tốt cũng không sao, lần sau cố gắng là được thôi."
          }
        ]
      },
      {
        "title": "Câu phức chuyển ngoặt “……，不过……” (转折复句“……，不过……”)",
        "structure": "Vế 1，不过 + Vế 2 (ý chuyển ngoặt nhẹ / bổ sung hạn chế)",
        "explanation": "Liên từ “不过” đặt ở đầu vế câu thứ hai để biểu thị sự chuyển ngoặt nhẹ nhàng hoặc bổ sung thêm thông tin đối lập (“tuy nhiên / có điều là”).",
        "examples": [
          {
            "zh": "这个小区的环境真不错，不过我听说，附近有十几家公司，很多刚毕业的学生都租住在这里。",
            "py": "Zhège xiǎoqū de huánjìng zhēn búcuò, búguò wǒ tīngshuō, fùjìn yǒu shí jǐ jiā gōngsī, hěn duō gāng bìyè de xuéshēng dōu zūzhù zài zhèlǐ.",
            "vi": "Môi trường khu này thật sự rất tốt, có điều anh nghe nói gần đây có mười mấy công ty, rất nhiều sinh viên mới tốt nghiệp thuê ở đây."
          },
          {
            "zh": "我们在动物园看见了很多动物，不过没看见大熊猫。",
            "py": "Wǒmen zài dòngwùyuán kànjiànle hěn duō dòngwù, búguò méi kànjiàn dàxióngmāo.",
            "vi": "Chúng tôi thấy rất nhiều động vật ở sở thú, nhưng không thấy gấu trúc."
          },
          {
            "zh": "我刚来北京时还不太习惯这里的天气，不过很快就适应了。",
            "py": "Wǒ gāng lái Běijīng shí hái bú tài xíguàn zhèlǐ de tiānqì, búguò hěn kuài jiù shìyìng le.",
            "vi": "Lúc mới tới Bắc Kinh tôi chưa quen thời tiết ở đây lắm, nhưng rất nhanh đã thích nghi rồi."
          }
        ]
      },
      {
        "title": "Liên từ / Phó từ “并” (连词/副词“并”)",
        "structure": "(1) Liên từ: V2 âm tiết / Vế 1 + 并 + V2 âm tiết / Vế 2  |  (2) Phó từ: 并 + 不 / 没(有) + V / Adj",
        "explanation": "(1) Làm liên từ nối hai động từ song âm tiết hoặc vế câu đẳng lập có ý tiến thêm một bước (“và / đồng thời”). (2) Làm phó từ đứng trước từ phủ định để nhấn mạnh ngữ khí phủ định, bác bỏ suy đoán (“thực ra không hề…”).",
        "examples": [
          {
            "zh": "房东又向我介绍了一下房子里的东西，并告诉我这些东西怎么用。",
            "py": "Fángdōng yòu xiàng wǒ jièshàole yíxià fángzi li de dōngxi, bìng gàosu wǒ zhèxiē dōngxi zěnme yòng.",
            "vi": "Chủ nhà lại giới thiệu cho tôi đồ đạc trong nhà và hướng dẫn tôi cách sử dụng."
          },
          {
            "zh": "她考上了北京大学并申请到了奖学金。",
            "py": "Tā kǎoshàngle Běijīng Dàxué bìng shēnqǐngdàole jiǎngxuéjīn.",
            "vi": "Cô ấy thi đỗ Đại học Bắc Kinh và xin được học bổng."
          },
          {
            "zh": "我并没有答应你就租这个房子，我还要再想想。",
            "py": "Wǒ bìng méiyǒu dāying nǐ jiù zū zhège fángzi, wǒ hái yào zài xiǎngxiang.",
            "vi": "Tôi đâu có hứa với bạn là sẽ thuê ngay căn nhà này, tôi còn phải nghĩ thêm."
          }
        ]
      },
      {
        "title": "Liên từ / Giới từ “由于” (连词/介词“由于”)",
        "structure": "由于 + Nguyên nhân，(所以 / 因此) + Kết quả",
        "explanation": "Đứng ở đầu vế trước để chỉ nguyên nhân hoặc lý do (thường dùng trong văn viết hoặc ngữ cảnh trang trọng), vế sau hay phối hợp với “所以” hoặc “因此”.",
        "examples": [
          {
            "zh": "在中国，由于很多刚工作的年轻人工资还不太高，所以他们一开始也不买房，都选择租房。",
            "py": "Zài Zhōngguó, yóuyú hěn duō gāng gōngzuò de niánqīngrén gōngzī hái bú tài gāo, suǒyǐ tāmen yì kāishǐ yě bù mǎi fáng, dōu xuǎnzé zūfáng.",
            "vi": "Ở Trung Quốc, do lương của nhiều bạn trẻ mới đi làm chưa cao nên ban đầu họ chưa mua nhà mà đều chọn thuê nhà."
          },
          {
            "zh": "由于一直下大雨，所以我们决定不爬山了。",
            "py": "Yóuyú yìzhí xià dàyǔ, suǒyǐ wǒmen juédìng bù pá shān le.",
            "vi": "Do trời mưa to suốt nên chúng tôi quyết định không leo núi nữa."
          },
          {
            "zh": "由于大家的努力，这次运动会我们班获得了第一名。",
            "py": "Yóuyú dàjiā de nǔlì, zhè cì yùndònghuì wǒmen bān huòdéle dì-yī míng.",
            "vi": "Nhờ sự nỗ lực của mọi người, hội thao lần này lớp ta đã giành giải nhất."
          }
        ]
      }
    ]
  },
  "3": {
    "bai": 3,
    "zhTitle": "手机扫一下",
    "viTitle": "Quét bằng điện thoại một cái",
    "points": [
      {
        "title": "Câu phức chuyển ngoặt “……×是×，就是/不过……” (转折复句“……×是×，就是/不过……”)",
        "structure": "Chủ ngữ + Adj/V + 是 + Adj/V，就是 / 不过 + Điểm hạn chế",
        "explanation": "Khẳng định tạm thời một tính chất hay sự việc ở vế trước (“…thì có… thật đấy”), sau đó dùng “就是” hoặc “不过” để nêu điểm hạn chế, mặt trái ở vế sau (“nhưng mà / chỉ có điều là…”).",
        "examples": [
          {
            "zh": "北京大是大，不过这边的路基本上都是正南正北、正东正西的，很好找。",
            "py": "Běijīng dà shì dà, búguò zhèbiān de lù jīběnshàng dōu shì zhèngnán zhèngběi, zhèngdōng zhèngxī de, hěn hǎo zhǎo.",
            "vi": "Bắc Kinh rộng thì có rộng thật, nhưng đường sá ở đây cơ bản đều thẳng hướng nam bắc, đông tây nên rất dễ tìm."
          },
          {
            "zh": "这个房子便宜是便宜，就是离我的公司太远了。",
            "py": "Zhège fángzi piányi shì piányi, jiùshì lí wǒ de gōngsī tài yuǎn le.",
            "vi": "Căn nhà này rẻ thì có rẻ, chỉ có điều xa công ty tôi quá."
          },
          {
            "zh": "我们想是想了，就是没想出更好的办法。",
            "py": "Wǒmen xiǎng shì xiǎng le, jiùshì méi xiǎngchū gèng hǎo de bànfǎ.",
            "vi": "Chúng tôi nghĩ thì có nghĩ rồi, chỉ là chưa nghĩ ra cách nào tốt hơn."
          }
        ]
      },
      {
        "title": "Câu phức tăng tiến “不仅/不光……，还/而且……” (递进复句“不仅/不光……，还/而且……”)",
        "structure": "Chủ ngữ + 不仅 / 不光 + Vế 1，还 / 而且 + Vế 2",
        "explanation": "Biểu thị quan hệ tăng tiến (vế sau mở rộng, nâng cao thêm ý của vế trước: “không chỉ…, mà còn…”). Bài này tập trung vào dạng hai vế có chung một chủ ngữ.",
        "examples": [
          {
            "zh": "现在我不仅会扫码结账，还会用手机在网上购物了。",
            "py": "Xiànzài wǒ bùjǐn huì sǎomǎ jiézhàng, hái huì yòng shǒujī zài wǎngshang gòuwù le.",
            "vi": "Bây giờ mình không chỉ biết quét mã thanh toán mà còn biết mua sắm trực tuyến bằng điện thoại rồi."
          },
          {
            "zh": "王老师不光教我们说中文，而且带我们了解中国文化。",
            "py": "Wáng lǎoshī bùguāng jiāo wǒmen shuō Zhōngwén, érqiě dài wǒmen liǎojiě Zhōngguó wénhuà.",
            "vi": "Cô Vương không chỉ dạy chúng tôi nói tiếng Trung mà còn đưa chúng tôi tìm hiểu văn hóa Trung Quốc."
          },
          {
            "zh": "现在很多书店不仅卖书，还卖咖啡和奶茶。",
            "py": "Xiànzài hěn duō shūdiàn bùjǐn mài shū, hái mài kāfēi hé nǎichá.",
            "vi": "Hiện nay nhiều hiệu sách không chỉ bán sách mà còn bán cà phê và trà sữa."
          }
        ]
      },
      {
        "title": "Liên từ “甚至” (连词“甚至”)",
        "structure": "……，甚至 + Trường hợp nổi bật / vượt ngoài dự đoán",
        "explanation": "Dùng để nhấn mạnh một tình huống nổi bật, mức độ sâu hơn hoặc vượt ngoài dự kiến thông thường (“thậm chí…”).",
        "examples": [
          {
            "zh": "在中国网购，不仅选择多、价格不高，而且送货很快，很多留学生甚至改变了自己的购物习惯。",
            "py": "Zài Zhōngguó wǎnggòu, bùjǐn xuǎnzé duō, jiàgé bù gāo, érqiě sònghuò hěn kuài, hěn duō liúxuéshēng shènzhì gǎibiànle zìjǐ de gòuwù xíguàn.",
            "vi": "Mua hàng online ở Trung Quốc không chỉ nhiều lựa chọn, giá không cao mà giao hàng còn rất nhanh, nhiều du học sinh thậm chí đã thay đổi thói quen mua sắm của mình."
          },
          {
            "zh": "高铁速度真快，甚至还没看清楚，它就已经开过去了。",
            "py": "Gāotiě sùdù zhēn kuài, shènzhì hái méi kàn qīngchu, tā jiù yǐjīng kāi guòqù le.",
            "vi": "Tốc độ tàu cao tốc nhanh thật, thậm chí còn chưa kịp nhìn rõ thì nó đã lao vụt qua rồi."
          },
          {
            "zh": "这个小区真不错，有小花园、球场，甚至还有一个超市。",
            "py": "Zhège xiǎoqū zhēn búcuò, yǒu xiǎo huāyuán, qiúchǎng, shènzhì hái yǒu yí gè chāoshì.",
            "vi": "Khu dân cư này thật sự rất tốt, có vườn hoa nhỏ, sân bóng, thậm chí còn có cả một siêu thị."
          }
        ]
      },
      {
        "title": "Câu phức nối tiếp “……，于是……” (承接复句“……，于是……”)",
        "structure": "Sự việc / Nguyên nhân trước，于是 + Hành động / Kết quả tiếp theo",
        "explanation": "“于是” đặt ở đầu vế câu sau để nối hai sự việc diễn ra liên tiếp theo trình tự thời gian và có quan hệ nhân quả – nối tiếp tự nhiên (“thế là / vì vậy liền…”).",
        "examples": [
          {
            "zh": "在提供这些信息时，我们也会担心：我的个人信息能否得到保护？于是，有人在网上说出了自己的担心。",
            "py": "Zài tígōng zhèxiē xìnxī shí, wǒmen yě huì dānxīn: wǒ de gèrén xìnxī néngfǒu dédào bǎohù? Yúshì, yǒu rén zài wǎngshang shuōchūle zìjǐ de dānxīn.",
            "vi": "Khi cung cấp những thông tin này, chúng ta cũng lo lắng liệu thông tin cá nhân có được bảo vệ không. Thế là có người đã nói lên nỗi lo của mình trên mạng."
          },
          {
            "zh": "她从小就想当医生，于是上大学时就选择了学医。",
            "py": "Tā cóngxiǎo jiù xiǎng dāng yīshēng, yúshì shàng dàxué shí jiù xuǎnzéle xué yī.",
            "vi": "Từ nhỏ cô ấy đã muốn làm bác sĩ, thế là khi vào đại học liền chọn ngành y."
          },
          {
            "zh": "最近总感冒，于是他决定病好后就开始锻炼身体。",
            "py": "Zuìjìn zǒng gǎnmào, yúshì tā juédìng bìng hǎo hòu jiù kāishǐ duànliàn shēntǐ.",
            "vi": "Gần đây cứ bị cảm suốt, thế là anh ấy quyết định khỏi bệnh xong sẽ bắt đầu tập thể dục."
          }
        ]
      }
    ]
  },
  "4": {
    "bai": 4,
    "zhTitle": "很高兴能帮到你",
    "viTitle": "Rất vui vì có thể giúp được bạn",
    "points": [
      {
        "title": "Bổ ngữ khả năng “Động từ + 得/不 + 了 (liǎo)” (可能补语“动词+得/不+了”)",
        "structure": "V + 得/不 + 了 (liǎo)  |  Từ ly hợp AB → A + 得/不 + 了 + B",
        "explanation": "Đặt “得了” hoặc “不了” sau động từ (hoặc chen vào giữa từ ly hợp như 上不了网) để biểu thị hành động hoặc kết quả có khả năng hoàn thành, thực hiện được hay không.",
        "examples": [
          {
            "zh": "手机没有信号，上不了网，买不了地铁票了。",
            "py": "Shǒujī méiyǒu xìnhào, shàng bu liǎo wǎng, mǎi bu liǎo dìtiěpiào le.",
            "vi": "Điện thoại không có sóng, không lên mạng được, không mua được vé tàu điện ngầm rồi."
          },
          {
            "zh": "她刚才给我发信息，说她今天来不了了。",
            "py": "Tā gāngcái gěi wǒ fā xìnxī, shuō tā jīntiān lái bu liǎo le.",
            "vi": "Vừa nãy cô ấy nhắn tin cho tôi nói hôm nay cô ấy không đến được rồi."
          },
          {
            "zh": "明天的足球比赛，你们班男生参加得了吗？",
            "py": "Míngtiān de zúqiú bǐsài, nǐmen bān nánshēng cānjiā de liǎo ma?",
            "vi": "Trận bóng đá ngày mai các bạn nam lớp cậu có tham gia được không?"
          }
        ]
      },
      {
        "title": "Liên từ “再说” (连词“再说”)",
        "structure": "Lý do / Tình huống 1，再说 + Lý do / Tình huống 2 (bổ sung)",
        "explanation": "Dùng sau khi đã nêu một lý do hoặc tình huống để bổ sung thêm một lý do khác nhằm củng cố ý kiến (“vả lại / hơn nữa”).",
        "examples": [
          {
            "zh": "我提着这些东西就算锻炼身体了，再说邻居之间就是要互相帮助啊。",
            "py": "Wǒ tízhe zhèxiē dōngxi jiù suàn duànliàn shēntǐ le, zàishuō línjū zhījiān jiùshì yào hùxiāng bāngzhù a.",
            "vi": "Cháu xách mấy đồ này coi như tập thể dục luôn, vả lại hàng xóm với nhau thì phải giúp đỡ lẫn nhau chứ ạ."
          },
          {
            "zh": "今天太晚了，别去超市了，再说外面还在下雨呢。",
            "py": "Jīntiān tài wǎn le, bié qù chāoshì le, zàishuō wàimiàn hái zài xià yǔ ne.",
            "vi": "Hôm nay muộn quá rồi, đừng đi siêu thị nữa, hơn nữa ngoài trời vẫn đang mưa đấy."
          },
          {
            "zh": "你就跟我们一起参加活动吧。你今天正好有时间，再说人多也更热闹。",
            "py": "Nǐ jiù gēn wǒmen yìqǐ cānjiā huódòng ba. Nǐ jīntiān zhènghǎo yǒu shíjiān, zàishuō rén duō yě gèng rènao.",
            "vi": "Bạn cứ tham gia hoạt động cùng bọn mình đi. Hôm nay bạn vừa khéo rảnh, vả lại đông người cũng vui hơn."
          }
        ]
      },
      {
        "title": "Câu phức đẳng lập “既……，又/也……” (并列复句“既……，又/也……”)",
        "structure": "既 + Adj/V/Cụm 1，又 / 也 + Adj/V/Cụm 2 (，还 + ...)",
        "explanation": "Nối các tính từ, động từ hoặc cụm từ để biểu thị đồng thời có nhiều tính chất hoặc tồn tại nhiều tình huống song song (“vừa…, lại vừa…”).",
        "examples": [
          {
            "zh": "她觉得这样既方便，又能锻炼身体，还能保护环境。",
            "py": "Tā juéde zhèyàng jì fāngbiàn, yòu néng duànliàn shēntǐ, hái néng bǎohù huánjìng.",
            "vi": "Cô ấy thấy như vậy vừa tiện lợi, vừa rèn luyện được sức khỏe, lại còn bảo vệ được môi trường."
          },
          {
            "zh": "这家饭馆的菜既好吃，又便宜。",
            "py": "Zhè jiā fànguǎn de cài jì hǎochī, yòu piányi.",
            "vi": "Món ăn của nhà hàng này vừa ngon lại vừa rẻ."
          },
          {
            "zh": "我很喜欢这门课程，既能提高中文水平，也能学到历史知识。",
            "py": "Wǒ hěn xǐhuan zhè mén kèchéng, jì néng tígāo Zhōngwén shuǐpíng, yě néng xuédào lìshǐ zhīshi.",
            "vi": "Tôi rất thích môn học này, vừa nâng cao được trình độ tiếng Trung, vừa học thêm được kiến thức lịch sử."
          }
        ]
      },
      {
        "title": "Cụm từ cố định “来得及 / 来不及” (固定短语“来得及/来不及”)",
        "structure": "(Chủ ngữ) + 来得及 / 来不及 + (Động từ / Cụm động từ)",
        "explanation": "“来得及” biểu thị vẫn còn đủ thời gian để làm kịp; “来不及” biểu thị thời gian quá gấp, không còn kịp làm việc gì đó.",
        "examples": [
          {
            "zh": "没来得及吃早饭的人在这里就能买到热包子和牛奶等。",
            "py": "Méi láidejí chī zǎofàn de rén zài zhèlǐ jiù néng mǎidào rè bāozi hé niúnǎi děng.",
            "vi": "Những người không kịp ăn sáng có thể mua bánh bao nóng và sữa ngay tại đây."
          },
          {
            "zh": "你现在才告诉我，我来不及通知大家了。",
            "py": "Nǐ xiànzài cái gàosu wǒ, wǒ láibují tōngzhī dàjiā le.",
            "vi": "Giờ bạn mới nói với tôi thì tôi không kịp thông báo cho mọi người nữa rồi."
          },
          {
            "zh": "中午12点的飞机，咱们9点出发来得及吗？",
            "py": "Zhōngwǔ shí'èr diǎn de fēijī, zánmen jiǔ diǎn chūfā láidejí ma?",
            "vi": "Chuyến bay 12 giờ trưa, 9 giờ chúng mình xuất phát có kịp không?"
          }
        ]
      }
    ]
  },
  "5": {
    "bai": 5,
    "zhTitle": "“不怕辣”和“怕不辣”",
    "viTitle": "“Không sợ cay” và “Sợ không cay”",
    "points": [
      {
        "title": "Phó từ phạm vi “至少” (范围副词“至少”)",
        "structure": "至少 + Số lượng / Thời gian / Vế câu",
        "explanation": "Biểu thị thời gian, số lượng hoặc mức độ không thấp hơn một giới hạn tối thiểu nào đó (“ít nhất / tối thiểu”).",
        "examples": [
          {
            "zh": "家月，你来中国至少两个月了，习惯吃中餐了吗？",
            "py": "Jiāyuè, nǐ lái Zhōngguó zhìshǎo liǎng gè yuè le, xíguàn chī Zhōngcān le ma?",
            "vi": "Gia Nguyệt, em sang Trung Quốc ít nhất hai tháng rồi, đã quen ăn đồ Trung chưa?"
          },
          {
            "zh": "每年至少有两百名留学生来我校学习中文专业。",
            "py": "Měi nián zhìshǎo yǒu liǎngbǎi míng liúxuéshēng lái wǒ xiào xuéxí Zhōngwén zhuānyè.",
            "vi": "Mỗi năm có ít nhất hai trăm lưu học sinh đến trường tôi học chuyên ngành tiếng Trung."
          },
          {
            "zh": "我们虽然没有见过面，但至少在网上聊过很多次，也算比较熟悉了。",
            "py": "Wǒmen suīrán méiyǒu jiànguo miàn, dàn zhìshǎo zài wǎngshang liáoguo hěn duō cì, yě suàn bǐjiào shúxi le.",
            "vi": "Tuy chúng ta chưa gặp mặt nhưng ít nhất cũng đã trò chuyện trên mạng rất nhiều lần, cũng coi như khá quen thuộc rồi."
          }
        ]
      },
      {
        "title": "Phó từ / Động từ “够” (副词/动词“够”)",
        "structure": "(1) Phó từ: 够 + Adj + 的 (mức độ cao)  |  (2) Động từ: (不)够 + (Adj / V)",
        "explanation": "(1) Làm phó từ trong mẫu “够……的” để nhấn mạnh mức độ cao (“thật là… / đủ sức…”). (2) Làm động từ biểu thị đủ về số lượng hoặc đạt tới một tiêu chuẩn, mức độ nào đó.",
        "examples": [
          {
            "zh": "你的中文水平够高的，这都听懂了！",
            "py": "Nǐ de Zhōngwén shuǐpíng gòu gāo de, zhè dōu tīngdǒng le!",
            "vi": "Trình độ tiếng Trung của em cao thật đấy, câu này mà cũng nghe hiểu!"
          },
          {
            "zh": "明天请家月和李文来家里吃饭，四个菜够不够？",
            "py": "Míngtiān qǐng Jiāyuè hé Lǐ Wén lái jiā li chī fàn, sì gè cài gòu bu gòu?",
            "vi": "Ngày mai mời Gia Nguyệt và Lý Văn sang nhà ăn cơm, bốn món có đủ không?"
          },
          {
            "zh": "我尝了一下，还不够甜，再加一点儿糖吧。",
            "py": "Wǒ chángle yíxià, hái búgòu tián, zài jiā yìdiǎnr táng ba.",
            "vi": "Tôi nếm thử rồi, vẫn chưa đủ ngọt, cho thêm chút đường nữa đi."
          }
        ]
      },
      {
        "title": "Cấu trúc cố định “各×各的” (固定格式“各×各的”)",
        "structure": "Chủ ngữ (số nhiều) + 各 + Động từ + 各的 + (Tân ngữ)",
        "explanation": "Biểu thị mỗi người tự làm phần việc cùng loại của riêng mình một cách độc lập, không ảnh hưởng đến nhau (“ai nấy tự…”).",
        "examples": [
          {
            "zh": "大家觉得还是各付各的更合适。",
            "py": "Dàjiā juéde háishi gè fù gè de gèng héshì.",
            "vi": "Mọi người thấy vẫn là ai trả phần người nấy thì hợp lý hơn."
          },
          {
            "zh": "到了办公室，大家就开始各忙各的了。",
            "py": "Dàole bàngōngshì, dàjiā jiù kāishǐ gè máng gè de le.",
            "vi": "Đến văn phòng là mọi người bắt đầu ai bận việc người nấy."
          },
          {
            "zh": "在图书馆里，大家都很安静，各看各的书。",
            "py": "Zài túshūguǎn li, dàjiā dōu hěn ānjìng, gè kàn gè de shū.",
            "vi": "Trong thư viện mọi người đều rất yên tĩnh, ai đọc sách của người nấy."
          }
        ]
      },
      {
        "title": "Giới từ “等” (介词“等”)",
        "structure": "等 + Thời điểm / Sự kiện (xảy ra xong)，+ Hành động tiếp theo",
        "explanation": "Trong bài này “等” là giới từ mang nghĩa “đợi đến khi / chờ lúc”, dùng để dẫn ra mốc thời gian hoặc điều kiện.",
        "examples": [
          {
            "zh": "如果聚餐时有老人，年轻人要等老人坐下后再坐。",
            "py": "Rúguǒ jùcān shí yǒu lǎorén, niánqīngrén yào děng lǎorén zuòxia hòu zài zuò.",
            "vi": "Nếu khi ăn tiệc có người lớn tuổi, người trẻ phải đợi người lớn tuổi ngồi xuống rồi mới ngồi."
          },
          {
            "zh": "等我写完作业，再跟你出去玩。",
            "py": "Děng wǒ xiěwán zuòyè, zài gēn nǐ chūqù wán.",
            "vi": "Đợi mình làm xong bài tập rồi đi chơi với cậu nhé."
          },
          {
            "zh": "等我们到火车站的时候，火车已经开走了。",
            "py": "Děng wǒmen dào huǒchēzhàn de shíhou, huǒchē yǐjīng kāizǒu le.",
            "vi": "Lúc chúng tôi đến ga tàu thì tàu đã chạy mất rồi."
          }
        ]
      }
    ]
  },
  "6": {
    "bai": 6,
    "zhTitle": "我陪你去看病",
    "viTitle": "Anh đi khám bệnh cùng em",
    "points": [
      {
        "title": "Tính từ “厉害” làm bổ ngữ mức độ (形容词“厉害”)",
        "structure": "Động từ + 得 + (Phó từ) + 厉害  |  Tính từ + 得 + 厉害",
        "explanation": "Đặt sau động từ hoặc tính từ (kèm “得”) để biểu thị mức độ rất cao, dữ dội, nghiêm trọng (“dữ dội / nặng / ghê gớm”).",
        "examples": [
          {
            "zh": "我还发烧，一直咳嗽，咳得很厉害。",
            "py": "Wǒ hái fāshāo, yìzhí késou, ké de hěn lìhai.",
            "vi": "Em còn bị sốt, ho liên tục, ho rất nặng."
          },
          {
            "zh": "我昨天跑步跑多了，今天腿疼得厉害。",
            "py": "Wǒ zuótiān pǎobù pǎoduō le, jīntiān tuǐ téng de lìhai.",
            "vi": "Hôm qua tôi chạy bộ nhiều quá, hôm nay chân đau dữ dội."
          },
          {
            "zh": "这道菜辣得厉害，我吃了一口就不敢再吃了。",
            "py": "Zhè dào cài là de lìhai, wǒ chīle yì kǒu jiù bù gǎn zài chī le.",
            "vi": "Món này cay kinh khủng, tôi ăn một miếng đã không dám ăn thêm nữa."
          }
        ]
      },
      {
        "title": "Cấu trúc cố định “(没)有什么(好)×的” (固定格式“(没)有什么(好)×的”)",
        "structure": "Chủ ngữ + (没)有什么 + (好) + V / Adj + 的",
        "explanation": "Biểu thị không có gì đáng để làm, hoặc không cần thiết phải có cảm xúc, trạng thái nào đó (“có gì đâu mà… / chẳng có gì đáng…”).",
        "examples": [
          {
            "zh": "你跟我有什么好客气的。",
            "py": "Nǐ gēn wǒ yǒu shénme hǎo kèqi de.",
            "vi": "Em với anh thì có gì mà phải khách sáo chứ."
          },
          {
            "zh": "这种事在网上有很多，没有什么奇怪的。",
            "py": "Zhè zhǒng shì zài wǎngshang yǒu hěn duō, méiyǒu shénme qíguài de.",
            "vi": "Chuyện kiểu này trên mạng nhiều lắm, chẳng có gì kỳ lạ cả."
          },
          {
            "zh": "我觉得这家商场里的东西都很一般，没有什么好买的。",
            "py": "Wǒ juéde zhè jiā shāngchǎng li de dōngxi dōu hěn yìbān, méiyǒu shénme hǎo mǎi de.",
            "vi": "Tôi thấy đồ trong trung tâm thương mại này đều bình thường, chẳng có gì đáng mua."
          }
        ]
      },
      {
        "title": "Phó từ tần suất “偶尔” (频率副词“偶尔”)",
        "structure": "Chủ ngữ + 偶尔 + (才/会) + Động từ",
        "explanation": "Biểu thị hành động hoặc tình huống chỉ xảy ra rất ít lần, không thường xuyên (“thỉnh thoảng / đôi khi”).",
        "examples": [
          {
            "zh": "她告诉医生，自己平时身体不错，偶尔才会生一次病。",
            "py": "Tā gàosu yīshēng, zìjǐ píngshí shēntǐ búcuò, ǒu'ěr cái huì shēng yí cì bìng.",
            "vi": "Cô ấy nói với bác sĩ rằng bình thường sức khỏe mình khá tốt, thỉnh thoảng mới ốm một lần."
          },
          {
            "zh": "他经常在家看电影，偶尔才去电影院看。",
            "py": "Tā jīngcháng zài jiā kàn diànyǐng, ǒu'ěr cái qù diànyǐngyuàn kàn.",
            "vi": "Anh ấy hay xem phim ở nhà, thỉnh thoảng mới ra rạp xem."
          },
          {
            "zh": "我一般都在学校食堂吃饭，偶尔会跟朋友一起出去吃。",
            "py": "Wǒ yìbān dōu zài xuéxiào shítáng chī fàn, ǒu'ěr huì gēn péngyou yìqǐ chūqù chī.",
            "vi": "Tôi thường ăn ở nhà ăn trường, thỉnh thoảng mới ra ngoài ăn cùng bạn bè."
          }
        ]
      },
      {
        "title": "Câu phức mục đích “……，好……” (目的复句“……，好……”)",
        "structure": "Hành động / Tình huống 1，好 + Mục đích cần đạt được",
        "explanation": "Vế trước nêu hành động hoặc điều kiện chuẩn bị, vế sau dùng “好” dẫn ra mục đích của hành động đó (“để / hầu có thể…”).",
        "examples": [
          {
            "zh": "医生有时还会做一些检查，好给出合适的治疗方法。",
            "py": "Yīshēng yǒushí hái huì zuò yìxiē jiǎnchá, hǎo gěichū héshì de zhìliáo fāngfǎ.",
            "vi": "Bác sĩ đôi khi còn làm thêm một số xét nghiệm để đưa ra phương pháp điều trị phù hợp."
          },
          {
            "zh": "你们先了解一下情况，好做出决定。",
            "py": "Nǐmen xiān liǎojiě yíxià qíngkuàng, hǎo zuòchū juédìng.",
            "vi": "Các bạn tìm hiểu tình hình trước đi để dễ đưa ra quyết định."
          },
          {
            "zh": "我把电话号码告诉你，以后有什么事好联系我。",
            "py": "Wǒ bǎ diànhuà hàomǎ gàosu nǐ, yǐhòu yǒu shénme shì hǎo liánxì wǒ.",
            "vi": "Tôi đưa số điện thoại cho bạn để sau này có việc gì tiện liên hệ với tôi."
          }
        ]
      }
    ]
  },
  "7": {
    "bai": 7,
    "zhTitle": "在工作中学习",
    "viTitle": "Học hỏi ngay trong công việc",
    "points": [
      {
        "title": "Cấu trúc cố định “在……方面” (固定格式“在……方面”)",
        "structure": "在 + Danh từ / Cụm từ chỉ lĩnh vực + 方面，+ Nội dung bàn luận",
        "explanation": "Dùng để giới hạn phạm vi, lĩnh vực đang được bàn luận hoặc đánh giá (“về mặt / trong lĩnh vực…”).",
        "examples": [
          {
            "zh": "在内容方面，您觉得有需要改的吗？",
            "py": "Zài nèiróng fāngmiàn, nín juéde yǒu xūyào gǎi de ma?",
            "vi": "Về mặt nội dung, chị thấy có chỗ nào cần sửa không ạ?"
          },
          {
            "zh": "在时间安排方面，你可以再想一想。",
            "py": "Zài shíjiān ānpái fāngmiàn, nǐ kěyǐ zài xiǎng yi xiǎng.",
            "vi": "Về mặt sắp xếp thời gian, bạn có thể suy nghĩ thêm chút nữa."
          },
          {
            "zh": "他才来中国两个月，在生活方面，还不太习惯。",
            "py": "Tā cái lái Zhōngguó liǎng gè yuè, zài shēnghuó fāngmiàn, hái bú tài xíguàn.",
            "vi": "Cậu ấy mới sang Trung Quốc hai tháng, về mặt sinh hoạt vẫn chưa quen lắm."
          }
        ]
      },
      {
        "title": "Câu phức nhân quả “既然……，就……” (因果复句“既然……，就……”)",
        "structure": "既然 + Tiền đề đã rõ / đã xác định，(Chủ ngữ 2) + 就 + Kết luận / Đề nghị",
        "explanation": "Vế trước nêu ra một sự thật hoặc tiền đề đã biết, vế sau dùng “就” suy ra kết luận hoặc phương án hành động hợp lý từ tiền đề đó (“một khi đã / đã… thì…”).",
        "examples": [
          {
            "zh": "既然出差时间不长，就要安排好时间，多获得有用的信息。",
            "py": "Jìrán chūchāi shíjiān bù cháng, jiù yào ānpáihǎo shíjiān, duō huòdé yǒuyòng de xìnxī.",
            "vi": "Đã đi công tác thời gian không dài thì phải sắp xếp thời gian cho tốt để thu thập nhiều thông tin hữu ích."
          },
          {
            "zh": "既然大家都同意，我们就这么做吧。",
            "py": "Jìrán dàjiā dōu tóngyì, wǒmen jiù zhème zuò ba.",
            "vi": "Đã mọi người đều đồng ý thì chúng ta cứ làm như vậy đi."
          },
          {
            "zh": "既然你们已经决定了，就不要再改了。",
            "py": "Jìrán nǐmen yǐjīng juédìng le, jiù búyào zài gǎi le.",
            "vi": "Các bạn đã quyết định rồi thì đừng thay đổi nữa."
          }
        ]
      },
      {
        "title": "Cấu trúc cố định “拿……来说” (固定格式“拿……来说”)",
        "structure": "拿 + Sự việc / Ví dụ cụ thể + 来说，+ Giải thích",
        "explanation": "Dùng để dẫn ra một khía cạnh hoặc ví dụ cụ thể nhằm minh họa cho nhận định vừa nêu (“lấy… mà nói / đơn cử như…”).",
        "examples": [
          {
            "zh": "拿和客户交流来说，虽然她能把产品的优缺点说得很清楚，但实际效果并不理想。",
            "py": "Ná hé kèhù jiāoliú láishuō, suīrán tā néng bǎ chǎnpǐn de yōuquēdiǎn shuō de hěn qīngchu, dàn shíjì xiàoguǒ bìng bù lǐxiǎng.",
            "vi": "Lấy việc giao tiếp với khách hàng mà nói, tuy cô ấy nói rất rõ ưu nhược điểm của sản phẩm nhưng hiệu quả thực tế lại không khả quan."
          },
          {
            "zh": "现在的生活很方便。拿购物来说，人们不出门就能买到想要的东西。",
            "py": "Xiànzài de shēnghuó hěn fāngbiàn. Ná gòuwù láishuō, rénmen bù chūmén jiù néng mǎidào xiǎngyào de dōngxi.",
            "vi": "Cuộc sống hiện nay rất tiện lợi. Lấy việc mua sắm mà nói, mọi người không cần ra khỏi nhà cũng mua được thứ mình muốn."
          },
          {
            "zh": "在中国，南北方的生活习惯不同。拿吃饭来说，一般南方人更爱吃米饭。",
            "py": "Zài Zhōngguó, nánběifāng de shēnghuó xíguàn bùtóng. Ná chī fàn láishuō, yìbān nánfāng rén gèng ài chī mǐfàn.",
            "vi": "Ở Trung Quốc, thói quen sinh hoạt hai miền Nam Bắc khác nhau. Lấy chuyện ăn uống mà nói, thường người miền Nam thích ăn cơm hơn."
          }
        ]
      },
      {
        "title": "Câu kiêm ngữ với “使” (兼语句“主语+使+宾语+动词短语”)",
        "structure": "Chủ ngữ (nguyên nhân) + 使 + Tân ngữ + Cụm động từ / Tính từ",
        "explanation": "Biểu thị một tình huống hoặc nguyên nhân nào đó làm cho người hay sự vật thay đổi hoặc dẫn đến một kết quả nhất định (“khiến cho / làm cho”).",
        "examples": [
          {
            "zh": "如果总是换工作，可能会使自己的发展受到影响。",
            "py": "Rúguǒ zǒngshì huàn gōngzuò, kěnéng huì shǐ zìjǐ de fāzhǎn shòudào yǐngxiǎng.",
            "vi": "Nếu cứ thay đổi công việc liên tục thì có thể khiến sự phát triển của bản thân bị ảnh hưởng."
          },
          {
            "zh": "这个新方法使工作变得更加简单了。",
            "py": "Zhège xīn fāngfǎ shǐ gōngzuò biàn de gèngjiā jiǎndān le.",
            "vi": "Phương pháp mới này làm cho công việc trở nên đơn giản hơn nhiều."
          },
          {
            "zh": "参加这些交流活动使留学生更快适应了大学生活。",
            "py": "Cānjiā zhèxiē jiāoliú huódòng shǐ liúxuéshēng gèng kuài shìyìngle dàxué shēnghuó.",
            "vi": "Tham gia những hoạt động giao lưu này giúp lưu học sinh thích nghi nhanh hơn với cuộc sống đại học."
          }
        ]
      }
    ]
  },
  "8": {
    "bai": 8,
    "zhTitle": "该放松时就放松",
    "viTitle": "Lúc cần thư giãn thì cứ thư giãn",
    "points": [
      {
        "title": "Câu phức điều kiện “不管……，都/也……” (条件复句“不管……，都/也……”)",
        "structure": "不管 + Điều kiện / Tình huống / Thay đổi，(Chủ ngữ) + 都 / 也 + Kết quả không đổi",
        "explanation": "Vế trước đưa ra các điều kiện hoặc khả năng khác nhau (thường đi với đại từ nghi vấn hoặc câu lựa chọn A还是B), vế sau nhấn mạnh kết quả vẫn không thay đổi (“bất kể… đều/cũng…”).",
        "examples": [
          {
            "zh": "不管去哪儿，能放松的地方都行。",
            "py": "Bùguǎn qù nǎr, néng fàngsōng de dìfang dōu xíng.",
            "vi": "Bất kể đi đâu, nơi nào thư giãn được đều ổn cả."
          },
          {
            "zh": "不管有什么想法，你都要说出来，让我们知道。",
            "py": "Bùguǎn yǒu shénme xiǎngfǎ, nǐ dōu yào shuō chūlái, ràng wǒmen zhīdào.",
            "vi": "Bất kể có suy nghĩ gì, bạn đều phải nói ra để chúng tôi biết."
          },
          {
            "zh": "不管遇到多大困难，我们也要坚持，最后一定能完成任务。",
            "py": "Bùguǎn yùdào duō dà kùnnan, wǒmen yě yào jiānchí, zuìhòu yídìng néng wánchéng rènwù.",
            "vi": "Bất kể gặp khó khăn lớn thế nào, chúng ta cũng phải kiên trì, cuối cùng nhất định sẽ hoàn thành nhiệm vụ."
          }
        ]
      },
      {
        "title": "Câu phức giả thiết “……，否则……” (假设复句“……，否则……”)",
        "structure": "Yêu cầu / Đề nghị / Điều kiện，否则 + Hậu quả xấu nếu không thực hiện",
        "explanation": "Vế trước nêu yêu cầu, lời khuyên hoặc điều kiện, vế sau dùng “否则” nêu hậu quả xảy ra nếu vế trước không được thực hiện (“nếu không thì…”).",
        "examples": [
          {
            "zh": "还是别给自己太大压力，否则，失去健康就不值得了。",
            "py": "Háishi bié gěi zìjǐ tài dà yālì, fǒuzé, shīqù jiànkāng jiù bù zhídé le.",
            "vi": "Vẫn là đừng tự tạo áp lực quá lớn cho mình, nếu không thì mất đi sức khỏe sẽ không đáng đâu."
          },
          {
            "zh": "今晚早点儿睡吧，否则明天早上起不来，又该迟到了。",
            "py": "Jīnwǎn zǎo diǎnr shuì ba, fǒuzé míngtiān zǎoshang qǐ bu lái, yòu gāi chídào le.",
            "vi": "Tối nay ngủ sớm đi, nếu không sáng mai không dậy nổi lại đến muộn đấy."
          },
          {
            "zh": "吃不完的菜要放进冰箱，否则很容易坏。",
            "py": "Chī bu wán de cài yào fàngjìn bīngxiāng, fǒuzé hěn róngyì huài.",
            "vi": "Thức ăn ăn không hết phải cho vào tủ lạnh, nếu không rất dễ bị hỏng."
          }
        ]
      },
      {
        "title": "Câu so sánh “跟……相比” (比较句“跟……相比”)",
        "structure": "跟 / 与 + Đối tượng so sánh + 相比，+ Kết quả so sánh",
        "explanation": "Dùng để so sánh hai đối tượng hoặc tình huống (“so với…”). Giới từ “跟” hay dùng trong khẩu ngữ, còn “与” dùng nhiều hơn trong văn viết, tình huống trang trọng.",
        "examples": [
          {
            "zh": "跟一直加班相比，休息好了再工作，效率更高。",
            "py": "Gēn yìzhí jiābān xiāngbǐ, xiūxihǎo le zài gōngzuò, xiàolǜ gèng gāo.",
            "vi": "So với việc tăng ca liên tục thì nghỉ ngơi đầy đủ rồi làm việc hiệu quả sẽ cao hơn."
          },
          {
            "zh": "跟读研究生相比，我更想直接工作。",
            "py": "Gēn dú yánjiūshēng xiāngbǐ, wǒ gèng xiǎng zhíjiē gōngzuò.",
            "vi": "So với việc học cao học, tôi muốn đi làm luôn hơn."
          },
          {
            "zh": "跟用现金相比，手机支付更方便些。",
            "py": "Gēn yòng xiànjīn xiāngbǐ, shǒujī zhīfù gèng fāngbiàn xiē.",
            "vi": "So với dùng tiền mặt thì thanh toán bằng điện thoại tiện lợi hơn chút."
          }
        ]
      },
      {
        "title": "Cụm từ cố định “有A有B” (固定短语“有A有B”)",
        "structure": "有 + A + 有 + B (A, B chủ yếu là từ đơn âm tiết có nghĩa liên quan, gần nhau hoặc đối lập)",
        "explanation": "Diễn tả sự phong phú, đa dạng hoặc cùng tồn tại hai yếu tố sóng đôi (“có… có…”, như 有山有水, 有大有小, 有男有女).",
        "examples": [
          {
            "zh": "郊区有山有水，还有很多农家乐。",
            "py": "Jiāoqū yǒu shān yǒu shuǐ, hái yǒu hěn duō nóngjiālè.",
            "vi": "Ngoại ô có núi có nước, còn có rất nhiều khu du lịch nhà vườn."
          },
          {
            "zh": "超市里的苹果有大有小，有红有绿，看起来都非常好吃。",
            "py": "Chāoshì li de píngguo yǒu dà yǒu xiǎo, yǒu hóng yǒu lǜ, kànqǐlái dōu fēicháng hǎochī.",
            "vi": "Táo trong siêu thị có quả to quả nhỏ, có quả đỏ quả xanh, trông đều rất ngon."
          },
          {
            "zh": "春天，公园里到处都是人，有男有女，有大人有孩子，特别热闹。",
            "py": "Chūntiān, gōngyuán li dàochù dōu shì rén, yǒu nán yǒu nǚ, yǒu dàrén yǒu háizi, tèbié rènao.",
            "vi": "Mùa xuân, trong công viên đâu đâu cũng thấy người, có nam có nữ, có người lớn có trẻ con, vô cùng náo nhiệt."
          }
        ]
      }
    ]
  },
  "9": {
    "bai": 9,
    "zhTitle": "遇见你，刚刚好",
    "viTitle": "Gặp được em, thật vừa vặn",
    "points": [
      {
        "title": "Câu phức tỉnh lược “不……也……” (紧缩复句“不……也……”)",
        "structure": "Chủ ngữ + 不 + V1 + 也 + V2",
        "explanation": "Biểu thị ngay cả trong điều kiện phủ định thì kết quả phía sau vẫn chắc chắn xảy ra (“không… cũng vẫn…”), hay dùng trong khẩu ngữ.",
        "examples": [
          {
            "zh": "我不说你也懂我在想什么。",
            "py": "Wǒ bù shuō nǐ yě dǒng wǒ zài xiǎng shénme.",
            "vi": "Em không nói anh cũng hiểu em đang nghĩ gì."
          },
          {
            "zh": "他不复习也能考出好成绩。",
            "py": "Tā bù fùxí yě néng kǎochū hǎo chéngjì.",
            "vi": "Cậu ấy không ôn bài cũng có thể thi đạt điểm cao."
          },
          {
            "zh": "我很清楚他为什么生气，不问我也知道。",
            "py": "Wǒ hěn qīngchu tā wèi shénme shēngqì, bú wèn wǒ yě zhīdào.",
            "vi": "Tôi hiểu rõ tại sao anh ấy giận, không hỏi tôi cũng biết."
          }
        ]
      },
      {
        "title": "Câu phức chuyển ngoặt “尽管……，但是/可是……” (转折复句“尽管……，但是/可是……”)",
        "structure": "尽管 + Tình huống thực tế，但是 / 可是 + Kết quả trái ngược",
        "explanation": "“尽管” tương đương “虽然” (“mặc dù / dẫu cho”), vế sau dùng “但是” hoặc “可是” nêu tình huống hoặc kết quả ngược lại.",
        "examples": [
          {
            "zh": "他们尽管性格不同，但是有很多共同爱好。",
            "py": "Tāmen jǐnguǎn xìnggé bùtóng, dànshì yǒu hěn duō gòngtóng àihào.",
            "vi": "Mặc dù tính cách hai người khác nhau nhưng họ có rất nhiều sở thích chung."
          },
          {
            "zh": "尽管时间紧张、压力很大，但是他们还是完成了任务。",
            "py": "Jǐnguǎn shíjiān jǐnzhāng, yālì hěn dà, dànshì tāmen háishi wánchéngle rènwù.",
            "vi": "Mặc dù thời gian gấp rút, áp lực lớn nhưng họ vẫn hoàn thành nhiệm vụ."
          },
          {
            "zh": "尽管她已经很累了，可是还是很耐心地给女儿读睡前故事。",
            "py": "Jǐnguǎn tā yǐjīng hěn lèi le, kěshì háishi hěn nàixīn de gěi nǚ'ér dú shuìqián gùshi.",
            "vi": "Mặc dù đã rất mệt rồi nhưng cô ấy vẫn kiên nhẫn đọc truyện trước khi ngủ cho con gái."
          }
        ]
      },
      {
        "title": "Đại từ chỉ thị “此” (指示代词“此”)",
        "structure": "此 + Danh từ / Lượng từ (此次, 此人, 此材料, 此生...)",
        "explanation": "Tương đương “这 / 这个” (“này / cái này”), dùng chủ yếu trong văn viết hoặc ngữ cảnh trang trọng.",
        "examples": [
          {
            "zh": "此次出差，让两人熟悉了起来，从此成了好朋友。",
            "py": "Cǐ cì chūchāi, ràng liǎng rén shúxi le qǐlái, cóngcǐ chéngle hǎo péngyou.",
            "vi": "Chuyến công tác lần này khiến hai người trở nên thân thiết, từ đó trở thành bạn tốt."
          },
          {
            "zh": "此人聪明、有能力，一定能顺利完成任务。",
            "py": "Cǐ rén cōngming, yǒu nénglì, yídìng néng shùnlì wánchéng rènwù.",
            "vi": "Người này thông minh, có năng lực, nhất định sẽ hoàn thành thuận lợi nhiệm vụ."
          },
          {
            "zh": "此材料很重要，必须直接交给他。",
            "py": "Cǐ cáiliào hěn zhòngyào, bìxū zhíjiē jiāo gěi tā.",
            "vi": "Tài liệu này rất quan trọng, bắt buộc phải giao trực tiếp cho anh ấy."
          }
        ]
      },
      {
        "title": "Phó từ thời gian “从来” (时间副词“从来”)",
        "structure": "Chủ ngữ + 从来 + 不 / 没(有) + V  |  (hoặc khẳng định: 从来都是...)",
        "explanation": "Chỉ từ trước đến nay vẫn luôn như vậy (“từ trước tới giờ / xưa nay”). Thường dùng trong câu phủ định, đôi khi cũng dùng trong câu khẳng định.",
        "examples": [
          {
            "zh": "爱，从来都是相互尊重、理解与支持，不是吗？",
            "py": "Ài, cónglái dōu shì xiānghù zūnzhòng, lǐjiě yǔ zhīchí, bú shì ma?",
            "vi": "Tình yêu xưa nay luôn là sự tôn trọng, thấu hiểu và ủng hộ lẫn nhau, phải không?"
          },
          {
            "zh": "我从来没见过这个颜色的花，它叫什么名字啊？",
            "py": "Wǒ cónglái méi jiànguo zhège yánsè de huā, tā jiào shénme míngzi a?",
            "vi": "Tôi chưa từng thấy bông hoa nào có màu này, nó tên là gì thế?"
          },
          {
            "zh": "我从来不喜欢一个人旅游，每次都要和家人或朋友一起去。",
            "py": "Wǒ cónglái bù xǐhuan yí gè rén lǚyóu, měi cì dōu yào hé jiārén huò péngyou yìqǐ qù.",
            "vi": "Tôi chưa bao giờ thích đi du lịch một mình, lần nào cũng phải đi cùng gia đình hoặc bạn bè."
          }
        ]
      }
    ]
  },
  "10": {
    "bai": 10,
    "zhTitle": "南方不懂北方的冷",
    "viTitle": "Người miền Nam không hiểu cái lạnh miền Bắc",
    "points": [
      {
        "title": "Cấu trúc cố định “说什么/怎么(着)也得×” (固定格式“说什么/怎么(着)也得×”)",
        "structure": "Chủ ngữ + 说什么 / 怎么(着) + 也得 + Động từ / Cụm động từ",
        "explanation": "Biểu thị ý bắt buộc, nhất định phải làm bằng được, hay dùng trong khẩu ngữ (“nói gì thì nói cũng phải / thế nào cũng nhất định phải”).",
        "examples": [
          {
            "zh": "更重要的是，说什么也得穿上厚一点儿的衣服。",
            "py": "Gèng zhòngyào de shì, shuō shénme yě děi chuānshàng hòu yìdiǎnr de yīfu.",
            "vi": "Quan trọng hơn là nói gì thì nói cũng phải mặc áo dày hơn một chút."
          },
          {
            "zh": "假期还有两天就结束了，我明天说什么也得把作业做完了。",
            "py": "Jiàqī hái yǒu liǎng tiān jiù jiéshù le, wǒ míngtiān shuō shénme yě děi bǎ zuòyè zuòwán le.",
            "vi": "Kỳ nghỉ chỉ còn hai ngày nữa là hết rồi, ngày mai thế nào tôi cũng phải làm xong bài tập."
          },
          {
            "zh": "我很后悔上次没参加这个活动，这次怎么着也得去。",
            "py": "Wǒ hěn hòuhuǐ shàng cì méi cānjiā zhège huódòng, zhè cì zěnmezhe yě děi qù.",
            "vi": "Tôi rất hối hận lần trước không tham gia hoạt động này, lần này kiểu gì cũng phải đi."
          }
        ]
      },
      {
        "title": "Cụm từ cố định “有的是” (固定短语“有的是”)",
        "structure": "[Trang 110–119 trong PDF gốc là ảnh scan chưa có lớp chữ]",
        "explanation": "Mục ngữ pháp số 2 của Bài 10 (có trong Mục lục giáo trình). Trang giải thích và ví dụ gốc nằm trong phần trang scan chưa có lớp văn bản (OCR) của file hsk-course-4a.pdf, cần bổ sung từ ảnh chụp sách.",
        "examples": []
      },
      {
        "title": "Liên từ “而” (连词“而”)",
        "structure": "[Trang 110–119 trong PDF gốc là ảnh scan chưa có lớp chữ]",
        "explanation": "Mục ngữ pháp số 3 của Bài 10 (có trong Mục lục giáo trình). Trang giải thích và ví dụ gốc nằm trong phần trang scan chưa có lớp văn bản (OCR) của file hsk-course-4a.pdf, cần bổ sung từ ảnh chụp sách.",
        "examples": []
      },
      {
        "title": "Phó từ tần suất “再次” (频率副词“再次”)",
        "structure": "[Trang 110–119 trong PDF gốc là ảnh scan chưa có lớp chữ]",
        "explanation": "Mục ngữ pháp số 4 của Bài 10 (có trong Mục lục giáo trình). Trang giải thích và ví dụ gốc nằm trong phần trang scan chưa có lớp văn bản (OCR) của file hsk-course-4a.pdf, cần bổ sung từ ảnh chụp sách.",
        "examples": []
      }
    ]
  }
};
