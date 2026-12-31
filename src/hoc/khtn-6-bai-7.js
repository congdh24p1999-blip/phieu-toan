/* Bài học: Khoa học tự nhiên 6, Bài 7. Đo thời gian */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(7,{
  moTa:'Đơn vị đo thời gian, các loại đồng hồ, cách dùng đồng hồ bấm giây và đổi giờ, phút, giây.',
  mucTieu:['Đổi được giờ, phút, giây.','Chọn đồng hồ phù hợp với việc cần đo.','Nêu được các bước dùng đồng hồ bấm giây.'],
  lyThuyet:[
    {t:'Đơn vị đo thời gian',
     h:'<p>Đơn vị hợp pháp là <b>giây (s)</b>.</p>'+y([['1 phút','60 s'],['1 giờ','60 phút = 3 600 s'],['1 ngày','24 giờ']]),
     saiHay:'Coi 1,5 giờ là 1 giờ 5 phút. Đúng ra 1,5 · 60 = 90 phút, tức 1 giờ 30 phút.',
     hoi:{q:'0,25 giờ bằng bao nhiêu phút?',o:['25 phút','2,5 phút','15 phút','40 phút'],d:2,g:'0,25 · 60 = 15.'}},
    {t:'Các loại đồng hồ',
     h:y([['Đồng hồ đeo tay, treo tường','xem giờ hằng ngày'],['Đồng hồ bấm giây','đo thời gian ngắn, cần chính xác như chạy 100 m'],['Đồng hồ mặt trời','dựa vào bóng của vật dưới nắng'],['Đồng hồ cát','đo một khoảng thời gian định sẵn']]),
     hoi:{q:'Đo thời gian chạy 60 m của một bạn nên dùng',o:['đồng hồ bấm giây','đồng hồ treo tường','đồng hồ mặt trời','lịch treo tường'],d:0,g:'Thời gian chỉ khoảng 10 giây, cần đo tới phần mười giây.'}},
    {t:'Dùng đồng hồ bấm giây',
     h:'<p>1. Bấm <b>Reset</b> để về số 0. 2. Bấm <b>Start</b> đúng lúc bắt đầu. 3. Bấm <b>Stop</b> đúng lúc kết thúc.</p><p>Bấm Start muộn thì số đo <b>ngắn hơn</b> thực tế. Đo vài lần rồi lấy trung bình để bớt sai số.</p>',
     hoi:{q:'Bấm Stop chậm hơn lúc về đích thì thời gian đo được',o:['ngắn hơn thực tế','đúng thực tế','bằng 0','dài hơn thực tế'],d:3,g:'Đồng hồ còn chạy thêm sau khi đã về đích.'}},
  ],
  nhoNhanh:[['Đơn vị','giây (s)'],['1 giờ','60 phút = 3 600 s'],['Reset, Start, Stop','Về 0, bắt đầu, kết thúc'],['Bấm Start muộn','Kết quả ngắn hơn thực tế'],['Đồng hồ mặt trời','Dựa vào bóng nắng'],['Giảm sai số','Đo nhiều lần, lấy trung bình']],
  dang:[
    {t:'Đơn vị, dụng cụ và cách đo',ids:['dv','dt','dvi','bam','mt','re','tt','cn','ul','dem1','d1','d2'],
     nhan:'Hỏi loại đồng hồ, thứ tự thao tác, bấm sớm hay muộn thì sai thế nào.',
     cach:['Thời gian ngắn: đồng hồ bấm giây.','Đồng hồ chạy ít hơn thực tế thì kết quả ngắn hơn và ngược lại.'],
     vd:{de:'Trọng tài bấm Start sớm hơn lúc xuất phát. Kết quả thế nào?',giai:['Đồng hồ chạy trước khi vận động viên chạy.','Kết quả dài hơn thực tế.']},
     sai:'Quên bấm Reset, số đo cộng dồn cả lần trước.'},
    {t:'Đổi đơn vị và tính thời gian',ids:['ss','gp','pg','dg','kt','tntb','mach','nuoc','tn1'],
     nhan:'Cho giờ, phút, giây cần đổi; giờ bắt đầu và kết thúc; hoặc kết quả vài lần đo.',
     cach:['Giờ ra phút, phút ra giây: nhân 60. Đổi ngược lại: chia 60.','Khoảng thời gian = lúc kết thúc − lúc bắt đầu.','Trung bình = tổng các lần đo : số lần đo.'],
     vd:{de:'Bạn Minh học từ 19 giờ 40 phút đến 20 giờ 25 phút. Học trong bao lâu?',giai:['Từ 19 giờ 40 đến 20 giờ: 20 phút.','Thêm 25 phút nữa: 45 phút.']},
     sai:'Tính 20,25 − 19,40 như số thập phân.'},
  ],
  giai:{gp:'Đổi giờ ra phút thì nhân 60.',pg:'Đổi phút ra giây thì nhân 60.',dg:'Đổi phút ra giờ thì chia 60.',kt:'Lấy thời điểm xong trừ thời điểm bắt đầu.',tntb:'Cộng các lần đo rồi chia cho số lần.',mach:'Xem 1 phút gấp mấy lần thời gian đếm.',nuoc:'Đổi giờ ra phút rồi nhân, sau đó đổi mL ra lít.'},
},6);
