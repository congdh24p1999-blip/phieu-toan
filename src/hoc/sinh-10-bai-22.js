/* Bài học: Sinh học 10, Bài 22. Vai trò và ứng dụng của vi sinh vật */
const {bai,y}=require('./ki-hieu-sinh.js');
module.exports=bai(22,{
  moTa:'Vai trò của vi sinh vật trong tự nhiên và đời sống, ứng dụng trong thực phẩm, y học, nông nghiệp, môi trường.',
  mucTieu:['Nêu được vai trò của vi sinh vật.','Ghép được sản phẩm với nhóm vi sinh vật tạo ra nó.','Giải thích được cơ sở khoa học của các ứng dụng.'],
  lyThuyet:[
    {t:'Vai trò trong tự nhiên',
     h:'<ul><li>Phân giải xác, chất thải thành chất vô cơ, khép kín chu trình vật chất.</li><li>Cố định đạm (vi khuẩn <i>Rhizobium</i> ở nốt sần rễ cây họ Đậu, vi khuẩn lam).</li><li>Quang hợp tạo O2 (vi khuẩn lam, vi tảo).</li></ul>',
     hoi:{q:'Luân canh lúa với đậu tương giúp',o:['tăng sâu bệnh','đất chua hơn','đất giàu đạm hơn','giảm độ ẩm'],d:2,g:'Vi khuẩn nốt sần ở rễ đậu cố định N2 thành đạm.'}},
    {t:'Ứng dụng trong thực phẩm, y học',
     h:`${y([['Sữa chua, dưa muối','vi khuẩn lactic'],['Rượu, bia, bánh mì','nấm men'],['Tương','nấm mốc (nấm <i>Aspergillus oryzae</i>)'],['Giấm','vi khuẩn acetic'],['Penicillin','nấm mốc <i>Penicillium</i>'],['Insulin người','vi khuẩn <i>E. coli</i> chuyển gene']])}`,
     hoi:{q:'Bánh mì nở xốp là nhờ',o:['nấm men tạo CO2','vi khuẩn lactic','nấm mốc','vi khuẩn acetic'],d:0,g:'CO2 sinh ra khi lên men tạo các lỗ khí trong bột.'}},
    {t:'Nông nghiệp và môi trường',
     h:'<ul><li>Phân bón vi sinh; thuốc trừ sâu Bt từ <i>Bacillus thuringiensis</i>.</li><li>Xử lí nước thải, rác hữu cơ, dầu loang.</li><li><b>Biogas</b>: vi sinh vật kị khí phân giải chất hữu cơ tạo methane (CH4) để đun nấu.</li></ul>',
     hoi:{q:'Khí chính dùng để đun nấu trong biogas là',o:['O2','N2','CO2','CH4'],d:3,g:'Methane được tạo ra trong điều kiện kị khí.'}},
    {t:'Cơ sở khoa học và mặt có hại',
     h:'<p>Ứng dụng được là nhờ vi sinh vật <b>kích thước nhỏ, sinh sản nhanh, chuyển hoá mạnh, nhiều kiểu dinh dưỡng</b>, dễ biến đổi gene.</p><p>Mặt hại: gây bệnh cho người, vật nuôi, cây trồng; làm hỏng thực phẩm, vật dụng.</p>',
     saiHay:'Cho rằng vi sinh vật chỉ gây hại. Phần lớn vô hại hoặc có ích.',
     hoi:{q:'Dùng vi sinh vật để sản xuất sinh khối nhanh vì chúng',o:['không cần thức ăn','sinh trưởng, sinh sản rất nhanh','có kích thước lớn','sống lâu'],d:1,g:'Có loài chỉ 20 phút đã nhân đôi.'}},
  ],
  nhoNhanh:[['Vi khuẩn lactic','Sữa chua, dưa muối'],['Nấm men','Rượu, bia, bánh mì'],['Rhizobium','Cố định đạm ở nốt sần'],['Penicillium','Kháng sinh'],['Biogas','CH4, kị khí'],['Bt','Thuốc trừ sâu sinh học']],
  dang:[
    {t:'Vai trò, sản phẩm và vi sinh vật tạo ra',ids:['p','b','l','q3'],
     nhan:'Cho sản phẩm hỏi vi sinh vật, hỏi vai trò có lợi hay có hại, nghề nghiệp.',
     cach:['Chua: vi khuẩn lactic hoặc acetic. Có cồn, có bọt khí CO2: nấm men. Tương: nấm mốc.'],
     vd:{de:'Muối dưa cải nhờ vi sinh vật nào?',giai:['Dưa có vị chua do lactic acid.','Nhờ vi khuẩn lactic.']},
     sai:'Nhầm nấm men với vi khuẩn lactic.'},
    {t:'Giải thích ứng dụng',ids:['q1','q2','d1'],
     nhan:'Tình huống luân canh, bể biogas, xử lí chất thải.',
     cach:['Tìm nhóm vi sinh vật tham gia và chất nó tạo ra.','Kiểm tra điều kiện: biogas phải kín khí.'],
     vd:{de:'Vì sao bể biogas phải kín?',giai:['Vi sinh vật tạo methane là nhóm kị khí bắt buộc.','Có O2 thì chúng không hoạt động được, khí cũng thoát mất.']},
     sai:'Cho rằng bã biogas là chất thải bỏ đi. Đó là phân bón tốt.'},
  ],
},10);
