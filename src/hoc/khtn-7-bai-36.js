/* Bài học: Khoa học tự nhiên 7, Bài 36. Khái quát về sinh trưởng và phát triển ở sinh vật */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(36,{
  moTa:'Phân biệt sinh trưởng với phát triển, các loại mô phân sinh và vòng đời của một số sinh vật.',
  mucTieu:['Phân biệt được sinh trưởng và phát triển.','Nêu được vị trí, vai trò của mô phân sinh.','Sắp xếp được các giai đoạn trong vòng đời.'],
  lyThuyet:[
    {t:'Sinh trưởng và phát triển',
     h:y([['Sinh trưởng','tăng về <b>kích thước và khối lượng</b> cơ thể do tăng số lượng và kích thước tế bào'],['Phát triển','những biến đổi gồm sinh trưởng, phân hoá tế bào, tạo <b>cơ quan mới</b>, chức năng mới']])+'<p>Hai quá trình gắn liền với nhau. Con lợn tăng cân là sinh trưởng; cây ra hoa, nòng nọc mọc chân là phát triển.</p>',
     hoi:{q:'Hiện tượng nào là phát triển?',o:['Em bé cao thêm 3 cm','Lợn tăng 10 kg','Hạt nảy mầm thành cây con','Thân cây to ra'],d:2,g:'Xuất hiện rễ, thân, lá mới.'}},
    {t:'Mô phân sinh ở thực vật',
     h:'<p>Mô phân sinh gồm các tế bào còn khả năng phân chia.</p>'+y([['Mô phân sinh đỉnh','ở đỉnh rễ, chồi ngọn, chồi nách: giúp thân, cành, rễ <b>dài ra</b>'],['Mô phân sinh bên','ở giữa mạch gỗ và mạch rây: giúp thân, cành, rễ <b>to ra</b>']]),
     saiHay:'Đảo hai loại mô. Đỉnh thì dài, bên thì to.',
     hoi:{q:'Thân cây gỗ to ra là nhờ',o:['mô phân sinh bên','mô phân sinh đỉnh','lông hút','khí khổng'],d:0,g:'Mô phân sinh bên làm tăng bề ngang.'}},
    {t:'Vòng đời',
     h:y([['Cây đậu','hạt → nảy mầm → cây con → cây trưởng thành → ra hoa, kết quả'],['Bướm','trứng → sâu → nhộng → bướm'],['Muỗi','trứng → bọ gậy → loăng quăng (nhộng) → muỗi'],['Ếch','trứng → nòng nọc → ếch con → ếch trưởng thành'],['Gà','trứng → gà con → gà trưởng thành']]),
     hoi:{q:'Giai đoạn ngay trước bướm trưởng thành là',o:['trứng','sâu','hạt','nhộng'],d:3,g:'Bướm chui ra từ nhộng.'}},
  ],
  nhoNhanh:[['Sinh trưởng','Lớn lên về kích thước, khối lượng'],['Phát triển','Có cơ quan mới, chức năng mới'],['Mô phân sinh đỉnh','Dài ra'],['Mô phân sinh bên','To ra'],['Bướm','Trứng – sâu – nhộng – bướm'],['Giòi','Giai đoạn của ruồi']],
  dang:[
    {t:'Sinh trưởng, phát triển, vòng đời',ids:['st','pt','vd','zg','zd'],
     nhan:'Xếp hiện tượng vào sinh trưởng hay phát triển, sắp thứ tự vòng đời.',
     cach:['Chỉ thay đổi số đo: sinh trưởng.','Có bộ phận mới hoặc chức năng mới: phát triển.'],
     vd:{de:'Cây ngô cao thêm 10 cm và cây ngô trổ cờ, đâu là phát triển?',giai:['Cao thêm là sinh trưởng.','Trổ cờ (ra hoa) là phát triển.']},
     sai:'Coi hai quá trình là một.'},
    {t:'Tính tốc độ tăng trưởng',ids:['td'],
     nhan:'Cho chiều cao đầu, cuối và số ngày.',
     cach:['Lấy chiều cao cuối trừ chiều cao đầu.','Chia cho số ngày.'],
     vd:{de:'Cây cao từ 8 cm lên 20 cm trong 6 ngày. Trung bình mỗi ngày tăng bao nhiêu?',giai:['20 − 8 = 12 cm.','12 : 6 = 2 cm/ngày.']},
     sai:'Lấy chiều cao cuối chia luôn cho số ngày.'},
  ],
  giai:{td:'Lấy phần tăng thêm chia cho số ngày.',pt:'Xem đề hỏi sinh trưởng hay phát triển, rồi tìm hiện tượng có cơ quan mới, chức năng mới. =>'},
},7);
