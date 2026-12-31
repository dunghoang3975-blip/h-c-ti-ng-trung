// Original practice materials, not official test items. Source only for the format:
// https://admin.chinesetest.cn/gonewcontent.do?flag=kdnew&id=40576416
(function(root){
"use strict";
const source="https://admin.chinesetest.cn/gonewcontent.do?flag=kdnew&id=40576416";
const sections=[
  {id:"repeat",name:"Nghe và nhắc lại",zh:"听后重复",count:10,seconds:180},
  {id:"picture",name:"Miêu tả tranh",zh:"看图说话",count:2,seconds:240},
  {id:"answer",name:"Trả lời câu hỏi",zh:"回答问题",count:2,seconds:240}
];
const repeat=[
[
["我今天下午有一个重要的会议。","Wǒ jīntiān xiàwǔ yǒu yí ge zhòngyào de huìyì.","Chiều nay tôi có một cuộc họp quan trọng."],
["坐地铁比坐公共汽车快得多。","Zuò dìtiě bǐ zuò gōnggòng qìchē kuài de duō.","Đi tàu điện ngầm nhanh hơn đi xe buýt nhiều."],
["她已经把作业交给老师了。","Tā yǐjīng bǎ zuòyè jiāo gěi lǎoshī le.","Cô ấy đã nộp bài tập cho giáo viên rồi."],
["天气虽然很冷，可是大家都来了。","Tiānqì suīrán hěn lěng, kěshì dàjiā dōu lái le.","Tuy trời rất lạnh nhưng mọi người đều đến."],
["你最好提前半个小时到车站。","Nǐ zuìhǎo tíqián bàn ge xiǎoshí dào chēzhàn.","Tốt nhất bạn nên đến nhà ga sớm nửa tiếng."],
["我一边整理房间，一边听音乐。","Wǒ yìbiān zhěnglǐ fángjiān, yìbiān tīng yīnyuè.","Tôi vừa dọn phòng vừa nghe nhạc."],
["如果明天不下雨，我们就去爬山。","Rúguǒ míngtiān bú xiàyǔ, wǒmen jiù qù páshān.","Nếu mai không mưa thì chúng tôi đi leo núi."],
["这家饭馆的服务比以前好多了。","Zhè jiā fànguǎn de fúwù bǐ yǐqián hǎo duō le.","Dịch vụ của quán ăn này tốt hơn trước nhiều."],
["他不但喜欢学习汉语，而且经常练习口语。","Tā búdàn xǐhuan xuéxí Hànyǔ, érqiě jīngcháng liànxí kǒuyǔ.","Anh ấy không những thích học tiếng Trung mà còn thường xuyên luyện nói."],
["为了提高自己的水平，我每天坚持听半个小时的中文。","Wèile tígāo zìjǐ de shuǐpíng, wǒ měitiān jiānchí tīng bàn ge xiǎoshí de Zhōngwén.","Để nâng cao trình độ, mỗi ngày tôi kiên trì nghe tiếng Trung nửa giờ."]
],
[
["请问，这附近有没有一家银行？","Qǐngwèn, zhè fùjìn yǒu méiyǒu yì jiā yínháng?","Xin hỏi, gần đây có ngân hàng không?"],
["他昨天晚上睡得特别晚。","Tā zuótiān wǎnshang shuì de tèbié wǎn.","Hôm qua anh ấy ngủ rất muộn."],
["我把手机忘在办公室里了。","Wǒ bǎ shǒujī wàng zài bàngōngshì li le.","Tôi để quên điện thoại ở văn phòng rồi."],
["这件衣服的颜色很适合你。","Zhè jiàn yīfu de yánsè hěn shìhé nǐ.","Màu của bộ quần áo này rất hợp với bạn."],
["因为路上堵车，所以我迟到了。","Yīnwèi lùshang dǔchē, suǒyǐ wǒ chídào le.","Vì đường tắc nên tôi đến muộn."],
["我们只要认真准备，就不会太紧张。","Wǒmen zhǐyào rènzhēn zhǔnbèi, jiù bú huì tài jǐnzhāng.","Chỉ cần chuẩn bị nghiêm túc thì chúng ta sẽ không quá căng thẳng."],
["这本书是我上个月在网上买的。","Zhè běn shū shì wǒ shàng ge yuè zài wǎngshàng mǎi de.","Cuốn sách này là tôi mua trên mạng tháng trước."],
["等你忙完以后，我们再一起吃饭吧。","Děng nǐ máng wán yǐhòu, wǒmen zài yìqǐ chīfàn ba.","Đợi bạn làm xong việc, chúng ta lại cùng ăn cơm nhé."],
["尽管这次考试有点儿难，我还是尽力完成了。","Jǐnguǎn zhè cì kǎoshì yǒudiǎnr nán, wǒ háishi jìnlì wánchéng le.","Mặc dù kỳ thi này hơi khó, tôi vẫn cố gắng hoàn thành."],
["遇到困难的时候，和朋友商量一下也许会有新的办法。","Yùdào kùnnan de shíhou, hé péngyou shāngliang yíxià yěxǔ huì yǒu xīn de bànfǎ.","Khi gặp khó khăn, bàn bạc với bạn bè có lẽ sẽ có cách mới."]
],
[
["周末我打算去公园散步。","Zhōumò wǒ dǎsuàn qù gōngyuán sànbù.","Cuối tuần tôi định đi dạo trong công viên."],
["妹妹的房间收拾得很干净。","Mèimei de fángjiān shōushi de hěn gānjìng.","Phòng của em gái được dọn rất sạch."],
["请你帮我把这封信寄出去。","Qǐng nǐ bāng wǒ bǎ zhè fēng xìn jì chūqu.","Phiền bạn giúp tôi gửi lá thư này đi."],
["最近我对中国的历史越来越感兴趣。","Zuìjìn wǒ duì Zhōngguó de lìshǐ yuèláiyuè gǎn xìngqù.","Gần đây tôi ngày càng hứng thú với lịch sử Trung Quốc."],
["我参加过一次这样的活动。","Wǒ cānjiā guo yí cì zhèyàng de huódòng.","Tôi đã từng tham gia một hoạt động như vậy."],
["由于身体不舒服，他今天没有来上班。","Yóuyú shēntǐ bù shūfu, tā jīntiān méiyǒu lái shàngbān.","Do không khỏe nên hôm nay anh ấy không đi làm."],
["这个问题看起来简单，其实并不容易回答。","Zhè ge wèntí kàn qǐlai jiǎndān, qíshí bìng bù róngyì huídá.","Vấn đề này trông đơn giản nhưng thực ra không dễ trả lời."],
["我希望毕业以后能找到一份适合自己的工作。","Wǒ xīwàng bìyè yǐhòu néng zhǎodào yí fèn shìhé zìjǐ de gōngzuò.","Tôi hy vọng sau tốt nghiệp có thể tìm được công việc phù hợp."],
["除了学习课本上的知识，我们还需要多参加实践。","Chúle xuéxí kèběn shàng de zhīshi, wǒmen hái xūyào duō cānjiā shíjiàn.","Ngoài học kiến thức trong sách, chúng ta còn cần thực hành nhiều."],
["虽然每个人的学习方法不一样，但是坚持下去一定会有进步。","Suīrán měi ge rén de xuéxí fāngfǎ bù yíyàng, dànshì jiānchí xiàqu yídìng huì yǒu jìnbù.","Tuy phương pháp học của mỗi người khác nhau, nhưng kiên trì thì nhất định sẽ tiến bộ."]
]
];
const picture=[
[
["library","图书馆里学习","Học ở thư viện","图书馆、复习、认真、安静、提高","Địa điểm → Người & đồ vật → Hành động → Suy nghĩ","这张照片是在图书馆拍的。一位年轻人坐在桌子旁，桌上有书和笔记本。她正在认真地学习，好像在准备考试。图书馆里很安静，很适合学习。我觉得在这样的环境里，人们可以更专心，也能提高学习效率。","Bức ảnh chụp ở thư viện. Một người trẻ ngồi cạnh bàn, trên bàn có sách và vở. Cô ấy đang học chăm chú, dường như chuẩn bị thi. Thư viện yên tĩnh, thích hợp học tập. Tôi nghĩ môi trường như vậy giúp tập trung và học hiệu quả."],
["cooking","一起做饭","Cùng nhau nấu ăn","厨房、蔬菜、准备、合作、健康","Bối cảnh → Việc mỗi người làm → Không khí → Nhận xét","照片里有两个人，他们正在厨房里准备晚饭。一个人在处理蔬菜，另一个人在忙着做饭。桌上放着一些食材，看起来很新鲜。他们一起合作，所以准备晚饭并不太辛苦。我认为自己做饭不但可以节省钱，而且比较健康。","Trong ảnh có hai người đang chuẩn bị bữa tối. Một người sơ chế rau, người kia bận nấu ăn. Trên bàn có nguyên liệu trông rất tươi. Họ hợp tác nên chuẩn bị bữa tối không quá vất vả. Tôi nghĩ tự nấu vừa tiết kiệm vừa lành mạnh."]
],
[
["bus","雨天等车","Đợi xe ngày mưa","下雨、雨伞、公交车、着急、交通","Thời tiết → Địa điểm → Hành động → Cảm nhận","从照片上看，今天正在下雨。几个人站在公交车站等车，有的人拿着雨伞。一辆公交车好像快要开过来了。下雨天出门不太方便，不过坐公共汽车可以减少交通压力。如果我是他们，我会提前出发，以免上班或者上学迟到。","Nhìn ảnh thì hôm nay trời mưa. Vài người đứng ở bến đợi xe, có người cầm ô. Một chiếc xe buýt dường như sắp tới. Ngày mưa đi lại không thuận tiện nhưng xe buýt giúp giảm áp lực giao thông. Nếu là họ, tôi sẽ xuất phát sớm để tránh muộn."],
["office","同事讨论工作","Đồng nghiệp thảo luận công việc","办公室、同事、讨论、建议、解决","Người & nơi chốn → Đang làm gì → Vì sao → Ý kiến","这张照片里的几个人好像是同事。他们围在办公桌旁，一边看电脑，一边讨论工作。其中一个人正在介绍自己的想法，其他人认真地听。我猜他们正在解决一个工作上的问题。遇到困难时，大家一起讨论往往比一个人想办法更有效。","Những người trong ảnh có vẻ là đồng nghiệp. Họ quanh bàn làm việc, vừa xem máy tính vừa bàn công việc. Một người trình bày ý tưởng, những người khác lắng nghe. Tôi đoán họ đang giải quyết một vấn đề. Khi gặp khó khăn, thảo luận chung thường hiệu quả hơn tự tìm cách."]
],
[
["picnic","周末去野餐","Dã ngoại cuối tuần","公园、家人、野餐、放松、陪伴","Nơi chốn → Thành viên → Hoạt động → Lợi ích","照片里的一家人在公园里野餐。天气看起来很好，周围有很多树。他们坐在草地上，旁边放着一些食物。平时大人可能工作很忙，周末终于有时间陪孩子。我觉得和家人一起到户外活动，既能放松心情，又能增进感情。","Một gia đình trong ảnh đang dã ngoại ở công viên. Thời tiết có vẻ đẹp, quanh đó có nhiều cây. Họ ngồi trên bãi cỏ, cạnh đó có đồ ăn. Có thể bình thường người lớn bận, cuối tuần mới có thời gian với con. Tôi nghĩ hoạt động ngoài trời cùng gia đình vừa thư giãn vừa gắn kết."],
["shop","在商店买衣服","Mua quần áo tại cửa hàng","商店、顾客、服务员、试穿、合适","Địa điểm → Người → Tư vấn → Quyết định","照片上的两个人在一家服装店里。一个人可能是顾客，另一个人可能是服务员。他们正在看一件衣服，讨论颜色和大小。买衣服的时候，我觉得除了价格，还应该考虑质量和是否合适。如果服务员能耐心地介绍，顾客就更容易做出决定。","Hai người ở một cửa hàng quần áo. Một người có thể là khách, người kia là nhân viên. Họ đang xem một bộ quần áo và bàn màu sắc, kích cỡ. Khi mua, ngoài giá nên xem chất lượng và độ vừa. Nhân viên tư vấn kiên nhẫn thì khách dễ quyết định hơn."]
]
];
const answers=[
[
["你为什么学习汉语？","Nǐ wèishénme xuéxí Hànyǔ?","Tại sao bạn học tiếng Trung?","Lý do ban đầu → Lợi ích → Cách học → Mục tiêu","我学习汉语有两个主要原因。首先，我对中国的文化很感兴趣，希望能看懂中文电影和书。其次，我觉得汉语对将来的工作很有帮助。刚开始学习的时候，汉字和声调对我来说都很难。现在，我每天复习生词，还找机会跟别人用汉语交流。只要坚持练习，我相信自己的口语一定会越来越好。","Tôi học tiếng Trung vì hai lý do. Trước hết tôi quan tâm văn hóa Trung Quốc, muốn hiểu phim và sách tiếng Trung. Tiếp theo, tiếng Trung có ích cho công việc tương lai. Lúc đầu chữ Hán và thanh điệu đều khó. Bây giờ tôi ôn từ mỗi ngày và tìm cơ hội giao tiếp. Kiên trì luyện tập, tôi tin khả năng nói sẽ tiến bộ."],
["你平时怎样安排学习时间？","Nǐ píngshí zěnyàng ānpái xuéxí shíjiān?","Bạn thường sắp xếp thời gian học thế nào?","Thói quen → Kế hoạch → Ví dụ → Kết luận","我平时会根据自己的课程来安排学习时间。每天晚上，我先完成学校的作业，然后复习当天学过的内容。如果还有时间，我就练习半个小时的汉语听力。周末我会检查这一周的学习情况，找出没有掌握的知识。对我来说，合理安排时间比一次学很多小时更重要。这样既能提高效率，也不会太累。","Tôi sắp xếp thời gian theo lịch học. Mỗi tối làm xong bài tập rồi ôn nội dung trong ngày. Nếu còn thời gian, tôi luyện nghe nửa giờ. Cuối tuần tôi kiểm tra kiến thức chưa nắm. Sắp xếp hợp lý quan trọng hơn học nhiều giờ một lần, vừa hiệu quả vừa đỡ mệt."]
],
[
["你更喜欢一个人旅行还是跟朋友一起旅行？为什么？","Nǐ gèng xǐhuan yí ge rén lǚxíng háishi gēn péngyou yìqǐ lǚxíng? Wèishénme?","Bạn thích du lịch một mình hay cùng bạn bè hơn? Vì sao?","Lựa chọn → Hai lý do → Ví dụ → Kết luận","我更喜欢跟朋友一起旅行。第一，大家可以互相照顾，遇到问题也能一起想办法。第二，我们可以分享有趣的经历，还可以一起拍照、尝当地的美食。当然，一个人旅行也有好处，比如安排时间比较自由。但是对我来说，和朋友一起旅行更热闹，也能留下更多美好的回忆。","Tôi thích du lịch cùng bạn bè hơn. Thứ nhất mọi người chăm sóc nhau, cùng giải quyết vấn đề. Thứ hai có thể chia sẻ trải nghiệm, chụp ảnh và thử đồ ăn địa phương. Dĩ nhiên đi một mình tự do hơn. Nhưng với tôi, đi cùng bạn bè vui hơn và có nhiều kỷ niệm."],
["遇到困难时，你通常怎么解决？","Yùdào kùnnan shí, nǐ tōngcháng zěnme jiějué?","Khi gặp khó khăn bạn thường giải quyết thế nào?","Bình tĩnh → Phân tích → Nhờ hỗ trợ → Ví dụ","遇到困难的时候，我首先会让自己冷静下来。然后，我会想一想问题的原因，看看能不能自己解决。如果问题太难，我会向老师或者有经验的朋友请教。比如，我以前有一道题怎么也做不出来，后来跟同学讨论才明白。通过这件事，我发现遇到困难并不可怕，重要的是找到合适的方法。","Khi gặp khó khăn, trước hết tôi bình tĩnh. Sau đó tìm nguyên nhân và xem có tự giải quyết được không. Nếu quá khó, tôi hỏi giáo viên hoặc bạn có kinh nghiệm. Ví dụ một bài tập khó, tôi thảo luận cùng bạn mới hiểu. Tôi nhận ra khó khăn không đáng sợ, quan trọng là tìm đúng phương pháp."]
],
[
["你认为大学生应该怎样为将来做准备？","Nǐ rènwéi dàxuéshēng yīnggāi zěnyàng wèi jiānglái zuò zhǔnbèi?","Bạn nghĩ sinh viên nên chuẩn bị thế nào cho tương lai?","Quan điểm → Kiến thức → Kỹ năng → Trải nghiệm","我觉得大学生应该从几个方面为将来做准备。首先，要认真学习专业知识，因为这是找工作的重要基础。其次，还应该提高沟通能力和外语水平。此外，有机会的话，可以参加实习或者社会实践，了解真实的工作环境。只有把知识和实践结合起来，我们才能更好地适应将来的生活。","Tôi nghĩ sinh viên nên chuẩn bị từ vài phương diện. Đầu tiên học nghiêm túc kiến thức chuyên ngành vì là nền tảng tìm việc. Thứ hai nâng cao giao tiếp và ngoại ngữ. Nếu có cơ hội, đi thực tập hoặc hoạt động thực tế để hiểu môi trường làm việc. Kết hợp kiến thức với thực hành giúp thích nghi tốt hơn."],
["你喜欢在网上买东西吗？说说你的理由。","Nǐ xǐhuan zài wǎngshàng mǎi dōngxi ma? Shuōshuo nǐ de lǐyóu.","Bạn có thích mua đồ trên mạng không? Hãy nói lý do.","Quan điểm → Ưu điểm → Hạn chế → Thói quen","我比较喜欢在网上买东西，因为这样很方便。即使没有时间去商店，我也能用手机比较不同商品的价格。网上的选择通常也比较多。不过，有些东西在网上看起来不错，收到以后却不一定合适。所以买衣服或者比较贵的东西时，我会先看评价，再仔细考虑。我觉得购物时最重要的是根据自己的实际需要做决定。","Tôi khá thích mua hàng trên mạng vì tiện. Dù không có thời gian đi cửa hàng, tôi có thể so sánh giá bằng điện thoại. Lựa chọn thường cũng nhiều. Nhưng có món nhìn đẹp trên mạng, nhận hàng lại không phù hợp. Vì vậy với quần áo hoặc đồ đắt, tôi xem đánh giá rồi cân nhắc. Quan trọng là mua theo nhu cầu thực tế."]
]
];
const themes=["Học tập và sinh hoạt","Công việc và giao tiếp","Gia đình và đời sống"];
const exams=themes.map((title,i)=>{
 const id="hskk-mid-"+String(i+1).padStart(2,"0");
 const items=[];
 repeat[i].forEach(([zh,py,vi],j)=>items.push({id:id+"-"+(j+1),number:j+1,section:"repeat",seconds:18,zh,py,vi}));
 picture[i].forEach(([image,zh,vi,words,outline,model,translation],j)=>items.push({id:id+"-"+(j+11),number:j+11,section:"picture",seconds:120,image,imageIndex:i*2+j,zh,vi,words,outline,model,translation}));
 answers[i].forEach(([zh,py,vi,outline,model,translation],j)=>items.push({id:id+"-"+(j+13),number:j+13,section:"answer",seconds:120,zh,py,vi,outline,model,translation}));
 return {id,title,level:"intermediate",items,origin:"Đề luyện tự biên soạn theo cấu trúc HSKK trung cấp; không phải đề thi thật."};
});
root.HSKKData={source,sections,exams,prepSeconds:600,examSeconds:1260};
})(window);
