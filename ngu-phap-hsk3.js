// Dữ liệu ngữ pháp Giáo trình New HSK Course 3 (18 bài · 63 điểm ngữ pháp)
// Dùng cho mục Lộ trình HSK 3 -> Phần 2: Ngữ pháp

const HSK3_GRAMMAR = {
  "1": {
    "bai": 1,
    "zhTitle": "我们去机场接你们",
    "viTitle": "Chúng tôi ra sân bay đón các bạn",
    "points": [
      {
        "title": "Cụm từ cố định “看上去 / 看起来” (固定短语“看上去/看起来”)",
        "structure": "Chủ ngữ + 看上去 / 看起来 + Cụm tính từ / Cụm động từ",
        "explanation": "Dùng để miêu tả vẻ bề ngoài, diện mạo hoặc trạng thái của người hoặc sự vật dựa trên quan sát trực quan (“trông có vẻ / nhìn có vẻ”).",
        "examples": [
          {
            "zh": "他们看上去有点儿像。",
            "py": "Tāmen kànshàngqù yǒudiǎnr xiàng.",
            "vi": "Họ trông có vẻ hơi giống nhau."
          },
          {
            "zh": "这些菜看起来都很好吃。",
            "py": "Zhèxiē cài kànqǐlái dōu hěn hǎochī.",
            "vi": "Mấy món ăn này nhìn đều có vẻ rất ngon."
          },
          {
            "zh": "那个新来的老师看上去很年轻。",
            "py": "Nàge xīn lái de lǎoshī kànshàngqù hěn niánqīng.",
            "vi": "Cô giáo mới đến kia trông rất trẻ."
          }
        ]
      },
      {
        "title": "Cách dùng phi nghi vấn của đại từ nghi vấn (1) — Phiếm chỉ (疑问代词的非疑问用法(1))",
        "structure": "Đại từ nghi vấn (哪儿, 什么, 谁, 哪...) dùng trong câu trần thuật",
        "explanation": "Các đại từ nghi vấn như “哪儿, 什么, 谁, 哪” khi dùng trong câu trần thuật dùng để chỉ địa điểm, sự vật hoặc người không xác định rõ hoặc không cần chỉ đích danh (“đâu đó / thứ gì đó / ai đó / hôm nào đó”).",
        "examples": [
          {
            "zh": "我好像在哪儿看到过这个箱子。",
            "py": "Wǒ hǎoxiàng zài nǎr kàndàoguo zhège xiāngzi.",
            "vi": "Hình như tôi từng nhìn thấy cái vali này ở đâu đó rồi."
          },
          {
            "zh": "你吃点儿什么再走吧。",
            "py": "Nǐ chī diǎnr shénme zài zǒu ba.",
            "vi": "Cậu ăn chút gì đó rồi hãy đi."
          },
          {
            "zh": "我们哪天一起去踢足球吧。",
            "py": "Wǒmen nǎ tiān yìqǐ qù tī zúqiú ba.",
            "vi": "Hôm nào đó chúng mình cùng đi đá bóng nhé."
          }
        ]
      },
      {
        "title": "Định ngữ nhiều tầng (多项定语)",
        "structure": "Thời gian/Địa điểm + Động tác/Trạng thái + Đặc điểm/Tính chất + Trung tâm ngữ",
        "explanation": "Trước một danh từ trung tâm có thể có nhiều định ngữ cùng lúc, sắp xếp theo trật tự: Thời gian/Nơi chốn → Hành động/Trạng thái → Đặc điểm. Cụm số lượng hoặc chỉ thị lượng từ có vị trí khá linh hoạt, có thể đứng trước hoặc sau định ngữ chỉ hành động/trạng thái.",
        "examples": [
          {
            "zh": "李文是那个穿着黑衣服的短头发的年轻人吗？",
            "py": "Lǐ Wén shì nàge chuānzhe hēi yīfu de duǎn tóufa de niánqīngrén ma?",
            "vi": "Lý Văn là chàng trai trẻ tóc ngắn mặc áo đen kia phải không?"
          },
          {
            "zh": "昨天和家月一起看电影的两个人是我的朋友。",
            "py": "Zuótiān hé Jiāyuè yìqǐ kàn diànyǐng de liǎng gè rén shì wǒ de péngyou.",
            "vi": "Hai người hôm qua đi xem phim cùng Gia Nguyệt là bạn của tôi."
          },
          {
            "zh": "我那件新买的白色的衣服在哪儿？",
            "py": "Wǒ nà jiàn xīn mǎi de báisè de yīfu zài nǎr?",
            "vi": "Chiếc áo màu trắng mới mua kia của tôi ở đâu rồi?"
          }
        ]
      }
    ]
  },
  "2": {
    "bai": 2,
    "zhTitle": "你们想吃什么就点什么",
    "viTitle": "Các em muốn ăn gì cứ gọi món đó",
    "points": [
      {
        "title": "Câu phức đẳng lập “又……又……” (并列复句“又……又……”)",
        "structure": "又 + Tính từ 1 + 又 + Tính từ 2",
        "explanation": "Kết hợp với tính từ để biểu thị người hoặc sự vật đồng thời có hai đặc điểm, trạng thái song song cùng tồn tại (“vừa… vừa…”).",
        "examples": [
          {
            "zh": "我现在还真是又饿又渴。",
            "py": "Wǒ xiànzài hái zhēn shì yòu è yòu kě.",
            "vi": "Bây giờ tôi đúng là vừa đói vừa khát."
          },
          {
            "zh": "那个女孩儿又高又漂亮。",
            "py": "Nàge nǚháir yòu gāo yòu piàoliang.",
            "vi": "Cô gái kia vừa cao vừa xinh đẹp."
          },
          {
            "zh": "这个饭馆的菜又便宜又好吃。",
            "py": "Zhège fànguǎn de cài yòu piányi yòu hǎochī.",
            "vi": "Món ăn ở quán này vừa rẻ vừa ngon."
          }
        ]
      },
      {
        "title": "Cách dùng phi nghi vấn của đại từ nghi vấn (2) — Nhậm chỉ với “都” (疑问代词的非疑问用法(2))",
        "structure": "Đại từ nghi vấn (哪, 哪儿, 什么, 谁, 怎么...) + ... + 都 + Vị ngữ",
        "explanation": "Dùng đại từ nghi vấn kết hợp với phó từ “都” để biểu thị ý bao quát toàn bộ (“bất kỳ ai / cái gì / ở đâu / thế nào cũng đều…”).",
        "examples": [
          {
            "zh": "哪个菜都好吃。",
            "py": "Nǎge cài dōu hǎochī.",
            "vi": "Món nào cũng ngon."
          },
          {
            "zh": "这次旅游，我去哪儿都可以。",
            "py": "Zhè cì lǚyóu, wǒ qù nǎr dōu kěyǐ.",
            "vi": "Chuyến du lịch lần này tôi đi đâu cũng được."
          },
          {
            "zh": "我下午有时间，你想什么时候来都没问题。",
            "py": "Wǒ xiàwǔ yǒu shíjiān, nǐ xiǎng shénme shíhou lái dōu méi wèntí.",
            "vi": "Buổi chiều tôi rảnh, bạn muốn đến lúc nào cũng không vấn đề gì."
          }
        ]
      },
      {
        "title": "Cách dùng phi nghi vấn của đại từ nghi vấn (3) — Hô ứng với “就” (疑问代词的非疑问用法(3))",
        "structure": "Đại từ nghi vấn (1) + ... + (Chủ ngữ 2) + 就 + ... + Đại từ nghi vấn (1)",
        "explanation": "Dùng hai đại từ nghi vấn giống nhau hô ứng trước – sau để chỉ cùng một đối tượng, sự việc, thời gian hay địa điểm bất kỳ (“...gì thì ...đó / ...đâu thì ...đó”). Nếu hai vế khác chủ ngữ, chủ ngữ thứ hai đặt trước “就”.",
        "examples": [
          {
            "zh": "你们想吃什么就点什么。",
            "py": "Nǐmen xiǎng chī shénme jiù diǎn shénme.",
            "vi": "Các em muốn ăn gì thì gọi món đó."
          },
          {
            "zh": "你觉得哪个好看就买哪个。",
            "py": "Nǐ juéde nǎge hǎokàn jiù mǎi nǎge.",
            "vi": "Cậu thấy cái nào đẹp thì mua cái đó."
          },
          {
            "zh": "你想去哪儿，我们就去哪儿。",
            "py": "Nǐ xiǎng qù nǎr, wǒmen jiù qù nǎr.",
            "vi": "Em muốn đi đâu, chúng ta sẽ đi đến đó."
          }
        ]
      }
    ]
  },
  "3": {
    "bai": 3,
    "zhTitle": "这个小区挺好的",
    "viTitle": "Khu dân cư này khá tốt",
    "points": [
      {
        "title": "Phó từ mức độ “挺” (程度副词“挺”)",
        "structure": "挺 + Tính từ / Động từ tâm lý + 的",
        "explanation": "Đặt trước tính từ hoặc động từ tâm lý để biểu thị mức độ khá cao (“khá là / rất”), dùng phổ biến trong khẩu ngữ, thường có “的” đi kèm ở cuối.",
        "examples": [
          {
            "zh": "这个小区环境挺好的。",
            "py": "Zhège xiǎoqū huánjìng tǐng hǎo de.",
            "vi": "Môi trường khu dân cư này khá tốt."
          },
          {
            "zh": "这家饭馆的菜挺好吃的。",
            "py": "Zhè jiā fànguǎn de cài tǐng hǎochī de.",
            "vi": "Món ăn của nhà hàng này khá ngon."
          },
          {
            "zh": "买这个吧，我挺喜欢这个颜色的。",
            "py": "Mǎi zhège ba, wǒ tǐng xǐhuan zhège yánsè de.",
            "vi": "Mua cái này đi, tôi khá thích màu này."
          }
        ]
      },
      {
        "title": "Bổ ngữ trình độ (1) — “坏了” (程度补语(1))",
        "structure": "Tính từ + 坏了",
        "explanation": "Đặt sau tính từ để biểu thị mức độ cực kỳ cao với ngữ khí phóng đại, thường dùng cho các tình huống mang sắc thái tiêu cực (“mệt chết đi được / đói lả / bận tối mắt tối mũi”).",
        "examples": [
          {
            "zh": "我这几天忙坏了。",
            "py": "Wǒ zhè jǐ tiān máng huài le.",
            "vi": "Mấy hôm nay tôi bận tối mắt tối mũi."
          },
          {
            "zh": "我渴坏了，哪里能买水？",
            "py": "Wǒ kě huài le, nǎlǐ néng mǎi shuǐ?",
            "vi": "Tôi khát khô cả cổ rồi, đâu có bán nước thế?"
          },
          {
            "zh": "这几天非常忙，大家都累坏了。",
            "py": "Zhè jǐ tiān fēicháng máng, dàjiā dōu lèi huài le.",
            "vi": "Mấy hôm nay bận quá, mọi người đều mệt rã rời."
          }
        ]
      },
      {
        "title": "So sánh “就” và “才” (“就”和“才”)",
        "structure": "Thời gian/Số lượng + 就 / 才 + Động từ",
        "explanation": "Đều là phó từ đứng trước động từ làm trạng ngữ: “就” biểu thị người nói cho rằng hành động xảy ra sớm, nhanh, thuận lợi (cuối câu thường có “了”); “才” biểu thị người nói cho rằng hành động xảy ra muộn, chậm, không thuận lợi (cuối câu thường không dùng “了”).",
        "examples": [
          {
            "zh": "中国银行很近，走路几分钟就能到。",
            "py": "Zhōngguó Yínháng hěn jìn, zǒulù jǐ fēnzhōng jiù néng dào.",
            "vi": "Ngân hàng Trung Quốc rất gần, đi bộ vài phút là tới ngay."
          },
          {
            "zh": "我下午要去医院，很晚才能回来。",
            "py": "Wǒ xiàwǔ yào qù yīyuàn, hěn wǎn cái néng huílái.",
            "vi": "Buổi chiều anh phải đến bệnh viện, rất muộn mới về được."
          },
          {
            "zh": "我早上五点就起床了。",
            "py": "Wǒ zǎoshang wǔ diǎn jiù qǐchuáng le.",
            "vi": "5 giờ sáng tôi đã thức dậy rồi."
          },
          {
            "zh": "坐火车去北京，五个小时才能到。",
            "py": "Zuò huǒchē qù Běijīng, wǔ gè xiǎoshí cái néng dào.",
            "vi": "Đi tàu hỏa tới Bắc Kinh phải mất 5 tiếng mới đến nơi."
          }
        ]
      }
    ]
  },
  "4": {
    "bai": 4,
    "zhTitle": "这家宾馆跟别的都不一样",
    "viTitle": "Khách sạn này không giống các nơi khác",
    "points": [
      {
        "title": "Cấu trúc cố định “一……也/都+不/没……” (固定格式“一……也/都+不/没……”)",
        "structure": "一 + Lượng từ + (Danh từ) + 也/都 + 不/没 + V  |  一点儿 + 也/都 + 不/没 + Adj / V",
        "explanation": "Biểu thị sự phủ định hoàn toàn (“một chút cũng không / một cái cũng không”). Khi vị ngữ là tính từ, dùng “一点儿也/都+不/没+Tính từ”.",
        "examples": [
          {
            "zh": "她一件衣服都不想买。",
            "py": "Tā yí jiàn yīfu dōu bù xiǎng mǎi.",
            "vi": "Cô ấy một bộ quần áo cũng không muốn mua."
          },
          {
            "zh": "我一个中国电影也没看过。",
            "py": "Wǒ yí gè Zhōngguó diànyǐng yě méi kànguo.",
            "vi": "Tôi chưa từng xem một bộ phim Trung Quốc nào."
          },
          {
            "zh": "我一点儿东西也不想吃。",
            "py": "Wǒ yìdiǎnr dōngxi yě bù xiǎng chī.",
            "vi": "Tôi không muốn ăn chút đồ nào cả."
          },
          {
            "zh": "草原一点儿也不冷。",
            "py": "Cǎoyuán yìdiǎnr yě bù lěng.",
            "vi": "Thảo nguyên chẳng lạnh chút nào."
          }
        ]
      },
      {
        "title": "Câu so sánh (9) — So sánh ngang bằng “A跟B一样” (比较句(9))",
        "structure": "A + 跟 + B + (不)一样 + (Tính từ)",
        "explanation": "Biểu thị A và B giống nhau (hoặc không giống nhau) sau khi so sánh. Phía sau “一样” có thể thêm tính từ để chỉ rõ phương diện so sánh. Phủ định thêm “不” trước “一样”.",
        "examples": [
          {
            "zh": "这家宾馆跟别的都不一样。",
            "py": "Zhè jiā bīnguǎn gēn biéde dōu bù yíyàng.",
            "vi": "Khách sạn này không giống với bất kỳ khách sạn nào khác."
          },
          {
            "zh": "他买的新手机跟我的一样。",
            "py": "Tā mǎi de xīn shǒujī gēn wǒ de yíyàng.",
            "vi": "Chiếc điện thoại mới anh ấy mua giống hệt của tôi."
          },
          {
            "zh": "这个房间跟那个房间一样大。",
            "py": "Zhège fángjiān gēn nàge fángjiān yíyàng dà.",
            "vi": "Căn phòng này rộng bằng căn phòng kia."
          }
        ]
      },
      {
        "title": "Cấu trúc cố định “除了……(以外)，……都/还/也……” (固定格式“除了……(以外)，……都/还/也……”)",
        "structure": "Loại trừ: 除了 A (以外)，……都……  |  Bổ sung: 除了 A (以外)，……还/也……",
        "explanation": "Với “都”: loại trừ A ra khỏi phạm vi chung, tất cả đối tượng còn lại đều giống nhau (“ngoài A ra thì đều…”). Với “还/也”: ngoài A ra còn bao gồm thêm đối tượng khác (“ngoài A ra còn/cũng…”). “以外” có thể lược bỏ.",
        "examples": [
          {
            "zh": "除了我以外，大家都在玩手机。",
            "py": "Chúle wǒ yǐwài, dàjiā dōu zài wán shǒujī.",
            "vi": "Ngoài tôi ra, mọi người đều đang nghịch điện thoại."
          },
          {
            "zh": "除了这个汉字，别的汉字我都会写。",
            "py": "Chúle zhège Hànzì, biéde Hànzì wǒ dōu huì xiě.",
            "vi": "Trừ chữ Hán này ra, các chữ Hán khác tôi đều biết viết."
          },
          {
            "zh": "除了这个行李箱以外，还有别的东西吗？",
            "py": "Chúle zhège xínglixiāng yǐwài, hái yǒu biéde dōngxi ma?",
            "vi": "Ngoài chiếc vali này ra còn có đồ gì khác không?"
          },
          {
            "zh": "除了唱歌以外，他也喜欢跳舞。",
            "py": "Chúle chàng gē yǐwài, tā yě xǐhuan tiàowǔ.",
            "vi": "Ngoài ca hát ra, anh ấy còn thích khiêu vũ nữa."
          }
        ]
      }
    ]
  },
  "5": {
    "bai": 5,
    "zhTitle": "这样的照片才好看",
    "viTitle": "Ảnh như thế này mới đẹp",
    "points": [
      {
        "title": "Bổ ngữ trình độ (2) — “得很” (程度补语(2))",
        "structure": "Tính từ + 得很",
        "explanation": "Đặt sau tính từ để biểu thị mức độ rất cao (“rất… / …lắm”), thường dùng trong khẩu ngữ.",
        "examples": [
          {
            "zh": "现在天气好得很。",
            "py": "Xiànzài tiānqì hǎo de hěn.",
            "vi": "Bây giờ thời tiết đẹp lắm."
          },
          {
            "zh": "房间里面热得很。",
            "py": "Fángjiān lǐmiàn rè de hěn.",
            "vi": "Trong phòng nóng kinh khủng."
          },
          {
            "zh": "我觉得爬山累得很。",
            "py": "Wǒ juéde pá shān lèi de hěn.",
            "vi": "Tôi thấy leo núi mệt lắm."
          }
        ]
      },
      {
        "title": "Lượng từ lặp lại (量词重叠)",
        "structure": "Lượng từ + Lượng từ (AA) + 都 + Vị ngữ",
        "explanation": "Nhiều lượng từ có thể lặp lại để nhấn mạnh “mỗi một / từng cái một” trong một phạm vi đều có chung đặc điểm nào đó, phía sau thường đi với “都”.",
        "examples": [
          {
            "zh": "这些照片张张都非常好看。",
            "py": "Zhèxiē zhàopiàn zhāngzhāng dōu fēicháng hǎokàn.",
            "vi": "Những bức ảnh này tấm nào cũng cực kỳ đẹp. (= 每张照片...)"
          },
          {
            "zh": "这些苹果个个都很大。",
            "py": "Zhèxiē píngguo gègè dōu hěn dà.",
            "vi": "Mấy quả táo này quả nào cũng rất to. (= 每个苹果...)"
          },
          {
            "zh": "我想出去拍照，但是天天下雨。",
            "py": "Wǒ xiǎng chūqù pāizhào, dànshì tiāntiān xià yǔ.",
            "vi": "Tôi muốn ra ngoài chụp ảnh nhưng ngày nào trời cũng mưa."
          }
        ]
      },
      {
        "title": "Câu tồn hiện (3) — Xuất hiện hoặc biến mất (存现句(3))",
        "structure": "Từ ngữ chỉ nơi chốn + Động từ + Bổ ngữ xu hướng/kết quả + (了) + Cụm số lượng + Người/Vật",
        "explanation": "Dùng để miêu tả sự xuất hiện hoặc biến mất của người hay sự vật tại một địa điểm nào đó.",
        "examples": [
          {
            "zh": "后边走过去两个人。",
            "py": "Hòubian zǒuguòqù liǎng gè rén.",
            "vi": "Phía sau có hai người đi ngang qua."
          },
          {
            "zh": "前面开过来很多车。",
            "py": "Qiánmiàn kāiguòlái hěn duō chē.",
            "vi": "Phía trước có rất nhiều xe chạy tới."
          },
          {
            "zh": "楼上下来了几个人。",
            "py": "Lóu shang xiàláile jǐ gè rén.",
            "vi": "Từ trên lầu có mấy người đi xuống."
          }
        ]
      },
      {
        "title": "Câu phức tỉnh lược “……了……就……” (紧缩复句“……了……就……”)",
        "structure": "Động từ 1 + 了 + (Tân ngữ 1) + 就 + Động từ 2 + ... (+ 了)",
        "explanation": "Biểu thị hai hành động diễn ra nối tiếp ngay sau nhau (“làm xong A rồi liền làm B”). Nếu hành động 2 cũng đã hoàn thành trong quá khứ thì thêm “了” ở cuối câu.",
        "examples": [
          {
            "zh": "你听完了音乐会就来我家吃饭。",
            "py": "Nǐ tīngwánle yīnyuèhuì jiù lái wǒ jiā chī fàn.",
            "vi": "Em nghe xong buổi hòa nhạc thì qua nhà chị ăn cơm nhé."
          },
          {
            "zh": "我吃了早饭就去学校了。",
            "py": "Wǒ chīle zǎofàn jiù qù xuéxiào le.",
            "vi": "Tôi ăn sáng xong là đến trường ngay."
          },
          {
            "zh": "昨天我们下了课就回家了。",
            "py": "Zuótiān wǒmen xiàle kè jiù huí jiā le.",
            "vi": "Hôm qua tan học xong chúng tôi liền về nhà."
          }
        ]
      }
    ]
  },
  "6": {
    "bai": 6,
    "zhTitle": "高铁上还可以点外卖",
    "viTitle": "Trên tàu cao tốc còn có thể gọi đồ ăn giao tận nơi",
    "points": [
      {
        "title": "Cấu trúc cố định “该……了” (固定格式“该……了”)",
        "structure": "(Chủ ngữ) + 该 + Động từ / Cụm động từ + 了",
        "explanation": "Biểu thị đã đến lúc cần phải làm việc gì đó (“đến lúc phải… rồi / nên… rồi”), hay dùng trong khẩu ngữ.",
        "examples": [
          {
            "zh": "咱们该买去上海的票了。",
            "py": "Zánmen gāi mǎi qù Shànghǎi de piào le.",
            "vi": "Chúng mình nên mua vé đi Thượng Hải thôi."
          },
          {
            "zh": "八点了，该上课了。",
            "py": "Bā diǎn le, gāi shàngkè le.",
            "vi": "8 giờ rồi, đến giờ vào học rồi."
          },
          {
            "zh": "已经很晚了，我该睡觉了。",
            "py": "Yǐjīng hěn wǎn le, wǒ gāi shuì jiào le.",
            "vi": "Đã muộn lắm rồi, tôi phải đi ngủ thôi."
          }
        ]
      },
      {
        "title": "Câu phức giả thiết “如果……，就……” (假设复句“如果……，就……”)",
        "structure": "如果 + Giả thiết，(Chủ ngữ 2) + 就 + Kết quả",
        "explanation": "Vế sau “如果” nêu điều kiện giả thiết, vế sau “就” nêu kết quả tương ứng (“nếu… thì…”). Lưu ý: chủ ngữ của vế 2 phải đặt trước “就”.",
        "examples": [
          {
            "zh": "如果没走错，二十分钟以前就到了。",
            "py": "Rúguǒ méi zǒucuò, èrshí fēnzhōng yǐqián jiù dào le.",
            "vi": "Nếu không đi nhầm đường thì 20 phút trước đã tới nơi rồi."
          },
          {
            "zh": "如果你需要帮忙，就给我打电话。",
            "py": "Rúguǒ nǐ xūyào bāngmáng, jiù gěi wǒ dǎ diànhuà.",
            "vi": "Nếu bạn cần giúp đỡ thì cứ gọi điện cho tôi."
          },
          {
            "zh": "如果有时间，我就去上海玩几天。",
            "py": "Rúguǒ yǒu shíjiān, wǒ jiù qù Shànghǎi wán jǐ tiān.",
            "vi": "Nếu có thời gian thì tôi sẽ đi Thượng Hải chơi mấy ngày."
          }
        ]
      },
      {
        "title": "Cụm từ cố định “越来越” (固定短语“越来越”)",
        "structure": "Chủ ngữ + 越来越 + Tính từ / Động từ tâm lý + (了)",
        "explanation": "Biểu thị sự biến đổi về mức độ tăng dần theo thời gian (“càng ngày càng…”). Lưu ý: Không thêm phó từ mức độ (很, 非常...) trước tính từ/động từ tâm lý.",
        "examples": [
          {
            "zh": "前面的人越来越多。",
            "py": "Qiánmiàn de rén yuèláiyuè duō.",
            "vi": "Người phía trước càng lúc càng đông."
          },
          {
            "zh": "我越来越喜欢这里的生活了。",
            "py": "Wǒ yuèláiyuè xǐhuan zhèlǐ de shēnghuó le.",
            "vi": "Tôi càng ngày càng thích cuộc sống ở đây."
          },
          {
            "zh": "她越来越高，也越来越漂亮了。",
            "py": "Tā yuèláiyuè gāo, yě yuèláiyuè piàoliang le.",
            "vi": "Cô bé càng ngày càng cao, cũng càng ngày càng xinh."
          }
        ]
      }
    ]
  },
  "7": {
    "bai": 7,
    "zhTitle": "那条裙子比短裤更好看",
    "viTitle": "Chiếc váy kia đẹp hơn quần đùi",
    "points": [
      {
        "title": "Câu liên động (2) — “V1 + 着 + V2” (连动句(2))",
        "structure": "Chủ ngữ + V1 + 着 + (Tân ngữ 1) + V2 + (Tân ngữ 2)",
        "explanation": "Trợ từ động thái “着” đặt sau động từ thứ nhất để biểu thị trạng thái hoặc cách thức đi kèm khi thực hiện động tác thứ hai.",
        "examples": [
          {
            "zh": "咱们可以走着去。",
            "py": "Zánmen kěyǐ zǒuzhe qù.",
            "vi": "Chúng ta có thể đi bộ đến đó."
          },
          {
            "zh": "弟弟吃着苹果写作业。",
            "py": "Dìdi chīzhe píngguo xiě zuòyè.",
            "vi": "Em trai vừa ăn táo vừa làm bài tập."
          },
          {
            "zh": "他们坐着看电视。",
            "py": "Tāmen zuòzhe kàn diànshì.",
            "vi": "Họ ngồi xem tivi."
          }
        ]
      },
      {
        "title": "Câu so sánh (10) — “A不比B+Tính từ” (比较句(10))",
        "structure": "A + 不比 + B + Tính từ / Cụm tính từ",
        "explanation": "Biểu thị A và B gần như tương đương nhau (A không hơn B là mấy), thường dùng để nhấn mạnh sự gần gũi hoặc phản bác ý kiến của người khác.",
        "examples": [
          {
            "zh": "裙子不比短裤贵多少。",
            "py": "Qúnzi bù bǐ duǎnkù guì duōshao.",
            "vi": "Váy không đắt hơn quần đùi bao nhiêu."
          },
          {
            "zh": "他的中文不比你好。",
            "py": "Tā de Zhōngwén bù bǐ nǐ hǎo.",
            "vi": "Tiếng Trung của cậu ấy không giỏi hơn cậu đâu."
          },
          {
            "zh": "他跑得不比我快多少。",
            "py": "Tā pǎo de bù bǐ wǒ kuài duōshao.",
            "vi": "Cậu ấy chạy không nhanh hơn tôi bao nhiêu."
          }
        ]
      },
      {
        "title": "Bổ ngữ trình độ (3) — “极了” (程度补语(3))",
        "structure": "Tính từ / Động từ tâm lý + 极了",
        "explanation": "Đặt sau tính từ hoặc động từ tâm lý để biểu thị tính chất, trạng thái hoặc cảm xúc đạt tới mức độ cực kỳ cao (“cực kỳ… / vô cùng…”).",
        "examples": [
          {
            "zh": "这块冰西瓜甜极了。",
            "py": "Zhè kuài bīng xīguā tián jí le.",
            "vi": "Miếng dưa hấu lạnh này ngọt cực kỳ."
          },
          {
            "zh": "今年夏天热极了。",
            "py": "Jīnnián xiàtiān rè jí le.",
            "vi": "Mùa hè năm nay nóng vô cùng."
          },
          {
            "zh": "这本书我喜欢极了。",
            "py": "Zhè běn shū wǒ xǐhuan jí le.",
            "vi": "Quyển sách này tôi thích cực kỳ."
          }
        ]
      },
      {
        "title": "Câu phức tăng tiến “不但……，而且……” (递进复句“不但……，而且……”)",
        "structure": "Cùng chủ ngữ: S + 不但……，而且……  |  Khác chủ ngữ: 不但 + S1……，而且 + S2……",
        "explanation": "Nối hai vế câu có quan hệ tăng tiến (“không những… mà còn…”). Nếu hai vế cùng chủ ngữ, “不但” đứng sau chủ ngữ 1; nếu khác chủ ngữ, “不但” đứng trước chủ ngữ 1.",
        "examples": [
          {
            "zh": "现在的电视不但便宜，而且用着非常方便。",
            "py": "Xiànzài de diànshì búdàn piányi, érqiě yòngzhe fēicháng fāngbiàn.",
            "vi": "Tivi bây giờ không những rẻ mà dùng còn rất tiện lợi."
          },
          {
            "zh": "家月不但喜欢唱歌，而且唱得很好听。",
            "py": "Jiāyuè búdàn xǐhuan chàng gē, érqiě chàng de hěn hǎotīng.",
            "vi": "Gia Nguyệt không những thích hát mà còn hát rất hay."
          },
          {
            "zh": "不但家月会说汉语，而且天中也会说汉语。",
            "py": "Búdàn Jiāyuè huì shuō Hànyǔ, érqiě Tiānzhōng yě huì shuō Hànyǔ.",
            "vi": "Không những Gia Nguyệt biết nói tiếng Hán mà Thiên Trung cũng biết nói tiếng Hán."
          }
        ]
      }
    ]
  },
  "8": {
    "bai": 8,
    "zhTitle": "今天我出院了",
    "viTitle": "Hôm nay tôi xuất viện rồi",
    "points": [
      {
        "title": "Nghĩa mở rộng của bổ ngữ xu hướng (1) — “下去” (趋向补语的引申用法(1))",
        "structure": "Động từ / Tính từ + 下去",
        "explanation": "Đặt sau động từ hoặc tính từ để biểu thị động tác hoặc trạng thái đã bắt đầu sẽ tiếp tục duy trì, kéo dài về sau (“tiếp tục… nữa”).",
        "examples": [
          {
            "zh": "我今年胖了十多斤，不能再胖下去了。",
            "py": "Wǒ jīnnián pàngle shí duō jīn, bù néng zài pàng xiàqù le.",
            "vi": "Năm nay mình tăng hơn chục cân rồi, không thể tiếp tục béo thêm nữa."
          },
          {
            "zh": "她读完了第一个问题，后面的你读下去。",
            "py": "Tā dúwánle dì-yī gè wèntí, hòumiàn de nǐ dú xiàqù.",
            "vi": "Cô ấy đọc xong câu hỏi thứ nhất rồi, phần sau bạn đọc tiếp đi."
          },
          {
            "zh": "这几天太热了，如果再热下去就不能出门了。",
            "py": "Zhè jǐ tiān tài rè le, rúguǒ zài rè xiàqù jiù bù néng chūmén le.",
            "vi": "Mấy hôm nay nóng quá, nếu cứ tiếp tục nóng thế này thì không ra khỏi nhà nổi."
          }
        ]
      },
      {
        "title": "Từ ly hợp (2) — Kết hợp với bổ ngữ (离合词(2))",
        "structure": "AB → A + Bổ ngữ (kết quả / động lượng / thời lượng...) + B",
        "explanation": "Từ ly hợp thường không mang trực tiếp tân ngữ phía sau. Khi câu có bổ ngữ, bổ ngữ thường được đặt xen vào GIỮA hai thành tố của từ ly hợp.",
        "examples": [
          {
            "zh": "昨天游完泳以后，我的耳朵一直有点儿疼。",
            "py": "Zuótiān yóuwán yǒng yǐhòu, wǒ de ěrduo yìzhí yǒudiǎnr téng.",
            "vi": "Sau khi bơi xong hôm qua, tai tôi cứ hơi đau suốt."
          },
          {
            "zh": "今年夏天只下了两次雨。",
            "py": "Jīnnián xiàtiān zhǐ xiàle liǎng cì yǔ.",
            "vi": "Mùa hè năm nay chỉ mưa có hai lần."
          },
          {
            "zh": "小张下个月跟他女朋友结婚。",
            "py": "Xiǎo Zhāng xià gè yuè gēn tā nǚpéngyou jiéhūn.",
            "vi": "Tháng sau Tiểu Trương kết hôn với bạn gái cậu ấy."
          }
        ]
      },
      {
        "title": "Bổ ngữ thời lượng (2) — Động từ không kéo dài (时量补语(2))",
        "structure": "Chủ ngữ + Động từ (kết thúc tức thời) + (O) + Thời lượng + 了",
        "explanation": "Với những động từ không thể kéo dài liên tục (như 回家, 开学, 结婚, 出院, 过去...), bổ ngữ thời lượng đứng sau biểu thị khoảng thời gian đã trôi qua tính từ lúc hành động kết thúc cho đến thời điểm nói.",
        "examples": [
          {
            "zh": "我上次来医院已经过去差不多两年了。",
            "py": "Wǒ shàng cì lái yīyuàn yǐjīng guòqù chàbuduō liǎng nián le.",
            "vi": "Lần trước tôi vào viện đã trôi qua gần hai năm rồi."
          },
          {
            "zh": "她回家两个月了。",
            "py": "Tā huí jiā liǎng gè yuè le.",
            "vi": "Cô ấy về nhà đã được hai tháng rồi."
          },
          {
            "zh": "开学已经三个多星期了。",
            "py": "Kāixué yǐjīng sān gè duō xīngqī le.",
            "vi": "Khai giảng đã được hơn ba tuần rồi."
          }
        ]
      },
      {
        "title": "Cấu trúc cố định “……以前/以后/前/后” (固定格式“……以前/以后/前/后”)",
        "structure": "Thời gian / Sự kiện + 以前 / 前 (trước khi)  |  Thời gian / Sự kiện + 以后 / 后 (sau khi)",
        "explanation": "Biểu thị mốc thời gian trước hoặc sau một thời điểm, sự kiện cụ thể nào đó.",
        "examples": [
          {
            "zh": "这种药需要每天睡前吃一次。",
            "py": "Zhè zhǒng yào xūyào měi tiān shuì qián chī yí cì.",
            "vi": "Loại thuốc này cần uống mỗi ngày một lần trước khi ngủ."
          },
          {
            "zh": "我们决定下班后一起去看个电影。",
            "py": "Wǒmen juédìng xiàbān hòu yìqǐ qù kàn gè diànyǐng.",
            "vi": "Chúng tôi quyết định tan làm xong sẽ cùng đi xem phim."
          },
          {
            "zh": "考完试以后，咱们一起去旅游吧。",
            "py": "Kǎowán shì yǐhòu, zánmen yìqǐ qù lǚyóu ba.",
            "vi": "Thi xong rồi, chúng mình cùng đi du lịch nhé."
          }
        ]
      }
    ]
  },
  "9": {
    "bai": 9,
    "zhTitle": "打不好没关系",
    "viTitle": "Đánh không giỏi cũng không sao",
    "points": [
      {
        "title": "Câu phức mục đích “为了……，……” (目的复句“为了……，……”)",
        "structure": "为了 + Mục đích，(Chủ ngữ) + Hành động thực hiện",
        "explanation": "Vế đi sau “为了” nêu rõ mục đích, vế còn lại nêu hành động được thực hiện để đạt được mục đích đó (“để… / vì…”).",
        "examples": [
          {
            "zh": "听说为了准备运动会，你们几个男生每天都练球。",
            "py": "Tīngshuō wèile zhǔnbèi yùndònghuì, nǐmen jǐ gè nánshēng měi tiān dōu liàn qiú.",
            "vi": "Nghe nói để chuẩn bị cho hội thao, mấy bạn nam các cậu ngày nào cũng tập bóng."
          },
          {
            "zh": "为了考上大学，她每天努力学习。",
            "py": "Wèile kǎoshàng dàxué, tā měi tiān nǔlì xuéxí.",
            "vi": "Để thi đỗ đại học, ngày nào cô ấy cũng học tập chăm chỉ."
          },
          {
            "zh": "为了早点儿到家，我打算坐飞机回去。",
            "py": "Wèile zǎo diǎnr dào jiā, wǒ dǎsuàn zuò fēijī huíqù.",
            "vi": "Để về nhà sớm hơn chút, tôi dự định đi máy bay về."
          }
        ]
      },
      {
        "title": "Bổ ngữ khả năng (可能补语)",
        "structure": "Khẳng định: V + 得 + Bổ ngữ  |  Phủ định: V + 不 + Bổ ngữ  |  Nghi vấn: V得C + V不C / V得C吗？",
        "explanation": "Chèn “得” hoặc “不” vào giữa động từ và bổ ngữ kết quả/xu hướng để biểu thị điều kiện chủ quan hay khách quan có cho phép đạt được kết quả/xu hướng đó hay không.",
        "examples": [
          {
            "zh": "打不好没关系。",
            "py": "Dǎ bu hǎo méi guānxi.",
            "vi": "Đánh không tốt cũng không sao."
          },
          {
            "zh": "这本书你看得懂看不懂？",
            "py": "Zhè běn shū nǐ kàn de dǒng kàn bu dǒng?",
            "vi": "Quyển sách này bạn có đọc hiểu không?"
          },
          {
            "zh": "你只有一个星期的时间，学得会游泳吗？",
            "py": "Nǐ zhǐ yǒu yí gè xīngqī de shíjiān, xué de huì yóuyǒng ma?",
            "vi": "Bạn chỉ có thời gian một tuần, có học bơi được không?"
          }
        ]
      },
      {
        "title": "Cấu trúc cố định “越A越B” (固定格式“越A越B”)",
        "structure": "Chủ ngữ + 越 + A + 越 + B",
        "explanation": "A và B đều có thể là cụm động từ hoặc cụm tính từ, biểu thị mức độ của B thay đổi tương ứng theo sự biến đổi của A (“càng A càng B”).",
        "examples": [
          {
            "zh": "今天的足球比赛我越看越着急。",
            "py": "Jīntiān de zúqiú bǐsài wǒ yuè kàn yuè zháojí.",
            "vi": "Trận bóng đá hôm nay tôi càng xem càng sốt ruột."
          },
          {
            "zh": "妈妈越说，他越不高兴。",
            "py": "Māma yuè shuō, tā yuè bù gāoxìng.",
            "vi": "Mẹ càng nói thì nó càng không vui."
          },
          {
            "zh": "我想认识中国朋友，越多越好。",
            "py": "Wǒ xiǎng rènshi Zhōngguó péngyou, yuè duō yuè hǎo.",
            "vi": "Tôi muốn kết bạn với người Trung Quốc, càng nhiều càng tốt."
          }
        ]
      }
    ]
  },
  "10": {
    "bai": 10,
    "zhTitle": "你明天再把书还给我",
    "viTitle": "Ngày mai em hãy trả sách lại cho cô",
    "points": [
      {
        "title": "Câu chữ “把” (1) — Thay đổi vị trí (“把”字句(1))",
        "structure": "Chủ ngữ + (不/没/Động từ năng nguyện) + 把 + Tân ngữ + Động từ + 在/到 + Địa điểm",
        "explanation": "Biểu thị thực hiện một động tác lên người hoặc sự vật xác định làm thay đổi vị trí của đối tượng đó. Phó từ phủ định “不/没” và động từ năng nguyện phải đặt TRƯỚC “把”.",
        "examples": [
          {
            "zh": "我会把这些题都记在本子上。",
            "py": "Wǒ huì bǎ zhèxiē tí dōu jì zài běnzi shang.",
            "vi": "Mình sẽ ghi chép tất cả những bài này vào vở."
          },
          {
            "zh": "老师把作业本放到桌子上了。",
            "py": "Lǎoshī bǎ zuòyèběn fàngdào zhuōzi shang le.",
            "vi": "Cô giáo đã đặt vở bài tập lên trên bàn rồi."
          },
          {
            "zh": "你不能把名字写在这里。",
            "py": "Nǐ bù néng bǎ míngzi xiě zài zhèlǐ.",
            "vi": "Bạn không được viết tên ở đây."
          }
        ]
      },
      {
        "title": "Cấu trúc cố định “在……上/中/下” (固定格式“在……上/中/下”)",
        "structure": "在 + Danh từ + 上 (phương diện/phạm vi)  |  在 + ... + 中 (môi trường/thời gian)  |  在 + Cụm V2 âm tiết có định ngữ + 下 (điều kiện)",
        "explanation": "Giới từ “在” kết hợp với phương vị từ “上/中/下” để chỉ phương diện (“về mặt…”), bối cảnh thời gian/không gian (“trong…”), hoặc điều kiện (“dưới sự…”).",
        "examples": [
          {
            "zh": "在学习上，遇到什么问题都可以问我。",
            "py": "Zài xuéxí shang, yùdào shénme wèntí dōu kěyǐ wèn wǒ.",
            "vi": "Về mặt học tập, gặp vấn đề gì cũng có thể hỏi mình."
          },
          {
            "zh": "在比赛中，他得分最高。",
            "py": "Zài bǐsài zhōng, tā défēn zuì gāo.",
            "vi": "Trong trận đấu, cậu ấy ghi điểm cao nhất."
          },
          {
            "zh": "在她的帮助下，我的成绩提高很快。",
            "py": "Zài tā de bāngzhù xià, wǒ de chéngjì tígāo hěn kuài.",
            "vi": "Dưới sự giúp đỡ của cô ấy, thành tích của tôi tiến bộ rất nhanh."
          }
        ]
      },
      {
        "title": "Câu chữ “把” (2) — Chuyển giao quan hệ sở hữu (“把”字句(2))",
        "structure": "Chủ ngữ + 把 + Tân ngữ 1 (vật) + Động từ + 给 + Tân ngữ 2 (người)",
        "explanation": "Biểu thị thông qua một hành động làm chuyển giao quyền sở hữu hoặc đối tượng tiếp nhận của một sự vật xác định sang cho người khác.",
        "examples": [
          {
            "zh": "你明天再把书还给我。",
            "py": "Nǐ míngtiān zài bǎ shū huán gěi wǒ.",
            "vi": "Ngày mai em hãy trả sách lại cho cô."
          },
          {
            "zh": "我把礼物送给她了。",
            "py": "Wǒ bǎ lǐwù sòng gěi tā le.",
            "vi": "Tôi đã tặng món quà đó cho cô ấy rồi."
          },
          {
            "zh": "请你把这本书带给老师。",
            "py": "Qǐng nǐ bǎ zhè běn shū dài gěi lǎoshī.",
            "vi": "Nhờ bạn mang quyển sách này gửi cho thầy/cô giáo."
          }
        ]
      }
    ]
  },
  "11": {
    "bai": 11,
    "zhTitle": "看来我没办法解决这个问题",
    "viTitle": "Xem ra tôi không có cách nào giải quyết vấn đề này",
    "points": [
      {
        "title": "So sánh “还是” và “或者” (“还是”和“或者”)",
        "structure": "Câu hỏi lựa chọn: A + 还是 + B？  |  Câu trần thuật: A + 或者 + B",
        "explanation": "“还是” dùng trong câu nghi vấn để đưa ra các phương án cho đối phương chọn một; “或者” chủ yếu dùng trong câu trần thuật (không dùng trong câu hỏi lựa chọn).",
        "examples": [
          {
            "zh": "我们用会议室的电脑还是自己的笔记本电脑？",
            "py": "Wǒmen yòng huìyìshì de diànnǎo háishi zìjǐ de bǐjìběn diànnǎo?",
            "vi": "Chúng ta dùng máy tính phòng họp hay máy tính xách tay của mình?"
          },
          {
            "zh": "会议室的电脑或者自己的电脑都可以。",
            "py": "Huìyìshì de diànnǎo huòzhě zìjǐ de diànnǎo dōu kěyǐ.",
            "vi": "Máy tính phòng họp hoặc máy tính của mình đều được."
          },
          {
            "zh": "你可以坐地铁或者打车去学校。",
            "py": "Nǐ kěyǐ zuò dìtiě huòzhě dǎchē qù xuéxiào.",
            "vi": "Bạn có thể đi tàu điện ngầm hoặc bắt taxi đến trường."
          }
        ]
      },
      {
        "title": "Cụm từ cố định “看来” (固定短语“看来”)",
        "structure": "Tình huống quan sát + 看来 + Kết luận / Suy đoán",
        "explanation": "Đứng trước một kết luận để biểu thị sự phân tích, suy đoán của người nói về tình hình hiện tại sau khi quan sát hoặc suy nghĩ (“xem ra / có vẻ như”).",
        "examples": [
          {
            "zh": "看来我没办法解决这个问题。",
            "py": "Kànlái wǒ méi bànfǎ jiějué zhège wèntí.",
            "vi": "Xem ra em không có cách nào giải quyết vấn đề này rồi."
          },
          {
            "zh": "这么晚了，看来他今天不会来了。",
            "py": "Zhème wǎn le, kànlái tā jīntiān bú huì lái le.",
            "vi": "Muộn thế này rồi, xem ra hôm nay anh ấy sẽ không đến đâu."
          },
          {
            "zh": "电梯坏了，看来咱们只能走下去了。",
            "py": "Diàntī huài le, kànlái zánmen zhǐ néng zǒu xiàqù le.",
            "vi": "Thang máy hỏng rồi, xem ra chúng ta chỉ còn cách đi bộ xuống thôi."
          }
        ]
      },
      {
        "title": "Câu chữ “把” (3) — Kèm bổ ngữ kết quả (“把”字句(3))",
        "structure": "Chủ ngữ + (没/能愿动词) + 把 + Tân ngữ + Động từ + Bổ ngữ kết quả (+ 了)",
        "explanation": "Biểu thị động tác tác động lên người hoặc sự vật xác định và tạo ra một kết quả cụ thể.",
        "examples": [
          {
            "zh": "我跟您一起把这些工作做完。",
            "py": "Wǒ gēn nín yìqǐ bǎ zhèxiē gōngzuò zuòwán.",
            "vi": "Em sẽ cùng chị làm xong chỗ công việc này."
          },
          {
            "zh": "妈妈把衣服洗干净了。",
            "py": "Māma bǎ yīfu xǐ gānjìng le.",
            "vi": "Mẹ đã giặt sạch quần áo rồi."
          },
          {
            "zh": "他还没把笔记本电脑接好呢。",
            "py": "Tā hái méi bǎ bǐjìběn diànnǎo jiēhǎo ne.",
            "vi": "Anh ấy vẫn chưa kết nối xong máy tính xách tay đâu."
          }
        ]
      },
      {
        "title": "Cấu trúc cố định “对……来说” (固定格式“对……来说”)",
        "structure": "对 + Người / Nhóm người + 来说，+ Quan điểm / Cảm nhận / Nhận định",
        "explanation": "Chỉ rõ đối tượng mang quan điểm, cảm nhận hoặc chịu tác động của nhận định nêu ở vế sau (“đối với… mà nói”).",
        "examples": [
          {
            "zh": "对我来说，生活也很重要，我不愿意为工作或学习离开家人。",
            "py": "Duì wǒ láishuō, shēnghuó yě hěn zhòngyào, wǒ bú yuànyì wèi gōngzuò huò xuéxí líkāi jiārén.",
            "vi": "Đối với tôi mà nói, cuộc sống cũng rất quan trọng, tôi không muốn vì công việc hay học tập mà rời xa gia đình."
          },
          {
            "zh": "对她来说，学习汉语很有意思。",
            "py": "Duì tā láishuō, xuéxí Hànyǔ hěn yǒu yìsi.",
            "vi": "Đối với cô ấy mà nói, học tiếng Hán rất thú vị."
          },
          {
            "zh": "对孩子来说，玩也是一种学习。",
            "py": "Duì háizi láishuō, wán yě shì yì zhǒng xuéxí.",
            "vi": "Đối với trẻ con mà nói, chơi cũng là một cách học."
          }
        ]
      }
    ]
  },
  "12": {
    "bai": 12,
    "zhTitle": "这个季节天气变化很快",
    "viTitle": "Mùa này thời tiết thay đổi rất nhanh",
    "points": [
      {
        "title": "Câu phức lựa chọn “或者……，或者……” (选择复句“或者……，或者……”)",
        "structure": "或者 + Phương án 1，或者 + Phương án 2 (，或者 + Phương án 3)",
        "explanation": "Biểu thị lựa chọn một trong hai hay nhiều khả năng có thể xảy ra (“hoặc là… hoặc là…”), dùng nhiều trong khẩu ngữ.",
        "examples": [
          {
            "zh": "或者明天去，或者后天去，我给你打电话。",
            "py": "Huòzhě míngtiān qù, huòzhě hòutiān qù, wǒ gěi nǐ dǎ diànhuà.",
            "vi": "Hoặc là ngày mai đi, hoặc là ngày kia đi, cô sẽ gọi điện cho em."
          },
          {
            "zh": "我们或者今天去电影院看电影，或者明天在家看电影。",
            "py": "Wǒmen huòzhě jīntiān qù diànyǐngyuàn kàn diànyǐng, huòzhě míngtiān zài jiā kàn diànyǐng.",
            "vi": "Chúng ta hoặc là hôm nay đi rạp xem phim, hoặc là ngày mai xem phim ở nhà."
          },
          {
            "zh": "晚饭你自己选，或者吃中国菜，或者吃日本菜，或者吃泰国菜。",
            "py": "Wǎnfàn nǐ zìjǐ xuǎn, huòzhě chī Zhōngguó cài, huòzhě chī Rìběn cài, huòzhě chī Tàiguó cài.",
            "vi": "Bữa tối bạn tự chọn nhé, hoặc ăn món Trung, hoặc ăn món Nhật, hoặc ăn món Thái."
          }
        ]
      },
      {
        "title": "Nghĩa mở rộng của bổ ngữ xu hướng (2) — “起来” (趋向补语的引申用法(2))",
        "structure": "V / Adj + 起来  |  Có tân ngữ: V + 起 + Tân ngữ + 来",
        "explanation": "Đặt sau động từ hoặc tính từ để biểu thị động tác bắt đầu diễn ra hoặc sự vật chuyển sang một trạng thái mới (“bắt đầu… lên”). Nếu động từ có tân ngữ thì đặt tân ngữ vào giữa “起” và “来”.",
        "examples": [
          {
            "zh": "雨已经下起来了。",
            "py": "Yǔ yǐjīng xià qǐlái le.",
            "vi": "Trời đã bắt đầu mưa rồi."
          },
          {
            "zh": "最近天气热起来了。",
            "py": "Zuìjìn tiānqì rè qǐlái le.",
            "vi": "Gần đây trời bắt đầu nóng lên rồi."
          },
          {
            "zh": "怎么突然刮起风来了？",
            "py": "Zěnme tūrán guā qǐ fēng lái le?",
            "vi": "Sao tự nhiên gió lại nổi lên thế?"
          }
        ]
      },
      {
        "title": "Phó từ phạm vi “就” (范围副词“就”)",
        "structure": "(1) 就 + V + Cụm số lượng (nhấn mạnh ít/ngắn)  |  (2) 就 + Danh từ/Chủ ngữ (nhấn mạnh ngoại lệ)",
        "explanation": "(1) Đứng trước động từ có cụm số lượng để nhấn mạnh số lượng ít, mức độ nhẹ hoặc thời gian ngắn (“chỉ có…”). (2) Đứng trước danh từ hoặc chủ ngữ để nhấn mạnh trường hợp ngoại lệ (“chỉ mỗi / đúng duy nhất…”).",
        "examples": [
          {
            "zh": "北京常常下雪，但听说今年就下了一次。",
            "py": "Běijīng chángcháng xià xuě, dàn tīngshuō jīnnián jiù xiàle yí cì.",
            "vi": "Bắc Kinh thường có tuyết rơi, nhưng nghe nói năm nay chỉ rơi đúng một lần."
          },
          {
            "zh": "他昨天就看了十分钟书。",
            "py": "Tā zuótiān jiù kànle shí fēnzhōng shū.",
            "vi": "Hôm qua cậu ấy chỉ đọc sách có mười phút."
          },
          {
            "zh": "我每天书包里都放着雨伞，就今天没带。",
            "py": "Wǒ měi tiān shūbāo li dōu fàngzhe yǔsǎn, jiù jīntiān méi dài.",
            "vi": "Ngày nào trong cặp tôi cũng để ô, chỉ riêng hôm nay là không mang."
          }
        ]
      },
      {
        "title": "Nghĩa mở rộng của bổ ngữ xu hướng (3) — “下来” (趋向补语的引申用法(3))",
        "structure": "Thời gian/Quá trình + Động từ + 下来",
        "explanation": "Đặt sau động từ để biểu thị đã hoàn thành, trải qua trọn vẹn một quá trình tốn thời gian, công sức hoặc vượt qua khó khăn nhất định.",
        "examples": [
          {
            "zh": "这一年多住下来，我还是更喜欢北京的四季。",
            "py": "Zhè yì nián duō zhù xiàlái, wǒ háishi gèng xǐhuan Běijīng de sìjì.",
            "vi": "Sống hơn một năm nay rồi, tôi vẫn thích bốn mùa ở Bắc Kinh hơn."
          },
          {
            "zh": "这半年练下来，他画画的水平提高了不少。",
            "py": "Zhè bàn nián liàn xiàlái, tā huà huà de shuǐpíng tígāole bù shǎo.",
            "vi": "Luyện tập suốt nửa năm nay, trình độ vẽ của cậu ấy tiến bộ không ít."
          },
          {
            "zh": "5000米的长跑比赛，没想到我跑下来了。",
            "py": "Wǔqiān mǐ de chángpǎo bǐsài, méi xiǎngdào wǒ pǎo xiàlái le.",
            "vi": "Cuộc thi chạy đường dài 5000m, không ngờ tôi đã chạy trọn vẹn đến đích."
          }
        ]
      }
    ]
  },
  "13": {
    "bai": 13,
    "zhTitle": "我的新邻居来自英国",
    "viTitle": "Hàng xóm mới của tôi đến từ nước Anh",
    "points": [
      {
        "title": "Câu phức giả thiết “……的话，就……” (假设复句“……的话，就……”)",
        "structure": "(如果) + Giả thiết + 的话，(Chủ ngữ 2) + 就 + Kết quả",
        "explanation": "Vế trước nêu tình huống giả thiết kết thúc bằng “的话”, vế sau dùng “就” nêu kết quả hoặc kết luận tương ứng (“nếu… thì…”), dùng rất phổ biến trong khẩu ngữ.",
        "examples": [
          {
            "zh": "你们有时间的话，就来我家做客。",
            "py": "Nǐmen yǒu shíjiān de huà, jiù lái wǒ jiā zuòkè.",
            "vi": "Nếu các cậu có thời gian thì đến nhà chị chơi nhé."
          },
          {
            "zh": "你觉得满意的话，咱们就买。",
            "py": "Nǐ juéde mǎnyì de huà, zánmen jiù mǎi.",
            "vi": "Nếu em thấy hài lòng thì chúng mình mua."
          },
          {
            "zh": "明天天气好的话，我就去爬山。",
            "py": "Míngtiān tiānqì hǎo de huà, wǒ jiù qù pá shān.",
            "vi": "Nếu ngày mai thời tiết đẹp thì tôi sẽ đi leo núi."
          }
        ]
      },
      {
        "title": "Câu chữ “把” (4) — Kèm bổ ngữ xu hướng hoặc bổ ngữ trạng thái (“把”字句(4))",
        "structure": "Chủ ngữ + 把 + Tân ngữ + Động từ + Bổ ngữ xu hướng / Bổ ngữ trạng thái",
        "explanation": "Sau động từ trong câu chữ “把” dùng bổ ngữ xu hướng (进去, 出来...) hoặc bổ ngữ trạng thái (得...) để nhấn mạnh tác động làm thay đổi vị trí hoặc trạng thái của sự vật xác định.",
        "examples": [
          {
            "zh": "你把声音开得太大了。",
            "py": "Nǐ bǎ shēngyīn kāi de tài dà le.",
            "vi": "Em mở âm lượng to quá rồi."
          },
          {
            "zh": "他把球踢进去了吗？",
            "py": "Tā bǎ qiú tī jìnqùle ma?",
            "vi": "Cậu ấy đã đá bóng vào lưới chưa?"
          },
          {
            "zh": "你把字写得太小了，我看不清楚。",
            "py": "Nǐ bǎ zì xiě de tài xiǎo le, wǒ kàn bu qīngchu.",
            "vi": "Bạn viết chữ nhỏ quá, tôi nhìn không rõ."
          }
        ]
      },
      {
        "title": "Câu phức đẳng lập “一边……，一边……” (并列复句“一边……，一边……”)",
        "structure": "Chủ ngữ + (一)边 + V1，(一)边 + V2",
        "explanation": "Biểu thị hai hành động xảy ra đồng thời cùng một lúc (“vừa… vừa…”). Có thể rút gọn thành “边……边……”.",
        "examples": [
          {
            "zh": "咱们一边吃蛋糕，一边聊天儿吧。",
            "py": "Zánmen yìbiān chī dàngāo, yìbiān liáotiānr ba.",
            "vi": "Chúng ta vừa ăn bánh kem vừa trò chuyện nhé."
          },
          {
            "zh": "她喜欢一边跑步，一边听音乐。",
            "py": "Tā xǐhuan yìbiān pǎobù, yìbiān tīng yīnyuè.",
            "vi": "Cô ấy thích vừa chạy bộ vừa nghe nhạc."
          },
          {
            "zh": "你不应该边开车边打电话。",
            "py": "Nǐ bù yīnggāi biān kāichē biān dǎ diànhuà.",
            "vi": "Bạn không nên vừa lái xe vừa gọi điện thoại."
          }
        ]
      }
    ]
  },
  "14": {
    "bai": 14,
    "zhTitle": "这本书被别人借走了",
    "viTitle": "Quyển sách này bị người khác mượn mất rồi",
    "points": [
      {
        "title": "Câu bị động (1) — Câu chữ “被” (被动句(1))",
        "structure": "Chủ ngữ (chịu tác động) + (Phó từ / ĐT năng nguyện) + 被 + (Tân ngữ gây tác động) + Động từ + Thành phần khác",
        "explanation": "Biểu thị ý nghĩa bị động, nhấn mạnh chủ ngữ chịu ảnh hưởng của một hành động (thường mang sắc thái bị động, bất đắc dĩ hoặc không mong muốn). Phó từ và động từ năng nguyện đứng trước “被”; tân ngữ sau “被” có thể lược bỏ.",
        "examples": [
          {
            "zh": "这本书被别人借走了。",
            "py": "Zhè běn shū bèi biérén jièzǒu le.",
            "vi": "Quyển sách này đã bị người khác mượn đi rồi."
          },
          {
            "zh": "水果可能被弟弟吃了。",
            "py": "Shuǐguǒ kěnéng bèi dìdi chī le.",
            "vi": "Hoa quả có thể đã bị em trai ăn mất rồi."
          },
          {
            "zh": "我们俩经常被叫错名字。",
            "py": "Wǒmen liǎ jīngcháng bèi jiàocuò míngzi.",
            "vi": "Hai đứa tôi thường xuyên bị gọi nhầm tên."
          }
        ]
      },
      {
        "title": "Câu phức nối tiếp “先……，再/然后……” (承接复句“先……，再/然后……”)",
        "structure": "Chủ ngữ + 先 + Hành động 1，再 / 然后 + Hành động 2",
        "explanation": "Hai vế câu biểu thị trình tự trước – sau rõ ràng của các hành động (“trước tiên…, sau đó / rồi mới…”).",
        "examples": [
          {
            "zh": "我要先去图书馆借书，然后去游泳。",
            "py": "Wǒ yào xiān qù túshūguǎn jiè shū, ránhòu qù yóuyǒng.",
            "vi": "Tôi phải ra thư viện mượn sách trước, sau đó đi bơi."
          },
          {
            "zh": "你先去买门票，再来这里找我。",
            "py": "Nǐ xiān qù mǎi ménpiào, zài lái zhèlǐ zhǎo wǒ.",
            "vi": "Cậu đi mua vé trước rồi quay lại đây tìm mình nhé."
          },
          {
            "zh": "你们先回房间休息一会儿，然后再出来吃晚饭。",
            "py": "Nǐmen xiān huí fángjiān xiūxi yíhuìr, ránhòu zài chūlái chī wǎnfàn.",
            "vi": "Các bạn về phòng nghỉ một lát trước, sau đó hãy ra ăn tối."
          }
        ]
      },
      {
        "title": "Cấu trúc cố định “×什么(啊)” (固定格式“×什么(啊)”)",
        "structure": "Động từ / Tính từ + 什么(啊)",
        "explanation": "Dùng để phủ định sự lo lắng, nghi ngờ của đối phương hoặc nhấn mạnh sự thật, mang sắc thái phản bác nhẹ hoặc trấn an, khích lệ (“lo gì chứ / vội gì chứ / căng thẳng gì chứ”).",
        "examples": [
          {
            "zh": "紧张什么啊，我们都喜欢听你唱歌，你要相信自己。",
            "py": "Jǐnzhāng shénme a, wǒmen dōu xǐhuan tīng nǐ chàng gē, nǐ yào xiāngxìn zìjǐ.",
            "vi": "Căng thẳng gì chứ, bọn mình ai cũng thích nghe cậu hát, cậu phải tin vào bản thân mình."
          },
          {
            "zh": "胖什么啊，你看起来不胖也不瘦。",
            "py": "Pàng shénme a, nǐ kànqǐlái bú pàng yě bú shòu.",
            "vi": "Béo gì đâu, cậu trông không béo cũng chẳng gầy."
          },
          {
            "zh": "急什么啊，马上就到了。",
            "py": "Jí shénme a, mǎshàng jiù dào le.",
            "vi": "Vội gì chứ, sắp tới nơi rồi."
          }
        ]
      }
    ]
  },
  "15": {
    "bai": 15,
    "zhTitle": "我是半个南京人",
    "viTitle": "Tôi coi như là nửa người Nam Kinh",
    "points": [
      {
        "title": "Giới từ “根据” (介词“根据”)",
        "structure": "根据 + Căn cứ / Lý do / Yêu cầu，+ Hành động / Kết quả",
        "explanation": "Dẫn ra căn cứ, cơ sở hoặc lý do để thực hiện một hành động hay đưa ra kết luận (“căn cứ vào / dựa theo”).",
        "examples": [
          {
            "zh": "这几年小区根据他们的需要，有了很多变化。",
            "py": "Zhè jǐ nián xiǎoqū gēnjù tāmen de xūyào, yǒule hěn duō biànhuà.",
            "vi": "Mấy năm nay khu dân cư dựa theo nhu cầu của họ nên đã có rất nhiều thay đổi."
          },
          {
            "zh": "根据要求，我们必须参加明天的会议。",
            "py": "Gēnjù yāoqiú, wǒmen bìxū cānjiā míngtiān de huìyì.",
            "vi": "Theo yêu cầu, chúng ta bắt buộc phải tham gia cuộc họp ngày mai."
          },
          {
            "zh": "老师根据每个学生的兴趣，选择了不一样的书。",
            "py": "Lǎoshī gēnjù měi gè xuéshēng de xìngqù, xuǎnzéle bù yíyàng de shū.",
            "vi": "Thầy giáo căn cứ theo sở thích của từng học sinh để chọn những cuốn sách khác nhau."
          }
        ]
      },
      {
        "title": "Lặp lại số lượng từ “Số từ + Lượng từ + Số từ + Lượng từ” (数量重叠)",
        "structure": "Số từ + Lượng từ + Số từ + Lượng từ + (地) + Động từ",
        "explanation": "Lặp lại cụm số lượng từ làm trạng ngữ để miêu tả cách thức tiến hành hành động một cách sinh động, tuần tự (“từng chút một / từng ngày một / từng đôi một”).",
        "examples": [
          {
            "zh": "我得一点儿一点儿给您讲。",
            "py": "Wǒ děi yìdiǎnr yìdiǎnr gěi nín jiǎng.",
            "vi": "Em phải kể từ từ từng chút một cho chị nghe."
          },
          {
            "zh": "学生们的汉语水平一天一天地提高了。",
            "py": "Xuéshēngmen de Hànyǔ shuǐpíng yì tiān yì tiān de tígāo le.",
            "vi": "Trình độ tiếng Hán của các học sinh đã tiến bộ từng ngày."
          },
          {
            "zh": "他们两个两个地走进去了。",
            "py": "Tāmen liǎng gè liǎng gè de zǒu jìnqù le.",
            "vi": "Họ đi vào theo từng nhóm hai người một."
          }
        ]
      },
      {
        "title": "Cụm từ cố định “在……看来” (固定短语“在……看来”)",
        "structure": "在 + Cá nhân / Tập thể + 看来，+ Quan điểm / Đánh giá",
        "explanation": "Biểu thị góc nhìn, quan điểm cá nhân hoặc của một nhóm người nào đó (“theo cách nhìn của… / dưới góc độ của…”).",
        "examples": [
          {
            "zh": "在我们中国人看来，黄河像妈妈一样，养了我们几千年。",
            "py": "Zài wǒmen Zhōngguó rén kànlái, Huánghé xiàng māma yíyàng, yǎngle wǒmen jǐ qiān nián.",
            "vi": "Theo cách nhìn của người Trung Quốc chúng ta, sông Hoàng Hà giống như người mẹ, đã nuôi dưỡng chúng ta suốt mấy nghìn năm."
          },
          {
            "zh": "在同事们看来，她工作非常认真。",
            "py": "Zài tóngshìmen kànlái, tā gōngzuò fēicháng rènzhēn.",
            "vi": "Trong mắt đồng nghiệp, cô ấy làm việc vô cùng chăm chỉ."
          },
          {
            "zh": "在我看来，每天读书是一种很好的习惯。",
            "py": "Zài wǒ kànlái, měi tiān dúshū shì yì zhǒng hěn hǎo de xíguàn.",
            "vi": "Theo tôi, đọc sách mỗi ngày là một thói quen rất tốt."
          }
        ]
      },
      {
        "title": "Cụm từ cố định “不一会儿” (固定短语“不一会儿”)",
        "structure": "不一会儿，+ Sự việc / Hành động (thường đi kèm 就)",
        "explanation": "Biểu thị khoảng thời gian rất ngắn (“chẳng mấy chốc / một lát sau”), làm trạng ngữ trong câu, dùng nhiều trong khẩu ngữ.",
        "examples": [
          {
            "zh": "难过的事情不一会儿就忘了。",
            "py": "Nánguò de shìqing bùyīhuìr jiù wàng le.",
            "vi": "Chuyện buồn chẳng mấy chốc sẽ quên đi ngay."
          },
          {
            "zh": "不一会儿，张校长就来了。",
            "py": "Bùyīhuìr, Zhāng xiàozhǎng jiù lái le.",
            "vi": "Một lát sau, hiệu trưởng Trương liền tới."
          },
          {
            "zh": "两个小时看起来长，但是不一会儿就过去了。",
            "py": "Liǎng gè xiǎoshí kànqǐlái cháng, dànshì bùyīhuìr jiù guòqù le.",
            "vi": "Hai tiếng đồng hồ trông có vẻ dài, nhưng nhoáng một cái là trôi qua ngay."
          }
        ]
      }
    ]
  },
  "16": {
    "bai": 16,
    "zhTitle": "我听说有的熊猫出国了",
    "viTitle": "Con nghe nói có gấu trúc ra nước ngoài rồi",
    "points": [
      {
        "title": "Câu phức đẳng lập “一会儿……，一会儿……” (并列复句“一会儿……，一会儿……”)",
        "structure": "Chủ ngữ + 一会儿 + V1/Adj1，一会儿 + V2/Adj2",
        "explanation": "Biểu thị hai hành động khác nhau hoặc hai trạng thái đối lập xảy ra luân phiên trong thời gian ngắn (“lúc thì… lúc thì…”).",
        "examples": [
          {
            "zh": "它一会儿在你脚边睡觉，一会儿在你身上爬。",
            "py": "Tā yíhuìr zài nǐ jiǎo biān shuì jiào, yíhuìr zài nǐ shēnshang pá.",
            "vi": "Nó lúc thì ngủ bên chân bạn, lúc thì trèo lên người bạn."
          },
          {
            "zh": "他一会儿进来，一会儿出去，忙得很。",
            "py": "Tā yíhuìr jìnlái, yíhuìr chūqù, máng de hěn.",
            "vi": "Anh ấy lúc đi vào, lúc đi ra, bận tối mắt."
          },
          {
            "zh": "最近天气变化很快，一会儿冷，一会儿热。",
            "py": "Zuìjìn tiānqì biànhuà hěn kuài, yíhuìr lěng, yíhuìr rè.",
            "vi": "Gần đây thời tiết thay đổi rất nhanh, lúc thì lạnh, lúc thì nóng."
          }
        ]
      },
      {
        "title": "Giới từ “关于” (介词“关于”)",
        "structure": "关于 + Danh từ / Cụm danh từ，+ Nội dung liên quan",
        "explanation": "Đặt trước danh từ để dẫn ra đối tượng, chủ đề được đề cập đến (“về vấn đề… / liên quan đến…”).",
        "examples": [
          {
            "zh": "关于这个问题，我得慢慢给你讲。",
            "py": "Guānyú zhège wèntí, wǒ děi mànman gěi nǐ jiǎng.",
            "vi": "Về vấn đề này, mẹ phải kể từ từ cho con nghe."
          },
          {
            "zh": "关于他的要求，我们还要开会以后再决定。",
            "py": "Guānyú tā de yāoqiú, wǒmen hái yào kāihuì yǐhòu zài juédìng.",
            "vi": "Về yêu cầu của anh ấy, chúng tôi còn phải họp xong mới quyết định."
          },
          {
            "zh": "关于比赛的时间，我明天一定告诉大家。",
            "py": "Guānyú bǐsài de shíjiān, wǒ míngtiān yídìng gàosu dàjiā.",
            "vi": "Về thời gian thi đấu, ngày mai tôi nhất định sẽ thông báo với mọi người."
          }
        ]
      },
      {
        "title": "Cụm từ cố định “一般来说” (固定短语“一般来说”)",
        "structure": "一般来说，+ Nhận định mang tính phổ biến",
        "explanation": "Thường đặt ở đầu câu, mang nghĩa “nói chung / thông thường mà nói”, diễn đạt tình huống đúng trong đa số trường hợp.",
        "examples": [
          {
            "zh": "一般来说，熊猫每天要睡很多次觉。",
            "py": "Yìbān láishuō, xióngmāo měi tiān yào shuì hěn duō cì jiào.",
            "vi": "Nói chung, gấu trúc mỗi ngày phải ngủ rất nhiều giấc."
          },
          {
            "zh": "一般来说，这种树每年开一次花。",
            "py": "Yìbān láishuō, zhè zhǒng shù měi nián kāi yí cì huā.",
            "vi": "Thông thường, loại cây này mỗi năm nở hoa một lần."
          },
          {
            "zh": "一般来说，学习外语需要多练习。",
            "py": "Yìbān láishuō, xuéxí wàiyǔ xūyào duō liànxí.",
            "vi": "Nói chung, học ngoại ngữ cần phải luyện tập nhiều."
          }
        ]
      },
      {
        "title": "Câu so sánh (11) — So sánh động tác với “多/少/早/晚” (比较句(11))",
        "structure": "A + 比 + B + 多 / 少 / 早 / 晚 + Động từ + Cụm số lượng",
        "explanation": "Trong câu chữ “比” có vị ngữ là động từ thông thường, đặt “多, 少, 早, 晚” trước động từ và cụm số lượng sau động từ để nói rõ chênh lệch về số lượng hoặc thời gian.",
        "examples": [
          {
            "zh": "冬天比夏天早关门一个小时。",
            "py": "Dōngtiān bǐ xiàtiān zǎo guānmén yí gè xiǎoshí.",
            "vi": "Mùa đông đóng cửa sớm hơn mùa hè một tiếng đồng hồ."
          },
          {
            "zh": "姐姐比弟弟多吃了三个饺子。",
            "py": "Jiějie bǐ dìdi duō chīle sān gè jiǎozi.",
            "vi": "Chị gái ăn nhiều hơn em trai ba cái sủi cảo."
          },
          {
            "zh": "我比他晚到了十分钟。",
            "py": "Wǒ bǐ tā wǎn dàole shí fēnzhōng.",
            "vi": "Tôi đến muộn hơn anh ấy mười phút."
          }
        ]
      }
    ]
  },
  "17": {
    "bai": 17,
    "zhTitle": "我要多向认真的人学习",
    "viTitle": "Mình phải học hỏi nhiều hơn từ những người chăm chỉ",
    "points": [
      {
        "title": "Giới từ “向” (介词“向”)",
        "structure": "向 + Phương hướng / Đối tượng + Động từ",
        "explanation": "Đứng trước đại từ, danh từ hoặc cụm danh từ để chỉ phương hướng của hành động (“về phía…”) hoặc đối tượng hướng tới của hành động (“học hỏi từ… / xin phép ai…”).",
        "examples": [
          {
            "zh": "别再向前走了。",
            "py": "Bié zài xiàng qián zǒu le.",
            "vi": "Đừng đi về phía trước nữa."
          },
          {
            "zh": "以后我要多向认真的人学习。",
            "py": "Yǐhòu wǒ yào duō xiàng rènzhēn de rén xuéxí.",
            "vi": "Sau này mình phải học hỏi nhiều hơn từ những người cẩn thận, chăm chỉ."
          },
          {
            "zh": "孩子一看见妈妈，就向她跑过去了。",
            "py": "Háizi yí kànjiàn māma, jiù xiàng tā pǎo guòqù le.",
            "vi": "Đứa bé vừa nhìn thấy mẹ liền chạy về phía mẹ."
          }
        ]
      },
      {
        "title": "Câu hỏi tu từ “不是……吗？” (反问句“不是……吗？”)",
        "structure": "(Chủ ngữ) + 不是 + Nội dung khẳng định + 吗？",
        "explanation": "Dùng hình thức phủ định để nhấn mạnh ý khẳng định (“chẳng phải… sao?”), thường biểu thị sự ngạc nhiên, không hiểu, bất mãn, hoặc dùng để nhắc nhở, xác nhận.",
        "examples": [
          {
            "zh": "你不是喜欢玩电脑吗？你可以去看看跟电脑有关系的书。",
            "py": "Nǐ bú shì xǐhuan wán diànnǎo ma? Nǐ kěyǐ qù kànkan gēn diànnǎo yǒu guānxi de shū.",
            "vi": "Chẳng phải cậu thích chơi máy tính sao? Cậu có thể đi xem sách liên quan đến máy tính."
          },
          {
            "zh": "你不是说今天有事吗？为什么来了？",
            "py": "Nǐ bú shì shuō jīntiān yǒu shì ma? Wèi shénme lái le?",
            "vi": "Chẳng phải bạn bảo hôm nay có việc sao? Sao lại đến thế?"
          },
          {
            "zh": "考试不是下个月吗？你怎么今天就开始复习了？",
            "py": "Kǎoshì bú shì xià gè yuè ma? Nǐ zěnme jīntiān jiù kāishǐ fùxí le?",
            "vi": "Chẳng phải tháng sau mới thi sao? Sao hôm nay bạn đã bắt đầu ôn tập rồi?"
          }
        ]
      },
      {
        "title": "Câu phức tăng tiến “……，更……” (递进复句“……，更……”)",
        "structure": "Vế 1，更 + Vế 2 (mức độ sâu hơn)",
        "explanation": "Vế thứ hai dùng “更” để đẩy mức độ ý nghĩa lên cao hơn, sâu sắc hơn so với vế thứ nhất (“…càng… hơn”).",
        "examples": [
          {
            "zh": "我还没想好学什么，更没想好去哪个国家。",
            "py": "Wǒ hái méi xiǎnghǎo xué shénme, gèng méi xiǎnghǎo qù nǎge guójiā.",
            "vi": "Mình vẫn chưa nghĩ ra học ngành gì, lại càng chưa nghĩ ra đi nước nào."
          },
          {
            "zh": "想提高中文水平要多听多看，更要多说多练。",
            "py": "Xiǎng tígāo Zhōngwén shuǐpíng yào duō tīng duō kàn, gèng yào duō shuō duō liàn.",
            "vi": "Muốn nâng cao trình độ tiếng Trung cần nghe nhiều xem nhiều, càng cần nói nhiều luyện nhiều."
          },
          {
            "zh": "来中国学习，我学会了中文，更了解了中国文化。",
            "py": "Lái Zhōngguó xuéxí, wǒ xuéhuìle Zhōngwén, gèng liǎojiěle Zhōngguó wénhuà.",
            "vi": "Sang Trung Quốc học tập, tôi đã học được tiếng Trung, lại càng hiểu thêm về văn hóa Trung Quốc."
          }
        ]
      },
      {
        "title": "Câu phức điều kiện “只有……，才……” (条件复句“只有……，才……”)",
        "structure": "只有 + Điều kiện duy nhất，(Chủ ngữ) + 才 + Kết quả",
        "explanation": "Vế sau “只有” là điều kiện DUY NHẤT, bắt buộc phải có thì mới đạt được kết quả sau “才” (“chỉ có… mới…”).",
        "examples": [
          {
            "zh": "只有想清楚自己真正喜欢什么，才能做出最合适的选择。",
            "py": "Zhǐyǒu xiǎng qīngchu zìjǐ zhēnzhèng xǐhuan shénme, cái néng zuòchū zuì héshì de xuǎnzé.",
            "vi": "Chỉ khi nghĩ rõ bản thân thật sự thích gì mới có thể đưa ra lựa chọn phù hợp nhất."
          },
          {
            "zh": "只有每天锻炼身体，才会越来越健康。",
            "py": "Zhǐyǒu měi tiān duànliàn shēntǐ, cái huì yuèláiyuè jiànkāng.",
            "vi": "Chỉ có rèn luyện thân thể mỗi ngày mới ngày càng khỏe mạnh."
          },
          {
            "zh": "只有多听、多说、多看，你的中文水平才能提高。",
            "py": "Zhǐyǒu duō tīng, duō shuō, duō kàn, nǐ de Zhōngwén shuǐpíng cái néng tígāo.",
            "vi": "Chỉ có nghe nhiều, nói nhiều, đọc nhiều thì trình độ tiếng Trung của bạn mới nâng cao được."
          }
        ]
      }
    ]
  },
  "18": {
    "bai": 18,
    "zhTitle": "我学会了包饺子",
    "viTitle": "Mình đã học được cách gói sủi cảo",
    "points": [
      {
        "title": "Cách biểu đạt số ước lượng bằng hai số liền kề (概数表达法)",
        "structure": "Hai chữ số liền kề (一两, 两三, 三四, 五六, 七八...) + Lượng từ + Danh từ",
        "explanation": "Đặt hai chữ số liên tiếp cạnh nhau để biểu thị số lượng ước chừng, không xác định chính xác (“khoảng bảy tám ngày / năm sáu học sinh”).",
        "examples": [
          {
            "zh": "春节大概放七八天假。",
            "py": "Chūnjié dàgài fàng qī bā tiān jià.",
            "vi": "Tết Nguyên Đán được nghỉ khoảng bảy tám ngày."
          },
          {
            "zh": "教室里来了五六个学生。",
            "py": "Jiàoshì li láile wǔ liù gè xuéshēng.",
            "vi": "Trong lớp có khoảng năm sáu học sinh đã đến."
          },
          {
            "zh": "这些照片是三四年前照的吧？",
            "py": "Zhèxiē zhàopiàn shì sān sì nián qián zhào de ba?",
            "vi": "Mấy bức ảnh này chụp từ khoảng ba bốn năm trước phải không?"
          }
        ]
      },
      {
        "title": "So sánh “刚才” và “刚刚” (“刚才”和“刚刚”)",
        "structure": "刚才 (danh từ thời gian): đầu câu / sau chủ ngữ / làm định ngữ  |  刚刚 (phó từ thời gian): chỉ đứng trước động từ",
        "explanation": "“刚才” là danh từ chỉ thời gian vừa qua rất ngắn (thường chỉ vài phút trước), có thể đứng đầu câu hoặc làm định ngữ (刚才的电话). “刚刚” là phó từ chỉ thời gian ngắn theo cảm nhận chủ quan (có thể vài phút, vài ngày hay vài tháng), chỉ đứng sau chủ ngữ và trước động từ.",
        "examples": [
          {
            "zh": "刚才的电话是我妈妈打来的。",
            "py": "Gāngcái de diànhuà shì wǒ māma dǎlái de.",
            "vi": "Cuộc điện thoại vừa nãy là mẹ tôi gọi đến."
          },
          {
            "zh": "我刚才看过一遍，不想再看了。",
            "py": "Wǒ gāngcái kànguo yí biàn, bù xiǎng zài kàn le.",
            "vi": "Tôi vừa mới xem qua một lượt, không muốn xem nữa."
          },
          {
            "zh": "我刚刚看视频学会了包饺子。",
            "py": "Wǒ gānggāng kàn shìpín xuéhuìle bāo jiǎozi.",
            "vi": "Cháu vừa mới xem video học được cách gói sủi cảo."
          },
          {
            "zh": "他刚刚来北京两个月。",
            "py": "Tā gānggāng lái Běijīng liǎng gè yuè.",
            "vi": "Anh ấy mới đến Bắc Kinh được hai tháng."
          }
        ]
      },
      {
        "title": "Câu phức điều kiện “只要……，就……” (条件复句“只要……，就……”)",
        "structure": "只要 + Điều kiện đủ，(Chủ ngữ 2) + 就 + Kết quả",
        "explanation": "Vế sau “只要” nêu điều kiện ĐỦ để dẫn đến kết quả sau “就” (“chỉ cần… là sẽ…”). Chủ ngữ 1 có thể đặt trước hoặc sau “只要”; nếu có hai chủ ngữ thì chủ ngữ 2 đặt trước “就”.",
        "examples": [
          {
            "zh": "我只要几天不跟他视频，就很想他。",
            "py": "Wǒ zhǐyào jǐ tiān bù gēn tā shìpín, jiù hěn xiǎng tā.",
            "vi": "Cô chỉ cần mấy ngày không gọi video với nó là đã thấy nhớ lắm rồi."
          },
          {
            "zh": "只要你同意，我们就这么决定了。",
            "py": "Zhǐyào nǐ tóngyì, wǒmen jiù zhème juédìng le.",
            "vi": "Chỉ cần bạn đồng ý, chúng ta sẽ quyết định như vậy."
          },
          {
            "zh": "只要你坚持每天早睡，身体就一定会好起来。",
            "py": "Zhǐyào nǐ jiānchí měi tiān zǎo shuì, shēntǐ jiù yídìng huì hǎo qǐlái.",
            "vi": "Chỉ cần bạn kiên trì đi ngủ sớm mỗi ngày, sức khỏe nhất định sẽ tốt lên."
          }
        ]
      },
      {
        "title": "Cấu trúc cố định “从……起” (固定格式“从……起”)",
        "structure": "从 + Mốc thời gian / Sự kiện + 起，+ Hành động / Trạng thái",
        "explanation": "Đồng nghĩa với “从……开始” (“kể từ… trở đi”), thường đứng ở đầu câu làm trạng ngữ chỉ mốc thời gian bắt đầu.",
        "examples": [
          {
            "zh": "他从那时起就努力学习。",
            "py": "Tā cóng nàshí qǐ jiù nǔlì xuéxí.",
            "vi": "Kể từ lúc đó anh ấy đã học tập rất chăm chỉ."
          },
          {
            "zh": "从那天起，我们就变成了好朋友。",
            "py": "Cóng nà tiān qǐ, wǒmen jiù biànchéngle hǎo péngyou.",
            "vi": "Kể từ ngày hôm đó, chúng tôi đã trở thành bạn tốt của nhau."
          },
          {
            "zh": "从那次旅游起，我对中国文化更有兴趣了。",
            "py": "Cóng nà cì lǚyóu qǐ, wǒ duì Zhōngguó wénhuà gèng yǒu xìngqù le.",
            "vi": "Kể từ chuyến du lịch lần đó, tôi càng có hứng thú hơn với văn hóa Trung Quốc."
          }
        ]
      }
    ]
  }
};
