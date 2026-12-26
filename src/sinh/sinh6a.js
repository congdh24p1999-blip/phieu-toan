/* ================================================================
   Khoa học tự nhiên 6 (phần Sinh học) – Chương V Tế bào (Bài 18 – 21), Chương VI Từ tế bào đến cơ thể (Bài 22 – 24), SGK Kết nối tri thức
   ================================================================ */
LY_G=6;
{
/* ---------------- Bài 18. Tế bào – Đơn vị cơ bản của sự sống ---------------- */
KP(18,'kn','NB','tế bào',[
  ['Tế bào là đơn vị cấu trúc và chức năng cơ bản của mọi cơ thể sống.','Tế bào là đơn vị cấu tạo của mọi vật thể, kể cả vật không sống.','Chỉ cơ thể sống mới được cấu tạo từ tế bào.'],
  ['Phần lớn tế bào có kích thước rất nhỏ, phải dùng kính hiển vi mới quan sát được.','Mọi tế bào đều quan sát được bằng mắt thường.','Đa số tế bào chỉ dài vài micromét đến vài chục micromét.'],
  ['Các loại tế bào khác nhau thường có hình dạng khác nhau.','Mọi loại tế bào đều có dạng hình cầu.','Tế bào hồng cầu hình đĩa, tế bào thần kinh hình sao, tế bào vảy hành hình nhiều cạnh.'],
  ['Tế bào thực hiện được các quá trình sống cơ bản như trao đổi chất, lớn lên, sinh sản.','Tế bào không thực hiện được quá trình sống nào.','Vì vậy tế bào được coi là đơn vị cơ bản của sự sống.'],
  ['Trứng cá chép là tế bào có thể quan sát được bằng mắt thường.','Trứng cá chép là tế bào chỉ quan sát được bằng kính hiển vi điện tử.','Một số tế bào có kích thước lớn, ví dụ tế bào trứng.'],
  ['Hình dạng của tế bào thường phù hợp với chức năng của nó.','Hình dạng của tế bào không liên quan gì đến chức năng của nó.','Ví dụ: tế bào thần kinh có sợi dài để dẫn truyền thông tin.']]);
BG(18,'hd',['NB','TH'],{a:'# có hình dạng nào sau đây?',b:'Loại tế bào nào sau đây có dạng #?',c:'hình dạng tế bào',p:'# có dạng @'},[
  ['Tế bào hồng cầu ở người','hình đĩa, lõm hai mặt'],['Tế bào thần kinh ở người','hình sao, có nhiều nhánh và sợi dài'],['Tế bào vảy hành','hình nhiều cạnh, xếp sát nhau'],['Tế bào cơ trơn','hình thoi, dài'],['Vi khuẩn <i>E. coli</i>','hình que ngắn']]);
CH(18,{
  hs:['NB',[
    ['Người đầu tiên quan sát thấy các khoang rỗng của vỏ cây và đặt tên là tế bào là','Robert Hooke',['Isaac Newton','Charles Darwin','Louis Pasteur'],'Năm 1665, Robert Hooke quan sát lát mỏng vỏ cây bần bằng kính hiển vi tự chế.'],
    ['Để quan sát tế bào biểu bì vảy hành, người ta dùng','kính hiển vi',['kính lúp cầm tay','kính cận','kính thiên văn'],'Tế bào vảy hành rất nhỏ nên phải dùng kính hiển vi.'],
    ['Vật nào sau đây được cấu tạo từ tế bào?','cây rau cải đang mọc trong vườn',['chiếc bàn đá','cốc thuỷ tinh','chiếc xe đạp'],'Chỉ cơ thể sống (hoặc vật có nguồn gốc từ cơ thể sống) mới được cấu tạo từ tế bào.'],
    ['Cơ thể nào sau đây chỉ được cấu tạo từ một tế bào?','vi khuẩn',['con giun đất','cây lúa','con ếch'],'Vi khuẩn là cơ thể đơn bào.']]],
  ss:['TH',[
    ['Tế bào nào sau đây có thể quan sát được bằng mắt thường?','tế bào trứng gà (lòng đỏ)',['tế bào hồng cầu','tế bào vi khuẩn','tế bào biểu bì lá'],'Lòng đỏ trứng gà là một tế bào có kích thước rất lớn.'],
    ['Nói “tế bào là đơn vị cơ bản của sự sống” vì','mọi cơ thể sống đều cấu tạo từ tế bào và các quá trình sống cơ bản đều diễn ra ở tế bào',['tế bào là vật nhỏ nhất trong tự nhiên','mọi tế bào đều có hình dạng giống nhau','tế bào chỉ có ở cơ thể người'],'Tế bào vừa là đơn vị cấu tạo, vừa thực hiện các chức năng sống.'],
    ['Con voi to hơn con chuột chủ yếu vì cơ thể voi','có nhiều tế bào hơn',['có mỗi tế bào to bằng một con chuột','không được cấu tạo từ tế bào','chỉ có một tế bào rất lớn'],'Kích thước cơ thể đa bào chủ yếu phụ thuộc vào số lượng tế bào.']]]
});
BT(18,{
  xep:['VD',r=>{const d=r.pick([10,20,25,40,50]),L=r.pick([1,2,4]);return{d:`Một loại tế bào dài ${d} µm (1 mm = 1 000 µm). Các tế bào xếp nối tiếp nhau thành một hàng dài ${L} mm.`,h:'số tế bào trong hàng đó',a:L*1000/d,u:'',w:[L*100/d,1000/d*(L+1),d*L],s:`${L} mm = ${so(L*1000)} µm; số tế bào: ${so(L*1000)} : ${d} = ${so(L*1000/d)}.`}}]
});
DT(18,{th:['TH','Bạn An dùng kính hiển vi quan sát ba tiêu bản: tế bào vảy hành, tế bào hồng cầu người và tế bào thần kinh.',[
  ['Ba loại tế bào này có hình dạng khác nhau.','Ba loại tế bào này có hình dạng hoàn toàn giống nhau.','Vảy hành: nhiều cạnh; hồng cầu: hình đĩa; thần kinh: hình sao có sợi dài.'],
  ['Tế bào vảy hành là đơn vị cấu tạo nên củ hành.','Tế bào vảy hành là một cơ thể sống độc lập.','Củ hành là một phần của cơ thể đa bào.'],
  ['Hồng cầu nhỏ, hình đĩa nên dễ di chuyển trong mạch máu.','Hồng cầu có sợi dài để dẫn truyền thông tin.','Hình dạng tế bào phù hợp với chức năng vận chuyển của hồng cầu.'],
  ['An không thể quan sát rõ các tế bào này chỉ bằng mắt thường.','An có thể quan sát rõ từng tế bào hồng cầu bằng mắt thường.','Các tế bào này có kích thước cỡ micromét.']]]});
CTL(18,{dv:['TH','Khi nói về sự sống, người ta thường nhắc đến tế bào.',[
  ['Tế bào là gì? Vì sao nói tế bào là đơn vị cơ bản của sự sống?',[['Tế bào là đơn vị cấu trúc và chức năng cơ bản của cơ thể sống.',.25],['Mọi cơ thể sống đều được cấu tạo từ tế bào; các quá trình sống cơ bản (trao đổi chất, lớn lên, sinh sản…) đều diễn ra ở tế bào.',.25]]],
  ['Hãy kể tên một tế bào quan sát được bằng mắt thường và một tế bào phải dùng kính hiển vi mới quan sát được.',[['Quan sát được bằng mắt thường: tế bào trứng cá, tế bào trứng gà (lòng đỏ)…',.25],['Phải dùng kính hiển vi: tế bào vảy hành, tế bào hồng cầu, vi khuẩn…',.25]]]]]});
/* ---------------- Bài 19. Cấu tạo và chức năng các thành phần của tế bào ---------------- */
KP(19,'ct','NB','cấu tạo tế bào',[
  ['Mọi tế bào đều có màng tế bào, tế bào chất và nhân hoặc vùng nhân.','Mọi tế bào đều có thành tế bào, lục lạp và không bào lớn.','Ba thành phần chính là màng tế bào, tế bào chất, nhân (hoặc vùng nhân).'],
  ['Màng tế bào bao bọc tế bào chất và tham gia trao đổi chất giữa tế bào với môi trường.','Màng tế bào nằm ở trung tâm của tế bào và chứa vật chất di truyền.','Vật chất di truyền nằm ở nhân hoặc vùng nhân.'],
  ['Tế bào chất là nơi diễn ra phần lớn các hoạt động trao đổi chất của tế bào.','Tế bào chất là lớp bao bọc bên ngoài tế bào.','Tế bào chất nằm giữa màng tế bào và nhân (vùng nhân).'],
  ['Nhân tế bào điều khiển mọi hoạt động sống của tế bào.','Nhân tế bào chỉ có tác dụng chứa nước dự trữ.','Nhân chứa vật chất di truyền, là trung tâm điều khiển của tế bào.'],
  ['Tế bào nhân sơ chưa có nhân hoàn chỉnh.','Tế bào nhân sơ có nhân hoàn chỉnh được màng nhân bao bọc.','Vật chất di truyền của tế bào nhân sơ nằm ở vùng nhân, không có màng bao bọc.'],
  ['Tế bào động vật là tế bào nhân thực.','Tế bào động vật là tế bào nhân sơ.','Tế bào động vật có nhân hoàn chỉnh.'],
  ['Lục lạp có ở tế bào thực vật và chứa sắc tố giúp hấp thụ ánh sáng.','Lục lạp có ở mọi tế bào động vật.','Nhờ lục lạp, tế bào thực vật quang hợp được.']]);
BG(19,'cn',['NB','TH'],{a:'Trong tế bào, # có chức năng nào sau đây?',b:'Thành phần nào sau đây của tế bào có chức năng #?',c:'chức năng các thành phần của tế bào',p:'# có chức năng @'},[
  ['màng tế bào','bảo vệ và kiểm soát các chất đi vào, đi ra khỏi tế bào'],['nhân tế bào','điều khiển mọi hoạt động sống của tế bào'],['tế bào chất','là nơi diễn ra phần lớn các hoạt động trao đổi chất'],['lục lạp','thực hiện quang hợp'],['thành tế bào thực vật','quy định hình dạng và bảo vệ, nâng đỡ tế bào']]);
PL(19,'ns',['NB','TH'],{n:'Sinh vật',p:'được cấu tạo từ tế bào nhân sơ',kp:'được cấu tạo từ tế bào nhân thực',g:'Vi khuẩn có tế bào nhân sơ; nấm, thực vật, động vật có tế bào nhân thực'},['vi khuẩn lao','vi khuẩn lactic','vi khuẩn <i>E. coli</i>','vi khuẩn tả'],['nấm men','cây rêu','con cá chép','trùng roi','nấm rơm','cây lúa']);
CH(19,{
  vd:['VD',[
    ['Lá cây có màu xanh vì tế bào lá chứa nhiều','lục lạp có chất diệp lục',['nhân tế bào màu xanh','không bào chứa nước','màng tế bào màu xanh'],'Chất diệp lục trong lục lạp có màu xanh lục.'],
    ['Thực vật không có bộ xương nhưng thân cây vẫn đứng vững, một phần là nhờ tế bào thực vật có','thành tế bào cứng chắc',['màng nhân','tế bào chất lỏng','chất diệp lục'],'Thành tế bào giúp nâng đỡ, giữ hình dạng tế bào và cơ thể thực vật.'],
    ['Quan sát một tế bào dưới kính hiển vi, thấy có thành tế bào, lục lạp và nhân. Tế bào này được lấy từ','lá cây rau muống',['da ếch','vi khuẩn','máu người'],'Có thành tế bào, lục lạp, nhân hoàn chỉnh: tế bào thực vật.'],
    ['Quan sát một tế bào thấy có màng tế bào, tế bào chất, nhân nhưng không có thành tế bào và lục lạp. Tế bào này có thể là','tế bào biểu bì da ếch',['tế bào lá cây','tế bào vi khuẩn','tế bào thịt quả cà chua'],'Có nhân nhưng không có thành tế bào, lục lạp: tế bào động vật.']]],
  tp:['TH',[
    ['Thành phần nào sau đây có ở tế bào thực vật mà không có ở tế bào động vật?','lục lạp',['màng tế bào','tế bào chất','nhân'],'Tế bào thực vật có thêm thành tế bào, lục lạp, không bào lớn.'],
    ['Điểm khác nhau cơ bản giữa tế bào nhân sơ và tế bào nhân thực là','có hay chưa có nhân hoàn chỉnh',['có hay không có màng tế bào','có hay không có tế bào chất','có hay không có khả năng trao đổi chất'],'Tế bào nhân sơ chưa có màng nhân, tế bào nhân thực có nhân hoàn chỉnh.'],
    ['Loại sinh vật nào sau đây có cấu tạo từ tế bào nhân sơ?','vi khuẩn',['nấm men','cây rêu','con cá'],'Nấm, thực vật, động vật có tế bào nhân thực.']]]
});
DT(19,{ssd:['VD','Một học sinh quan sát tế bào A lấy từ lá cây và tế bào B lấy từ da ếch.',[
  ['Cả hai tế bào đều có màng tế bào, tế bào chất và nhân.','Chỉ tế bào A có nhân, tế bào B không có nhân.','Tế bào thực vật và động vật đều là tế bào nhân thực.'],
  ['Tế bào A có lục lạp, tế bào B không có lục lạp.','Cả hai tế bào đều có lục lạp.','Động vật không có lục lạp nên không tự quang hợp được.'],
  ['Tế bào A có hình dạng ổn định nhờ có thành tế bào.','Tế bào B có thành tế bào dày hơn tế bào A.','Tế bào động vật không có thành tế bào.'],
  ['Tế bào A thực hiện được quang hợp.','Tế bào B thực hiện được quang hợp.','Quang hợp diễn ra ở lục lạp.'],
  ['Cả A và B đều là tế bào nhân thực.','A là tế bào nhân thực, còn B là tế bào nhân sơ.','Cả hai đều có nhân hoàn chỉnh.']]]});
CTL(19,{ss:['VD','Tế bào thực vật và tế bào động vật có nhiều điểm giống nhau nhưng cũng có những điểm khác nhau.',[
  ['Nêu điểm giống nhau về cấu tạo của hai loại tế bào này.',[['Đều có màng tế bào, tế bào chất và nhân.',.25],['Đều là tế bào nhân thực.',.25]]],
  ['Nêu hai thành phần có ở tế bào thực vật mà không có ở tế bào động vật và cho biết ý nghĩa của chúng.',[['Thành tế bào: giữ hình dạng, nâng đỡ và bảo vệ tế bào.',.25],['Lục lạp: chứa diệp lục, giúp cây quang hợp tạo chất hữu cơ.',.25]]]]],
  gt:['TH','Cho các thành phần của tế bào: màng tế bào, tế bào chất, nhân.',[
  ['Nêu chức năng của từng thành phần.',[['Màng tế bào: bao bọc, bảo vệ, kiểm soát các chất ra vào tế bào.',.25],['Tế bào chất: nơi diễn ra phần lớn các hoạt động trao đổi chất.',.25],['Nhân: chứa vật chất di truyền, điều khiển hoạt động sống của tế bào.',.25]]],
  ['Vì sao nói tế bào vi khuẩn là tế bào nhân sơ?',[['Vì vật chất di truyền nằm ở vùng nhân, chưa có màng nhân bao bọc.',.25]]]]]});
/* ---------------- Bài 20. Sự lớn lên và sinh sản của tế bào ---------------- */
KP(20,'ls','NB','sự lớn lên và sinh sản của tế bào',[
  ['Tế bào lớn lên nhờ quá trình trao đổi chất.','Tế bào lớn lên mà không cần lấy chất nào từ môi trường.','Tế bào lấy các chất cần thiết để tăng kích thước.'],
  ['Khi lớn lên đến kích thước nhất định, một số tế bào thực hiện phân chia.','Tế bào có thể lớn lên mãi mà không bao giờ phân chia.','Đạt kích thước nhất định thì tế bào phân chia.'],
  ['Từ một tế bào mẹ phân chia một lần tạo thành hai tế bào con.','Từ một tế bào mẹ phân chia một lần tạo thành bốn tế bào con.','Mỗi lần phân chia, số tế bào tăng gấp đôi.'],
  ['Sự sinh sản của tế bào làm tăng số lượng tế bào của cơ thể.','Sự sinh sản của tế bào làm giảm số lượng tế bào của cơ thể.','Đây là cơ sở cho sự lớn lên của sinh vật đa bào.'],
  ['Tế bào sinh sản giúp thay thế các tế bào bị tổn thương hoặc tế bào chết.','Các tế bào chết trong cơ thể không thể được thay thế.','Ví dụ: tế bào da mới thay lớp da bong.'],
  ['Không phải mọi tế bào trong cơ thể người đều có khả năng phân chia.','Mọi tế bào trong cơ thể người đều phân chia liên tục.','Ví dụ: tế bào thần kinh trưởng thành hầu như không phân chia.']]);
BT(20,{
  pc:[['TH','TH'],r=>{const n=r.int(2,7);return{d:`Một tế bào mẹ phân chia liên tiếp ${n} lần.`,h:'số tế bào con tạo thành',a:2**n,u:'',w:[2*n,2**(n-1),2**(n+1)],s:`Mỗi lần phân chia số tế bào tăng gấp đôi: 2${sup(n)} = ${2**n}.`}}],
  pcm:[['VD','VD'],r=>{const m=r.int(3,8),n=r.int(2,5);return{d:`Có ${m} tế bào cùng phân chia liên tiếp ${n} lần.`,h:'tổng số tế bào con tạo thành',a:m*2**n,u:'',w:[m*2*n,m+2**n,m*2**(n-1)],s:`${m} · 2${sup(n)} = ${m} · ${2**n} = ${m*2**n}.`}}],
  sl:['VD',r=>{const n=r.int(3,8);return{d:`Một tế bào mẹ sau một số lần phân chia liên tiếp tạo ra ${2**n} tế bào con.`,h:'số lần phân chia của tế bào',a:n,u:'',w:[n+1,n-1,2*n],s:`${2**n} = 2${sup(n)} nên tế bào đã phân chia ${n} lần.`}}],
  tg:['VDC',r=>{const t=r.pick([20,30,40]),n=r.int(3,6);return{d:`Một loại tế bào cứ ${t} phút phân chia một lần. Ban đầu có 1 tế bào.`,h:`thời gian để thu được ${2**n} tế bào`,a:t*n,u:'phút',w:[t*2**n/4,t*(n+1),t*(n-1)],s:`${2**n} = 2${sup(n)}: cần ${n} lần phân chia, thời gian ${n} · ${t} = ${t*n} phút.`}}]
});
CH(20,{
  yn:['TH',[
    ['Cây ngô lớn lên từ cây con nhờ','sự lớn lên và phân chia của các tế bào',['sự tăng kích thước của một tế bào duy nhất','sự giảm số lượng tế bào','các tế bào chết đi liên tục'],'Cơ thể đa bào lớn lên nhờ tế bào tăng về số lượng và kích thước.'],
    ['Thằn lằn bị đứt đuôi có thể mọc lại đuôi là nhờ','tế bào sinh sản tạo ra các tế bào mới thay thế',['các tế bào cũ quay trở lại','tế bào ngừng phân chia','đuôi cũ tự dính lại'],'Các tế bào phân chia tạo tế bào mới để tái tạo phần đã mất.'],
    ['Khi bị đứt tay, vết thương dần liền lại vì','các tế bào phân chia tạo tế bào mới thay thế tế bào bị tổn thương',['vết thương được không khí lấp đầy','các tế bào quanh vết thương ngừng hoạt động','máu biến thành tế bào da'],'Sinh sản tế bào giúp phục hồi phần bị tổn thương.']]]
});
DT(20,{ng:['VD','Bạn Bình gieo một hạt đậu. Sau một tuần, hạt nảy mầm thành cây con; sau một tháng, cây cao hơn và có nhiều lá.',[
  ['Cây lớn lên nhờ sự lớn lên và phân chia của tế bào.','Cây lớn lên chỉ do nước tích tụ trong thân.','Tế bào vừa tăng kích thước vừa tăng số lượng.'],
  ['Số tế bào của cây sau một tháng nhiều hơn khi mới nảy mầm.','Số tế bào của cây sau một tháng ít hơn khi mới nảy mầm.','Tế bào phân chia nên số lượng tăng.'],
  ['Để lớn lên, tế bào của cây cần nước, muối khoáng và các chất dinh dưỡng.','Tế bào của cây lớn lên mà không cần trao đổi chất.','Trao đổi chất cung cấp nguyên liệu và năng lượng cho tế bào.'],
  ['Nếu các tế bào ngừng phân chia thì cây ngừng cao lên.','Nếu các tế bào ngừng phân chia thì cây vẫn cao lên bình thường.','Sự phân chia tế bào là cơ sở của sự lớn lên ở cây.']]]});
CTL(20,{ug:['VDC','Một tế bào ban đầu phân chia liên tiếp, tất cả tế bào con đều tiếp tục phân chia.',[
  ['Tính số tế bào tạo thành sau 3 lần phân chia và sau 6 lần phân chia.',[['Sau 3 lần: 2³ = 8 tế bào.',.25],['Sau 6 lần: 2⁶ = 64 tế bào.',.25]]],
  ['Nếu tế bào phân chia không kiểm soát thì có thể gây ra hậu quả gì cho cơ thể?',[['Số tế bào tăng quá mức tạo thành khối u.',.25],['Khối u chèn ép, làm tổn thương các cơ quan, có thể gây ung thư.',.25]]]]],
  yn:['TH','Trẻ em cao thêm mỗi năm; người bị trầy da sau vài ngày da liền lại.',[
  ['Sự lớn lên và sinh sản của tế bào có ý nghĩa gì trong hai trường hợp trên?',[['Trẻ cao lên nhờ tế bào tăng kích thước và tăng số lượng.',.25],['Da liền lại nhờ tế bào mới sinh ra thay thế tế bào bị tổn thương.',.25]]],
  ['Để cơ thể phát triển tốt, em cần làm gì? Nêu hai việc.',[['Ăn uống đủ chất, đủ lượng.',.25],['Tập thể dục, thể thao đều đặn, ngủ đủ giấc.',.25]]]]]});
/* ---------------- Bài 21. Thực hành: Quan sát và phân biệt một số loại tế bào ---------------- */
KP(21,'th','TH','thực hành quan sát tế bào',[
  ['Khi làm tiêu bản biểu bì vảy hành, cần lấy một lớp thật mỏng.','Khi làm tiêu bản biểu bì vảy hành, cần lấy miếng vảy hành thật dày.','Lớp mỏng để ánh sáng truyền qua, các tế bào không chồng lên nhau.'],
  ['Quan sát ở vật kính 10x trước rồi mới chuyển sang vật kính 40x.','Luôn quan sát ở vật kính 40x trước, không cần dùng vật kính 10x.','Vật kính 10x giúp tìm vị trí cần quan sát.'],
  ['Có thể quan sát tế bào trứng cá bằng mắt thường hoặc kính lúp.','Chỉ quan sát được tế bào trứng cá bằng kính hiển vi.','Trứng cá có kích thước khá lớn.'],
  ['Đậy lamen từ từ để tránh tạo bọt khí trên tiêu bản.','Khi đậy lamen cần tạo càng nhiều bọt khí càng tốt.','Bọt khí che khuất hình ảnh tế bào.'],
  ['Tế bào biểu bì vảy hành có thành tế bào.','Tế bào biểu bì vảy hành không có thành tế bào.','Vảy hành là một phần của cơ thể thực vật.']]);
BT(21,{
  pd:['TH',r=>{const v=r.pick([4,10,40]),t=r.pick([5,10,15]);return{d:`Một kính hiển vi có thị kính ghi ${t}x và đang dùng vật kính ghi ${v}x.`,h:'số lần phóng đại của kính',a:v*t,u:'',w:[v+t,v*t*10,v*t/5],s:`Số lần phóng đại = ${t} · ${v} = ${v*t}.`}}],
  kt:['VD',r=>{const [M,d]=r.pick([[100,3],[100,5],[400,20],[400,16],[400,8],[100,2]]);return{d:`Dưới kính hiển vi phóng đại ${M} lần, ảnh của một tế bào dài ${d} mm.`,h:'chiều dài thật của tế bào',a:d/M,u:'mm',w:[d*M/1000,M/d/100,d/M*10],s:`Chiều dài thật: ${d} : ${M} = ${so(d/M)} mm.`}},'nlc']
});
HD(21,{
  nh:['TH','Khi làm tiêu bản tế bào biểu bì vảy hành, người ta nhỏ một giọt nước cất lên lam kính nhằm mục đích','Giữ cho mẫu không bị khô và trải phẳng.',['Làm cho tế bào phân chia nhanh hơn.','Làm vỡ các tế bào.','Nhuộm màu cho nhân tế bào.'],'Nước giữ mẫu tươi, trải đều và ánh sáng truyền qua dễ hơn.'],
  dc:['NB','Dụng cụ nào sau đây dùng để quan sát tế bào biểu bì vảy hành?','Kính hiển vi.',['Kính lúp cầm tay.','Nhiệt kế.','Kính cận.'],'Tế bào vảy hành rất nhỏ nên phải dùng kính hiển vi.']
});
CTL(21,{bc:['TH','Một nhóm học sinh làm thực hành quan sát tế bào biểu bì vảy hành.',[
  ['Nêu các bước chính để làm tiêu bản.',[['Dùng kim mũi mác bóc một lớp biểu bì thật mỏng của vảy hành.',.25],['Đặt lớp biểu bì lên lam kính đã nhỏ sẵn một giọt nước cất.',.25],['Đậy lamen, thấm bớt nước thừa rồi đưa lên kính hiển vi quan sát.',.25]]],
  ['Vì sao phải lấy lớp biểu bì thật mỏng?',[['Để ánh sáng truyền qua được và các tế bào không chồng lên nhau, dễ quan sát.',.25]]]]]});
/* ---------------- Bài 22. Cơ thể sinh vật ---------------- */
KP(22,'ct','NB','cơ thể sinh vật',[
  ['Cơ thể đơn bào chỉ được cấu tạo từ một tế bào.','Cơ thể đơn bào được cấu tạo từ rất nhiều tế bào.','“Đơn” nghĩa là một.'],
  ['Cơ thể đa bào được cấu tạo từ nhiều tế bào.','Cơ thể đa bào chỉ gồm một tế bào có kích thước lớn.','Ở cơ thể đa bào, các loại tế bào khác nhau đảm nhận các chức năng khác nhau.'],
  ['Tế bào của cơ thể đơn bào thực hiện được mọi chức năng của một cơ thể sống.','Cơ thể đơn bào không thực hiện được quá trình dinh dưỡng, sinh sản.','Dù chỉ có một tế bào, cơ thể đơn bào vẫn là một cơ thể sống hoàn chỉnh.'],
  ['Cơ thể sống có các quá trình như cảm ứng, dinh dưỡng, sinh trưởng, hô hấp, bài tiết, sinh sản.','Cơ thể sống không cần lấy chất dinh dưỡng từ môi trường.','Đây là các dấu hiệu giúp phân biệt vật sống và vật không sống.'],
  ['Phần lớn cơ thể đơn bào không quan sát được bằng mắt thường.','Mọi cơ thể đơn bào đều quan sát được bằng mắt thường.','Cơ thể đơn bào chỉ có một tế bào nên kích thước thường rất nhỏ.'],
  ['Cơ thể người là cơ thể đa bào.','Cơ thể người là cơ thể đơn bào.','Cơ thể người có hàng chục nghìn tỉ tế bào.']]);
PL(22,'db',['NB','TH'],{n:'Sinh vật',p:'là cơ thể đơn bào',g:'Cơ thể đơn bào chỉ gồm một tế bào'},['trùng roi','trùng giày','trùng biến hình','vi khuẩn lao','nấm men','vi khuẩn <i>E. coli</i>'],['cây rêu','con giun đất','con muỗi','cây lúa','nấm rơm','con ếch','cây dương xỉ']);
PL(22,'vs',['NB','TH'],{n:'Vật',p:'là vật sống',g:'Vật sống thực hiện được các quá trình sống cơ bản'},['cây bàng ở sân trường','con cá trong bể','con gà trống','cây nấm mọc trên thân gỗ','con giun đất'],['viên đá cuội','chiếc ô tô đang chạy','con rô bốt','ngọn núi','chiếc quạt điện','cái ghế nhựa']);
CH(22,{
  qt:['NB',[
    ['Quá trình cơ thể tạo ra cơ thể mới được gọi là','sinh sản',['bài tiết','cảm ứng','hô hấp'],'Sinh sản tạo ra cơ thể mới, duy trì nòi giống.'],
    ['Quá trình cơ thể loại bỏ các chất thải ra ngoài được gọi là','bài tiết',['sinh trưởng','dinh dưỡng','vận động'],'Bài tiết giúp loại bỏ chất thải.'],
    ['Quá trình cơ thể lấy thức ăn, nước uống được gọi là','dinh dưỡng',['sinh sản','bài tiết','sinh trưởng'],'Dinh dưỡng cung cấp chất và năng lượng cho cơ thể.'],
    ['Quá trình cơ thể lớn lên về kích thước được gọi là','sinh trưởng',['cảm ứng','bài tiết','dinh dưỡng'],'Sinh trưởng là sự lớn lên của cơ thể.'],
    ['Quá trình cơ thể phản ứng lại các tác động của môi trường được gọi là','cảm ứng',['sinh sản','hô hấp','bài tiết'],'Ví dụ: cây trinh nữ cụp lá khi chạm vào.']]],
  xe:['TH',[
    ['Ô tô có thể di chuyển, dùng xăng và thải khói nhưng không phải vật sống vì ô tô','không lớn lên và không sinh sản',['có kích thước quá lớn','được làm bằng kim loại','chạy nhanh hơn động vật'],'Vật sống phải có đủ các quá trình sống cơ bản, trong đó có sinh trưởng, sinh sản.'],
    ['Khi chạm tay vào lá cây trinh nữ, lá cụp lại. Hiện tượng này thể hiện quá trình sống nào?','cảm ứng',['sinh sản','bài tiết','dinh dưỡng'],'Cây phản ứng lại tác động của môi trường.'],
    ['Khẳng định nào sau đây về trùng roi là đúng?','cơ thể chỉ gồm một tế bào nhưng vẫn thực hiện được đầy đủ các quá trình sống',['là một tế bào tách ra từ cơ thể đa bào','có nhiều loại tế bào khác nhau','không thể sinh sản'],'Trùng roi là cơ thể đơn bào.']]]
});
CTL(22,{dd:['TH','Cho các sinh vật: trùng roi, cây đậu, con cá chép, vi khuẩn lactic.',[
  ['Xếp các sinh vật trên vào hai nhóm: cơ thể đơn bào và cơ thể đa bào.',[['Đơn bào: trùng roi, vi khuẩn lactic.',.25],['Đa bào: cây đậu, con cá chép.',.25]]],
  ['Nêu điểm khác nhau cơ bản giữa hai nhóm này.',[['Cơ thể đơn bào: một tế bào thực hiện mọi chức năng sống.',.25],['Cơ thể đa bào: gồm nhiều tế bào, mỗi loại tế bào thực hiện chức năng riêng và phối hợp với nhau.',.25]]]]]});
/* ---------------- Bài 23. Tổ chức cơ thể đa bào ---------------- */
KP(23,'tc','NB','các cấp độ tổ chức của cơ thể đa bào',[
  ['Mô là tập hợp các tế bào giống nhau cùng thực hiện một chức năng nhất định.','Mô là tập hợp nhiều cơ quan cùng thực hiện một chức năng.','Nhiều tế bào cùng loại tạo thành mô.'],
  ['Cơ quan được cấu tạo từ nhiều mô cùng thực hiện một hoạt động nhất định.','Cơ quan chỉ được cấu tạo từ một tế bào.','Ví dụ: dạ dày gồm mô biểu bì, mô cơ, mô liên kết…'],
  ['Hệ cơ quan gồm các cơ quan phối hợp với nhau thực hiện một quá trình sống.','Hệ cơ quan chỉ gồm một cơ quan duy nhất.','Ví dụ: hệ tiêu hoá gồm miệng, thực quản, dạ dày, ruột…'],
  ['Các hệ cơ quan phối hợp chặt chẽ với nhau tạo thành cơ thể thống nhất.','Các hệ cơ quan hoạt động hoàn toàn độc lập, không liên quan đến nhau.','Sự phối hợp giúp cơ thể hoạt động thống nhất.'],
  ['Lá, rễ, thân, hoa là các cơ quan của cây có hoa.','Lá, rễ, thân, hoa là các mô của cây có hoa.','Mỗi phần này gồm nhiều loại mô.'],
  ['Cây có hoa gồm hai hệ cơ quan chính là hệ rễ và hệ chồi.','Cây có hoa gồm hai hệ cơ quan chính là hệ tuần hoàn và hệ hô hấp.','Hệ chồi gồm thân, lá, hoa, quả.']]);
BG(23,'hq',['NB','TH'],{a:'Ở người, # thuộc hệ cơ quan nào sau đây?',b:'Cơ quan nào sau đây thuộc #?',c:'các hệ cơ quan ở người',p:'# thuộc @'},[
  ['dạ dày','hệ tiêu hoá'],['tim','hệ tuần hoàn'],['phổi','hệ hô hấp'],['não','hệ thần kinh'],['thận','hệ bài tiết']]);
CH(23,{
  tt:['NB',[
    ['Thứ tự các cấp độ tổ chức của cơ thể đa bào từ thấp đến cao là','tế bào → mô → cơ quan → hệ cơ quan → cơ thể',['mô → tế bào → cơ quan → hệ cơ quan → cơ thể','tế bào → cơ quan → mô → hệ cơ quan → cơ thể','cơ thể → hệ cơ quan → cơ quan → mô → tế bào'],'Tế bào là cấp thấp nhất, cơ thể là cấp cao nhất.'],
    ['Cấp độ tổ chức nằm ngay trên mô là','cơ quan',['tế bào','hệ cơ quan','cơ thể'],'Nhiều mô tạo thành cơ quan.'],
    ['Nhiều cơ quan cùng phối hợp thực hiện một quá trình sống tạo thành','hệ cơ quan',['mô','tế bào','quần thể'],'Ví dụ: hệ hô hấp gồm mũi, khí quản, phế quản, phổi…'],
    ['Bộ phận nào sau đây thuộc hệ rễ của cây?','rễ',['lá','hoa','quả'],'Thân, lá, hoa, quả thuộc hệ chồi.']]],
  cd:['TH',[
    ['Ruột non thuộc cấp độ tổ chức nào sau đây?','cơ quan',['tế bào','mô','hệ cơ quan'],'Ruột non gồm nhiều loại mô, là một cơ quan của hệ tiêu hoá.'],
    ['Lá cây có mô giậu, mô dẫn, mô biểu bì. Vậy lá cây thuộc cấp độ','cơ quan',['mô','tế bào','hệ cơ quan'],'Nhiều loại mô cùng tạo nên lá, lá là cơ quan.'],
    ['Khi hệ tiêu hoá ngừng hoạt động thì','các hệ cơ quan khác và cả cơ thể đều bị ảnh hưởng',['chỉ dạ dày bị ảnh hưởng','các hệ cơ quan khác vẫn hoạt động bình thường','cơ thể lớn nhanh hơn'],'Các hệ cơ quan phối hợp và phụ thuộc lẫn nhau.']]]
});
DT(23,{ch:['VD','Khi chạy bộ, tim đập nhanh hơn, nhịp thở tăng, cơ thể toát nhiều mồ hôi.',[
  ['Tim đập nhanh hơn là hoạt động của hệ tuần hoàn.','Tim đập nhanh hơn là hoạt động của hệ tiêu hoá.','Tim là cơ quan của hệ tuần hoàn.'],
  ['Nhịp thở tăng giúp cung cấp thêm oxygen cho cơ thể.','Nhịp thở tăng để cơ thể bớt lấy oxygen.','Khi vận động, cơ bắp cần nhiều oxygen hơn.'],
  ['Các hệ cơ quan phối hợp với nhau khi cơ thể vận động.','Khi cơ thể vận động chỉ có hệ vận động làm việc.','Hệ tuần hoàn, hô hấp, thần kinh, bài tiết… cùng tham gia.'],
  ['Phổi là một cơ quan của hệ hô hấp.','Phổi là một loại mô.','Phổi gồm nhiều loại mô nên là cơ quan.']]]});
CTL(23,{cd:['VD','Hệ tiêu hoá của người gồm miệng, thực quản, dạ dày, ruột non, ruột già, hậu môn và các tuyến tiêu hoá.',[
  ['Dạ dày thuộc cấp độ tổ chức nào của cơ thể? Vì sao?',[['Dạ dày thuộc cấp độ cơ quan.',.25],['Vì dạ dày được cấu tạo từ nhiều mô (mô biểu bì, mô cơ, mô liên kết…) cùng thực hiện một chức năng.',.25]]],
  ['Viết sơ đồ các cấp độ tổ chức từ tế bào đến cơ thể.',[['Tế bào → mô → cơ quan → hệ cơ quan → cơ thể.',.5]]]]]});
/* ---------------- Bài 24. Thực hành: Quan sát và mô tả cơ thể đơn bào, cơ thể đa bào ---------------- */
KP(24,'th','TH','thực hành quan sát cơ thể đơn bào, đa bào',[
  ['Có thể tìm thấy trùng roi, trùng giày trong giọt nước ao, hồ.','Trong nước ao, hồ không có cơ thể đơn bào nào.','Nước ao, hồ chứa nhiều sinh vật đơn bào.'],
  ['Cần dùng kính hiển vi để quan sát trùng giày.','Có thể đếm số trùng giày trong nước ao bằng mắt thường.','Trùng giày rất nhỏ.'],
  ['Khi quan sát cây xanh, có thể nhận biết các cơ quan rễ, thân, lá bằng mắt thường.','Cần kính hiển vi mới nhận biết được rễ, thân, lá của cây rau.','Các cơ quan này có kích thước lớn.'],
  ['Dùng mô hình tháo lắp cơ thể người để nhận biết vị trí các cơ quan.','Mô hình cơ thể người dùng để quan sát từng tế bào.','Mô hình giúp quan sát hình dạng, vị trí cơ quan.'],
  ['Cho ít sợi bông lên lam kính giúp hạn chế trùng giày di chuyển quá nhanh.','Cho sợi bông lên lam kính để trùng giày sinh sản nhanh hơn.','Trùng giày bơi nhanh, khó quan sát.']]);
HD(24,{
  qs:['NB','Để quan sát sinh vật đơn bào trong nước ao, dụng cụ nào sau đây là phù hợp nhất?','Kính hiển vi.',['Kính lúp cầm tay.','Ống nhòm.','Mắt thường.'],'Sinh vật đơn bào có kích thước rất nhỏ.'],
  cq:['TH','Khi quan sát cây hành ta, phần nào sau đây thuộc hệ rễ?','Chùm rễ ở dưới gốc.',['Lá hành.','Hoa hành.','Vảy hành.'],'Vảy hành là phần gốc bẹ lá, thuộc hệ chồi.']
});
/* ---------------- Tự luận cho bài thực hành (để phạm vi một bài vẫn đủ loại câu) ---------------- */
CTL(24,{tl:['TH','Trong giờ thực hành, học sinh quan sát trùng roi trong nước ao và quan sát một cây đậu.',[
  ['Trùng roi và cây đậu, sinh vật nào là cơ thể đơn bào, sinh vật nào là cơ thể đa bào? Vì sao?',[['Trùng roi là cơ thể đơn bào vì cơ thể chỉ gồm một tế bào.',.25],['Cây đậu là cơ thể đa bào vì cơ thể gồm rất nhiều tế bào.',.25]]],
  ['Cần dùng dụng cụ nào để quan sát mỗi sinh vật? Kể tên hai cơ quan của cây đậu.',[['Trùng roi quan sát bằng kính hiển vi, cây đậu quan sát bằng mắt thường hoặc kính lúp.',.25],['Hai trong các cơ quan: rễ, thân, lá, hoa, quả, hạt.',.25]]]]]});
}
