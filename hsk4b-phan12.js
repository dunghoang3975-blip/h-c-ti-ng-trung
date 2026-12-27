/*
 * KHUNG DỮ LIỆU PHẦN 1 & PHẦN 2 — HSK 4B (Bài 11 đến Bài 20)
 * Gộp cả Bài đọc (baidoc) và Luyện tập (luyentap) của Phần 1, Phần 2 vào 1 file duy nhất.
 * Phần 3 dùng dữ liệu hiện có trong bai-doc-hsk4b.js và luyentap-hsk4b-*.js (giữ nguyên).
 *
 * MẪU ĐIỀN DỮ LIỆU CHO MỖI BÀI ("11" .. "20"):
 *   "11": {
 *     baidoc: {
 *       phan1: [
 *         {
 *           id: 1,
 *           title: "Phần 1 · Đoạn 1",
 *           type: "dialogue", // hoặc "narrative"
 *           zhBlock: "A：你好！\nB：你好！",
 *           pyBlock: "A: Nǐ hǎo!\nB: Nǐ hǎo!",
 *           lines: [
 *             { speaker: "A", speakerPy: "A", zh: "你好！", py: "Nǐ hǎo!" }
 *           ]
 *         }
 *       ],
 *       phan2: []
 *     },
 *     luyentap: {
 *       phan1: {
 *         sach: "HSK4B",
 *         bai: 11,
 *         tieude: "Tiêu đề bài · Phần 1",
 *         nghe: {
 *           doan: "Đoạn nghe chữ Hán...",
 *           pinyin: "Pinyin đoạn nghe...",
 *           nghia: "Nghĩa tiếng Việt...",
 *           cauhoi: [{ cauhoi: "...", dapan: ["A", "B", "C", "D"], dung: 0, giaithich: "..." }]
 *         },
 *         nguphap: [{ cauhoi: "...", dapan: ["A", "B", "C", "D"], dung: 1, giaithich: "..." }],
 *         dochieu: {
 *           doan: "Đoạn đọc hiểu chữ Hán...",
 *           pinyin: "Pinyin đoạn đọc hiểu...",
 *           cauhoi: [{ cauhoi: "...", dapan: ["A", "B", "C", "D"], dung: 2, giaithich: "..." }]
 *         }
 *       },
 *       phan2: null
 *     }
 *   }
 *
 * Khi phan1 / phan2 để trống ([] hoặc null), web tự động hiển thị "Sắp ra mắt".
 */

const HSK4B_BAI11_PHAN1 = {
  "sach": "HSK4B",
  "bai": 11,
  "tieude": "Học đến già · Phần 1",
  "nghe": {
    "passages": [
      {
        "title": "Buổi sáng ở công viên",
        "cauhoi": [
          {
            "cauhoi": "早上七点，说话人陪谁去散步？",
            "dapan": [
              "A. 老师",
              "B. 爷爷",
              "C. 邻居",
              "D. 奶奶"
            ],
            "dung": 3,
            "giaithich": "奶奶 là bà nội, người được người kể đi cùng trong câu đầu."
          },
          {
            "cauhoi": "他们走了多久，奶奶就停下来了？",
            "dapan": [
              "A. 十分钟",
              "B. 五分钟",
              "C. 一个小时",
              "D. 半个小时"
            ],
            "dung": 0,
            "giaithich": "走了十分钟 là đi được mười phút. Nửa tiếng là khoảng thời gian bà muốn dậy sớm hơn."
          },
          {
            "cauhoi": "说话人一开始以为奶奶怎么了？",
            "dapan": [
              "A. 找不到路了",
              "B. 忘带东西了",
              "C. 遇见朋友了",
              "D. 走累了"
            ],
            "dung": 3,
            "giaithich": "以为 diễn tả suy nghĩ ban đầu. Người kể tưởng bà đi bộ mệt."
          },
          {
            "cauhoi": "奶奶停下来时在做什么？",
            "dapan": [
              "A. 学别人的动作",
              "B. 给大家拍照",
              "C. 等家人来接",
              "D. 教大家跳舞"
            ],
            "dung": 0,
            "giaithich": "没想到 giới thiệu điều bất ngờ. Bà đang bắt chước động tác của nhóm tập thái cực quyền."
          },
          {
            "cauhoi": "奶奶对明天有什么打算？",
            "dapan": [
              "A. 在家看比赛",
              "B. 请老师来家里",
              "C. 早点起床去练拳",
              "D. 晚半小时去散步"
            ],
            "dung": 2,
            "giaithich": "早半个小时 và 跟大家一起练 cho biết bà muốn dậy sớm hơn để tập cùng nhóm."
          }
        ],
        "doan": "早上七点，我陪奶奶去公园散步。走了十分钟，她就停下来，看一群老年人打太极拳。我以为她累了，没想到她在学他们的动作。回家的路上，奶奶让我明天早半个小时叫她起床，她想跟大家一起练。",
        "pinyin": "Zǎoshang qī diǎn, wǒ péi nǎinai qù gōngyuán sànbù. Zǒu le shí fēnzhōng, tā jiù tíng xiàlai, kàn yì qún lǎoniánrén dǎ tàijíquán. Wǒ yǐwéi tā lèi le, méi xiǎngdào tā zài xué tāmen de dòngzuò. Huí jiā de lùshang, nǎinai ràng wǒ míngtiān zǎo bàn ge xiǎoshí jiào tā qǐchuáng, tā xiǎng gēn dàjiā yìqǐ liàn.",
        "nghia": "Bảy giờ sáng, tôi đi dạo cùng bà nội ở công viên. Đi được mười phút, bà dừng lại xem một nhóm người cao tuổi tập thái cực quyền. Tôi tưởng bà mệt, hóa ra bà đang học động tác của họ. Trên đường về, bà nhờ tôi mai gọi bà dậy sớm hơn nửa tiếng để tập cùng mọi người."
      },
      {
        "title": "Một lớp học mới",
        "cauhoi": [
          {
            "cauhoi": "爷爷什么时候报的电脑班？",
            "dapan": [
              "A. 上个星期",
              "B. 上个月",
              "C. 去年年底",
              "D. 今天下午"
            ],
            "dung": 1,
            "giaithich": "上个月 là tháng trước, thời điểm ông đăng ký lớp."
          },
          {
            "cauhoi": "爷爷每周上几次电脑课？",
            "dapan": [
              "A. 五次",
              "B. 两次",
              "C. 一次",
              "D. 三次"
            ],
            "dung": 1,
            "giaithich": "周二 và 周五 là thứ Ba và thứ Sáu, tức hai buổi mỗi tuần."
          },
          {
            "cauhoi": "第一节课上，爷爷遇到了什么困难？",
            "dapan": [
              "A. 找不到教室",
              "B. 不会打自己的名字",
              "C. 看不清黑板",
              "D. 听不懂外国话"
            ],
            "dung": 1,
            "giaithich": "连……都…… nhấn mạnh ngay cả tên của mình mà ông cũng chưa gõ được."
          },
          {
            "cauhoi": "爷爷现在能做什么了？",
            "dapan": [
              "A. 给网友写信",
              "B. 用外语上课",
              "C. 教别人修电脑",
              "D. 自己做网站"
            ],
            "dung": 0,
            "giaithich": "已经能……了 cho thấy tiến bộ. Ông đã viết thư được cho bạn quen qua mạng."
          },
          {
            "cauhoi": "如果以后不去这个班，爷爷会怎么样？",
            "dapan": [
              "A. 接着学电脑",
              "B. 换成学唱歌",
              "C. 不再用电脑",
              "D. 等网友回国"
            ],
            "dung": 0,
            "giaithich": "即使……也…… cho thấy quyết tâm vẫn giữ nguyên dù ông có nghỉ lớp."
          }
        ],
        "doan": "爷爷今年七十二岁了。上个月，他报了一个老年电脑班，每周二下午和周五下午去上课。第一次上课，他连自己的名字都打不出来。现在，他已经能给国外的网友写信了。我真羡慕爷爷，他的生活越来越丰富了。爷爷说，即使以后不上这个班了，他也要继续学。",
        "pinyin": "Yéye jīnnián qīshí'èr suì le. Shàng ge yuè, tā bào le yí ge lǎonián diànnǎo bān, měi zhōu'èr xiàwǔ hé zhōuwǔ xiàwǔ qù shàngkè. Dì yī cì shàngkè, tā lián zìjǐ de míngzi dōu dǎ bu chūlai. Xiànzài, tā yǐjīng néng gěi guówài de wǎngyǒu xiě xìn le. Wǒ zhēn xiànmù yéye, tā de shēnghuó yuèláiyuè fēngfù le. Yéye shuō, jíshǐ yǐhòu bú shàng zhège bān le, tā yě yào jìxù xué.",
        "nghia": "Ông nội năm nay 72 tuổi. Tháng trước, ông đăng ký lớp máy tính dành cho người cao tuổi, học chiều thứ Ba và thứ Sáu hằng tuần. Buổi đầu, đến tên mình ông cũng không gõ được. Giờ ông đã viết thư được cho bạn qua mạng ở nước ngoài. Tôi rất ngưỡng mộ ông, cuộc sống của ông ngày càng phong phú. Ông bảo dù sau này không học lớp đó nữa, ông vẫn sẽ tiếp tục học."
      },
      {
        "title": "Trước giờ học",
        "cauhoi": [
          {
            "cauhoi": "王教授以前点名要用多长时间？",
            "dapan": [
              "A. 两分钟",
              "B. 十分钟",
              "C. 八分钟",
              "D. 六分钟"
            ],
            "dung": 2,
            "giaithich": "以前 chỉ cách làm cũ, khi đó điểm danh mất tám phút."
          },
          {
            "cauhoi": "学生进教室时要在哪儿站一下？",
            "dapan": [
              "A. 教室的窗户边",
              "B. 学校大门外",
              "C. 教授的桌子旁",
              "D. 门口的机器前"
            ],
            "dung": 3,
            "giaithich": "门口的机器前 là phía trước chiếc máy đặt ở cửa lớp."
          },
          {
            "cauhoi": "机器怎么记录谁来上课了？",
            "dapan": [
              "A. 让同学写名字",
              "B. 听同学读课文",
              "C. 给同学拍照",
              "D. 给同学打电话"
            ],
            "dung": 2,
            "giaithich": "拍照 là chụp ảnh. Máy ghi nhận sự có mặt bằng ảnh."
          },
          {
            "cauhoi": "现在每次点名比以前少用几分钟？",
            "dapan": [
              "A. 四分钟",
              "B. 八分钟",
              "C. 两分钟",
              "D. 六分钟"
            ],
            "dung": 3,
            "giaithich": "Trước mất 8 phút, nay mất 2 phút, nên mỗi buổi tiết kiệm 6 phút."
          },
          {
            "cauhoi": "王教授用省下的时间做什么？",
            "dapan": [
              "A. 检查教室的机器",
              "B. 提前结束上课",
              "C. 解答上节课的问题",
              "D. 介绍新同学"
            ],
            "dung": 2,
            "giaithich": "用来 nêu mục đích. Giáo sư dùng thời gian đó để giải đáp thắc mắc từ tiết trước."
          }
        ],
        "doan": "我们学校有了数字教室。王教授以前上课要花八分钟点名。现在，同学们进教室时，只要在门口的机器前站一下，机器就会拍照，记下谁来了。这样点名只要两分钟。王教授把省下来的时间用来回答大家上节课没弄懂的问题。",
        "pinyin": "Wǒmen xuéxiào yǒu le shùzì jiàoshì. Wáng jiàoshòu yǐqián shàngkè yào huā bā fēnzhōng diǎnmíng. Xiànzài, tóngxuémen jìn jiàoshì shí, zhǐyào zài ménkǒu de jīqì qián zhàn yíxià, jīqì jiù huì pāizhào, jìxia shéi lái le. Zhèyàng diǎnmíng zhǐ yào liǎng fēnzhōng. Wáng jiàoshòu bǎ shěng xiàlai de shíjiān yòng lái huídá dàjiā shàng jié kè méi nòngdǒng de wèntí.",
        "nghia": "Trường chúng tôi đã có phòng học số. Trước đây giáo sư Vương mất tám phút điểm danh. Bây giờ, khi vào lớp sinh viên chỉ cần đứng một lát trước chiếc máy ở cửa. Máy sẽ chụp ảnh và ghi nhận ai có mặt. Việc điểm danh chỉ mất hai phút. Giáo sư dùng thời gian tiết kiệm được để giải đáp những chỗ sinh viên chưa hiểu ở buổi trước."
      },
      {
        "title": "Sau giờ học",
        "cauhoi": [
          {
            "cauhoi": "刚上网课时，安妮想记下什么？",
            "dapan": [
              "A. 同学的电话号码",
              "B. 老师说的每句话",
              "C. 老师的名字",
              "D. 每节课的日期"
            ],
            "dung": 1,
            "giaithich": "每句话都写下来 nghĩa là ghi lại từng câu giáo viên nói."
          },
          {
            "cauhoi": "安妮当时为什么没听懂？",
            "dapan": [
              "A. 电脑没有声音",
              "B. 同学一直在聊天",
              "C. 老师说得太快",
              "D. 忙着写笔记"
            ],
            "dung": 3,
            "giaithich": "忙着写 chỉ việc cô bận viết, còn 反而 nêu kết quả trái mong đợi."
          },
          {
            "cauhoi": "谁告诉安妮可以找到上课的视频？",
            "dapan": [
              "A. 同学",
              "B. 网友",
              "C. 家人",
              "D. 教授"
            ],
            "dung": 0,
            "giaithich": "Trong 同学告诉她, người cung cấp thông tin là bạn học."
          },
          {
            "cauhoi": "现在安妮上课怎么记笔记？",
            "dapan": [
              "A. 一句也不写",
              "B. 只画图不写字",
              "C. 只记几个重点词",
              "D. 把课文全抄一遍"
            ],
            "dung": 2,
            "giaithich": "只记几个重要的词 nghĩa là chỉ ghi một vài từ quan trọng."
          },
          {
            "cauhoi": "安妮晚上会看哪部分视频？",
            "dapan": [
              "A. 所有的课从头看到尾",
              "B. 自己没听清的部分",
              "C. 最后五分钟",
              "D. 开头点名的部分"
            ],
            "dung": 1,
            "giaithich": "那一段 chỉ riêng đoạn cô nghe chưa rõ, không phải cả buổi học."
          }
        ],
        "doan": "刚开始上网课的时候，安妮总想把老师说的每句话都写下来。结果，她忙着写，反而没听懂。后来同学告诉她，学校网站上有每节课的视频。现在她上课只记几个重要的词，晚上再看没听清楚的那一段。",
        "pinyin": "Gāng kāishǐ shàng wǎngkè de shíhou, Ānnī zǒng xiǎng bǎ lǎoshī shuō de měi jù huà dōu xiě xiàlai. Jiéguǒ, tā mángzhe xiě, fǎn'ér méi tīngdǒng. Hòulái tóngxué gàosu tā, xuéxiào wǎngzhàn shang yǒu měi jié kè de shìpín. Xiànzài tā shàngkè zhǐ jì jǐ ge zhòngyào de cí, wǎnshang zài kàn méi tīng qīngchu de nà yí duàn.",
        "nghia": "Khi mới học trực tuyến, Annie luôn muốn ghi lại từng câu thầy cô nói. Kết quả là cô mải viết nên lại không hiểu bài. Sau đó bạn học cho cô biết trên trang web của trường có video từng tiết. Giờ trong giờ học cô chỉ ghi vài từ quan trọng, tối xem lại đoạn nghe chưa rõ."
      },
      {
        "title": "Cuộc hẹn cuối tuần",
        "cauhoi": [
          {
            "cauhoi": "小陈住在什么地方？",
            "dapan": [
              "A. 上海",
              "B. 北京",
              "C. 南京",
              "D. 广州"
            ],
            "dung": 1,
            "giaithich": "Người sống ở Thượng Hải là Tiểu Lâm. Tiểu Trần sống ở Bắc Kinh."
          },
          {
            "cauhoi": "他们平时用什么练口语？",
            "dapan": [
              "A. 收音机",
              "B. 教室里的电脑",
              "C. 电视",
              "D. 手机"
            ],
            "dung": 3,
            "giaithich": "用手机练英语口语 nghĩa là dùng điện thoại để luyện nói tiếng Anh."
          },
          {
            "cauhoi": "聊了十分钟以后，两个人会做什么？",
            "dapan": [
              "A. 听老师讲课",
              "B. 一起找错误",
              "C. 马上结束练习",
              "D. 各自写一封信"
            ],
            "dung": 1,
            "giaithich": "先……再…… cho biết thứ tự. Họ trò chuyện trước rồi cùng tìm chỗ nói sai."
          },
          {
            "cauhoi": "这次为什么要改时间？",
            "dapan": [
              "A. 小林要去北京",
              "B. 小陈在火车上不方便说话",
              "C. 小林晚上要上课",
              "D. 小陈的手机坏了"
            ],
            "dung": 1,
            "giaithich": "车上不方便说话 là lý do trực tiếp dẫn đến việc đổi lịch."
          },
          {
            "cauhoi": "这周他们打算什么时候练口语？",
            "dapan": [
              "A. 周日晚上八点",
              "B. 周五早上八点",
              "C. 周五晚上八点",
              "D. 周六晚上八点"
            ],
            "dung": 2,
            "giaithich": "Sớm hơn thứ Bảy một ngày là thứ Sáu. Giờ hẹn vẫn là tám giờ tối."
          }
        ],
        "doan": "小林住在上海，他的网友小陈住在北京。两人约好每周六晚上用手机练英语口语，先聊十分钟，再一起找出说错的地方。这个周六小陈要坐火车回家，车上不方便说话，所以他们决定提前一天练，时间还是晚上八点。",
        "pinyin": "Xiǎo Lín zhù zài Shànghǎi, tā de wǎngyǒu Xiǎo Chén zhù zài Běijīng. Liǎng rén yuēhǎo měi zhōuliù wǎnshang yòng shǒujī liàn Yīngyǔ kǒuyǔ, xiān liáo shí fēnzhōng, zài yìqǐ zhǎochū shuōcuò de dìfang. Zhège zhōuliù Xiǎo Chén yào zuò huǒchē huí jiā, chē shang bù fāngbiàn shuōhuà, suǒyǐ tāmen juédìng tíqián yì tiān liàn, shíjiān háishi wǎnshang bā diǎn.",
        "nghia": "Tiểu Lâm sống ở Thượng Hải. Tiểu Trần, bạn qua mạng của cậu, sống ở Bắc Kinh. Họ hẹn nhau tối thứ Bảy hằng tuần dùng điện thoại luyện nói tiếng Anh, trò chuyện mười phút rồi cùng tìm lỗi. Thứ Bảy này Tiểu Trần về nhà bằng tàu hỏa, trên tàu không tiện nói chuyện nên hai người quyết định tập sớm một ngày, vẫn lúc tám giờ tối."
      },
      {
        "title": "Lời nhắn của cô giáo",
        "cauhoi": [
          {
            "cauhoi": "明天下午的课有什么变化？",
            "dapan": [
              "A. 改到明天上午",
              "B. 换了老师",
              "C. 取消了",
              "D. 改成上网课"
            ],
            "dung": 3,
            "giaithich": "改上网课 nghĩa là chuyển sang học 线上, tức học trực tuyến, và vẫn diễn ra chiều mai."
          },
          {
            "cauhoi": "不能按原计划上课的原因是什么？",
            "dapan": [
              "A. 老师要出差",
              "B. 教室太小了",
              "C. 教室的空调坏了",
              "D. 学校没有网络"
            ],
            "dung": 2,
            "giaithich": "空调坏了 nghĩa là điều hòa bị hỏng."
          },
          {
            "cauhoi": "老师要求大家今晚看几份资料？",
            "dapan": [
              "A. 两份",
              "B. 四份",
              "C. 三份",
              "D. 一份"
            ],
            "dung": 0,
            "giaithich": "两份资料 là hai tài liệu. 一 trong 一个问题 là số câu hỏi mỗi người cần chuẩn bị."
          },
          {
            "cauhoi": "没有电脑的同学怎么办？",
            "dapan": [
              "A. 必须借电脑",
              "B. 去教室等老师",
              "C. 下周再开始学",
              "D. 用手机上课"
            ],
            "dung": 3,
            "giaithich": "就是没有电脑，也能…… nêu phương án vẫn học được bằng điện thoại."
          },
          {
            "cauhoi": "大家什么时候回教室上课？",
            "dapan": [
              "A. 下周",
              "B. 今天晚上",
              "C. 下个月",
              "D. 明天下午"
            ],
            "dung": 0,
            "giaithich": "Câu cuối có 下周 và 回教室, nghĩa là tuần sau mới trở lại lớp."
          }
        ],
        "doan": "同学们，我是张老师。原来我们打算明天下午在教室见面，可是教室的空调坏了，明天改上网课。请大家今天晚上先看我发的两份资料，每人准备一个问题。就是没有电脑，也能用手机参加。下周我们再回教室上课，恢复线下教学。",
        "pinyin": "Tóngxuémen, wǒ shì Zhāng lǎoshī. Yuánlái wǒmen dǎsuàn míngtiān xiàwǔ zài jiàoshì jiànmiàn, kěshì jiàoshì de kōngtiáo huài le, míngtiān gǎi shàng wǎngkè. Qǐng dàjiā jīntiān wǎnshang xiān kàn wǒ fā de liǎng fèn zīliào, měi rén zhǔnbèi yí ge wèntí. Jiùshì méiyǒu diànnǎo, yě néng yòng shǒujī cānjiā. Xià zhōu wǒmen zài huí jiàoshì shàngkè, huīfù xiànxià jiàoxué.",
        "nghia": "Các em, cô là cô Trương. Ban đầu chúng ta định gặp trực tiếp vào chiều mai nhưng điều hòa lớp bị hỏng nên buổi học ngày mai chuyển sang trực tuyến. Tối nay các em hãy xem trước hai tài liệu cô đã gửi, mỗi em chuẩn bị một câu hỏi. Dù không có máy tính, các em vẫn có thể tham gia bằng điện thoại. Tuần sau chúng ta sẽ trở lại lớp học trực tiếp."
      }
    ]
  },
  "nguphap": [
    {
      "cauhoi": "即使明天下大雨，爷爷____要去上电脑课。",
      "dapan": [
        "A. 也",
        "B. 所以",
        "C. 才",
        "D. 却"
      ],
      "dung": 0,
      "giaithich": "即使 nêu giả thiết bất lợi. Vế sau dùng 也 để khẳng định ông vẫn đi học."
    },
    {
      "cauhoi": "____没有人陪我练习，我也会自己读课文。",
      "dapan": [
        "A. 即使",
        "B. 只有",
        "C. 于是",
        "D. 为了"
      ],
      "dung": 0,
      "giaithich": "Ý câu là dù không có ai luyện cùng, tôi vẫn tự đọc bài. 即使 đi với 也."
    },
    {
      "cauhoi": "就是再忙，她____会抽时间陪奶奶散步。",
      "dapan": [
        "A. 也",
        "B. 才",
        "C. 所以",
        "D. 然后"
      ],
      "dung": 0,
      "giaithich": "就是再忙 có nghĩa là dù bận đến đâu. 也 đứng trước 会 để chỉ việc cô ấy vẫn dành thời gian."
    },
    {
      "cauhoi": "即使老师____，我们也能在网上跟他交流。",
      "dapan": [
        "A. 在北京不",
        "B. 北京不在",
        "C. 在不北京",
        "D. 不在北京"
      ],
      "dung": 3,
      "giaithich": "Phủ định của 在北京 là 不在北京. Dù thầy không ở Bắc Kinh, học sinh vẫn có thể trao đổi qua mạng."
    },
    {
      "cauhoi": "就是没有电脑，____用手机上课。",
      "dapan": [
        "A. 我也能",
        "B. 也能我",
        "C. 我能也",
        "D. 能我也"
      ],
      "dung": 0,
      "giaithich": "Thứ tự thông thường ở vế sau là chủ ngữ 我, phó từ 也, động từ năng nguyện 能 rồi đến hành động."
    },
    {
      "cauhoi": "Sắp xếp thành câu hoàn chỉnh. ①也要 ②即使 ③继续学 ④很难 ⑤我",
      "dapan": [
        "A. ②④①⑤③",
        "B. ⑤①②③④",
        "C. ②④⑤①③",
        "D. ②⑤③④①"
      ],
      "dung": 2,
      "giaithich": "即使很难，我也要继续学。Vế giả thiết đứng trước, sau đó là 我也要 và hành động 继续学."
    },
    {
      "cauhoi": "Chọn câu đúng với nghĩa “Dù ở nhà, tôi vẫn có thể luyện nói”.",
      "dapan": [
        "A. 我即使也在家，能练口语。",
        "B. 即使在家，也我能练口语。",
        "C. 即使在家，我也能练口语。",
        "D. 即使在家，我能也练口语。"
      ],
      "dung": 2,
      "giaithich": "Vế sau là 我也能练口语. 也 đứng sau chủ ngữ và trước 能."
    },
    {
      "cauhoi": "Điền 也 vào vị trí thích hợp. 就是没听懂，①你②可以③再看一遍④。",
      "dapan": [
        "A. ③",
        "B. ①",
        "C. ②",
        "D. ④"
      ],
      "dung": 2,
      "giaithich": "你也可以再看一遍 nghĩa là bạn vẫn có thể xem lại một lần nữa. 也 đứng trước 可以."
    },
    {
      "cauhoi": "Chọn câu diễn đạt đúng “Giáo sư đã gửi tài liệu cho chúng tôi”.",
      "dapan": [
        "A. 教授把发给了我们资料。",
        "B. 教授资料把发给我们了。",
        "C. 教授发把资料给了我们。",
        "D. 教授把资料发给了我们。"
      ],
      "dung": 3,
      "giaithich": "Cấu trúc 把 đặt đối tượng 资料 sau 把, tiếp theo là 发给了 và người nhận 我们."
    },
    {
      "cauhoi": "Sắp xếp thành câu hoàn chỉnh. ①就 ②一进教室 ③老师 ④开始点名",
      "dapan": [
        "A. ②④③①",
        "B. ③①②④",
        "C. ③④①②",
        "D. ③②①④"
      ],
      "dung": 3,
      "giaithich": "老师一进教室就开始点名。Cặp 一……就…… diễn tả việc điểm danh diễn ra ngay khi giáo viên vào lớp."
    },
    {
      "cauhoi": "“即使下雪，爷爷也要去上课。” Câu này khẳng định điều gì?",
      "dapan": [
        "A. 只有下雪，爷爷才去。",
        "B. 爷爷知道一定会下雪。",
        "C. 一下雪，爷爷就不去。",
        "D. 下不下雪，爷爷都要去。"
      ],
      "dung": 3,
      "giaithich": "即使 nêu một khả năng. Điều chắc chắn là ý định đến lớp của ông dù thời tiết thế nào."
    },
    {
      "cauhoi": "“就是再贵，我也要买这本书。” 中的“就是”可以换成什么？",
      "dapan": [
        "A. 所以",
        "B. 因为",
        "C. 即使",
        "D. 只有"
      ],
      "dung": 2,
      "giaithich": "就是 ở đây là liên từ nhượng bộ trong khẩu ngữ, có thể đổi thành 即使 mà vẫn giữ nghĩa."
    },
    {
      "cauhoi": "下列哪一句中的“就是”表示“即使”？",
      "dapan": [
        "A. 那个人就是小王。",
        "B. 我要找的就是这本书。",
        "C. 就是下雨，我也去。",
        "D. 这就是我的老师。"
      ],
      "dung": 2,
      "giaithich": "Chỉ câu có 就是下雨 nêu một giả thiết rồi dùng 也. Ba câu còn lại dùng 就是 để xác định người hoặc vật."
    },
    {
      "cauhoi": "“就是不去教室，她也能听课。” 她一定不去教室吗？",
      "dapan": [
        "A. 她已经到教室了。",
        "B. 她从来不去教室。",
        "C. 一定不去。",
        "D. 不一定，只是假设。"
      ],
      "dung": 3,
      "giaithich": "Vế đầu giả định trường hợp cô ấy không đến lớp. Người nói chưa khẳng định cô có đi hay không."
    },
    {
      "cauhoi": "“即使这次没学会，下次我也会再试。” 哪句话跟它意思最接近？",
      "dapan": [
        "A. 就是这次学不会，我下次也会再试。",
        "B. 我下次试不试，要看这次的结果。",
        "C. 这次没学会，我以后就不试了。",
        "D. 我一定要等到学会了才试。"
      ],
      "dung": 0,
      "giaithich": "Cả hai cách nói đều khẳng định người nói sẽ thử lại vào lần sau, kể cả khi lần này chưa học được."
    },
    {
      "cauhoi": "朋友问：“一个人学，不觉得无聊吗？” Chọn câu trả lời thể hiện bạn vẫn thấy vui khi học một mình.",
      "dapan": [
        "A. 就是一个人学，我也觉得有意思。",
        "B. 因为一个人学，所以我觉得无聊。",
        "C. 只有两个人学，我才觉得有意思。",
        "D. 我一个人学的时候总觉得无聊。"
      ],
      "dung": 0,
      "giaithich": "Câu trả lời cần giữ ý vẫn thấy thú vị ngay cả khi học một mình. 就是……也…… diễn đạt đúng ý đó."
    },
    {
      "cauhoi": "我想先看资料，____和同学讨论。",
      "dapan": [
        "A. 才把",
        "B. 从",
        "C. 再",
        "D. 正在"
      ],
      "dung": 2,
      "giaithich": "先……再…… diễn tả trình tự dự định làm, trước tiên xem tài liệu rồi thảo luận."
    },
    {
      "cauhoi": "课后，我把今天的教学视频又看了两____。",
      "dapan": [
        "A. 遍",
        "B. 位",
        "C. 本",
        "D. 张"
      ],
      "dung": 0,
      "giaithich": "遍 đếm số lần làm trọn vẹn một việc. 看了两遍 là đã xem hai lượt."
    },
    {
      "cauhoi": "爷爷学电脑已经学____三个月了，现在还在学。",
      "dapan": [
        "A. 地",
        "B. 了",
        "C. 得",
        "D. 着"
      ],
      "dung": 1,
      "giaithich": "学了三个月了 cho biết việc học đã kéo dài ba tháng tính đến hiện tại. 了 cuối câu gắn khoảng thời gian với hiện tại."
    },
    {
      "cauhoi": "Chọn câu nhấn mạnh quyết tâm học tiếp ngay cả khi không thi.",
      "dapan": [
        "A. 只有考试，我才会继续学。",
        "B. 一考完试，我就不学了。",
        "C. 因为没有考试，所以我不学了。",
        "D. 即使没有考试，我也会继续学。"
      ],
      "dung": 3,
      "giaithich": "没有考试 là tình huống giả định. 也会继续学 thể hiện quyết tâm vẫn tiếp tục học."
    }
  ],
  "dochieu": {
    "passages": [
      {
        "title": "奶奶的两张照片",
        "cauhoi": [
          {
            "cauhoi": "第一张照片是谁拍的？",
            "dapan": [
              "A. 奶奶自己",
              "B. 送手机的人",
              "C. 跟奶奶跳舞的人",
              "D. 公园里的老师"
            ],
            "dung": 1,
            "giaithich": "我替她拍的 nghĩa là tôi chụp giúp bà. Người kể cũng là người tặng điện thoại."
          },
          {
            "cauhoi": "去年拍照时，奶奶在做什么？",
            "dapan": [
              "A. 用手机给大家拍照",
              "B. 坐着看别人跳舞",
              "C. 站在第一排教大家",
              "D. 在公园里跑步"
            ],
            "dung": 1,
            "giaithich": "坐在……长椅上 và 看别人跳舞 cho thấy bà ngồi trên ghế xem người khác nhảy."
          },
          {
            "cauhoi": "今年“我”为什么没回去？",
            "dapan": [
              "A. 没买到手机",
              "B. 在外地工作",
              "C. 要参加舞蹈比赛",
              "D. 在公园等奶奶"
            ],
            "dung": 1,
            "giaithich": "在外地工作 nghĩa là làm việc ở nơi khác nên người kể không về được."
          },
          {
            "cauhoi": "“早学了两个月”是什么意思？",
            "dapan": [
              "A. 大家同一天开始学",
              "B. 奶奶比她们先开始学",
              "C. 奶奶每天早上学两小时",
              "D. 奶奶两个月以后才学"
            ],
            "dung": 1,
            "giaithich": "比她们早 chỉ thời điểm bắt đầu sớm hơn. Hai tháng là độ chênh giữa hai thời điểm."
          },
          {
            "cauhoi": "从奶奶最后说的话可以看出什么？",
            "dapan": [
              "A. 她只喜欢一个人练",
              "B. 她觉得自己学得太晚",
              "C. 她打算等学完再教",
              "D. 她乐意分享学到的东西"
            ],
            "dung": 3,
            "giaithich": "只会一个动作……也愿意教别人 cho thấy bà sẵn lòng chia sẻ dù mới biết ít."
          }
        ],
        "doan": "去年奶奶过生日时，我送给奶奶一部手机。第一张照片是我替她拍的，照片里的她坐在公园的长椅上，看别人跳舞。今年奶奶过生日时，我在外地工作，没能回去。早上，奶奶自己给我发来一张照片。这次她站在第一排，后面十几个人正跟着她跳。我问她什么时候成了老师。她笑了：“我只比她们早学了两个月。就是只会一个动作，我也愿意教别人。”",
        "pinyin": "Qùnián nǎinai guò shēngrì shí, wǒ sònggěi nǎinai yí bù shǒujī. Dì yī zhāng zhàopiàn shì wǒ tì tā pāi de, zhàopiàn lǐ de tā zuò zài gōngyuán de chángyǐ shang, kàn biérén tiàowǔ. Jīnnián nǎinai guò shēngrì shí, wǒ zài wàidì gōngzuò, méi néng huíqù. Zǎoshang, nǎinai zìjǐ gěi wǒ fālái yì zhāng zhàopiàn. Zhè cì tā zhàn zài dì yī pái, hòumian shí jǐ ge rén zhèng gēnzhe tā tiào. Wǒ wèn tā shénme shíhou chéng le lǎoshī. Tā xiào le: “Wǒ zhǐ bǐ tāmen zǎo xué le liǎng ge yuè. Jiùshì zhǐ huì yí ge dòngzuò, wǒ yě yuànyì jiāo biérén.”",
        "nghia": "Năm ngoái, nhân sinh nhật bà nội, tôi tặng bà một chiếc điện thoại. Tấm ảnh đầu tiên tôi chụp cho bà là lúc bà ngồi trên ghế dài trong công viên xem người ta nhảy. Sinh nhật bà năm nay tôi làm việc ở xa nên không về được. Buổi sáng, bà tự gửi cho tôi một tấm ảnh. Lần này bà đứng hàng đầu, hơn mười người phía sau đang nhảy theo bà. Tôi hỏi bà thành cô giáo từ bao giờ. Bà cười bảo bà chỉ học trước họ hai tháng, dù chỉ biết một động tác bà cũng sẵn lòng dạy người khác."
      },
      {
        "title": "周六的电脑班",
        "cauhoi": [
          {
            "cauhoi": "这周六上课的地点在哪儿？",
            "dapan": [
              "A. 图书馆二楼",
              "B. 学校一楼",
              "C. 公园门口",
              "D. 老师家里"
            ],
            "dung": 0,
            "giaithich": "地点还是 cho biết địa điểm vẫn giữ nguyên là tầng hai thư viện."
          },
          {
            "cauhoi": "根据通知，大家几点开始分组练习？",
            "dapan": [
              "A. 下午两点四十",
              "B. 下午两点半",
              "C. 上午九点四十",
              "D. 下午三点十分"
            ],
            "dung": 0,
            "giaithich": "Bắt đầu lúc 14 giờ, học 30 phút rồi nghỉ 10 phút, nên đến 14 giờ 40 mới tập theo cặp."
          },
          {
            "cauhoi": "上课需要带什么？",
            "dapan": [
              "A. 电脑和手机",
              "B. 手机",
              "C. 两台电脑",
              "D. 照相机"
            ],
            "dung": 1,
            "giaithich": "请带上手机 yêu cầu mang điện thoại. 电脑不用带 nghĩa là không cần mang máy tính."
          },
          {
            "cauhoi": "这周六不能到图书馆的人怎么补课？",
            "dapan": [
              "A. 周日上网看视频",
              "B. 周日去公园练习",
              "C. 下周一去教室听课",
              "D. 周六早上去老师家"
            ],
            "dung": 0,
            "giaithich": "Thông báo nêu 周日 và 图书馆网站, tức xem lại trên trang web của thư viện vào Chủ nhật."
          },
          {
            "cauhoi": "下周六几点开始上课？",
            "dapan": [
              "A. 上午十点",
              "B. 下午两点",
              "C. 上午九点",
              "D. 下午两点四十"
            ],
            "dung": 2,
            "giaithich": "原来的时间 chỉ giờ ban đầu là 9 giờ sáng. Việc đổi sang 2 giờ chiều chỉ áp dụng tuần này."
          }
        ],
        "doan": "老年电脑班通知：本周六上午九点的课改到下午两点，地点还是图书馆二楼。前半小时，老师教大家用手机拍视频。休息十分钟后，大家两人一组，练习把视频发给朋友。请带上手机，电脑不用带。不能来上课的同学，周日可以在图书馆网站上看课堂视频。下周六我们按原来的时间上课。",
        "pinyin": "Lǎonián diànnǎo bān tōngzhī: Běn zhōuliù shàngwǔ jiǔ diǎn de kè gǎi dào xiàwǔ liǎng diǎn, dìdiǎn háishi túshūguǎn èr lóu. Qián bàn xiǎoshí, lǎoshī jiāo dàjiā yòng shǒujī pāi shìpín. Xiūxi shí fēnzhōng hòu, dàjiā liǎng rén yì zǔ, liànxí bǎ shìpín fāgěi péngyou. Qǐng dàishang shǒujī, diànnǎo bú yòng dài. Bù néng lái shàngkè de tóngxué, zhōurì kěyǐ zài túshūguǎn wǎngzhàn shang kàn kètáng shìpín. Xià zhōuliù wǒmen àn yuánlái de shíjiān shàngkè.",
        "nghia": "Thông báo lớp máy tính dành cho người cao tuổi. Buổi học lúc chín giờ sáng thứ Bảy tuần này chuyển sang hai giờ chiều, địa điểm vẫn là tầng hai thư viện. Nửa giờ đầu, giáo viên hướng dẫn quay video bằng điện thoại. Sau mười phút nghỉ, học viên tập gửi video cho bạn theo nhóm hai người. Hãy mang điện thoại, không cần mang máy tính. Ai vắng có thể xem video buổi học trên trang web thư viện vào Chủ nhật. Thứ Bảy tuần sau lớp học lại theo giờ cũ."
      },
      {
        "title": "一段看了三遍的视频",
        "cauhoi": [
          {
            "cauhoi": "第一次看完视频后，“我”发现了什么问题？",
            "dapan": [
              "A. 电脑关不了",
              "B. 说不出主要内容",
              "C. 忘了教授的名字",
              "D. 视频没有声音"
            ],
            "dung": 1,
            "giaithich": "连……都说不出来 nhấn mạnh người kể không nói lại được ngay cả ý chính."
          },
          {
            "cauhoi": "第二次看视频时，“我”为什么常常停下来？",
            "dapan": [
              "A. 要给同桌打电话",
              "B. 想把每个字抄下来",
              "C. 要等教授点名",
              "D. 想试着自己讲一遍"
            ],
            "dung": 3,
            "giaithich": "用自己的话讲一遍 là tự diễn đạt lại để kiểm tra xem mình có hiểu không."
          },
          {
            "cauhoi": "本子上的问号代表什么？",
            "dapan": [
              "A. 老师要求背下来的句子",
              "B. 同桌问过的问题",
              "C. 已经完全懂的地方",
              "D. 自己还讲不清的地方"
            ],
            "dung": 3,
            "giaithich": "讲不清楚的地方 là chỗ người kể diễn đạt chưa rõ và cần xem lại."
          },
          {
            "cauhoi": "为什么第三次只花了十分钟？",
            "dapan": [
              "A. 视频只能看十分钟",
              "B. 只看了做过记号的部分",
              "C. 这次没有做练习就下课了",
              "D. 教授重新录了短视频"
            ],
            "dung": 1,
            "giaithich": "只看有问号的部分 nghĩa là chỉ xem phần đã đánh dấu, vì thế tiết kiệm thời gian."
          },
          {
            "cauhoi": "第二天，什么事说明“我”真的学会了？",
            "dapan": [
              "A. 能记住视频的长度",
              "B. 能把课文抄完",
              "C. 能在电脑上找到视频",
              "D. 能向同桌说明两个词的用法"
            ],
            "dung": 3,
            "giaithich": "讲清楚两个词的用法 cho thấy người kể có thể giải thích cách dùng từ cho người khác."
          }
        ],
        "doan": "现在，网上的学习资料很丰富，可是有了资料就一定能自学好吗？第一次看陈教授的中文课视频时，我觉得自己都听懂了。可是关上电脑，我连课程的主要内容都说不出来。第二次看，我每听完一段就停下来，用自己的话讲一遍。讲不清楚的地方，我就在本子上画个问号。第三次，我只看有问号的部分。这一次只用了十分钟。第二天上课时，我终于能给同桌讲清楚“即使”和“就是”在课文里的用法了。",
        "pinyin": "Xiànzài, wǎngshàng de xuéxí zīliào hěn fēngfù, kěshì yǒu le zīliào jiù yídìng néng zìxué hǎo ma? Dì yī cì kàn Chén jiàoshòu de Zhōngwén kè shìpín shí, wǒ juéde zìjǐ dōu tīngdǒng le. Kěshì guānshang diànnǎo, wǒ lián kèchéng de zhǔyào nèiróng dōu shuō bu chūlai. Dì èr cì kàn, wǒ měi tīngwán yí duàn jiù tíng xiàlai, yòng zìjǐ de huà jiǎng yí biàn. Jiǎng bu qīngchu de dìfang, wǒ jiù zài běnzi shang huà ge wènhào. Dì sān cì, wǒ zhǐ kàn yǒu wènhào de bùfen. Zhè yí cì zhǐ yòng le shí fēnzhōng. Dì èr tiān shàngkè shí, wǒ zhōngyú néng gěi tóngzhuō jiǎng qīngchu “jíshǐ” hé “jiùshì” zài kèwén lǐ de yòngfǎ le.",
        "nghia": "Tài liệu học tập trên mạng hiện rất phong phú, nhưng cứ có tài liệu là chắc chắn tự học tốt được sao? Khi xem video tiết tiếng Trung của giáo sư Trần lần đầu, tôi tưởng mình đã hiểu hết. Nhưng tắt máy đi, ngay cả nội dung chính tôi cũng không kể lại được. Lần hai, cứ nghe hết một đoạn tôi lại dừng để kể lại bằng lời của mình. Chỗ nào nói chưa rõ, tôi đánh dấu hỏi trong vở. Lần ba, tôi chỉ xem những phần có dấu hỏi. Lần này chỉ mất mười phút. Hôm sau lên lớp, cuối cùng tôi đã giải thích rõ được cho bạn cùng bàn cách dùng hai từ 即使 và 就是 trong bài khóa."
      },
      {
        "title": "谁是谁的老师",
        "cauhoi": [
          {
            "cauhoi": "每周三上课时，谁先当老师？",
            "dapan": [
              "A. 外公的同学",
              "B. “我”",
              "C. 外公",
              "D. “我”的朋友"
            ],
            "dung": 1,
            "giaithich": "前二十分钟，我教他 cho biết trong hai mươi phút đầu, người kể là người dạy."
          },
          {
            "cauhoi": "外公教“我”做什么？",
            "dapan": [
              "A. 在网上找资料",
              "B. 用手机拍照片",
              "C. 用家乡话讲故事",
              "D. 给朋友发邮件"
            ],
            "dung": 2,
            "giaithich": "他教我 trong câu thứ ba nghĩa là ông dạy tôi. Nội dung là kể chuyện bằng tiếng quê."
          },
          {
            "cauhoi": "“我”以前羡慕朋友们的什么能力？",
            "dapan": [
              "A. 能自己写笑话",
              "B. 能在外地找到工作",
              "C. 能用家乡话和老人交谈",
              "D. 能教老人用电脑"
            ],
            "dung": 2,
            "giaithich": "那些……的朋友 chỉ những người bạn có thể nói tiếng quê với người lớn tuổi."
          },
          {
            "cauhoi": "外公发消息是想告诉“我”什么？",
            "dapan": [
              "A. 他忘了怎么打视频电话",
              "B. 出差也可以照常上课",
              "C. 他想把课推到下周",
              "D. 他也要出去工作"
            ],
            "dung": 1,
            "giaithich": "正好用得上 nghĩa là vừa hay có dịp dùng. Ông gợi ý gọi video để tiếp tục học từ xa."
          },
          {
            "cauhoi": "上周三他们一共上了多长时间的课？",
            "dapan": [
              "A. 二十分钟",
              "B. 一个小时",
              "C. 四十分钟",
              "D. 三十分钟"
            ],
            "dung": 2,
            "giaithich": "Hai lượt học, mỗi lượt 20 phút. 一分钟也没少 nghĩa là học đủ cả 40 phút."
          }
        ],
        "doan": "每周三晚上，我和外公都有一节特别的课。前二十分钟，我教他怎样上网获取最新的科技资料。接下来的二十分钟，他教我用家乡话讲故事。以前我很羡慕那些能跟老人说家乡话的朋友，现在我也能听懂外公讲的笑话了。上周三我出差，想请一次假。外公却发来一条消息：“你教我的视频通话，今天正好用得上！”那天，我们的课一分钟也没少。",
        "pinyin": "Měi zhōusān wǎnshang, wǒ hé wàigōng dōu yǒu yì jié tèbié de kè. Qián èrshí fēnzhōng, wǒ jiāo tā zěnyàng shàngwǎng huòqǔ zuì xīn de kējì zīliào. Jiēxiàlái de èrshí fēnzhōng, tā jiāo wǒ yòng jiāxiānghuà jiǎng gùshi. Yǐqián wǒ hěn xiànmù nàxiē néng gēn lǎorén shuō jiāxiānghuà de péngyou, xiànzài wǒ yě néng tīngdǒng wàigōng jiǎng de xiàohua le. Shàng zhōusān wǒ chūchāi, xiǎng qǐng yí cì jià. Wàigōng què fālái yì tiáo xiāoxi: “Nǐ jiāo wǒ de shìpín tōnghuà, jīntiān zhènghǎo yòng de shàng!” Nà tiān, wǒmen de kè yì fēnzhōng yě méi shǎo.",
        "nghia": "Mỗi tối thứ Tư, tôi và ông ngoại có một buổi học đặc biệt. Hai mươi phút đầu tôi dạy ông cách lên mạng tìm tài liệu công nghệ mới nhất. Hai mươi phút sau ông dạy tôi kể chuyện bằng tiếng quê mình. Trước đây tôi rất ngưỡng mộ những người bạn có thể nói tiếng quê với người lớn tuổi, giờ tôi cũng đã nghe hiểu chuyện cười ông kể. Thứ Tư tuần trước tôi đi công tác, định xin nghỉ một buổi. Ông lại nhắn rằng hôm nay vừa hay dùng được cách gọi video tôi đã dạy ông. Hôm đó chúng tôi học không thiếu một phút nào."
      }
    ]
  }
};

// Dùng cùng bốn đoạn và đáp án trong Bài đọc và Luyện tập.
const HSK4B_PHAN12 = {
  "11": {
    baidoc: {
      phan1: HSK4B_BAI11_PHAN1.dochieu.passages.map((p, index) => ({
        id: index + 1,
        title: `Đoạn ${index + 1} · ${p.title}`,
        type: "narrative",
        zhBlock: p.doan,
        pyBlock: p.pinyin,
        lines: [{ zh: p.doan, py: p.pinyin }],
        inlineQuiz: p.cauhoi
      })),
      phan2: []
    },
    luyentap: { phan1: HSK4B_BAI11_PHAN1, phan2: null }
  },
  "12": { baidoc: { phan1: [], phan2: [] }, luyentap: { phan1: null, phan2: null } },
  "13": { baidoc: { phan1: [], phan2: [] }, luyentap: { phan1: null, phan2: null } },
  "14": { baidoc: { phan1: [], phan2: [] }, luyentap: { phan1: null, phan2: null } },
  "15": { baidoc: { phan1: [], phan2: [] }, luyentap: { phan1: null, phan2: null } },
  "16": { baidoc: { phan1: [], phan2: [] }, luyentap: { phan1: null, phan2: null } },
  "17": { baidoc: { phan1: [], phan2: [] }, luyentap: { phan1: null, phan2: null } },
  "18": { baidoc: { phan1: [], phan2: [] }, luyentap: { phan1: null, phan2: null } },
  "19": { baidoc: { phan1: [], phan2: [] }, luyentap: { phan1: null, phan2: null } },
  "20": { baidoc: { phan1: [], phan2: [] }, luyentap: { phan1: null, phan2: null } }
};
