/* Bài học: Khoa học tự nhiên 9, Bài 19. Dãy hoạt động hoá học */
const {bai,giua}=require('./ki-hieu-khtn.js');
module.exports=bai(19,{
  sim:'kh-dayhd',
  moTa:'Dãy hoạt động hoá học của kim loại, bốn ý nghĩa của dãy và cách dự đoán phản ứng.',
  mucTieu:['Viết được dãy hoạt động hoá học.','Nêu được ý nghĩa của dãy.','Dự đoán được phản ứng của kim loại với nước, acid, dung dịch muối.'],
  lyThuyet:[
    {t:'Dãy hoạt động hoá học',
     h:giua('K, Na, Ca, Mg, Al, Zn, Fe, Pb, <b>(H)</b>, Cu, Ag, Au')+'<p>Theo chiều từ trái sang phải, mức độ hoạt động hoá học <b>giảm dần</b>. Cách nhớ: “Khi Nào Cần May Áo Záp Sắt Phải Hỏi Cửa Hàng Á Âu” cũng được, miễn đúng thứ tự.</p>',
     hoi:{q:'Trong Fe, Mg, Cu, Zn, kim loại mạnh nhất là',o:['Mg','Fe','Cu','Zn'],d:0,g:'Mg đứng trước Zn, Fe, Cu.'}},
    {t:'Ý nghĩa của dãy',
     h:'<ol><li>Từ trái sang phải, độ hoạt động giảm dần.</li><li>K, Na, Ca phản ứng với <b>nước</b> ở nhiệt độ thường.</li><li>Kim loại đứng <b>trước H</b> đẩy được H2 khỏi dung dịch HCl, H2SO4 loãng.</li><li>Từ <b>Mg</b> trở đi, kim loại đứng trước đẩy kim loại đứng sau ra khỏi dung dịch muối.</li></ol>',
     saiHay:'Cho Na vào dung dịch CuSO4 rồi viết ra Cu. Na phản ứng với nước trước, tạo NaOH, sau đó có kết tủa Cu(OH)2.',
     hoi:{q:'Cặp nào xảy ra phản ứng?',o:['Cu và dung dịch FeSO4','Ag và dung dịch HCl','Zn và dung dịch CuSO4','Au và dung dịch AgNO3'],d:2,g:'Zn đứng trước Cu.'}},
    {t:'Vận dụng',
     h:'<ul><li>Không đựng dung dịch CuSO4 trong xô nhôm, xô sắt vì kim loại phản ứng làm thủng xô.</li><li>Làm sạch dung dịch ZnSO4 lẫn CuSO4: ngâm Zn dư rồi lọc.</li><li>So độ hoạt động của hai kim loại: cho kim loại này vào muối của kim loại kia.</li></ul>',
     hoi:{q:'Làm sạch dung dịch FeSO4 lẫn CuSO4 bằng cách cho dư kim loại',o:['Cu','Ag','Zn','Fe'],d:3,g:'Fe đẩy Cu ra, không đưa thêm muối lạ vào dung dịch.'}},
  ],
  nhoNhanh:[['Dãy','K Na Ca Mg Al Zn Fe Pb (H) Cu Ag Au'],['Với nước','K, Na, Ca'],['Với HCl','Đứng trước H'],['Với muối','Từ Mg, trước đẩy sau'],['Cu và AgNO3','1 mol Cu cho 2 mol Ag']],
  dang:[
    {t:'Dự đoán phản ứng, sắp xếp độ hoạt động',ids:['day','acid','cuso','mn','sx','px','xyz','nb','tn1','vd','dem','demp','tn3','xyzt'],
     nhan:'Hỏi kim loại nào mạnh hơn, cặp chất nào phản ứng, thứ tự X, Y, Z từ thí nghiệm.',
     cach:['Viết dãy ra giấy trước.','Đánh dấu vị trí của từng chất.','X đẩy được Y ra khỏi muối thì X mạnh hơn Y; X tan trong acid mà Y không tan thì X mạnh hơn Y.'],
     vd:{de:'X tan trong HCl, Y không tan trong HCl, X không phản ứng với nước, Z phản ứng với nước. Xếp giảm dần.',giai:['Z phản ứng với nước: mạnh nhất.','X trước H, Y sau H.','Z, X, Y.']},
     sai:'Xét kim loại với muối của chính nó hoặc quên Na, K, Ca phản ứng với nước.'},
    {t:'Bài tính kim loại với muối, với acid',ids:['ag','tag','ran','hh2'],
     nhan:'Có khối lượng kim loại ngâm vào dung dịch muối bạc, muối đồng, hoặc hỗn hợp với acid loãng.',
     cach:['Viết phương trình, chú ý Cu + 2AgNO3.','Độ tăng khối lượng = khối lượng kim loại bám vào − khối lượng kim loại tan ra.','Chất rắn còn lại sau khi cho acid là kim loại đứng sau H.'],
     vd:{de:'Ngâm 3,2 g Cu trong AgNO3 dư. Tính khối lượng Ag.',giai:['n(Cu) = 3,2 : 64 = 0,05 mol.','n(Ag) = 2 · 0,05 = 0,1 mol.','m(Ag) = 10,8 g.']},
     sai:'Lấy số mol Ag bằng số mol Cu.'},
  ],
  giai:{dem:'Xét từng cặp theo vị trí trong dãy hoạt động hoá học. =>',acid:'Chọn kim loại đứng trước H. =>',cuso:'Từ Mg tới trước Cu; loại K, Na, Ca. =>',demp:'Xét từng cặp: kim loại phải đứng trước kim loại trong muối. =>',ag:'1 mol Cu đẩy ra 2 mol Ag.',tag:'Tính độ tăng ứng với 1 mol Cu phản ứng.',ran:'Đồng đứng sau H nên không tan.'},
},9);
