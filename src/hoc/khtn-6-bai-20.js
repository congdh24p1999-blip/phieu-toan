/* Bài học: Khoa học tự nhiên 6, Bài 20. Sự lớn lên và sinh sản của tế bào */
const {bai,y,giua}=require('./ki-hieu-khtn.js');
module.exports=bai(20,{
  sim:'kh-phanchia',
  moTa:'Tế bào lớn lên rồi phân chia, ý nghĩa với cơ thể và cách tính số tế bào sau nhiều lần phân chia.',
  mucTieu:['Mô tả được sự lớn lên và phân chia của tế bào.','Nêu được ý nghĩa với cơ thể.','Tính được số tế bào con sau n lần phân chia.'],
  lyThuyet:[
    {t:'Tế bào lớn lên và phân chia',
     h:'<p>Tế bào non lấy chất dinh dưỡng, tăng kích thước đến mức nhất định thì phân chia. Từ <b>1 tế bào mẹ tạo ra 2 tế bào con</b>: nhân nhân đôi và tách ra trước, rồi đến tế bào chất.</p>',
     hoi:{q:'Khi tế bào phân chia, thành phần nào phân chia trước?',o:['Tế bào chất','Nhân','Màng tế bào','Lục lạp'],d:1,g:'Nhân tách làm hai rồi tế bào chất mới chia.'}},
    {t:'Ý nghĩa',
     h:y([['Giúp cơ thể lớn lên','cây ngô con thành cây trưởng thành'],['Thay thế tế bào già, chết, tổn thương','vết đứt tay liền lại, da bong lớp cũ'],['Sinh sản','ở sinh vật đơn bào']])+'<p>Cơ thể lớn lên nhờ <b>tăng cả số lượng và kích thước</b> tế bào.</p>',
     hoi:{q:'Vết xước trên da lành lại nhờ',o:['tế bào to gấp nhiều lần','máu đông mãi','tế bào ngừng hoạt động','tế bào phân chia tạo tế bào mới'],d:3,g:'Tế bào mới thay cho tế bào tổn thương.'}},
    {t:'Số tế bào sau nhiều lần phân chia',
     h:giua('Sau n lần phân chia, 1 tế bào thành 2<sup>n</sup> tế bào')+'<p>Dãy số: 1, 2, 4, 8, 16, 32, 64… Có a tế bào lúc đầu thì được a · 2<sup>n</sup>.</p>',
     saiHay:'Tính 5 lần phân chia được 2 · 5 = 10 tế bào. Mỗi lần số tế bào gấp đôi nên phải là 32.',
     hoi:{q:'1 tế bào phân chia 4 lần tạo ra',o:['16 tế bào','8 tế bào','4 tế bào','32 tế bào'],d:0,g:'2 · 2 · 2 · 2 = 16.'}},
  ],
  nhoNhanh:[['1 lần phân chia','1 tế bào thành 2'],['Sau n lần','2ⁿ tế bào'],['Nhân','Phân chia trước tế bào chất'],['Ý nghĩa','Cơ thể lớn lên, thay tế bào cũ'],['Dãy số','1, 2, 4, 8, 16, 32, 64'],['Có a tế bào','a · 2ⁿ']],
  dang:[
    {t:'Sự lớn lên, sinh sản của tế bào',ids:['ls','yn','ng'],
     nhan:'Hỏi diễn biến, ý nghĩa của phân chia tế bào.',
     cach:['Nhớ thứ tự: lớn lên, nhân chia, tế bào chất chia.','Gắn với hiện tượng: cao lên, lành vết thương.'],
     vd:{de:'Đuôi thằn lằn đứt rồi mọc lại nhờ đâu?',giai:['Tế bào ở chỗ đứt phân chia nhiều lần.','Tạo ra tế bào mới hình thành đuôi mới.']},
     sai:'Cho rằng cơ thể lớn lên chỉ vì tế bào to ra.'},
    {t:'Tính số tế bào',ids:['pc','pcm','sl','tg'],
     nhan:'Cho số lần phân chia, số tế bào hoặc thời gian mỗi lần.',
     cach:['Từ số lần ra số tế bào: nhân đôi liên tiếp.','Từ số tế bào ra số lần: chia đôi đến khi còn 1, đếm số lần chia.','Thời gian = số lần · thời gian một lần.'],
     vd:{de:'Cứ 30 phút phân chia một lần. Bao lâu thì 1 tế bào thành 8?',giai:['8 = 2 · 2 · 2: cần 3 lần.','3 · 30 = 90 phút.']},
     sai:'Nhầm số lần phân chia với số tế bào.'},
  ],
  giai:{pc:'Mỗi lần phân chia, số tế bào gấp đôi.',pcm:'Tính số tế bào con của một tế bào rồi nhân với số tế bào ban đầu.',sl:'Viết số tế bào thành luỹ thừa của 2.',tg:'Tìm số lần phân chia rồi nhân với thời gian mỗi lần.'},
},6);
