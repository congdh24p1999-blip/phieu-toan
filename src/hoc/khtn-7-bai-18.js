/* Bài học: Khoa học tự nhiên 7, Bài 18. Nam châm */
const {bai,giua}=require('./ki-hieu-khtn.js');
module.exports=bai(18,{
  moTa:'Nam châm hút những vật nào, hai cực từ, lực hút và đẩy giữa hai nam châm, cách nhận ra nam châm.',
  mucTieu:['Nêu được tính chất từ của nam châm.','Xác định được hai cực và chiều lực tương tác.','Nhận biết được một thanh thép có phải nam châm không.'],
  lyThuyet:[
    {t:'Tính chất từ của nam châm',
     h:'<ul><li>Hút các <b>vật liệu từ</b>: sắt, thép, cobalt, nickel.</li><li>Không hút đồng, nhôm, gỗ, nhựa, thuỷ tinh.</li><li>Hút mạnh nhất ở <b>hai đầu</b> (hai cực), yếu ở giữa.</li><li>Để tự do thì luôn nằm theo hướng Bắc – Nam.</li></ul>',
     saiHay:'Nam châm hút mọi kim loại. Nó không hút đồng, nhôm, vàng, bạc.',
     hoi:{q:'Vật nào bị nam châm hút?',o:['Đinh sắt','Dây đồng','Lon nhôm','Thước nhựa'],d:0,g:'Sắt là vật liệu từ.'}},
    {t:'Hai cực của nam châm',
     h:'<p>Đầu chỉ hướng bắc gọi là <b>cực Bắc</b>, kí hiệu N, thường sơn đỏ. Đầu chỉ hướng nam gọi là <b>cực Nam</b>, kí hiệu S, thường sơn xanh.</p><p>Cưa đôi một thanh nam châm thì được hai nam châm, mỗi thanh vẫn có đủ hai cực.</p>',
     hoi:{q:'Cưa một nam châm thành 3 đoạn, được tất cả bao nhiêu cực từ?',o:['2','3','4','6'],d:3,g:'Mỗi đoạn có 2 cực: 3 · 2 = 6.'}},
    {t:'Tương tác giữa hai nam châm',
     h:giua('<b>Cùng tên đẩy nhau, khác tên hút nhau</b>')+'<p>Muốn biết thanh thép nào là nam châm:</p><ul><li>Treo tự do xem có luôn chỉ hướng Bắc – Nam không.</li><li>Đưa lại gần vụn sắt xem có hút không.</li><li>Đưa một nam châm đã biết lại gần: nếu có lúc <b>đẩy</b> thì chắc chắn là nam châm.</li></ul>',
     hoi:{q:'Hai cực Bắc đặt gần nhau thì',o:['hút nhau','đẩy nhau','không tương tác','lúc hút, lúc đẩy'],d:1,g:'Cùng tên thì đẩy nhau.'}},
  ],
  nhoNhanh:[['Vật liệu từ','Sắt, thép, cobalt, nickel'],['Hút mạnh nhất','Ở hai cực'],['Cực Bắc N','Sơn đỏ, chỉ hướng bắc'],['Cùng tên','Đẩy nhau'],['Khác tên','Hút nhau'],['Cưa đôi','Được hai nam châm']],
  dang:[
    {t:'Tính chất từ và hai cực',ids:['nc','hu','ho','gu','mau','tac','la','hut','dh','dem2','ta','d1'],
     nhan:'Hỏi vật nào bị hút, cách nhận ra nam châm, màu và tên cực.',
     cach:['Nhớ bốn vật liệu từ: sắt, thép, cobalt, nickel.','Nam châm tự do chỉ hướng Bắc – Nam.'],
     vd:{de:'Trong đinh thép, dây đồng, vỏ lon nhôm, đồng xu nickel, vật nào bị hút?',giai:['Đinh thép và đồng xu nickel.']},
     sai:'Cho rằng nam châm hút được đồng vì đồng là kim loại.'},
    {t:'Tương tác giữa các nam châm',ids:['tt','ch','ha','ten','cua','ghi','dem1','d2'],
     nhan:'Cho hình hai nam châm, hỏi hút hay đẩy, hỏi tên cực, số cực khi cưa.',
     cach:['Đọc tên hai cực đứng gần nhau.','Cùng tên đẩy, khác tên hút.','Số cực = 2 · số đoạn.'],
     vd:{de:'Đầu A đẩy cực Nam của một nam châm. A là cực gì?',giai:['Đẩy nhau nên cùng tên.','A là cực Nam.']},
     sai:'Thấy hút nhau là kết luận cả hai là nam châm. Một thanh có thể chỉ là thép.'},
  ],
  giai:{cua:'Mỗi đoạn là một nam châm có 2 cực.',ghi:'Cộng số ghim ở hai đầu và ở giữa.',ta:'Nam châm chỉ hút vụn sắt.',dh:'Chọn vật bằng sắt, thép, cobalt, nickel. =>'},
},7);
