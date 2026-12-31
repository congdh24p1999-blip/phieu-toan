/* Bài học: Khoa học tự nhiên 8, Bài 23. Tác dụng của dòng điện */
const {bai}=require('./ki-hieu-khtn.js');
module.exports=bai(23,{
  moTa:'Tác dụng nhiệt, phát sáng, hoá học, sinh lí của dòng điện và các ứng dụng.',
  mucTieu:['Nêu được bốn tác dụng của dòng điện kèm ví dụ.','Giải thích được cách mạ điện.','Nêu được cách phòng tránh và xử lí điện giật.'],
  lyThuyet:[
    {t:'Tác dụng nhiệt và tác dụng phát sáng',
     h:'<p>Dòng điện chạy qua vật dẫn làm vật <b>nóng lên</b>: bàn là, ấm điện, bếp điện, cầu chì.</p><p>Dòng điện làm một số đèn <b>phát sáng</b>: đèn LED, đèn huỳnh quang. Đèn LED chỉ cho dòng điện đi theo <b>một chiều</b>, ít nóng hơn đèn dây tóc nên tiết kiệm điện.</p>',
     hoi:{q:'Thiết bị dựa chủ yếu vào tác dụng nhiệt là',o:['đèn LED','chuông điện','bàn là','máy châm cứu điện'],d:2,g:'Bàn là cần nóng lên để là quần áo.'}},
    {t:'Tác dụng hoá học',
     h:'<p>Cho dòng điện đi qua dung dịch copper(II) sulfate, thỏi than nối với <b>cực âm</b> được phủ một lớp <b>đồng</b> đỏ gạch.</p><p>Mạ điện: <b>vật cần mạ nối với cực âm</b>, kim loại dùng để mạ nối với cực dương, nhúng trong dung dịch muối của kim loại đó.</p>',
     saiHay:'Nối vật cần mạ với cực dương.',
     hoi:{q:'Mạ bạc cho chiếc thìa, thìa phải nối với',o:['cực âm','cực dương','cả hai cực','dây nối đất'],d:0,g:'Kim loại tách ra ở cực âm.'}},
    {t:'Tác dụng sinh lí',
     h:'<p>Dòng điện qua cơ thể làm co giật cơ, ngạt thở, ngừng tim. Dùng dòng điện <b>nhỏ, được kiểm soát</b> thì chữa được bệnh: điện châm, máy sốc tim.</p><p>Có người bị điện giật: <b>ngắt nguồn điện trước</b>, hoặc dùng vật cách điện tách người đó ra, rồi sơ cứu và gọi 115.</p>',
     hoi:{q:'Máy sốc tim dựa trên tác dụng',o:['hoá học','nhiệt','phát sáng','sinh lí'],d:3,g:'Dòng điện tác động lên cơ tim.'}},
  ],
  nhoNhanh:[['Bốn tác dụng','Nhiệt, phát sáng, hoá học, sinh lí'],['LED','Chỉ sáng khi mắc đúng chiều'],['Mạ điện','Vật cần mạ ở cực âm'],['Cực âm trong dung dịch CuSO₄','Có đồng bám vào'],['Điện giật','Ngắt nguồn điện trước tiên']],
  dang:[
    {t:'Nhận ra tác dụng trong thiết bị',ids:['td','dun','chu','ap','tdung','nhom','dt','led','cm','dem','d1','d2'],
     nhan:'Cho tên thiết bị, hỏi tác dụng chính; hỏi đèn LED có sáng không.',
     cach:['Hỏi: thiết bị dùng để làm gì? Nóng, sáng, mạ hay tác động lên cơ thể.','LED: dòng điện phải đi theo chiều mũi tên của kí hiệu.'],
     vd:{de:'Nồi cơm điện dựa vào tác dụng nào?',giai:['Cần làm nóng để nấu chín cơm.','Tác dụng nhiệt.']},
     sai:'Chọn “phát sáng” vì nồi cơm có đèn báo. Đó chỉ là bộ phận phụ.'},
    {t:'Tác dụng hoá học, mạ điện',ids:['ud','cu','mt','ma','d3'],
     nhan:'Có dung dịch, thỏi than, từ “mạ”.',
     cach:['Kim loại bám vào vật nối cực âm.','Muốn mạ kim loại nào thì dùng thỏi kim loại đó ở cực dương và dung dịch muối của nó.'],
     vd:{de:'Mạ đồng cho chìa khoá sắt: mắc thế nào?',giai:['Chìa khoá nối cực âm.','Thỏi đồng nối cực dương, dung dịch CuSO₄.']},
     sai:'Dùng dung dịch muối của kim loại khác với kim loại cần mạ.'},
  ],
},8);
