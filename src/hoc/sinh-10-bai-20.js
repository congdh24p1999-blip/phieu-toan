/* Bài học: Sinh học 10, Bài 20. Sự đa dạng và phương pháp nghiên cứu vi sinh vật */
const {bai,bang,y}=require('./ki-hieu-sinh.js');
module.exports=bai(20,{
  moTa:'Đặc điểm và các nhóm vi sinh vật, bốn kiểu dinh dưỡng, các phương pháp nghiên cứu vi sinh vật.',
  mucTieu:['Nêu được đặc điểm chung và các nhóm vi sinh vật.','Phân biệt được bốn kiểu dinh dưỡng.','Trình bày được một số phương pháp nghiên cứu vi sinh vật.'],
  lyThuyet:[
    {t:'Vi sinh vật là gì',
     h:'<p>Vi sinh vật là sinh vật <b>kích thước nhỏ</b>, thường phải dùng kính hiển vi mới thấy. Chúng hấp thụ, chuyển hoá nhanh, sinh trưởng, sinh sản nhanh và phân bố rộng.</p><ul><li>Nhân sơ: vi khuẩn, vi khuẩn cổ.</li><li>Nhân thực: vi nấm (nấm men, nấm mốc), vi tảo, động vật nguyên sinh.</li></ul>',
     hoi:{q:'Vi sinh vật nào là nhân thực?',o:['Vi khuẩn lactic','E. coli','Vi khuẩn lam','Nấm men'],d:3,g:'Nấm men thuộc giới Nấm.'}},
    {t:'Bốn kiểu dinh dưỡng',
     h:`${bang(['Kiểu','Năng lượng','Carbon','Đại diện'],[['Quang tự dưỡng','ánh sáng','CO2','vi khuẩn lam, vi tảo, vi khuẩn lưu huỳnh màu tía và màu lục'],['Hoá tự dưỡng','chất vô cơ','CO2','vi khuẩn nitrate hoá, vi khuẩn oxi hoá hydrogen, sắt'],['Quang dị dưỡng','ánh sáng','chất hữu cơ','vi khuẩn không lưu huỳnh màu lục, màu tía'],['Hoá dị dưỡng','chất hữu cơ','chất hữu cơ','nấm, động vật nguyên sinh, phần lớn vi khuẩn']])}`,
     hoi:{q:'Vi khuẩn sống trong tối, oxi hoá NH3 lấy năng lượng, lấy carbon từ CO2 thuộc kiểu',o:['quang tự dưỡng','hoá tự dưỡng','quang dị dưỡng','hoá dị dưỡng'],d:1,g:'Năng lượng từ chất hoá học, carbon từ CO2.'}},
    {t:'Phương pháp nghiên cứu',
     h:`${y([['Quan sát','kính hiển vi, nhuộm đơn, nhuộm Gram'],['Phân lập','tách riêng từng loại, thu <b>khuẩn lạc</b> rồi dòng thuần khiết'],['Nuôi cấy','trên môi trường lỏng hoặc đặc (thêm agar)'],['Định danh','hình thái, sinh hoá, trình tự gene']])}`,
     saiHay:'Coi mỗi khuẩn lạc là một tế bào. Khuẩn lạc là tập hợp hàng triệu tế bào sinh ra từ một tế bào ban đầu.',
     hoi:{q:'Khuẩn lạc tách rời trên đĩa thạch thường gồm các tế bào',o:['khác loài','của nấm và vi khuẩn','sinh ra từ một tế bào','đã chết'],d:2,g:'Vì vậy dùng khuẩn lạc để thu dòng thuần.'}},
    {t:'Suy ra kiểu dinh dưỡng từ thí nghiệm',
     h:'<p>Nuôi cùng một chủng trong nhiều môi trường. Mọc được khi có ánh sáng và chỉ có CO2 thì quang tự dưỡng; mọc trong tối, chỉ khi có glucose thì hoá dị dưỡng.</p>',
     hoi:{q:'Chủng chỉ mọc khi có glucose, dù sáng hay tối, là',o:['hoá dị dưỡng','quang tự dưỡng','hoá tự dưỡng','quang dị dưỡng'],d:0,g:'Không cần ánh sáng, phải có chất hữu cơ.'}},
  ],
  nhoNhanh:[['Quang / hoá','Nguồn năng lượng'],['Tự / dị dưỡng','Nguồn carbon: CO2 / chất hữu cơ'],['Vi khuẩn lam','Quang tự dưỡng'],['Nitrate hoá','Hoá tự dưỡng'],['Nấm men','Hoá dị dưỡng'],['Khuẩn lạc','Sinh ra từ một tế bào']],
  dang:[
    {t:'Kiểu dinh dưỡng',ids:['b','c','q1','d1'],
     nhan:'Cho nguồn năng lượng và nguồn carbon, hoặc kết quả nuôi trong nhiều môi trường.',
     cach:['Bước 1: năng lượng từ ánh sáng thì “quang”, từ chất hoá học thì “hoá”.','Bước 2: carbon từ CO2 thì “tự dưỡng”, từ chất hữu cơ thì “dị dưỡng”.'],
     vd:{de:'Vi khuẩn dùng ánh sáng, lấy carbon từ chất hữu cơ thuộc kiểu nào?',giai:['Ánh sáng: quang.','Chất hữu cơ: dị dưỡng.','Quang dị dưỡng.']},
     sai:'Đảo hai tiêu chí năng lượng và carbon.'},
    {t:'Nhóm vi sinh vật, phương pháp nghiên cứu',ids:['p','l','q2'],
     nhan:'Hỏi nhân sơ hay nhân thực, cách thu dòng thuần khiết.',
     cach:['Nhân thực: nấm men, nấm mốc, vi tảo, trùng roi, trùng giày.','Dòng thuần: phân lập trên môi trường đặc, chọn khuẩn lạc riêng rẽ, cấy lại.'],
     vd:{de:'Tảo lục đơn bào Chlorella là nhân sơ hay nhân thực?',giai:['Tảo lục có nhân hoàn chỉnh và lục lạp.','Là vi sinh vật nhân thực. Vi khuẩn lam mới là nhân sơ.']},
     sai:'Nhầm vi khuẩn lam với vi tảo.'},
  ],
},10);
