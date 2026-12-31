/* Bài học: Khoa học tự nhiên 6, Bài 22. Cơ thể sinh vật */
const {bai,y,bang}=require('./ki-hieu-khtn.js');
module.exports=bai(22,{
  moTa:'Các quá trình sống cơ bản, phân biệt vật sống với vật không sống, cơ thể đơn bào với cơ thể đa bào.',
  mucTieu:['Kể được các quá trình sống cơ bản.','Phân biệt cơ thể sống và vật không sống.','Phân biệt cơ thể đơn bào và đa bào.'],
  lyThuyet:[
    {t:'Các quá trình sống cơ bản',
     h:y([['Dinh dưỡng','lấy thức ăn, nước'],['Hô hấp','lấy năng lượng từ chất dinh dưỡng'],['Bài tiết','thải chất thải ra ngoài'],['Cảm ứng, vận động','phản ứng với môi trường, di chuyển'],['Sinh trưởng, sinh sản','lớn lên, tạo cơ thể mới']]),
     hoi:{q:'Rụt tay khi chạm vật nóng thể hiện quá trình',o:['bài tiết','sinh sản','cảm ứng','dinh dưỡng'],d:2,g:'Cơ thể phản ứng với tác động bên ngoài.'}},
    {t:'Cơ thể sống khác vật không sống',
     h:'<p>Ô tô cũng “ăn” xăng, thải khói, di chuyển, nhưng <b>không lớn lên, không sinh sản</b>, không tự cảm ứng. Vì vậy ô tô là vật không sống.</p>',
     saiHay:'Chỉ dựa vào một biểu hiện (biết đi, biết nói) để kết luận là vật sống.',
     hoi:{q:'Dấu hiệu nào ô tô không có?',o:['Cần nhiên liệu','Thải khí','Di chuyển','Sinh sản'],d:3,g:'Ô tô do nhà máy làm ra.'}},
    {t:'Đơn bào và đa bào',
     h:bang(['','Đơn bào','Đa bào'],[['Số tế bào','<b>một</b>','<b>nhiều</b>, gồm nhiều loại'],['Quá trình sống','một tế bào làm tất cả','các tế bào chia nhau làm'],['Ví dụ','vi khuẩn, trùng roi, trùng giày, nấm men','cây bàng, con gà, nấm rơm']]),
     hoi:{q:'Sinh vật nào là cơ thể đơn bào?',o:['Trùng roi','Con muỗi','Cây rêu','Giun đất'],d:0,g:'Trùng roi chỉ có một tế bào.'}},
  ],
  nhoNhanh:[['Cảm ứng','Phản ứng với môi trường'],['Bài tiết','Thải chất thải'],['Đơn bào','Một tế bào làm mọi việc'],['Đa bào','Nhiều loại tế bào'],['Vi khuẩn, trùng roi','Đơn bào'],['Vật không sống','Không lớn lên, không sinh sản']],
  dang:[
    {t:'Quá trình sống, vật sống',ids:['ct','vs','qt','xe'],
     nhan:'Hỏi tên quá trình sống hoặc đếm số cơ thể sống.',
     cach:['Đọc định nghĩa trong câu, gắn với tên quá trình.','Vật sống phải lớn lên và sinh sản được.'],
     vd:{de:'Cây hoa hướng dương quay về phía mặt trời là quá trình nào?',giai:['Cây phản ứng với ánh sáng.','Là cảm ứng.']},
     sai:'Quên cây cối cũng là cơ thể sống.'},
    {t:'Đơn bào, đa bào',ids:['db','zd'],
     nhan:'Cho tên sinh vật, hỏi có một hay nhiều tế bào.',
     cach:['Vi khuẩn, đa số nguyên sinh vật, nấm men là đơn bào.','Thực vật, động vật là đa bào.'],
     vd:{de:'Trong: vi khuẩn lao, con muỗi, trùng giày, có mấy cơ thể đơn bào?',giai:['Con muỗi là đa bào.','Có 2 cơ thể đơn bào.']},
     sai:'Coi con vật nhỏ như muỗi, kiến là đơn bào.'},
  ],
  giai:{db:'Loại các động vật, thực vật có nhiều tế bào. =>',vs:'Loại đồ vật do con người làm ra và vật không lớn lên, không sinh sản. =>'},
},6);
