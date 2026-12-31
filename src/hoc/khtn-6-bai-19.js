/* Bài học: Khoa học tự nhiên 6, Bài 19. Cấu tạo và chức năng các thành phần của tế bào */
const {bai,bang}=require('./ki-hieu-khtn.js');
module.exports=bai(19,{
  moTa:'Màng tế bào, tế bào chất, nhân; tế bào nhân sơ và nhân thực; tế bào động vật và thực vật.',
  mucTieu:['Nêu được chức năng các thành phần của tế bào.','Phân biệt tế bào nhân sơ và nhân thực.','Phân biệt tế bào động vật và thực vật.'],
  lyThuyet:[
    {t:'Ba thành phần chính',
     h:bang(['Thành phần','Chức năng'],[['Màng tế bào','bao bọc, kiểm soát chất đi vào và đi ra'],['Tế bào chất','nơi diễn ra phần lớn hoạt động sống'],['Nhân (hoặc vùng nhân)','chứa vật chất di truyền, điều khiển hoạt động sống']]),
     hoi:{q:'Thành phần điều khiển hoạt động sống của tế bào là',o:['màng tế bào','nhân','tế bào chất','thành tế bào'],d:1,g:'Nhân chứa vật chất di truyền.'}},
    {t:'Tế bào nhân sơ và nhân thực',
     h:bang(['','Nhân sơ','Nhân thực'],[['Nhân','chưa có màng nhân, gọi là vùng nhân','có màng nhân'],['Bào quan có màng','không có','có'],['Kích thước','nhỏ','lớn hơn'],['Có ở','vi khuẩn','nấm, thực vật, động vật, nguyên sinh vật']]),
     hoi:{q:'Sinh vật có tế bào nhân sơ là',o:['cây lúa','nấm men','con ếch','vi khuẩn lactic'],d:3,g:'Vi khuẩn có tế bào nhân sơ.'}},
    {t:'Tế bào động vật và thực vật',
     h:bang(['','Động vật','Thực vật'],[['Thành tế bào','không','có, giúp tế bào cứng cáp'],['Lục lạp','không','có, để quang hợp'],['Không bào','nhỏ hoặc không có','lớn, ở giữa']])+'<p>Cả hai đều có màng tế bào, tế bào chất, nhân, ti thể.</p>',
     saiHay:'Cho rằng tế bào thực vật có thành tế bào nên không có màng. Tế bào nào cũng có màng.',
     hoi:{q:'Vì sao cây đứng vững dù không có bộ xương?',o:['Tế bào có thành cứng cáp','Tế bào có nhân','Tế bào không có màng','Tế bào rất nhỏ'],d:0,g:'Thành tế bào giúp nâng đỡ cơ thể thực vật.'}},
  ],
  nhoNhanh:[['Màng tế bào','Kiểm soát chất vào, ra'],['Tế bào chất','Nơi diễn ra hoạt động sống'],['Nhân','Điều khiển, chứa vật chất di truyền'],['Nhân sơ','Vi khuẩn'],['Lục lạp','Quang hợp, có ở thực vật'],['Thành tế bào','Có ở thực vật, không có ở động vật']],
  dang:[
    {t:'Chức năng các thành phần',ids:['ct','cn','ssd'],
     nhan:'Hỏi thành phần nào làm việc gì.',
     cach:['Liên tưởng: màng là cổng, tế bào chất là xưởng, nhân là phòng điều khiển, lục lạp là bếp nấu bằng ánh sáng.'],
     vd:{de:'Hỏng lục lạp thì tế bào lá mất khả năng gì?',giai:['Lục lạp chứa diệp lục.','Tế bào không quang hợp được.']},
     sai:'Nhầm màng tế bào với thành tế bào.'},
    {t:'Phân biệt các loại tế bào',ids:['ns','vd','tp'],
     nhan:'Cho đặc điểm hoặc tên sinh vật, hỏi loại tế bào.',
     cach:['Không có màng nhân: nhân sơ, là vi khuẩn.','Có thành tế bào và lục lạp: tế bào thực vật.','Có nhân, không có thành: tế bào động vật.'],
     vd:{de:'Tế bào có nhân, có lục lạp thuộc cơ thể nào: lúa, ếch hay vi khuẩn?',giai:['Có lục lạp nên không phải ếch.','Có nhân nên không phải vi khuẩn: cây lúa.']},
     sai:'Xếp nấm vào nhóm nhân sơ. Nấm có tế bào nhân thực.'},
  ],
  giai:{ns:'Xem sinh vật nào là vi khuẩn. =>'},
},6);
