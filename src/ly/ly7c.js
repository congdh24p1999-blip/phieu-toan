/* ================================================================
   Vật lí 7 (phần Vật lí của Khoa học tự nhiên 7): Chương V Ánh sáng (Bài 15 – 17)
   Hình: hinhChum, hinhVT, hinhPX, hinhAG ở ly-nen.js.
   ================================================================ */
LY_G=7;
{
const D=x=>so(x)+'°',gi_=I('i'),gp_=I('i')+'′';
/* ---------------- Bài 15. Năng lượng ánh sáng. Tia sáng, vùng tối ---------------- */
LT(15,'as','NB','năng lượng ánh sáng và chùm sáng',[
  ['Ánh sáng là một dạng của năng lượng.','Ánh sáng không mang năng lượng.','Ánh sáng làm nóng vật, tạo ra dòng điện trong pin quang điện nên mang năng lượng.'],
  ['Pin quang điện biến đổi năng lượng ánh sáng thành điện năng.','Pin quang điện biến đổi điện năng thành năng lượng ánh sáng.','Ánh sáng chiếu vào pin quang điện thì có dòng điện.'],
  ['Chùm sáng song song gồm các tia sáng không giao nhau trên đường truyền.','Chùm sáng song song gồm các tia sáng cùng xuất phát từ một điểm và toả rộng ra.','Đó là chùm sáng phân kì.'],
  ['Chùm sáng hội tụ gồm các tia sáng gặp nhau trên đường truyền.','Chùm sáng hội tụ gồm các tia sáng loe rộng ra trên đường truyền.','Loe rộng ra là chùm sáng phân kì.'],
  ['Chùm sáng phân kì gồm các tia sáng loe rộng ra trên đường truyền.','Chùm sáng phân kì gồm các tia sáng gặp nhau tại một điểm trên đường truyền.','Gặp nhau tại một điểm là chùm sáng hội tụ.'],
  ['Một chùm sáng hẹp song song có thể coi là mô hình của tia sáng.','Một chùm sáng phân kì rộng có thể coi là mô hình của tia sáng.','Tia sáng được mô tả gần đúng bằng chùm sáng hẹp, song song.']]);
const VT=[
  ['Vùng tối là vùng phía sau vật cản sáng không nhận được ánh sáng từ nguồn truyền tới.','Vùng tối là vùng phía trước vật cản sáng nhận được nhiều ánh sáng nhất.','Vật cản chặn ánh sáng nên phía sau vật có vùng không nhận được ánh sáng.'],
  ['Nguồn sáng hẹp tạo ra vùng tối có ranh giới rõ rệt với vùng sáng.','Nguồn sáng hẹp tạo ra vùng tối có ranh giới mờ dần với vùng sáng.','Ranh giới mờ dần (vùng tối không hoàn toàn) là do nguồn sáng rộng.'],
  ['Nguồn sáng rộng tạo ra vùng tối và cả vùng tối không hoàn toàn.','Nguồn sáng rộng không tạo ra vùng tối nào sau vật cản.','Quanh vùng tối có vùng chỉ nhận được ánh sáng từ một phần của nguồn.'],
  ['Vùng tối không hoàn toàn nhận được ánh sáng từ một phần của nguồn sáng.','Vùng tối không hoàn toàn không nhận được chút ánh sáng nào.','Vùng không nhận được ánh sáng là vùng tối.'],
  ['Có vùng tối sau vật cản vì ánh sáng truyền theo đường thẳng.','Có vùng tối sau vật cản vì ánh sáng luôn đi vòng qua vật.','Nếu ánh sáng đi vòng qua vật thì phía sau vật sẽ không tối.'],
  ['Khi có nhật thực toàn phần, người quan sát đứng trong vùng tối do Mặt Trăng tạo ra.','Khi có nhật thực toàn phần, người quan sát đứng trong vùng tối do Mặt Trời tạo ra.','Mặt Trăng che ánh sáng Mặt Trời, tạo vùng tối trên Trái Đất.']];
LT(15,'vt','TH','tia sáng và vùng tối',VT);
HD(15,{
  ts:['NB','Người ta quy ước biểu diễn tia sáng bằng','đường thẳng có mũi tên chỉ hướng truyền của ánh sáng.',['đường cong khép kín.','đường thẳng không có mũi tên.','đường gấp khúc có mũi tên.'],'Mũi tên cho biết hướng truyền của ánh sáng.'],
  nn:['NB','Hiện tượng nào sau đây chứng tỏ ánh sáng mang năng lượng?','Ánh sáng mặt trời làm nóng mái tôn.',['Nước chảy từ cao xuống thấp.','Gió làm lay động cành cây.','Tiếng trống làm rung màng nhĩ.'],'Ánh sáng truyền năng lượng làm vật nóng lên.'],
  ph:['TH','Bóng đèn huỳnh quang dài thường cho bóng của vật có ranh giới mờ hơn bóng đèn sợi đốt nhỏ vì','đèn huỳnh quang là nguồn sáng rộng nên tạo ra vùng tối không hoàn toàn.',['đèn huỳnh quang không phát ra ánh sáng.','đèn huỳnh quang phát ra ánh sáng đi theo đường cong.','đèn huỳnh quang là nguồn sáng hẹp.'],'Nguồn sáng rộng tạo ra vùng tối không hoàn toàn quanh vùng tối.'],
  lop:['TH','Trong lớp học, người ta lắp nhiều bóng đèn ở các vị trí khác nhau chủ yếu để','tránh tạo vùng tối trên trang vở khi học sinh viết bài.',['làm cho lớp học nóng hơn.','trang trí cho lớp học đẹp hơn.','học sinh nhìn thấy bóng của mình rõ hơn.'],'Nhiều nguồn sáng ở nhiều vị trí thì bóng của tay, đầu người mờ đi.'],
  nt:['TH','Nhật thực xảy ra khi Mặt Trời, Mặt Trăng, Trái Đất gần như thẳng hàng và','Mặt Trăng ở giữa Mặt Trời và Trái Đất.',['Trái Đất ở giữa Mặt Trời và Mặt Trăng.','Mặt Trời ở giữa Mặt Trăng và Trái Đất.','Mặt Trăng ở rất xa Mặt Trời.'],'Mặt Trăng chắn ánh sáng Mặt Trời, vùng tối của nó rơi trên Trái Đất.'],
  gan:['TH','Đưa bàn tay lại gần ngọn đèn nhỏ thì bóng của bàn tay trên tường','to ra.',['nhỏ lại.','không thay đổi.','biến mất.'],'Vật cản càng gần nguồn sáng thì vùng tối trên màn càng lớn.'],
  pin:['NB','Khi chiếu ánh sáng vào pin quang điện nối với điện kế thì kim điện kế lệch. Điều này chứng tỏ','năng lượng ánh sáng đã chuyển hoá thành điện năng.',['điện năng đã chuyển hoá thành ánh sáng.','pin quang điện phát ra ánh sáng.','ánh sáng không có năng lượng.'],'Có dòng điện khi có ánh sáng chiếu vào pin.']
});
const CH=[['s','song song'],['h','hội tụ'],['p','phân kì']];
NX(15,{
  ch:['NB',r=>{const c=r.pick(CH);return{q:`Chùm sáng trong hình vẽ là chùm sáng gì?${hinhChum([[c[0],'']])}`,a:`Chùm sáng ${c[1]}.`,w:CH.filter(x=>x!==c).map(x=>`Chùm sáng ${x[1]}.`).concat('Không phải chùm sáng.'),s:`Các tia sáng ${({s:'song song với nhau',h:'gặp nhau trên đường truyền',p:'loe rộng ra trên đường truyền'})[c[0]]} nên là chùm sáng ${c[1]}.`}}],
  ch3:['TH',r=>{const L=r.shuffle(CH),i=r.int(0,2);return{q:`Trong hình vẽ, chùm sáng nào là chùm sáng ${L[i][1]}?${hinhChum(L.map((c,j)=>[c[0],'('+(j+1)+')']))}`,a:`Chùm sáng (${i+1}).`,w:[0,1,2].filter(j=>j!==i).map(j=>`Chùm sáng (${j+1}).`).concat('Không có chùm sáng nào.'),s:`Chùm sáng (${i+1}) có các tia ${({s:'song song với nhau',h:'gặp nhau trên đường truyền',p:'loe rộng ra'})[L[i][0]]}.`}}],
  vm:['VD',r=>{const k=r.int(1,3),T=['Vùng tối.','Vùng tối không hoàn toàn.','Vùng sáng.'];return{q:`Hình vẽ là vật cản đặt trước một nguồn sáng rộng. Trên màn chắn, vùng số ${k} là vùng nào?${hinhVT(1)}`,a:T[k-1],w:T.filter((_,j)=>j!==k-1).concat('Vùng nhận được nhiều ánh sáng nhất vì ở gần vật cản nhất.'),s:`Vùng 1 không nhận được ánh sáng từ nguồn (vùng tối), vùng 2 nhận được ánh sáng từ một phần nguồn (vùng tối không hoàn toàn), vùng 3 nhận được ánh sáng từ cả nguồn (vùng sáng).`}}],
  vh:['TH',r=>{const k=r.int(1,2);return{q:`Hình vẽ là vật cản đặt trước một nguồn sáng hẹp. Trên màn chắn, vùng số ${k} là vùng nào?${hinhVT(0)}`,a:k===1?'Vùng tối.':'Vùng sáng.',w:[k===1?'Vùng sáng.':'Vùng tối.','Vùng tối không hoàn toàn.','Vùng tạo ra nguồn sáng.'],s:'Nguồn sáng hẹp: vùng 1 bị vật cản chắn hết ánh sáng nên là vùng tối, vùng 2 nhận được ánh sáng nên là vùng sáng.'}}]
});
BT(15,{
  mt:['TH',r=>{const [t,d,x]=r.pick([['Trái Đất',150,500],['Kim tinh',108,360],['Hoả tinh',228,760],['Thuỷ tinh',57,190]]);return{d:`Khoảng cách từ Mặt Trời đến ${t} khoảng ${d} triệu km. Ánh sáng truyền trong chân không với tốc độ 300 000 km/s.`,h:`thời gian ánh sáng truyền từ Mặt Trời đến ${t}`,a:x,u:'s',w:[x/10,x*3,x/60*2],s:`t = ${d}&nbsp;000&nbsp;000/300&nbsp;000 = ${x} s.`}}],
  bo:['TH',r=>{const k=r.pick([.5,1.5,2,1.25]),h=r.pick([4,6,8,10,12]);return{d:`Vào cùng một lúc, chiều dài bóng nắng tỉ lệ thuận với chiều cao của vật. Một cái cọc cao 1 m thẳng đứng có bóng dài ${so(k)} m trên mặt sân phẳng.`,h:`chiều cao của cái cây có bóng dài ${so(k*h)} m`,a:h,u:'m',w:[k*k*h,k*h,h+2],s:`${so(k*h)}/${so(k)} = ${h} m.`}}],
  bg:['VD',r=>{const h=r.pick([1.5,1.6,1.4,1.2]),k=r.pick([.5,1.5,2]),c=r.pick([5,10,20]);return{d:`Vào cùng một lúc, chiều dài bóng nắng tỉ lệ thuận với chiều cao của vật. Một bạn cao ${so(h)} m có bóng dài ${so(h*k)} m trên mặt sân phẳng.`,h:`chiều dài bóng của cột cờ cao ${c} m`,a:c*k,u:'m',w:[c/k,c,c*k*h],s:`Bóng dài gấp ${so(k)} lần chiều cao: ${so(k)}·${c} = ${so(c*k)} m.`}}],
  man:['VDC',r=>{const [a,m]=r.pick([[20,60],[20,80],[30,90],[25,100],[40,80],[50,150]]),h=r.pick([2,3,4,5,6]);return{d:`Một nguồn sáng rất nhỏ cách màn chắn ${m} cm. Đặt một đĩa tròn có đường kính ${h} cm song song với màn, cách nguồn ${a} cm. Đường kính vùng tối trên màn gấp đường kính đĩa bao nhiêu lần thì khoảng cách từ nguồn đến màn gấp khoảng cách từ nguồn đến đĩa bấy nhiêu lần.`,h:'đường kính vùng tối trên màn',a:h*m/a,u:'cm',w:[h,h*a/m,h*(m-a)/a],s:`${m}/${a} = ${so(m/a)}; đường kính vùng tối: ${so(m/a)}·${h} = ${so(h*m/a)} cm.`}}]
});
DEM(15,'dem1','TH','tia sáng và vùng tối',VT);
DEM(15,'dem2','NB','ánh sáng',[
  ['Ánh sáng là một dạng của năng lượng.','Ánh sáng không phải là năng lượng.','ánh sáng có thể làm nóng vật, tạo ra dòng điện.'],
  ['Có ba loại chùm sáng: song song, hội tụ, phân kì.','Chỉ có một loại chùm sáng là chùm sáng song song.','còn có chùm sáng hội tụ, phân kì.'],
  ['Tia sáng được biểu diễn bằng đường thẳng có mũi tên.','Tia sáng được biểu diễn bằng đường cong không có mũi tên.','tia sáng là đường thẳng có hướng.'],
  ['Pin quang điện dùng năng lượng ánh sáng để tạo ra điện.','Pin quang điện dùng năng lượng âm thanh để tạo ra điện.','pin quang điện hoạt động nhờ ánh sáng.'],
  ['Trong không khí, ánh sáng truyền theo đường thẳng.','Trong không khí, ánh sáng truyền theo đường gấp khúc.','ánh sáng truyền thẳng trong không khí.']]);
DB(15,{
  d1:['TH',()=>({d:`Đặt một quả bóng trước một nguồn sáng, phía sau là màn chắn. Trên màn thu được các vùng 1, 2, 3 như hình vẽ.${hinhVT(1)}`,i:[
    ['Nguồn sáng trong hình là nguồn sáng rộng.','Nguồn sáng trong hình là nguồn sáng hẹp.','Có vùng tối không hoàn toàn nên nguồn sáng là nguồn rộng.'],
    ['Vùng 1 là vùng tối.','Vùng 1 là vùng sáng.','Vùng 1 không nhận được ánh sáng từ nguồn.'],
    ['Vùng 2 nhận được ánh sáng từ một phần của nguồn.','Vùng 2 không nhận được ánh sáng từ nguồn.','Vùng 2 là vùng tối không hoàn toàn.'],
    ['Nếu thay bằng nguồn sáng rất nhỏ thì vùng 2 gần như không còn.','Nếu thay bằng nguồn sáng rất nhỏ thì vùng 2 rộng hơn.','Nguồn sáng hẹp tạo vùng tối có ranh giới rõ rệt.']]})],
  d2:['VD',()=>({d:'Trong thí nghiệm, học sinh nối pin quang điện với điện kế rồi lần lượt che kín pin, chiếu đèn yếu, chiếu đèn mạnh vào pin.',i:[
    ['Khi che kín pin, kim điện kế gần như chỉ số 0.','Khi che kín pin, kim điện kế lệch nhiều nhất.','Không có ánh sáng thì pin không tạo ra dòng điện.'],
    ['Khi có ánh sáng chiếu vào pin, kim điện kế lệch.','Khi có ánh sáng chiếu vào pin, kim điện kế không lệch.','Năng lượng ánh sáng chuyển hoá thành điện năng.'],
    ['Đèn sáng mạnh hơn thì kim điện kế lệch nhiều hơn.','Đèn sáng mạnh hơn thì kim điện kế lệch ít hơn.','Nhận được nhiều năng lượng ánh sáng hơn thì điện tạo ra nhiều hơn.'],
    ['Thí nghiệm chứng tỏ ánh sáng là một dạng năng lượng.','Thí nghiệm chứng tỏ ánh sáng được tạo ra từ pin quang điện.','Ánh sáng cung cấp năng lượng cho pin quang điện.']]})],
  d3:['VD',r=>{const k=r.pick([.5,1.5,2]),h=r.pick([4,6,8,10]);return{d:`Một buổi sáng nắng, cọc cao 1 m thẳng đứng có bóng dài ${so(k)} m trên mặt sân phẳng. Cùng lúc đó, bóng của một cái cây dài ${so(k*h)} m. Biết chiều dài bóng tỉ lệ thuận với chiều cao của vật.`,i:[
    ['Bóng của cọc là vùng không nhận được ánh sáng trực tiếp từ Mặt Trời.','Bóng của cọc là vùng nhận được nhiều ánh sáng Mặt Trời nhất.','Cọc chắn ánh sáng nên phía sau có vùng tối.'],
    ['Có bóng của cọc vì ánh sáng truyền theo đường thẳng.','Có bóng của cọc vì ánh sáng đi vòng qua cọc.','Ánh sáng truyền thẳng, gặp vật cản thì bị chắn lại.'],
    [`Cây cao ${h} m.`,`Cây cao ${so(k*h)} m.`,`${so(k*h)}/${so(k)} = ${h} m.`],
    ['Khi Mặt Trời lên cao hơn trong buổi sáng, bóng của cọc ngắn lại.','Khi Mặt Trời lên cao hơn trong buổi sáng, bóng của cọc dài ra.','Mặt Trời càng cao, tia nắng càng gần phương thẳng đứng nên bóng càng ngắn.']]}}]
});
TA(15,{
  t1:['TH',()=>({d:'Một quả bóng được đặt giữa nguồn sáng và màn chắn.',p:[
    ['Vì sao trên màn chắn xuất hiện vùng tối?',[['Ánh sáng truyền theo đường thẳng',.25],['Quả bóng chắn ánh sáng nên có vùng trên màn không nhận được ánh sáng từ nguồn',.25]]],
    ['Vùng tối do nguồn sáng hẹp và do nguồn sáng rộng tạo ra khác nhau thế nào?',[['Nguồn sáng hẹp: vùng tối có ranh giới rõ rệt với vùng sáng',.25],['Nguồn sáng rộng: quanh vùng tối còn có vùng tối không hoàn toàn, ranh giới mờ',.25]]]]})],
  t2:['VD',r=>{const h=r.pick([1.5,1.6,1.2]),k=r.pick([.5,1.5,2]),c=r.pick([6,8,10]);return{d:`Vào cùng một lúc, chiều dài bóng nắng tỉ lệ thuận với chiều cao của vật. Bạn An cao ${so(h)} m có bóng dài ${so(h*k)} m; cột cờ có bóng dài ${so(c*k)} m.`,p:[
    ['Tính chiều cao cột cờ.',[[`Bóng dài gấp ${so(h*k)}/${so(h)} = ${so(k)} lần chiều cao`,.25],[`Cột cờ cao ${so(c*k)}/${so(k)} = ${c} m`,.25]]],
    ['Vì sao buổi trưa bóng của cột cờ ngắn hơn buổi sáng?',[['Buổi trưa Mặt Trời ở vị trí cao hơn trên bầu trời',.25],['Tia nắng gần phương thẳng đứng hơn nên vùng tối trên mặt đất ngắn hơn',.25]]]]}}],
  t3:['VDC',()=>({d:'Buổi tối, một bạn ngồi viết bài dưới một bóng đèn nhỏ đặt ở phía tay phải, bạn viết bằng tay phải.',p:[
    ['Vì sao bạn khó nhìn rõ chỗ đang viết?',[['Tay phải chắn ánh sáng truyền từ đèn',.25],['Tạo ra vùng tối đúng chỗ đang viết',.25]]],
    ['Nêu hai cách khắc phục.',[['Đặt đèn ở phía tay trái',.25],['Dùng nguồn sáng rộng hoặc thêm đèn ở vị trí khác để vùng tối mờ đi',.25]]]]})]
});

/* ---------------- Bài 16. Sự phản xạ ánh sáng ---------------- */
const PXT=[
  ['Tia sáng truyền tới gương gọi là tia tới.','Tia sáng truyền tới gương gọi là tia phản xạ.','Tia phản xạ là tia bị gương hắt trở lại.'],
  ['Pháp tuyến là đường thẳng vuông góc với mặt gương tại điểm tới.','Pháp tuyến là đường thẳng nằm trên mặt gương.','Pháp tuyến IN vuông góc với gương tại I.'],
  ['Góc tới là góc tạo bởi tia tới và pháp tuyến tại điểm tới.','Góc tới là góc tạo bởi tia tới và mặt gương.','Góc tới tính từ pháp tuyến, không tính từ mặt gương.'],
  ['Góc phản xạ là góc tạo bởi tia phản xạ và pháp tuyến tại điểm tới.','Góc phản xạ là góc tạo bởi tia tới và tia phản xạ.','Góc phản xạ tính từ pháp tuyến đến tia phản xạ.'],
  ['Góc phản xạ bằng góc tới.','Góc phản xạ gấp đôi góc tới.','Theo định luật phản xạ ánh sáng, i′ = i.'],
  ['Tia phản xạ nằm trong mặt phẳng tới.','Tia phản xạ luôn vuông góc với mặt phẳng tới.','Tia phản xạ nằm trong mặt phẳng chứa tia tới và pháp tuyến.']];
LT(16,'dl','NB','sự phản xạ ánh sáng trên gương phẳng',PXT);
LT(16,'kt','TH','phản xạ và phản xạ khuếch tán',[
  ['Chùm sáng song song chiếu tới bề mặt nhẵn bóng thì các tia phản xạ song song với nhau.','Chùm sáng song song chiếu tới bề mặt nhẵn bóng thì các tia phản xạ đi theo mọi hướng.','Bề mặt nhẵn, phẳng nên các pháp tuyến song song, góc tới bằng nhau.'],
  ['Khi bề mặt gồ ghề, các tia phản xạ đi theo nhiều hướng khác nhau.','Khi bề mặt gồ ghề, các tia phản xạ song song với nhau.','Các pháp tuyến ở những điểm khác nhau có hướng khác nhau.'],
  ['Phản xạ khuếch tán vẫn tuân theo định luật phản xạ ánh sáng tại mỗi điểm.','Phản xạ khuếch tán không tuân theo định luật phản xạ ánh sáng.','Tại mỗi điểm nhỏ, góc phản xạ vẫn bằng góc tới.'],
  ['Mặt nước phẳng lặng có thể cho ta nhìn thấy ảnh của cảnh vật.','Mặt nước đang gợn sóng cho ảnh của cảnh vật rõ hơn mặt nước phẳng lặng.','Mặt nước gợn sóng gây phản xạ khuếch tán.'],
  ['Ta không nhìn thấy ảnh của mình trên trang giấy vì giấy gây phản xạ khuếch tán.','Ta không nhìn thấy ảnh của mình trên trang giấy vì giấy không phản xạ ánh sáng.','Giấy vẫn phản xạ ánh sáng nhưng theo nhiều hướng.'],
  ['Nhờ phản xạ khuếch tán, ta nhìn thấy các vật không tự phát sáng từ nhiều phía.','Các vật không tự phát sáng thì không bao giờ nhìn thấy được.','Vật hắt lại ánh sáng chiếu vào nó nên ta nhìn thấy vật.']]);
HD(16,{
  dl:['NB','Theo định luật phản xạ ánh sáng, góc phản xạ','bằng góc tới.',['lớn hơn góc tới.','nhỏ hơn góc tới.','bằng một nửa góc tới.'],'i′ = i.'],
  go:['NB','Góc tới là góc tạo bởi','tia tới và pháp tuyến tại điểm tới.',['tia tới và mặt gương.','tia tới và tia phản xạ.','tia phản xạ và mặt gương.'],'Góc tới và góc phản xạ đều tính từ pháp tuyến.'],
  mp:['NB','Mặt phẳng tới là mặt phẳng chứa','tia tới và pháp tuyến tại điểm tới.',['mặt gương.','tia tới và mặt gương.','hai cạnh của gương.'],'Tia phản xạ cũng nằm trong mặt phẳng này.'],
  vg:['TH','Chiếu một tia sáng vuông góc với mặt gương phẳng. Tia phản xạ','truyền ngược lại đúng theo đường của tia tới.',['đi là là trên mặt gương.','hợp với tia tới một góc 90°.','truyền xuyên qua gương.'],'Góc tới bằng 0° nên góc phản xạ bằng 0°.'],
  kt:['TH','Bề mặt nào sau đây gây ra phản xạ khuếch tán?','Tờ giấy trắng.',['Mặt gương phẳng.','Mặt nước phẳng lặng.','Tấm kim loại đánh bóng.'],'Giấy có bề mặt không nhẵn (nhìn qua kính hiển vi thấy gồ ghề).'],
  ho:['TH','Khi mặt hồ gợn sóng, ta khó nhìn thấy ảnh của hàng cây trên mặt hồ vì','mặt nước gợn sóng gây ra phản xạ khuếch tán.',['mặt nước không phản xạ ánh sáng.','ánh sáng bị nước hấp thụ hết.','hàng cây không hắt ánh sáng xuống hồ.'],'Các tia phản xạ đi theo nhiều hướng nên không tạo ảnh rõ.'],
  ma:['NB','Hiện tượng ánh sáng bị hắt trở lại khi gặp bề mặt nhẵn bóng gọi là','hiện tượng phản xạ ánh sáng.',['hiện tượng nhật thực.','sự tạo thành vùng tối.','sự truyền thẳng của ánh sáng.'],'Gương, mặt nước phẳng lặng phản xạ ánh sáng.']
});
const GI=[20,25,30,35,40,50,55,60,65,70];
NX(16,{
  te:['NB',r=>{const T=[['tia SI','tia tới'],['tia IR','tia phản xạ'],['đường IN','pháp tuyến tại điểm tới'],['điểm I','điểm tới']],x=r.pick(T);return{q:`Trong hình vẽ, ${x[0]} được gọi là gì?${hinhPX(r.pick([35,40,45,50]))}`,a:hoa1(x[1])+'.',w:T.filter(y=>y!==x).map(y=>hoa1(y[1])+'.'),s:'SI: tia tới; IR: tia phản xạ; IN: pháp tuyến; I: điểm tới.'}}],
  chon:['TH',r=>{const i=r.pick([30,40,50]),L=r.shuffle([i,i-22,i+24]),n=['1','2','3'];return{q:`Chiếu tia tới SI đến gương phẳng như hình vẽ. Tia phản xạ là tia nào?${hinhPX(i,{so:L.map((g,j)=>[g,n[j]])})}`,a:`Tia ${n[L.indexOf(i)]}.`,w:n.filter((_,j)=>L[j]!==i).map(x=>`Tia ${x}.`).concat('Không có tia nào đúng.'),s:`Tia phản xạ hợp với pháp tuyến IN góc bằng góc tới, đó là tia ${n[L.indexOf(i)]}.`}}]
});
BT(16,{
  gp:['NB',r=>{const i=r.pick(GI);return{d:`Chiếu một tia sáng tới gương phẳng với góc tới ${i}°.`,h:'góc phản xạ',a:i,u:'°',w:[90-i,2*i,180-2*i],s:`${gp_} = ${gi_} = ${i}°.`}}],
  gg:['TH',r=>{const g=r.pick(GI),i=90-g;return{d:`Chiếu tia tới SI đến gương phẳng, biết tia tới hợp với mặt gương góc ${g}°.${hinhPX(i,{gm:g+'°'})}`,h:'góc phản xạ',a:i,u:'°',w:[g,2*g,180-g],s:`${gi_} = 90° − ${g}° = ${i}°; ${gp_} = ${gi_} = ${i}°.`}}],
  sr:['NB',r=>{const i=r.pick([20,25,30,35,40,45,50,55,60]);return{d:`Chiếu một tia sáng tới gương phẳng với góc tới ${i}°.`,h:'góc tạo bởi tia tới và tia phản xạ',a:2*i,u:'°',w:[i,...(i===45?[60,135]:[90-i===2*i?i+15:90-i,180-2*i])],s:`${gi_} + ${gp_} = 2·${i}° = ${2*i}°.`}}],
  ng:['TH',r=>{const i=r.pick([20,25,30,35,40,45,50,55,60]);return{d:`Tia tới và tia phản xạ trên gương phẳng tạo với nhau góc ${2*i}°.`,h:'góc tới',a:i,u:'°',w:[2*i,...(i===45?[60,30]:[90-i,180-2*i===2*i?i+5:180-2*i])],s:`${gi_} = ${gp_} = ${2*i}°/2 = ${i}°.`}}],
  gsr:['VD',r=>{const g=r.pick([20,25,30,35,40,50,55,60]);return{d:`Tia tới hợp với mặt gương phẳng góc ${g}°.`,h:'góc tạo bởi tia tới và tia phản xạ',a:180-2*g,u:'°',w:[2*g,90-g,180-g],s:`${gi_} = 90° − ${g}° = ${90-g}°; góc giữa hai tia: 2·${90-g}° = ${180-2*g}°.`}}],
  qu:['VDC',r=>{const i=r.pick([20,25,30,35,40]),d=r.pick([5,10,15]);return{d:`Chiếu một tia sáng cố định tới gương phẳng với góc tới ${i}°. Giữ nguyên tia tới, quay gương quanh điểm tới để góc tới tăng thêm ${d}°.`,h:'góc giữa tia tới và tia phản xạ sau khi quay gương',a:2*(i+d),u:'°',w:[i+d,2*i,2*i+d],s:`Góc tới mới ${i}° + ${d}° = ${i+d}°; góc giữa hai tia 2·${i+d}° = ${2*(i+d)}°.`}}],
  ha:['VDC',r=>{const g=r.pick([20,30,35,40,50,60]);return{d:`Hai gương phẳng đặt vuông góc với nhau, mặt phản xạ quay vào nhau. Tia sáng tới gương thứ nhất hợp với mặt gương góc ${g}°, sau đó tia phản xạ đi tới gương thứ hai (các tia cùng nằm trong mặt phẳng vuông góc với cả hai gương).`,h:'góc tới ở gương thứ hai',a:g,u:'°',w:[90-g===g?g+15:90-g,2*g,180-2*g],s:`Tia phản xạ ở gương 1 hợp với gương 1 góc ${g}°. Hai gương vuông góc nên tia này hợp với gương 2 góc 90° − ${g}° = ${90-g}°, góc tới ở gương 2 là 90° − ${90-g}° = ${g}°.`}}]
});
DEM(16,'dem','TH','sự phản xạ ánh sáng',PXT);
DB(16,{
  d1:['TH',r=>{const i=r.pick([25,30,35,40,50,55,60]);return{d:`Chiếu tia tới SI đến gương phẳng như hình vẽ, góc giữa tia tới và pháp tuyến IN là ${i}°.${hinhPX(i,{gt:i+'°'})}`,i:[
    ['Tia IR là tia phản xạ.','Tia IR là tia tới.','SI là tia tới, IR là tia phản xạ.'],
    [`Góc phản xạ bằng ${i}°.`,`Góc phản xạ bằng ${90-i}°.`,`i′ = i = ${i}°.`],
    [`Góc giữa tia tới và tia phản xạ bằng ${2*i}°.`,`Góc giữa tia tới và tia phản xạ bằng ${i}°.`,`2·${i}° = ${2*i}°.`],
    [`Tia tới hợp với mặt gương góc ${90-i}°.`,`Tia tới hợp với mặt gương góc ${i+90}°.`,`90° − ${i}° = ${90-i}°.`]]}}],
  d2:['VD',r=>{const g=r.pick([20,30,35,40,50]);return{d:`Một tia sáng chiếu tới gương phẳng, hợp với mặt gương góc ${g}°.`,i:[
    [`Góc tới bằng ${90-g}°.`,`Góc tới bằng ${g}°.`,`Góc tới tính từ pháp tuyến: 90° − ${g}° = ${90-g}°.`],
    [`Tia phản xạ cũng hợp với mặt gương góc ${g}°.`,`Tia phản xạ hợp với mặt gương góc ${90-g}°.`,`i′ = i nên góc giữa tia phản xạ và gương cũng bằng ${g}°.`],
    [`Góc giữa tia tới và tia phản xạ bằng ${180-2*g}°.`,`Góc giữa tia tới và tia phản xạ bằng ${2*g}°.`,`180° − 2·${g}° = ${180-2*g}°.`],
    ['Nếu tăng góc tới thì góc phản xạ tăng theo.','Nếu tăng góc tới thì góc phản xạ giảm.','Góc phản xạ luôn bằng góc tới.']]}}],
  d3:['TH',()=>({d:'Chiếu một chùm sáng song song tới mặt gương phẳng, rồi tới một tờ giấy trắng.',i:[
    ['Chùm phản xạ trên gương phẳng là chùm sáng song song.','Chùm phản xạ trên gương phẳng gồm các tia đi theo mọi hướng.','Gương nhẵn, phẳng nên các góc tới bằng nhau.'],
    ['Ánh sáng phản xạ trên tờ giấy là phản xạ khuếch tán.','Tờ giấy không phản xạ ánh sáng.','Bề mặt giấy gồ ghề khi nhìn phóng đại.'],
    ['Có thể nhìn thấy ảnh của vật trong gương.','Có thể nhìn thấy ảnh của vật trên tờ giấy như trong gương.','Phản xạ khuếch tán không cho ảnh của vật.'],
    ['Nhờ phản xạ khuếch tán nên ta đọc được chữ trên giấy từ nhiều phía.','Muốn đọc được chữ trên giấy phải nhìn đúng theo một hướng duy nhất.','Giấy hắt ánh sáng theo nhiều hướng.']]})]
});
TA(16,{
  t1:['TH',r=>{const i=r.pick([25,30,35,40,50,55]);return{d:`Chiếu tia sáng SI tới gương phẳng với góc tới ${i}°.`,p:[
    ['Vẽ hình thể hiện tia tới, pháp tuyến, tia phản xạ.',[['Vẽ đúng gương, pháp tuyến IN vuông góc với gương, tia tới SI',.25],[`Vẽ tia phản xạ IR nằm ở phía bên kia pháp tuyến, góc NIR = ${i}°`,.25]]],
    ['Tính góc tạo bởi tia tới và tia phản xạ.',[[`${gp_} = ${gi_} = ${i}°`,.25],[`Góc SIR = 2·${i}° = ${2*i}°`,.25]]]]}}],
  t2:['VD',r=>{const g=r.pick([20,30,35,40,50,60]);return{d:`Một tia sáng tới gương phẳng, hợp với mặt gương góc ${g}°.`,p:[
    ['Tính góc tới và góc phản xạ.',[[`${gi_} = 90° − ${g}° = ${90-g}°`,.25],[`${gp_} = ${gi_} = ${90-g}°`,.25]]],
    ['Phải chiếu tia tới thế nào để tia phản xạ truyền ngược lại đúng theo tia tới? Giải thích.',[['Chiếu tia tới vuông góc với mặt gương',.25],['Khi đó góc tới bằng 0° nên góc phản xạ bằng 0°, tia phản xạ trùng đường của tia tới',.25]]]]}}],
  t3:['VDC',r=>{const a=r.pick([40,50,60,70,80]);return{d:`Tia sáng Mặt Trời chiếu xuống tạo với mặt đất nằm ngang góc ${a}°. Dùng gương phẳng đặt ở miệng giếng để tia phản xạ chiếu thẳng đứng xuống đáy giếng. Tia tới và pháp tuyến nằm trong cùng mặt phẳng thẳng đứng.`,p:[
    ['Tính góc tạo bởi tia tới và tia phản xạ.',[['Tia phản xạ có phương thẳng đứng, chiều đi xuống; tia tới đi chếch xuống',.25],[`Góc tạo bởi tia tới (tính từ điểm tới ngược về Mặt Trời) và tia phản xạ: 90° + ${a}° = ${90+a}°`,.25]]],
    ['Tính góc tới và góc hợp bởi mặt gương với tia phản xạ.',[[`${gi_} = ${90+a}°/2 = ${so((90+a)/2)}°`,.25],[`Góc giữa gương và tia phản xạ: 90° − ${so((90+a)/2)}° = ${so(90-(90+a)/2)}°`,.25]]]]}}]
});

/* ---------------- Bài 17. Ảnh của vật qua gương phẳng ---------------- */
const ATC=[
  ['Ảnh của vật qua gương phẳng là ảnh ảo, không hứng được trên màn chắn.','Ảnh của vật qua gương phẳng là ảnh thật, hứng được trên màn chắn.','Đặt màn chắn ở vị trí ảnh không thu được ảnh.'],
  ['Ảnh của vật qua gương phẳng có độ lớn bằng vật.','Ảnh của vật qua gương phẳng luôn nhỏ hơn vật.','Độ lớn của ảnh bằng độ lớn của vật.'],
  ['Khoảng cách từ một điểm của vật đến gương bằng khoảng cách từ ảnh của điểm đó đến gương.','Khoảng cách từ ảnh đến gương gấp đôi khoảng cách từ vật đến gương.','Ảnh và vật đối xứng nhau qua gương.'],
  ['Khi vật lại gần gương thì ảnh cũng lại gần gương.','Khi vật lại gần gương thì ảnh ra xa gương.','Ảnh và vật luôn cách gương bằng nhau.'],
  ['Khi vật lại gần gương thì độ lớn của ảnh không đổi.','Khi vật lại gần gương thì ảnh to dần lên.','Ảnh luôn bằng vật, không phụ thuộc khoảng cách.'],
  ['Đường nối một điểm của vật với ảnh của nó vuông góc với mặt gương.','Đường nối một điểm của vật với ảnh của nó song song với mặt gương.','Vật và ảnh đối xứng nhau qua mặt gương.']];
LT(17,'tc','NB','ảnh của vật qua gương phẳng',ATC);
LT(17,'ud','TH','sự tạo ảnh qua gương phẳng và ứng dụng',[
  ['Mắt nhìn thấy ảnh vì các tia phản xạ lọt vào mắt có đường kéo dài đi qua ảnh.','Mắt nhìn thấy ảnh vì có ánh sáng phát ra từ chính ảnh ở sau gương.','Phía sau gương không có ánh sáng, ảnh là ảnh ảo.'],
  ['Ảnh của tay phải trong gương phẳng giống như tay trái.','Ảnh của tay phải trong gương phẳng vẫn giống tay phải.','Ảnh và vật đối xứng qua gương nên đổi bên trái, phải.'],
  ['Treo gương phẳng lớn trong phòng tạo cảm giác phòng rộng hơn.','Treo gương phẳng lớn trong phòng làm phòng rộng thêm thật sự.','Ảnh của phòng qua gương tạo cảm giác không gian rộng hơn.'],
  ['Kính tiềm vọng đơn giản dùng hai gương phẳng.','Kính tiềm vọng đơn giản không dùng gương.','Hai gương phẳng đổi hướng truyền của tia sáng để nhìn được vật bị che khuất.'],
  ['Chữ trên đầu xe cứu thương được viết ngược để lái xe phía trước đọc được qua gương.','Chữ trên đầu xe cứu thương được viết ngược để trang trí.','Nhìn qua gương chiếu hậu, chữ viết ngược trở thành chữ thuận.'],
  ['Có thể dựng ảnh của vật bằng cách lấy điểm đối xứng với các điểm của vật qua gương.','Muốn dựng ảnh của vật phải biết khối lượng của vật.','Ảnh của mỗi điểm đối xứng với điểm đó qua gương.']]);
HD(17,{
  tc:['NB','Ảnh của một vật qua gương phẳng là','ảnh ảo, lớn bằng vật.',['ảnh thật, lớn bằng vật.','ảnh ảo, nhỏ hơn vật.','ảnh thật, nhỏ hơn vật.'],'Ảnh ảo không hứng được trên màn chắn, độ lớn bằng vật.'],
  ao:['NB','Nói ảnh của vật qua gương phẳng là ảnh ảo vì','không hứng được ảnh đó trên màn chắn.',['không nhìn thấy được ảnh đó.','ảnh đó nhỏ hơn vật.','ảnh đó ở trước gương.'],'Ảnh ảo nhìn thấy được nhưng không hứng được trên màn.'],
  ta:['TH','Bạn An đứng trước gương phẳng và giơ tay phải lên. Trong gương, An thấy ảnh của mình','giơ tay ở cùng phía với tay phải của An, giống như giơ tay trái.',['không giơ tay nào.','giơ cả hai tay.','quay lưng lại với An.'],'Ảnh và vật đối xứng qua gương.'],
  cc:['TH','Chữ “AMBULANCE” trên đầu xe cứu thương được viết ngược để','người lái xe phía trước nhìn qua gương chiếu hậu đọc được chữ xuôi.',['người đi bộ dễ đọc hơn.','tiết kiệm sơn.','xe chạy nhanh hơn.'],'Ảnh qua gương đổi bên trái, phải.'],
  tv:['TH','Kính tiềm vọng đơn giản giúp nhìn thấy vật bị che khuất nhờ','hai gương phẳng làm đổi hướng truyền của tia sáng.',['hai gương phẳng phát ra ánh sáng.','ánh sáng truyền theo đường cong trong ống.','vật bị che khuất tự phát sáng.'],'Tia sáng phản xạ lần lượt trên hai gương rồi truyền đến mắt.'],
  hu:['TH','Trong thí nghiệm khảo sát ảnh tạo bởi gương phẳng, người ta thay gương bằng tấm kính trong suốt để','vừa thấy ảnh, vừa xác định được vị trí ảnh ở phía sau kính.',['ảnh sáng hơn.','ảnh lớn hơn vật.','ảnh hứng được trên màn chắn.'],'Nhìn qua kính có thể đặt vật thứ hai trùng với vị trí ảnh.']
});
const CU=[['A','A'],['H','H'],['M','M'],['O','O'],['T','T'],['X','X'],['V','V'],['Y','Y']],CK=['B','C','D','E','F','G','K','L','N','P','R','S'];
NX(17,{
  chon:['TH',r=>{const d=r.int(3,5),h=r.int(2,5);const L=r.shuffle([[d,h],[d+3,h],[d-(d>4?2:1)-0,h-1||1]]);const S=L.map(x=>x.slice()).sort((a,b)=>a[0]-b[0]);const k=S.findIndex(x=>x[0]===d);return{q:`Vật AB đặt trước gương phẳng như hình vẽ. Ảnh của AB là mũi tên nào?${hinhAG(d,h,{so:S.map((x,i)=>[x[0],x[1],String(i+1)])})}`,a:`Mũi tên ${k+1}.`,w:[1,2,3].filter(x=>x!==k+1).map(x=>`Mũi tên ${x}.`).concat('Không có mũi tên nào.'),s:`Vật cách gương ${d} ô, cao ${h} ô nên ảnh cũng cách gương ${d} ô, cao ${h} ô: mũi tên ${k+1}.`}}],
  chu:['VD',r=>{const a=r.pick(CU)[0];return{q:'Chữ cái in hoa nào sau đây có ảnh qua gương phẳng thẳng đứng đặt trước mặt giống hệt chữ đó?',a:`Chữ ${a}.`,w:r.shuffle(CK).slice(0,3).map(x=>`Chữ ${x}.`),s:`Ảnh qua gương đổi bên trái, phải. Chữ ${a} có trục đối xứng thẳng đứng nên ảnh giống hệt chữ.`}}],
  sod:['VD',r=>{const L=[['01','10'],['18','81'],['10','01'],['81','18']],x=r.pick([['101','101'],['808','808'],['181','181'],['118','811'],['180','081'],['108','801'],['801','108']]);const all=['101','808','181','811','081','801','108','118','180'].filter(y=>y!==x[1]);return{q:`Một số được viết trên giấy bằng các chữ số 0, 1, 8 (chữ số 1 viết là một nét thẳng đứng). Đặt tờ giấy đối diện gương phẳng thẳng đứng, ảnh của số ${x[0]} trong gương đọc là`,a:x[1]+'.',w:r.shuffle(all).slice(0,3).map(y=>y+'.'),s:`Ảnh đổi bên trái, phải nên thứ tự các chữ số đảo lại: ${x[0]} thành ${x[1]}.`}}]
});
BT(17,{
  va:['NB',r=>{const d=r.pick([15,20,25,30,40,45,50,60]);return{d:`Một vật đặt cách gương phẳng ${d} cm.`,h:'khoảng cách từ ảnh của vật đến gương',a:d,u:'cm',w:[2*d,d/2,d+10],s:`Ảnh cách gương một khoảng bằng khoảng cách từ vật đến gương: ${d} cm.`}}],
  aa:['TH',r=>{const d=r.pick([15,20,25,30,40,45,50,60]);return{d:`Một vật đặt cách gương phẳng ${d} cm.`,h:'khoảng cách từ vật đến ảnh của nó',a:2*d,u:'cm',w:[d,d/2,3*d],s:`${d} + ${d} = ${2*d} cm.`}}],
  nn:['TH',r=>{const d=r.pick([.5,1,1.5,2,2.5,3]);return{d:`Một bạn đứng trước gương phẳng treo trên tường, thấy ảnh của mình cách mình ${so(2*d)} m.`,h:'khoảng cách từ bạn đó đến gương',a:d,u:'m',w:[2*d,4*d,d/2],s:`${so(2*d)}/2 = ${so(d)} m.`}}],
  hh:['NB',r=>{const h=r.pick([1.4,1.5,1.6,1.2]),d=r.pick([1,2,3]);return{d:`Một bạn cao ${so(h)} m đứng cách gương phẳng ${d} m.`,h:'chiều cao của ảnh bạn đó trong gương',a:h,u:'m',w:[h/2,2*h,h+d],s:`Ảnh qua gương phẳng lớn bằng vật nên cao ${so(h)} m.`}}],
  lg:['VD',r=>{const d=r.pick([2,2.5,3,4]),x=r.pick([.5,1,1.5]);return{d:`Một người đứng cách gương phẳng ${so(d)} m, sau đó tiến lại gần gương thêm ${so(x)} m.`,h:'khoảng cách từ người đó đến ảnh của mình lúc này',a:2*(d-x),u:'m',w:[d-x,2*d-x,2*d],s:`Khoảng cách đến gương: ${so(d)} − ${so(x)} = ${so(d-x)} m; khoảng cách đến ảnh: 2·${so(d-x)} = ${so(2*(d-x))} m.`}}],
  tam:['VDC',r=>{const v=r.pick([.5,1,1.5]),t=r.pick([2,3,4]);return{d:`Một người đi thẳng về phía gương phẳng với tốc độ ${so(v)} m/s.`,h:`độ giảm khoảng cách giữa người đó và ảnh của mình sau ${t} s`,a:2*v*t,u:'m',w:[v*t,v,4*v*t],s:`Người lại gần gương ${so(v)}·${t} = ${so(v*t)} m, ảnh cũng lại gần gương ${so(v*t)} m; khoảng cách giảm 2·${so(v*t)} = ${so(2*v*t)} m.`}}],
  dh:['VD',r=>{const g=r.pick([1,2,3,4,5,7,8,9,10,11]);return{d:`Nhìn vào gương phẳng đối diện, ảnh của chiếc đồng hồ kim (mặt không ghi số) treo trên tường trông như đang chỉ ${g} giờ đúng.`,h:'số giờ mà đồng hồ đang chỉ thực tế',a:12-g,u:'giờ',w:[g,...r.shuffle([1,2,3,4,5,7,8,9,10,11].filter(x=>x!==g&&x!==12-g)).slice(0,2)],s:`Ảnh đổi bên trái, phải nên kim giờ ở vị trí đối xứng qua trục 12 giờ – 6 giờ: 12 − ${g} = ${12-g} giờ.`}}],
  hai:['VDC',r=>{const a=r.pick([20,30,40]),b=r.pick([50,60,70]);return{d:`Điểm sáng S nằm giữa hai gương phẳng đặt song song, mặt phản xạ quay vào nhau. S cách gương thứ nhất ${a} cm, cách gương thứ hai ${b} cm. S₁ là ảnh của S qua gương thứ nhất, S₂ là ảnh của S qua gương thứ hai.`,h:'khoảng cách giữa hai ảnh S₁ và S₂',a:2*(a+b),u:'cm',w:[a+b,2*b,2*b-2*a],s:`SS₁ = 2·${a} = ${2*a} cm; SS₂ = 2·${b} = ${2*b} cm; S₁S₂ = ${2*a} + ${2*b} = ${2*(a+b)} cm.`}}]
});
DEM(17,'dem','TH','ảnh của vật qua gương phẳng',ATC);
DB(17,{
  d1:['TH',r=>{const d=r.pick([20,30,40,50]),h=r.pick([5,8,10,12]);return{d:`Một cây nến cao ${h} cm đặt thẳng đứng trước một gương phẳng thẳng đứng, cách gương ${d} cm.`,i:[
    ['Ảnh của cây nến là ảnh ảo.','Ảnh của cây nến là ảnh thật.','Không hứng được ảnh trên màn chắn.'],
    [`Ảnh của cây nến cao ${h} cm.`,`Ảnh của cây nến cao ${2*h} cm.`,'Ảnh lớn bằng vật.'],
    [`Cây nến cách ảnh của nó ${2*d} cm.`,`Cây nến cách ảnh của nó ${d} cm.`,`${d} + ${d} = ${2*d} cm.`],
    [`Dịch cây nến ra xa gương thêm 10 cm thì ảnh cách gương ${d+10} cm.`,`Dịch cây nến ra xa gương thêm 10 cm thì ảnh cách gương ${d-10} cm.`,`Vật cách gương ${d+10} cm nên ảnh cũng cách gương ${d+10} cm.`]]}}],
  d2:['VD',r=>{const d=r.pick([2,3,4]),v=r.pick([.5,1]);return{d:`Một bạn cao 1,5 m đứng cách gương phẳng lớn ${d} m rồi đi thẳng về phía gương với tốc độ ${so(v)} m/s trong 1 s.`,i:[
    [`Lúc đầu bạn đó cách ảnh của mình ${2*d} m.`,`Lúc đầu bạn đó cách ảnh của mình ${d} m.`,`2·${d} = ${2*d} m.`],
    [`Sau 1 s, bạn đó cách gương ${so(d-v)} m.`,`Sau 1 s, bạn đó cách gương ${so(d+v)} m.`,`${d} − ${so(v)} = ${so(d-v)} m.`],
    [`Sau 1 s, bạn đó cách ảnh của mình ${so(2*(d-v))} m.`,`Sau 1 s, bạn đó cách ảnh của mình ${so(2*d-v)} m.`,`2·${so(d-v)} = ${so(2*(d-v))} m.`],
    ['Chiều cao của ảnh trong gương luôn là 1,5 m.','Chiều cao của ảnh trong gương tăng dần khi bạn đó lại gần gương.','Ảnh luôn lớn bằng vật; ta thấy ảnh to hơn chỉ vì nhìn từ gần hơn.']]}}]
});
TA(17,{
  t1:['TH',r=>{const d=r.pick([2,3,4]),h=r.pick([2,3]);return{d:`Vật AB cao ${h} cm đặt thẳng đứng, song song với gương phẳng và cách gương ${d} cm.`,p:[
    ['Vẽ ảnh A′B′ của AB qua gương.',[['Lấy A′, B′ lần lượt đối xứng với A, B qua gương',.25],['Nối A′B′ bằng nét đứt',.25]]],
    ['Tính chiều cao ảnh A′B′ và khoảng cách AA′.',[[`A′B′ = AB = ${h} cm`,.25],[`AA′ = 2·${d} = ${2*d} cm`,.25]]]]}}],
  t2:['VD',r=>{const d=r.pick([1.5,2,2.5,3]),x=r.pick([.5,1]);return{d:`Một bạn đứng cách gương phẳng treo tường ${so(d)} m.`,p:[
    ['Tính khoảng cách từ bạn đó đến ảnh của mình.',[['Ảnh cách gương bằng khoảng cách từ người đến gương',.25],[`2·${so(d)} = ${so(2*d)} m`,.25]]],
    [`Bạn đó lùi xa gương thêm ${so(x)} m. Khoảng cách đến ảnh lúc này là bao nhiêu? Độ lớn của ảnh có thay đổi không?`,[[`2·(${so(d)} + ${so(x)}) = ${so(2*(d+x))} m`,.25],['Độ lớn của ảnh không đổi, luôn bằng vật',.25]]]]}}],
  t3:['VDC',r=>{const h=r.pick([1.5,1.6,1.4]);return{d:`Một bạn cao ${so(h)} m đứng trước gương phẳng treo thẳng đứng trên tường.`,p:[
    ['Muốn soi được toàn thân thì gương phải cao ít nhất bằng nửa chiều cao của người. Tính chiều cao tối thiểu của gương.',[['Chiều cao tối thiểu bằng nửa chiều cao người',.25],[`${so(h)}/2 = ${so(h/2)} m`,.25]]],
    ['Bạn đó lùi ra xa gương thì chiều cao tối thiểu của gương có thay đổi không? Vì sao?',[['Không thay đổi',.25],['Ảnh luôn lớn bằng người và ảnh, người luôn cách gương bằng nhau nên phần gương cần dùng luôn bằng nửa chiều cao người',.25]]]]}}]
});
}
