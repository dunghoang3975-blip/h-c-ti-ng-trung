// Câu luyện tự biên soạn theo từ vựng và các điểm ngữ pháp HSK3 bài 7–9.
// Cùng định dạng với bài 10–12: 10 câu nghe, 10 câu ngữ pháp, 7 câu đọc hiểu.
const LUYENTAP_HSK3_BAI7_9 = (() => {
  const quiz = rows => rows.map(([cauhoi, dapan, dung, giaithich]) => ({ cauhoi, dapan, dung, giaithich }));
  return [
    {
      sach: "HSK3",
      bai: 7,
      tieude: "Chiếc váy kia đẹp hơn quần đùi",
      nghe: {
        doan: "星期六上午，小雨骑着一辆旧自行车去商店。下个星期姐姐结婚，她想买一件衣服。她先试了一条黄色的短裤，可是太小了。服务员又拿来一条蓝色的裙子，大小很合适，九十块钱。小雨觉得蓝色的裙子更好看，就决定买这条裙子。回家的路上，她买了两公斤西瓜，每公斤六块钱，还买了一斤香蕉。香蕉四块钱一斤。今天买的东西一共花了一百零六块钱。",
        pinyin: "Xīngqīliù shàngwǔ, Xiǎoyǔ qízhe yí liàng jiù zìxíngchē qù shāngdiàn. Xià ge xīngqī jiějie jiéhūn, tā xiǎng mǎi yí jiàn yīfu. Tā xiān shì le yì tiáo huángsè de duǎnkù, kěshì tài xiǎo le. Fúwùyuán yòu ná lái yì tiáo lánsè de qúnzi, dàxiǎo hěn héshì, jiǔshí kuài qián. Xiǎoyǔ juéde lánsè de qúnzi gèng hǎokàn, jiù juédìng mǎi zhè tiáo qúnzi. Huí jiā de lùshang, tā mǎi le liǎng gōngjīn xīguā, měi gōngjīn liù kuài qián, hái mǎi le yì jīn xiāngjiāo. Xiāngjiāo sì kuài qián yì jīn. Jīntiān mǎi de dōngxi yígòng huā le yì bǎi líng liù kuài qián.",
        nghia: "Sáng thứ Bảy, Tiểu Vũ đạp một chiếc xe đạp cũ đến cửa hàng. Tuần sau chị gái kết hôn, cô muốn mua một món đồ mặc. Cô thử một chiếc quần đùi màu vàng trước, nhưng quá nhỏ. Nhân viên lại mang đến một chiếc váy màu xanh lam, kích cỡ rất vừa, giá 90 tệ. Tiểu Vũ thấy váy xanh đẹp hơn nên quyết định mua chiếc váy đó. Trên đường về nhà, cô mua hai ki-lô-gam dưa hấu, mỗi ki-lô-gam sáu tệ, và một cân Trung Quốc chuối. Chuối giá bốn tệ một cân Trung Quốc. Tổng cộng đồ mua hôm nay hết 106 tệ.",
        cauhoi: quiz([
          ["小雨什么时候去商店？", ["星期五上午", "星期六上午", "星期六下午", "星期日上午"], 1, "星期六上午: sáng thứ Bảy."],
          ["小雨怎么去商店？", ["坐公共汽车", "走路", "坐出租车", "骑自行车"], 3, "骑着一辆旧自行车: cô đạp xe đạp cũ."],
          ["下个星期谁要结婚？", ["小雨的姐姐", "小雨的妹妹", "小雨的朋友", "小雨的哥哥"], 0, "下个星期姐姐结婚: chị gái cô kết hôn."],
          ["黄色的短裤有什么问题？", ["太贵了", "太长了", "太小了", "颜色太深了"], 2, "可是太小了: quần đùi màu vàng quá nhỏ."],
          ["服务员拿来的裙子是什么颜色？", ["黄色", "白色", "蓝色", "红色"], 2, "一条蓝色的裙子: chiếc váy màu xanh lam."],
          ["小雨最后决定买什么衣服？", ["黄色短裤", "蓝色裙子", "白色衬衫", "红色上衣"], 1, "就决定买这条裙子: cô chọn chiếc váy xanh."],
          ["这条裙子多少钱？", ["九十块", "六十块", "十九块", "一百块"], 0, "九十块钱: váy giá 90 tệ."],
          ["小雨买了多少西瓜？", ["一公斤", "三公斤", "一斤", "两公斤"], 3, "两公斤西瓜: hai ki-lô-gam dưa hấu."],
          ["香蕉多少钱一斤？", ["六块", "四块", "两块", "十块"], 1, "香蕉四块钱一斤: bốn tệ một cân Trung Quốc."],
          ["小雨今天一共花了多少钱？", ["一百零六块", "九十四块", "一百零二块", "九十六块"], 0, "90 + 2 × 6 + 4 = 106 tệ; bài nghe cũng nêu rõ tổng tiền."]
        ])
      },
      nguphap: quiz([
        ["他拿______一把伞走进了商店。", ["着", "个", "很", "比"], 0, "拿着……走: cầm ô trong lúc đi vào, V1 + 着 + V2."],
        ["请选择与“妹妹一边笑一边跟我说话”意思相同的句子。", ["妹妹说完话才笑。", "妹妹不笑，也不跟我说话。", "妹妹笑着跟我说话。", "妹妹只笑，不说话。"], 2, "笑着跟我说话: vừa cười vừa nói chuyện với tôi; V1 + 着 + V2 biểu thị cách thức đi kèm."],
        ["请选择表示“A không cao hơn B”的句子。", ["A比B高", "A比B更高", "B没有A高", "A不比B高"], 3, "A不比B高 nghĩa là A không cao hơn B; không khẳng định chắc chắn hai người bằng nhau."],
        ["这辆自行车一千块，那辆也一千块。这辆______那辆贵。", ["更加", "不比", "最", "很多"], 1, "Cùng giá nên có thể nói 这辆不比那辆贵: chiếc này không đắt hơn chiếc kia."],
        ["这个西瓜甜______，大家都喜欢吃。", ["很", "极了", "比", "着"], 1, "Tính từ + 极了: 甜极了 nghĩa là ngọt vô cùng."],
        ["听到姐姐要结婚的消息，我高兴______！", ["比", "着", "极了", "更"], 2, "高兴极了: vui vô cùng, bổ ngữ mức độ đứng sau 高兴."],
        ["这条裙子不但好看，______很便宜。", ["而且", "所以不", "因为", "如果"], 0, "不但……而且……: không những đẹp mà còn rẻ."],
        ["请选择语序正确的句子。", ["她而且不但会唱歌，会跳舞。", "不但而且她会唱歌，会跳舞。", "她会不但唱歌，而且会跳舞。", "她不但会唱歌，而且会跳舞。"], 3, "Hai vế cùng chủ ngữ 她: đặt 不但 sau chủ ngữ, 而且 ở đầu vế sau."],
        ["不但弟弟喜欢骑车，______姐姐也喜欢骑车。", ["因为", "而且", "着", "如果"], 1, "Hai chủ ngữ khác nhau: 不但弟弟……，而且姐姐也……。"],
        ["这件衣服一百块，那件八十块。哪句话正确？", ["那件比这件贵。", "这件没有那件贵。", "这件比那件贵。", "两件一样贵。"], 2, "100 > 80; A比B贵: món A đắt hơn món B."]
      ]),
      dochieu: {
        doan: "小林想给爸爸买生日礼物。爸爸每天骑自行车上班，那辆车已经用了十年。小林跟妈妈一起去看车。黑色的车九百块，白色的车八百块。妈妈觉得黑色的车不但好看，而且比旧车轻。小林试着骑了一会儿，也觉得很合适。他们最后买了黑色的车。晚上爸爸下班回来，看见新车，高兴极了，马上骑着新车出去转了一圈。",
        pinyin: "Xiǎolín xiǎng gěi bàba mǎi shēngrì lǐwù. Bàba měitiān qí zìxíngchē shàngbān, nà liàng chē yǐjīng yòng le shí nián. Xiǎolín gēn māma yìqǐ qù kàn chē. Hēisè de chē jiǔbǎi kuài, báisè de chē bābǎi kuài. Māma juéde hēisè de chē búdàn hǎokàn, érqiě bǐ jiù chē qīng. Xiǎolín shìzhe qí le yíhuìr, yě juéde hěn héshì. Tāmen zuìhòu mǎi le hēisè de chē. Wǎnshang bàba xiàbān huílái, kànjiàn xīn chē, gāoxìng jí le, mǎshàng qízhe xīn chē chūqù zhuàn le yì quān.",
        cauhoi: quiz([
          ["小林准备给谁买礼物？", ["妈妈", "朋友", "爸爸", "老师"], 2, "给爸爸买生日礼物: mua quà sinh nhật cho bố."],
          ["爸爸的旧车用了多久？", ["十年", "两年", "半年", "五年"], 0, "那辆车已经用了十年: xe cũ dùng được mười năm."],
          ["谁跟小林一起去看车？", ["爸爸", "同学", "姐姐", "妈妈"], 3, "小林跟妈妈一起去看车: Tiểu Lâm đi xem xe cùng mẹ."],
          ["哪辆新车比较便宜？", ["黑色的", "白色的", "两辆一样", "红色的"], 1, "Xe trắng 800 tệ, xe đen 900 tệ; xe trắng rẻ hơn."],
          ["妈妈觉得黑色的车怎么样？", ["比旧车重", "不太好看", "好看，也比旧车轻", "太小了"], 2, "不但好看，而且比旧车轻: đẹp và nhẹ hơn xe cũ."],
          ["他们最后买了哪辆车？", ["黑色的车", "白色的车", "旧车", "没有买车"], 0, "他们最后买了黑色的车: cuối cùng mua xe màu đen."],
          ["爸爸看到礼物以后做了什么？", ["去上班", "去买车", "把车送给别人", "骑新车出去转了一圈"], 3, "马上骑着新车出去转了一圈: bố lập tức đạp xe mới đi một vòng."]
        ])
      }
    },
    {
      sach: "HSK3",
      bai: 8,
      tieude: "Hôm nay tôi xuất viện rồi",
      nghe: {
        doan: "小周以前每天晚上都去体育馆打羽毛球。上个星期三下午，他下楼的时候突然腿疼，妈妈带他去了医院。医生让他住院检查。住院的四天里，妈妈每天中午给他送饭，朋友星期六来看他，还给他带了两本书。今天是星期日，小周终于出院了。他回家以后先洗了个澡，然后给老师打电话，说自己星期二可以回学校上课。老师让他不用担心学习。小周听了，心里很开心。",
        pinyin: "Xiǎozhōu yǐqián měitiān wǎnshang dōu qù tǐyùguǎn dǎ yǔmáoqiú. Shàng ge xīngqīsān xiàwǔ, tā xià lóu de shíhou tūrán tuǐ téng, māma dài tā qù le yīyuàn. Yīshēng ràng tā zhùyuàn jiǎnchá. Zhùyuàn de sì tiān lǐ, māma měitiān zhōngwǔ gěi tā sòng fàn, péngyou xīngqīliù lái kàn tā, hái gěi tā dài le liǎng běn shū. Jīntiān shì xīngqīrì, Xiǎozhōu zhōngyú chūyuàn le. Tā huí jiā yǐhòu xiān xǐ le ge zǎo, ránhòu gěi lǎoshī dǎ diànhuà, shuō zìjǐ xīngqī'èr kěyǐ huí xuéxiào shàngkè. Lǎoshī ràng tā búyòng dānxīn xuéxí. Xiǎozhōu tīng le, xīnli hěn kāixīn.",
        nghia: "Trước đây Tiểu Chu tối nào cũng đến nhà thi đấu đánh cầu lông. Chiều thứ Tư tuần trước, lúc xuống lầu, cậu đột nhiên đau chân, mẹ đưa cậu đến bệnh viện. Bác sĩ cho cậu nhập viện kiểm tra. Trong bốn ngày nằm viện, trưa nào mẹ cũng mang cơm đến, bạn đến thăm vào thứ Bảy và mang cho cậu hai cuốn sách. Hôm nay là Chủ nhật, Tiểu Chu cuối cùng đã xuất viện. Về nhà, cậu tắm trước rồi gọi điện cho giáo viên, nói thứ Ba có thể trở lại trường học. Giáo viên bảo cậu không cần lo chuyện học. Tiểu Chu nghe vậy rất vui trong lòng.",
        cauhoi: quiz([
          ["小周以前晚上常做什么？", ["跑步", "游泳", "打篮球", "打羽毛球"], 3, "以前每天晚上都去体育馆打羽毛球: trước đây thường đánh cầu lông buổi tối."],
          ["小周什么时候突然腿疼？", ["星期一早上", "星期三下午", "星期六晚上", "星期日中午"], 1, "上个星期三下午: chiều thứ Tư tuần trước."],
          ["谁带小周去医院？", ["妈妈", "朋友", "老师", "爸爸"], 0, "妈妈带他去了医院: mẹ đưa cậu đến bệnh viện."],
          ["小周住了几天院？", ["两天", "七天", "四天", "三天"], 2, "住院的四天里: cậu nằm viện bốn ngày."],
          ["妈妈每天什么时候给他送饭？", ["早上", "晚上", "下午", "中午"], 3, "每天中午给他送饭: mẹ mang cơm vào buổi trưa."],
          ["朋友什么时候来看小周？", ["星期三", "星期六", "星期二", "星期五"], 1, "朋友星期六来看他: bạn đến thăm thứ Bảy."],
          ["朋友带了什么给他？", ["两本书", "一斤香蕉", "两张照片", "一件衣服"], 0, "还给他带了两本书: mang hai cuốn sách."],
          ["今天是星期几？", ["星期五", "星期六", "星期日", "星期一"], 2, "今天是星期日: hôm nay Chủ nhật."],
          ["小周回家以后先做了什么？", ["写作业", "打电话", "看书", "洗澡"], 3, "回家以后先洗了个澡: về nhà tắm trước."],
          ["小周说自己哪天可以回学校？", ["星期一", "星期二", "星期三", "星期四"], 1, "星期二可以回学校上课: thứ Ba có thể trở lại trường."]
        ])
      },
      nguphap: quiz([
        ["虽然学汉语不容易，我还是想学______。", ["极了", "着", "下去", "以后"], 2, "学下去: tiếp tục học; 下去 biểu thị sự tiếp diễn về sau."],
        ["别停，请继续说______。", ["下去", "下了", "下着", "下比"], 0, "说下去: nói tiếp, tiếp tục động tác nói."],
        ["请选择“đã nằm viện ba ngày”的正确表达。", ["住院三了天", "住三了院天", "三天住了的院", "住了三天院"], 3, "住院 là từ ly hợp: 住了三天院, thời lượng xen giữa 住 và 院."],
        ["昨天我跟他见______面。", ["面了两次", "了两次", "次两了", "了面两"], 1, "见面 là từ ly hợp; bổ ngữ động lượng đặt giữa: 见了两次面."],
        ["请选择“đã tắm một lần”的正确表达。", ["洗了一澡次", "洗一了次澡", "洗了一次澡", "次洗了一澡"], 2, "洗澡 là từ ly hợp; 洗了一次澡 đặt 一次 giữa 洗 và 澡."],
        ["我姐姐去年出院，现在已经一年了。请选择意思相同的句子。", ["我姐姐出院一年了。", "我姐姐还没出院。", "我姐姐明年出院。", "我姐姐出院一天了。"], 0, "出院一年了: đã một năm kể từ khi xuất viện; 出院 là sự kiện không kéo dài."],
        ["现在八点，学校七点半开门。学校开门______了。", ["两天", "一个月", "明天", "半个小时"], 3, "8:00 − 7:30 = 30 phút; thời lượng tính từ khi mở cửa."],
        ["六点上课，我五点五十到教室。我是在上课______到的。", ["以后", "以前", "下去", "极了"], 1, "Đến lúc 5:50, trước giờ học 6:00: 上课以前."],
        ["他先出院，再给老师打电话。他在出院______给老师打电话。", ["以后", "以前", "之前", "前"], 0, "先……再…… xác định thứ tự; 出院以后 là sau khi xuất viện."],
        ["他三月一号结婚，今天四月一号。他结婚______了。", ["三个月", "一年", "一个月", "一天"], 2, "Từ 1/3 đến 1/4 là một tháng; 结婚一个月了 chỉ thời gian từ lúc kết hôn."]
      ]),
      dochieu: {
        doan: "小吴最近工作很忙，常常晚上十一点以后才睡觉。公司离他家很近，走路只要十五分钟，可是以前他每天都坐车上班。上个月他想改变这个习惯，开始跟同事一起走路去公司。他们星期一到星期五早上七点半在小区门口见面，周末不去公司。一个月过去了，小吴很喜欢这样的生活。下个月他还想继续走下去，并约同事周末一起打羽毛球。",
        pinyin: "Xiǎowú zuìjìn gōngzuò hěn máng, chángcháng wǎnshang shíyī diǎn yǐhòu cái shuìjiào. Gōngsī lí tā jiā hěn jìn, zǒulù zhǐ yào shíwǔ fēnzhōng, kěshì yǐqián tā měitiān dōu zuò chē shàngbān. Shàng ge yuè tā xiǎng gǎibiàn zhège xíguàn, kāishǐ gēn tóngshì yìqǐ zǒulù qù gōngsī. Tāmen xīngqīyī dào xīngqīwǔ zǎoshang qī diǎn bàn zài xiǎoqū ménkǒu jiànmiàn, zhōumò bú qù gōngsī. Yí ge yuè guòqù le, Xiǎowú hěn xǐhuan zhèyàng de shēnghuó. Xià ge yuè tā hái xiǎng jìxù zǒu xiàqu, bìng yuē tóngshì zhōumò yìqǐ dǎ yǔmáoqiú.",
        cauhoi: quiz([
          ["小吴最近常常什么时候睡觉？", ["晚上十点以前", "晚上九点", "晚上十一点以后", "下午五点"], 2, "晚上十一点以后才睡觉: thường ngủ sau 11 giờ tối."],
          ["从小吴家走路到公司要多久？", ["十五分钟", "半个小时", "一个小时", "五分钟"], 0, "走路只要十五分钟: đi bộ chỉ cần 15 phút."],
          ["小吴以前怎么去公司？", ["骑车", "跑步", "走路", "坐车"], 3, "以前他每天都坐车上班: trước đây đi xe đi làm."],
          ["小吴现在跟谁一起走路上班？", ["妈妈", "同事", "老师", "弟弟"], 1, "跟同事一起走路去公司: đi bộ cùng đồng nghiệp."],
          ["他们早上在哪里见面？", ["公司门口", "体育馆", "小区门口", "医院门口"], 2, "在小区门口见面: gặp nhau ở cổng khu dân cư."],
          ["小吴开始走路上班多长时间了？", ["一个月", "一年", "一周", "一天"], 0, "上个月开始，一个月过去了: đã một tháng."],
          ["小吴想跟同事周末做什么？", ["去公司加班", "看电影", "去买衣服", "打羽毛球"], 3, "约同事周末一起打羽毛球: hẹn đồng nghiệp chơi cầu lông cuối tuần."]
        ])
      }
    },
    {
      sach: "HSK3",
      bai: 9,
      tieude: "Đánh không tốt cũng không sao",
      nghe: {
        doan: "学校运动会下个星期五开始。为了参加网球比赛，小陈最近每天放学以后都跟同学小方练习一个小时。今天下午四点，他们带着校园卡来到球场。小陈第一次跟外班的同学打比赛，心里有点儿紧张。刚开始他几乎打不到球，后来越打越好，最后得了六分，可是还是输了。小方告诉他，第一次比赛打不好没关系，主要是能学到东西。他们决定明天下午三点再来练习，然后一起回食堂吃晚饭。",
        pinyin: "Xuéxiào yùndònghuì xià ge xīngqīwǔ kāishǐ. Wèile cānjiā wǎngqiú bǐsài, Xiǎochén zuìjìn měitiān fàngxué yǐhòu dōu gēn tóngxué Xiǎofāng liànxí yí ge xiǎoshí. Jīntiān xiàwǔ sì diǎn, tāmen dàizhe xiàoyuánkǎ láidào qiúchǎng. Xiǎochén dì yī cì gēn wàibān de tóngxué dǎ bǐsài, xīnli yǒudiǎnr jǐnzhāng. Gāng kāishǐ tā jīhū dǎ bu dào qiú, hòulái yuè dǎ yuè hǎo, zuìhòu dé le liù fēn, kěshì háishi shū le. Xiǎofāng gàosu tā, dì yī cì bǐsài dǎ bu hǎo méi guānxi, zhǔyào shì néng xué dào dōngxi. Tāmen juédìng míngtiān xiàwǔ sān diǎn zài lái liànxí, ránhòu yìqǐ huí shítáng chī wǎnfàn.",
        nghia: "Đại hội thể thao của trường bắt đầu vào thứ Sáu tuần sau. Để tham gia thi đấu quần vợt, gần đây ngày nào sau khi tan học Tiểu Trần cũng tập một tiếng với bạn học Tiểu Phương. Bốn giờ chiều hôm nay, họ mang thẻ sinh viên đến sân bóng. Tiểu Trần lần đầu thi đấu với bạn học lớp khác nên hơi hồi hộp. Lúc đầu cậu hầu như không đánh trúng bóng, sau đó càng đánh càng tốt, cuối cùng ghi được sáu điểm nhưng vẫn thua. Tiểu Phương nói lần đầu đánh không tốt cũng không sao, chủ yếu là có thể học được điều gì đó. Họ quyết định ba giờ chiều mai lại đến luyện tập, sau đó cùng về căng tin ăn tối.",
        cauhoi: quiz([
          ["学校运动会什么时候开始？", ["下个星期一", "下个星期五", "这个星期六", "这个星期日"], 1, "下个星期五开始: đại hội bắt đầu thứ Sáu tuần sau."],
          ["小陈想参加什么比赛？", ["篮球比赛", "足球比赛", "羽毛球比赛", "网球比赛"], 3, "为了参加网球比赛: để thi đấu quần vợt."],
          ["小陈最近每天练习多长时间？", ["一个小时", "半个小时", "两个小时", "十分钟"], 0, "每天……练习一个小时: mỗi ngày luyện một tiếng."],
          ["今天下午几点他们来到球场？", ["两点", "三点", "四点", "五点"], 2, "今天下午四点: bốn giờ chiều hôm nay."],
          ["他们去球场带了什么卡？", ["银行卡", "校园卡", "电话卡", "公交卡"], 1, "带着校园卡: mang thẻ trường."],
          ["小陈第一次跟外班同学比赛时心情怎么样？", ["很生气", "很轻松", "很伤心", "有点儿紧张"], 3, "心里有点儿紧张: trong lòng hơi hồi hộp."],
          ["小陈刚开始打得怎么样？", ["几乎打不到球", "每个球都打得很好", "马上得了六分", "比谁都打得好"], 0, "刚开始他几乎打不到球: lúc đầu hầu như không đánh trúng bóng."],
          ["小陈最后得了几分？", ["三分", "四分", "六分", "八分"], 2, "最后得了六分: cuối cùng ghi được sáu điểm."],
          ["小陈最后赢了吗？", ["没有，输了", "赢了", "比赛没开始", "没有参加比赛"], 0, "可是还是输了: cuối cùng vẫn thua."],
          ["他们决定明天下午几点再来练习？", ["两点", "三点", "四点", "六点"], 1, "明天下午三点再来练习: ba giờ chiều mai lại đến tập."]
        ])
      },
      nguphap: quiz([
        ["______参加学校的运动会，他们天天练习。", ["虽然", "但是", "为了", "而且"], 2, "为了 + mục đích: để tham gia đại hội thể thao, họ tập hằng ngày."],
        ["请选择表示目的的句子。", ["为了提高水平，他每天练网球。", "因为下雨，他没去球场。", "虽然很累，他还是来了。", "他不但会打网球，而且会游泳。"], 0, "为了提高水平 nêu mục đích của việc tập quần vợt hằng ngày."],
        ["这本书的字太小了，我没戴眼镜，看______清楚。", ["了", "得", "着", "不"], 3, "看不清楚: không thể nhìn rõ do điều kiện không cho phép."],
        ["门太小，这张大桌子搬______进去。", ["得", "不", "着", "过"], 1, "搬不进去: không thể chuyển vào; V + 不 + bổ ngữ xu hướng."],
        ["声音很清楚，我在后面也听______见。", ["了", "不", "得", "着"], 2, "听得见: có thể nghe thấy; 得 chèn giữa động từ và bổ ngữ."],
        ["请选择询问能不能完成任务的句子。", ["你今天做得完做不完？", "你昨天做了什么？", "你做了多久？", "你做完以后去哪儿？"], 0, "做得完做不完 là dạng câu hỏi khẳng định–phủ định của bổ ngữ khả năng."],
        ["这道题太难了，我想了很久还是______。", ["想好了", "想得出", "想着办法", "想不出来"], 3, "想不出来: không nghĩ ra được, phù hợp với bối cảnh đề quá khó."],
        ["Điền cặp từ diễn đạt “Càng luyện tập, anh ấy càng đánh tốt”: 他______练习，打得______好。", ["再……就", "越……越", "又……也", "不但……而且"], 1, "Điền thành 他越练习，打得越好: càng luyện càng đánh tốt."],
        ["请选择意思相同的句子：随着练习次数增加，他打球越来越好。", ["他不想练习打球。", "他练得越多，打得越差。", "他练得越多，打得越好。", "他从来没练过球。"], 2, "越A越B biểu thị hai mức độ biến đổi tương ứng; luyện càng nhiều thì chơi càng tốt."],
        ["这篇文章生词太多，我读了三遍还是______。", ["看不懂", "看得懂", "看完了", "看着书"], 0, "看不懂: không thể đọc hiểu; 生词太多 giải thích nguyên nhân."]
      ]),
      dochieu: {
        doan: "星期六，大学里有一场篮球比赛。小罗是班里最矮的男生，但他很喜欢打篮球。为了这次比赛，他和同学练了两个星期。比赛开始以后，他发现对方的运动员又高又快，自己有几次没接住球。他没有放弃，越打越有信心。最后他们班以二十四比二十二赢了比赛。老师说，小罗不但认真练习，而且懂得跟别人一起努力。小罗觉得，得到好成绩很开心，不过和同学一起运动也很重要。",
        pinyin: "Xīngqīliù, dàxué li yǒu yì chǎng lánqiú bǐsài. Xiǎoluó shì bān li zuì ǎi de nánshēng, dàn tā hěn xǐhuan dǎ lánqiú. Wèile zhè cì bǐsài, tā hé tóngxué liàn le liǎng ge xīngqī. Bǐsài kāishǐ yǐhòu, tā fāxiàn duìfāng de yùndòngyuán yòu gāo yòu kuài, zìjǐ yǒu jǐ cì méi jiē zhù qiú. Tā méiyǒu fàngqì, yuè dǎ yuè yǒu xìnxīn. Zuìhòu tāmen bān yǐ èrshísì bǐ èrshí'èr yíng le bǐsài. Lǎoshī shuō, Xiǎoluó búdàn rènzhēn liànxí, érqiě dǒngde gēn biérén yìqǐ nǔlì. Xiǎoluó juéde, dédào hǎo chéngjì hěn kāixīn, búguò hé tóngxué yìqǐ yùndòng yě hěn zhòngyào.",
        cauhoi: quiz([
          ["这场篮球比赛在星期几举行？", ["星期六", "星期三", "星期五", "星期日"], 0, "星期六，大学里有一场篮球比赛: trận bóng diễn ra thứ Bảy."],
          ["小罗在班里的男生中有什么特点？", ["最高", "跑得最快", "最矮", "年龄最大"], 2, "小罗是班里最矮的男生: Tiểu La thấp nhất trong số nam sinh."],
          ["为了比赛，小罗和同学练了多久？", ["三天", "两个星期", "两个月", "一个星期"], 1, "练了两个星期: luyện tập hai tuần."],
          ["小罗发现对方的运动员怎么样？", ["很矮", "动作很慢", "不喜欢篮球", "又高又快"], 3, "对方的运动员又高又快: đối phương vừa cao vừa nhanh."],
          ["比赛中小罗遇到了什么问题？", ["有几次没接住球", "没找到球场", "忘了比赛时间", "没有参加比赛"], 0, "自己有几次没接住球: có vài lần cậu không bắt được bóng."],
          ["最后小罗班的比赛成绩是什么？", ["二十二比二十四输了", "两队得分一样", "二十四比二十二赢了", "比赛取消了"], 2, "以二十四比二十二赢了比赛: thắng với tỉ số 24–22."],
          ["除了得到好成绩，小罗还觉得什么很重要？", ["买新的球鞋", "和同学一起运动", "每次都得最高分", "自己一个人练球"], 1, "和同学一起运动也很重要: chơi thể thao cùng các bạn cũng quan trọng."]
        ])
      }
    }
  ];
})();
