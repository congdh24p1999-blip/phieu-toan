/* Bài học: Khoa học tự nhiên 7, Bài 7. Hoá trị và công thức hoá học */
const {bai,y,giua}=require('./ki-hieu-khtn.js');
module.exports=bai(7,{
  moTa:'Hoá trị, quy tắc hoá trị, cách lập công thức hoá học và tính phần trăm khối lượng các nguyên tố.',
  mucTieu:['Dùng được quy tắc hoá trị để kiểm tra công thức.','Lập được công thức hoá học khi biết hoá trị.','Tính được phần trăm khối lượng nguyên tố trong hợp chất.'],
  lyThuyet:[
    {t:'Công thức hoá học',
     h:'<p>Đơn chất kim loại và một số phi kim rắn dùng luôn kí hiệu: Cu, Fe, C, S. Đơn chất khí thường gồm 2 nguyên tử: H2, O2, N2, Cl2.</p><p>Công thức cho biết: các nguyên tố tạo nên chất, số nguyên tử mỗi nguyên tố, khối lượng phân tử.</p>',
     hoi:{q:'Công thức hoá học của khí nitrogen là',o:['N2','N','2N','N3'],d:0,g:'Phân tử khí nitrogen gồm 2 nguyên tử N.'}},
    {t:'Hoá trị và quy tắc hoá trị',
     h:'<p>Hoá trị cho biết khả năng liên kết của nguyên tử, lấy H hoá trị I và O hoá trị II làm chuẩn.</p>'+y([['I','H, Na, K, Cl, nhóm OH, nhóm NO3'],['II','O, Mg, Ca, Ba, Zn, nhóm SO4, nhóm CO3'],['III','Al, nhóm PO4']])+'<p>Trong hợp chất A<sub>x</sub>B<sub>y</sub>, A có hoá trị a, B có hoá trị b:</p>'+giua('x · a = y · b'),
     saiHay:'Cho mỗi nguyên tố chỉ có một hoá trị. Fe có hoá trị II hoặc III, S có II, IV, VI.',
     hoi:{q:'Trong Al2O3, hoá trị của Al là',o:['I','II','VI','III'],d:3,g:'2 · a = 3 · II nên a = III.'}},
    {t:'Lập công thức và phần trăm nguyên tố',
     h:'<ol><li>Viết A<sub>x</sub>B<sub>y</sub>, ghi hoá trị ở trên.</li><li>Rút tỉ lệ x : y = b : a, tối giản.</li></ol><p>Mẹo: chéo hoá trị xuống làm chỉ số, rồi rút gọn. Al (III) và O (II) cho Al2O3.</p>'+giua('%A = $[x * khối lượng nguyên tử A|khối lượng phân tử]$ · 100%'),
     hoi:{q:'Ca (II) và O (II) tạo hợp chất có công thức',o:['Ca2O2','CaO','CaO2','Ca2O'],d:1,g:'Tỉ lệ 2 : 2 rút gọn thành 1 : 1.'}},
  ],
  nhoNhanh:[['H, O','Hoá trị I, II'],['Quy tắc hoá trị','x · a = y · b'],['Lập công thức','Chéo hoá trị xuống rồi rút gọn'],['Nhóm SO4, PO4','Hoá trị II, III'],['%A','Khối lượng A chia khối lượng phân tử'],['Tổng các phần trăm','Bằng 100%']],
  dang:[
    {t:'Hoá trị và lập công thức',ids:['ht','don','lap','yn','sai','nb','chiso','dem','lapd','hoatri'],
     nhan:'Cho hoá trị hỏi công thức, cho công thức hỏi hoá trị, tìm công thức viết sai.',
     cach:['Viết x · a = y · b.','Chéo hoá trị xuống, rút gọn chỉ số.','Nhóm nguyên tử có chỉ số từ 2 trở lên thì đặt trong ngoặc.'],
     vd:{de:'Lập công thức hợp chất của Al (III) và nhóm SO4 (II).',giai:['Chéo xuống: Al có chỉ số 2, SO4 có chỉ số 3.','Al2(SO4)3.']},
     sai:'Quên rút gọn: viết Mg2O2 thay vì MgO.'},
    {t:'Phần trăm khối lượng, tìm công thức',ids:['pt','klp','tpk','oxt','hc3','mng','cuso4'],
     nhan:'Hỏi phần trăm một nguyên tố, khối lượng nguyên tố trong một lượng chất, hoặc cho phần trăm tìm công thức.',
     cach:['Tính khối lượng phân tử.','%A = (chỉ số · khối lượng nguyên tử) : khối lượng phân tử.','Tìm chỉ số: khối lượng phân tử · %A : khối lượng nguyên tử A.'],
     vd:{de:'Tính %O trong H2O.',giai:['Khối lượng phân tử 18 amu.','%O = 16 : 18 · 100% ≈ 88,9%.']},
     sai:'Quên nhân chỉ số trước khi chia.'},
  ],
  giai:{pt:'Tính khối lượng phân tử trước.',chiso:'Dùng quy tắc hoá trị để tìm hai chỉ số rồi cộng lại.',klp:'Cộng khối lượng của tất cả các nguyên tử.',tpk:'Tìm khối lượng từng nguyên tố trong một phân tử rồi chia cho khối lượng nguyên tử.',oxt:'Lập công thức theo hoá trị rồi dùng tỉ lệ khối lượng.',hc3:'Tính khối lượng của nhóm nguyên tử trước.',mng:'Tìm phần khối lượng của nguyên tố trong một phân tử rồi nhân với khối lượng chất.'},
},7);
