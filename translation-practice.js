// Câu luyện dịch bổ sung tự soạn, độc lập với dữ liệu giáo trình.
(function(root){
  "use strict";
  const rows={
    1:[
      ["Tôi là sinh viên.","我是大学生。","Wǒ shì dàxuéshēng.","Chủ ngữ + 是 + danh từ."],
      ["Hôm nay tôi học tiếng Trung.","今天我学习汉语。","Jīntiān wǒ xuéxí Hànyǔ.","Trạng ngữ thời gian đứng trước động từ.",["我今天学习汉语","今天我学汉语","我今天学汉语"]],
      ["Bạn tên là gì?","你叫什么名字？","Nǐ jiào shénme míngzi?","Từ nghi vấn 什么 nằm ở vị trí thông tin cần hỏi."],
      ["Tôi muốn uống nước.","我想喝水。","Wǒ xiǎng hē shuǐ.","想 + động từ diễn đạt mong muốn."],
      ["Nhà tôi có ba người.","我家有三口人。","Wǒ jiā yǒu sān kǒu rén.","有 chỉ sự tồn tại; 口 là lượng từ chỉ thành viên.",["我家有三个人"]],
      ["Mẹ tôi ở nhà.","我妈妈在家。","Wǒ māma zài jiā.","在 + địa điểm."],
      ["Tôi không quen người đó.","我不认识那个人。","Wǒ bú rènshi nà ge rén.","不 phủ định động từ 认识."],
      ["Bạn có thích uống trà không?","你喜欢喝茶吗？","Nǐ xǐhuan hē chá ma?","吗 ở cuối câu hỏi có/không.",["你喜不喜欢喝茶"]],
      ["Ngày mai chúng tôi đi trường học.","明天我们去学校。","Míngtiān wǒmen qù xuéxiào.","Thời gian + chủ ngữ + 去 + địa điểm.",["我们明天去学校"]],
      ["Bây giờ là tám giờ.","现在八点。","Xiànzài bā diǎn.","Diễn đạt giờ bằng số + 点.",["现在是八点","现在八点钟","现在是八点钟"]],
      ["Tôi mua hai quyển sách.","我买两本书。","Wǒ mǎi liǎng běn shū.","两 + lượng từ 本 + 书."],
      ["Chiếc cốc này bao nhiêu tiền?","这个杯子多少钱？","Zhè ge bēizi duōshao qián?","多少 + 钱 hỏi giá tiền.",["这个杯子要多少钱"]]
    ],
    2:[
      ["Tôi cao hơn em trai.","我比弟弟高。","Wǒ bǐ dìdi gāo.","A + 比 + B + tính từ."],
      ["Hôm qua tôi đã mua một ít trái cây.","昨天我买了一些水果。","Zuótiān wǒ mǎi le yìxiē shuǐguǒ.","了 sau động từ biểu thị hành động đã xảy ra.",["我昨天买了一些水果","昨天我买了一点水果","我昨天买了一点水果"]],
      ["Anh ấy đang xem tivi.","他正在看电视。","Tā zhèngzài kàn diànshì.","正在 + động từ nhấn mạnh quá trình.",["他在看电视","他正看电视"]],
      ["Tôi chưa ăn cơm.","我还没吃饭。","Wǒ hái méi chīfàn.","还没 + động từ: vẫn chưa.",["我还没有吃饭"]],
      ["Xin bạn nói chậm một chút.","请你说慢一点儿。","Qǐng nǐ shuō màn yìdiǎnr.","Bổ ngữ trạng thái đơn giản với 慢一点儿.",["请你说慢一点","请说慢一点儿","请说慢一点","请你说得慢一点儿","请你说得慢一点"]],
      ["Từ nhà đến trường rất gần.","从家到学校很近。","Cóng jiā dào xuéxiào hěn jìn.","从…到… diễn đạt hai mốc.",["家离学校很近"]],
      ["Tôi đã học tiếng Trung được một năm rồi.","我学汉语一年了。","Wǒ xué Hànyǔ yì nián le.","Thời lượng + 了 cuối câu diễn đạt tình trạng kéo dài.",["我学习汉语一年了","我已经学汉语一年了","我学了一年汉语了","我已经学习汉语一年了"]],
      ["Tôi cảm thấy hôm nay hơi lạnh.","我觉得今天有点儿冷。","Wǒ juéde jīntiān yǒudiǎnr lěng.","有点儿 thường đứng trước tính từ.",["我觉得今天有点冷","今天我觉得有点儿冷","今天我觉得有点冷"]],
      ["Bạn muốn ăn cơm hay ăn mì?","你想吃米饭还是面条？","Nǐ xiǎng chī mǐfàn háishi miàntiáo?","还是 dùng trong câu hỏi lựa chọn.",["你想吃米饭还是吃面条"]],
      ["Tôi giúp bạn mua vé nhé.","我帮你买票吧。","Wǒ bāng nǐ mǎi piào ba.","帮 + người + động từ; 吧 đề nghị nhẹ nhàng."],
      ["Bởi vì trời mưa nên tôi không ra ngoài.","因为下雨，所以我不出去。","Yīnwèi xiàyǔ, suǒyǐ wǒ bù chūqù.","因为…所以… nêu nguyên nhân và kết quả.",["因为下雨我不出去","下雨了所以我不出去"]],
      ["Sau khi ăn cơm, tôi đi bộ.","吃完饭以后，我去散步。","Chī wán fàn yǐhòu, wǒ qù sànbù.","Động từ + 完 + tân ngữ + 以后.",["吃饭以后我去散步","我吃完饭以后去散步","我吃完饭后去散步"]]
    ],
    3:[
      ["Tôi đã làm xong bài tập rồi.","我已经做完作业了。","Wǒ yǐjīng zuò wán zuòyè le.","完 là bổ ngữ kết quả.",["我已经把作业做完了","我已经完成作业了"]],
      ["Bạn có thể giúp tôi mở cửa sổ không?","你能帮我打开窗户吗？","Nǐ néng bāng wǒ dǎkāi chuānghu ma?","能 + động từ; 帮 + người + hành động.",["你可以帮我打开窗户吗"]],
      ["Anh ấy nói tiếng Trung rất lưu loát.","他汉语说得很流利。","Tā Hànyǔ shuō de hěn liúlì.","Động từ + 得 + bổ ngữ mức độ.",["他说汉语说得很流利","他的汉语说得很流利"]],
      ["Tôi vừa nghe nhạc vừa dọn phòng.","我一边听音乐，一边打扫房间。","Wǒ yìbiān tīng yīnyuè, yìbiān dǎsǎo fángjiān.","一边…一边… hai hành động đồng thời.",["我一边打扫房间一边听音乐"]],
      ["Nếu ngày mai trời đẹp, chúng ta đi công viên.","如果明天天气好，我们就去公园。","Rúguǒ míngtiān tiānqì hǎo, wǒmen jiù qù gōngyuán.","如果…就… diễn đạt điều kiện.",["要是明天天气好我们就去公园"]],
      ["Tôi đã từng đến Thượng Hải một lần.","我去过上海一次。","Wǒ qù guo Shànghǎi yí cì.","过 biểu thị kinh nghiệm; 一次 chỉ số lần.",["我去过一次上海","我曾经去过上海一次"]],
      ["Tôi không chỉ thích đọc sách mà còn thích xem phim.","我不但喜欢看书，而且喜欢看电影。","Wǒ búdàn xǐhuan kàn shū, érqiě xǐhuan kàn diànyǐng.","不但…而且… biểu thị tăng tiến.",["我不仅喜欢看书而且喜欢看电影","我不但喜欢读书还喜欢看电影"]],
      ["Cuốn sách này dễ hơn cuốn sách kia nhiều.","这本书比那本书容易多了。","Zhè běn shū bǐ nà běn shū róngyì duō le.","比…多了 diễn đạt chênh lệch lớn.",["这本书比那本书简单多了"]],
      ["Tôi đến muộn vì không bắt kịp xe buýt.","我因为没赶上公共汽车，所以迟到了。","Wǒ yīnwèi méi gǎnshàng gōnggòng qìchē, suǒyǐ chídào le.","赶上 là động từ chỉ bắt kịp.",["因为我没赶上公共汽车所以迟到了","因为没赶上公交车我迟到了"]],
      ["Càng luyện tập, tôi càng tự tin.","我越练习越有信心。","Wǒ yuè liànxí yuè yǒu xìnxīn.","越…越… mức độ thay đổi theo điều kiện.",["我越练习越自信"]],
      ["Tôi mất nửa tiếng mới tìm được địa điểm đó.","我花了半个小时才找到那个地方。","Wǒ huā le bàn ge xiǎoshí cái zhǎodào nà ge dìfang.","才 nhấn mạnh thời gian tương đối muộn.",["我用了半个小时才找到那个地方"]],
      ["Hãy đặt chìa khóa lên bàn.","请把钥匙放在桌子上。","Qǐng bǎ yàoshi fàng zài zhuōzi shàng.","Câu chữ 把 nhấn mạnh xử lý đối tượng.",["请你把钥匙放在桌子上"]]
    ],
    4:[
      ["Dù bận đến đâu, tôi vẫn kiên trì học mỗi ngày.","无论多忙，我都坚持每天学习。","Wúlùn duō máng, wǒ dōu jiānchí měitiān xuéxí.","无论…都… điều kiện không hạn chế.",["不管多忙我都坚持每天学习","无论我有多忙我都坚持每天学习"]],
      ["Chỉ cần chuẩn bị đầy đủ thì không cần lo lắng.","只要准备充分，就不用担心。","Zhǐyào zhǔnbèi chōngfèn, jiù bú yòng dānxīn.","只要…就… điều kiện đủ.",["只要做好充分的准备就不用担心"]],
      ["Mặc dù kế hoạch thay đổi nhưng mục tiêu vẫn không đổi.","虽然计划变了，但是目标没有变。","Suīrán jìhuà biàn le, dànshì mùbiāo méiyǒu biàn.","虽然…但是… chuyển ngoặt.",["虽然计划改变了但是目标没变"]],
      ["Tôi không thể quyết định trước khi hiểu rõ tình hình.","在了解清楚情况之前，我不能做决定。","Zài liǎojiě qīngchu qíngkuàng zhīqián, wǒ bù néng zuò juédìng.","在…之前 diễn tả trước một sự kiện.",["在弄清楚情况之前我不能做决定"]],
      ["Vấn đề này không khó như chúng ta tưởng tượng.","这个问题没有我们想象的那么难。","Zhè ge wèntí méiyǒu wǒmen xiǎngxiàng de nàme nán.","没有…那么… so sánh không bằng.",["这个问题没有我们想的那么难"]],
      ["Anh ấy vừa học vừa tích lũy kinh nghiệm làm việc.","他一边学习，一边积累工作经验。","Tā yìbiān xuéxí, yìbiān jīlěi gōngzuò jīngyàn.","积累经验 là kết hợp từ thường dùng."],
      ["Thay vì lo lắng về kết quả, chi bằng tập trung nỗ lực.","与其担心结果，不如专心努力。","Yǔqí dānxīn jiéguǒ, bùrú zhuānxīn nǔlì.","与其…不如… lựa chọn phương án tốt hơn."],
      ["Chúng tôi phải tìm cách giải quyết vấn đề này.","我们必须想办法解决这个问题。","Wǒmen bìxū xiǎng bànfǎ jiějué zhè ge wèntí.","想办法 + động từ diễn đạt tìm biện pháp.",["我们一定要想办法解决这个问题"]],
      ["Nhờ sự giúp đỡ của bạn, công việc được hoàn thành đúng hạn.","多亏你的帮助，工作才按时完成。","Duōkuī nǐ de bāngzhù, gōngzuò cái ànshí wánchéng.","多亏 diễn đạt nhờ điều kiện có lợi.",["多亏了你的帮助工作才按时完成","多亏你的帮助我们才按时完成了工作"]],
      ["Sau khi thảo luận, mọi người cuối cùng đã đạt được sự đồng thuận.","经过讨论，大家终于达成了一致意见。","Jīngguò tǎolùn, dàjiā zhōngyú dáchéng le yízhì yìjiàn.","经过 + quá trình; 达成一致意见 là đạt đồng thuận.",["经过讨论大家终于达成一致"]],
      ["Nếu không sắp xếp thời gian hợp lý thì hiệu suất sẽ bị ảnh hưởng.","如果不合理安排时间，效率就会受到影响。","Rúguǒ bù hélǐ ānpái shíjiān, xiàolǜ jiù huì shòudào yǐngxiǎng.","受到影响 chỉ chịu tác động.",["要是不合理安排时间效率就会受到影响"]],
      ["Cùng với sự tiến bộ của công nghệ, cách học cũng không ngừng thay đổi.","随着技术的进步，学习方式也在不断变化。","Suízhe jìshù de jìnbù, xuéxí fāngshì yě zài búduàn biànhuà.","随着… diễn tả sự biến đổi đồng thời.",["随着科技的进步学习方式也在不断变化"]]
    ]
  };
  root.HSKExtraTranslations=Object.fromEntries(Object.entries(rows).map(([level,items])=>[level,items.map(([vi,zh,py,explanation,zhAlternatives=[]],i)=>({id:"extra-"+level+"-"+(i+1),vi,zh,py,explanation,zhAlternatives}))]));
})(window);
