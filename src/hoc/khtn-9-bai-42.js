/* Bài học: Khoa học tự nhiên 9, Bài 42. Nhiễm sắc thể và bộ nhiễm sắc thể */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(42,{
  moTa:'Hình dạng, cấu trúc, chức năng của nhiễm sắc thể, bộ nhiễm sắc thể lưỡng bội, đơn bội.',
  mucTieu:['Mô tả được hình dạng, cấu trúc của nhiễm sắc thể.','Phân biệt được bộ lưỡng bội và bộ đơn bội.','Nêu được cách quan sát tiêu bản nhiễm sắc thể.'],
  lyThuyet:[
    {t:'Hình dạng và cấu trúc',
     h:'<p>Nhiễm sắc thể ở sinh vật nhân thực gồm <b>DNA và protein histone</b>, nằm trong nhân, mang gene. Có dạng hình que, chữ V, hình hạt. Ở <b>kì giữa</b>, nhiễm sắc thể co xoắn cực đại nên nhìn rõ nhất: gồm hai chromatid dính nhau ở <b>tâm động</b>.</p><p>Vị trí xác định của gene trên nhiễm sắc thể gọi là <b>locus</b>.</p>',
     hoi:{q:'Hình dạng nhiễm sắc thể thấy rõ nhất ở',o:['kì đầu','kì sau','kì giữa','kì cuối'],d:2,g:'Lúc đó nhiễm sắc thể co xoắn cực đại.'}},
    {t:'Bộ nhiễm sắc thể',
     h:'<ul><li><b>Lưỡng bội 2n</b>: ở tế bào sinh dưỡng, hợp tử; nhiễm sắc thể tồn tại thành từng cặp tương đồng, một chiếc từ bố, một chiếc từ mẹ.</li><li><b>Đơn bội n</b>: ở giao tử (tinh trùng, trứng), chỉ có một chiếc của mỗi cặp.</li></ul>'+y([['Người','2n = 46'],['Ruồi giấm','2n = 8'],['Lúa nước','2n = 24'],['Gà','2n = 78']]),
     hoi:{q:'Tinh trùng của người có số nhiễm sắc thể là',o:['23','46','92','2'],d:0,g:'n = 46 : 2 = 23.'}},
    {t:'Tính đặc trưng',
     h:'<p>Bộ nhiễm sắc thể của mỗi loài đặc trưng về <b>số lượng, hình dạng, cấu trúc</b>. Số lượng nhiều hay ít <b>không</b> phản ánh loài tiến hoá cao hay thấp.</p>',
     saiHay:'Cho rằng gà (78) tiến hoá hơn người (46) vì nhiều nhiễm sắc thể hơn.',
     hoi:{q:'Số lượng nhiễm sắc thể cho biết',o:['loài càng tiến hoá','loài càng lớn','tuổi của cơ thể','đặc trưng của loài'],d:3,g:'Không liên quan tới trình độ tiến hoá.'}},
  ],
  nhoNhanh:[['Thành phần','DNA và histone'],['Sinh dưỡng, hợp tử','2n'],['Giao tử','n'],['Rõ nhất','Kì giữa'],['Người, ruồi giấm','46; 8']],
  dang:[
    {t:'Cấu trúc, bộ nhiễm sắc thể',ids:['ns','sl','cap','ki','tb','zp','zc','zd'],
     nhan:'Hỏi số nhiễm sắc thể của giao tử, tế bào sinh dưỡng, cách quan sát tiêu bản.',
     cach:['Sinh dưỡng, hợp tử: 2n. Giao tử: n.','Số cặp tương đồng bằng nửa số nhiễm sắc thể trong bộ 2n.','Quan sát: vật kính nhỏ (10x) trước, vật kính lớn sau.'],
     vd:{de:'Loài có n = 7. Tế bào lá có bao nhiêu nhiễm sắc thể?',giai:['Tế bào lá là tế bào sinh dưỡng: 2n = 14.']},
     sai:'Coi hợp tử có n nhiễm sắc thể vì là tế bào đầu tiên.'},
  ],
  giai:{cap:'Mỗi cặp tương đồng có hai chiếc.'},
},9);
