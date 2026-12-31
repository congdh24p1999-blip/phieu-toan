/* Bài học: Khoa học tự nhiên 7, Bài 32. Thực hành: Chứng minh thân vận chuyển nước và lá thoát hơi nước */
const {bai}=require('./ki-hieu-khtn.js');
module.exports=bai(32,{
  moTa:'Hai thí nghiệm: nhuộm màu cuống cần tây, hoa trắng và trùm túi nylon để thấy lá thoát hơi nước.',
  mucTieu:['Nêu được cách làm hai thí nghiệm.','Giải thích được kết quả quan sát.','Rút ra được kết luận về thân và lá.'],
  lyThuyet:[
    {t:'Thân vận chuyển nước',
     h:'<ol><li>Cắm cuống cần tây (hoặc hoa trắng) vào cốc nước pha màu, đối chứng cắm vào nước thường.</li><li>Để chỗ thoáng, có nắng khoảng 30 phút đến vài giờ.</li><li>Cắt ngang cuống, quan sát bằng kính lúp.</li></ol><p>Phần bị nhuộm màu là <b>mạch gỗ</b>. Cánh hoa, lá dần có màu.</p>',
     hoi:{q:'Phần bị nhuộm màu khi cắt ngang cuống cần tây là',o:['mạch rây','biểu bì','mạch gỗ','khí khổng'],d:2,g:'Nước màu đi lên theo mạch gỗ.'}},
    {t:'Lá thoát hơi nước',
     h:'<ol><li>Lấy hai cây cùng loài, cùng cỡ. Cây A cắt hết lá, cây B để nguyên lá.</li><li>Trùm túi nylon trong suốt, buộc kín quanh thân.</li><li>Để ngoài sáng khoảng một giờ.</li></ol><p>Túi của cây B mờ đi vì có giọt nước, túi của cây A thì hầu như không.</p>',
     saiHay:'Trùm túi cả chậu đất. Khi đó hơi nước có thể bay lên từ đất, không kết luận được.',
     hoi:{q:'Giọt nước đọng trong túi trùm cây còn lá là do',o:['nước từ không khí ngoài vào','lá thoát hơi nước','thân bị chảy nước','túi nylon tan ra'],d:1,g:'Hơi nước thoát từ lá gặp túi thì ngưng tụ.'}},
    {t:'Vì sao cần đối chứng?',
     h:'<p>Hai mẫu phải giống nhau mọi điều kiện, chỉ khác <b>một điều</b> cần tìm hiểu: có hay không có màu, có hay không có lá. Như vậy mới biết nguyên nhân gây ra khác biệt.</p>',
     hoi:{q:'Hai cây trong thí nghiệm thoát hơi nước nên',o:['cùng loài, cùng cỡ, chỉ khác có lá hay không','khác loài','một cây to, một cây nhỏ','để ở hai nơi khác nhau'],d:0,g:'Chỉ được thay đổi một yếu tố.'}},
  ],
  nhoNhanh:[['Phần nhuộm màu','Mạch gỗ'],['Cần tây, hoa trắng','Dễ thấy màu'],['Túi nylon có giọt nước','Lá thoát hơi nước'],['Cây cắt hết lá','Mẫu đối chứng'],['Dụng cụ quan sát','Kính lúp'],['Kết quả nhanh hơn','Khi có nắng, có gió']],
  dang:[
    {t:'Cách làm, kết quả hai thí nghiệm',ids:['tn','mau','zg','zk','zc','zd'],
     nhan:'Hỏi mục đích thao tác, dự đoán kết quả, vai trò của mẫu đối chứng.',
     cach:['Xác định yếu tố khác nhau giữa hai mẫu.','Gắn kết quả với chức năng: thân dẫn nước, lá thoát hơi nước.'],
     vd:{de:'Chẻ đôi cuống hoa trắng, cắm hai nửa vào hai cốc màu đỏ và xanh. Hoa sẽ thế nào?',giai:['Mỗi nửa cuống dẫn một màu lên phần hoa phía trên nó.','Bông hoa có hai phần màu khác nhau.']},
     sai:'Nói màu đi lên theo mạch rây.'},
  ],
  giai:{},
},7);
