/* ================================================================
   Vật lí 8 – Chương VI. Nhiệt: Bài 26 Năng lượng nhiệt và nội năng, Bài 27 Thực hành đo năng lượng nhiệt bằng joulemeter,
   Bài 28 Sự truyền nhiệt, Bài 29 Sự nở vì nhiệt
   Công thức Q = mc(t₂ − t₁) chỉ có ở mục đọc thêm của SGK nên câu nào dùng đều cho sẵn trong đề.
   ================================================================ */
{
const CM3=`cm${sup(3)}`,Qc=I('Q'),t1=t_+sub(1),t2=t_+sub(2);
const hoaD=s=>s[0].toUpperCase()+s.slice(1);
/* ---------------- Bài 26. Năng lượng nhiệt và nội năng ---------------- */
LT(26,'pt','NB','chuyển động của phân tử và nội năng',[
  ['Các phân tử, nguyên tử chuyển động không ngừng.','Các phân tử, nguyên tử của vật rắn đứng yên hoàn toàn.','Phân tử của mọi vật đều chuyển động không ngừng.'],
  ['Nhiệt độ của vật càng cao thì các phân tử cấu tạo nên vật chuyển động càng nhanh.','Nhiệt độ của vật càng cao thì các phân tử cấu tạo nên vật chuyển động càng chậm.','Chuyển động của phân tử gắn liền với nhiệt độ.'],
  ['Giữa các phân tử có lực hút và lực đẩy.','Giữa các phân tử chỉ có lực đẩy.','Lực tương tác phân tử gồm cả lực hút và lực đẩy.'],
  ['Nội năng của vật là tổng động năng và thế năng của các phân tử cấu tạo nên vật.','Nội năng của vật là động năng của cả vật khi chuyển động.','Nội năng liên quan tới phân tử, không phải chuyển động của cả vật.'],
  ['Khi vật được làm nóng, nội năng của vật tăng.','Khi vật được làm nóng, nội năng của vật giảm.','Các phân tử chuyển động nhanh hơn, động năng phân tử tăng.'],
  ['Năng lượng mà vật có được nhờ chuyển động nhiệt của các phân tử gọi là năng lượng nhiệt (nhiệt năng).','Năng lượng mà vật có được khi ở trên cao gọi là năng lượng nhiệt (nhiệt năng).','Năng lượng do ở trên cao là thế năng.']]);
LT(26,'gt','TH','giải thích hiện tượng bằng chuyển động phân tử',[
  ['Đường tan trong nước nóng nhanh hơn trong nước lạnh vì phân tử chuyển động nhanh hơn.','Đường tan trong nước nóng nhanh hơn trong nước lạnh vì nước nóng có ít phân tử hơn.','Nhiệt độ cao thì phân tử nước và phân tử đường chuyển động nhanh.'],
  ['Mở lọ nước hoa, một lúc sau cả phòng có mùi thơm vì các phân tử chuyển động không ngừng.','Mở lọ nước hoa, cả phòng có mùi thơm vì phân tử không khí biến thành nước hoa.','Các phân tử nước hoa chuyển động, xen lẫn vào không khí.'],
  ['Hạt phấn hoa trong nước chuyển động hỗn loạn do bị các phân tử nước va chạm từ nhiều phía.','Hạt phấn hoa trong nước chuyển động hỗn loạn vì hạt phấn hoa tự bơi.','Đây là chuyển động Brown.'],
  ['Xoa hai bàn tay vào nhau, nội năng của bàn tay tăng.','Xoa hai bàn tay vào nhau, nội năng của bàn tay giảm.','Tay nóng lên do ma sát.'],
  ['Thả miếng đồng nóng vào cốc nước lạnh, nội năng của miếng đồng giảm.','Thả miếng đồng nóng vào cốc nước lạnh, nội năng của miếng đồng tăng.','Miếng đồng toả nhiệt cho nước nên nguội đi.'],
  ['Khi nước đang sôi, nhiệt độ của nước không tăng dù vẫn được đun.','Khi nước đang sôi, nhiệt độ của nước tăng liên tục.','Năng lượng nhận được dùng để chuyển nước thành hơi.']]);
HD(26,{
  bk:['TH','Kích thước hạt phấn hoa rất lớn so với phân tử nước, nhưng hạt vẫn chuyển động trong nước vì','các phân tử nước chuyển động không ngừng, va chạm vào hạt từ mọi phía không cân bằng.',['nước chảy thành dòng.','hạt phấn hoa có sự sống.','hạt phấn hoa hút phân tử nước.'],'Các va chạm không cân bằng làm hạt chuyển động hỗn loạn.'],
  cl:['TH','Khi tăng nhiệt độ của nước thì hạt phấn hoa trong nước','chuyển động nhanh hơn.',['chuyển động chậm lại.','đứng yên.','chuyển động theo một đường thẳng.'],'Các phân tử nước chuyển động nhanh hơn nên va chạm mạnh hơn.'],
  dn:['TH','Đại lượng nào của các phân tử tăng lên khi nhiệt độ của vật tăng?','Động năng.',['Khối lượng.','Số lượng.','Điện tích.'],'Phân tử chuyển động nhanh hơn thì động năng lớn hơn.'],
  soi:['TH','Nước đang sôi ở 100 °C vẫn được đun tiếp. Năng lượng nhiệt cung cấp cho nước lúc này chủ yếu làm','các phân tử nước tách ra xa nhau, chuyển thành hơi.',['nhiệt độ của nước tăng.','khối lượng phân tử nước tăng.','nội năng của nước mất đi.'],'Thế năng tương tác của các phân tử tăng khi nước hoá hơi.'],
  dau:['TH','Muối dưa trong nước ấm nhanh ngấm muối hơn trong nước lạnh vì','ở nhiệt độ cao hơn, các phân tử muối và nước chuyển động nhanh hơn.',['nước ấm chứa nhiều muối hơn.','dưa co lại khi gặp nước ấm.','phân tử muối ở nước lạnh lớn hơn.'],'Phân tử chuyển động nhanh nên khuếch tán nhanh.'],
  cx:['NB','Nội năng của một vật phụ thuộc vào','động năng và thế năng của các phân tử cấu tạo nên vật.',['độ cao của vật so với mặt đất.','tốc độ chuyển động của cả vật.','màu sắc của vật.'],'Theo định nghĩa nội năng.'],
  kq:['TH','Hiện tượng nào sau đây <b>không</b> do chuyển động của các phân tử gây ra?','Gió thổi làm cát bay.',['Mùi thức ăn toả khắp bếp.','Giọt mực loang dần trong cốc nước đứng yên.','Đường tan trong nước khi không khuấy.'],'Cát bay là do lực của gió tác dụng lên hạt cát.']
});
const NOI=[['Đun nóng nước từ 25 °C lên 60 °C','nước',1],['Để cốc trà nóng nguội dần','cốc trà',0],['Cưa một thanh gỗ làm lưỡi cưa nóng lên','lưỡi cưa',1],['Cho chai nước vào tủ lạnh','chai nước',0],['Phơi viên gạch ngoài nắng','viên gạch',1],['Thả thỏi sắt nóng đỏ vào chậu nước','thỏi sắt',0],['Mài dao trên đá mài làm dao nóng lên','con dao',1],['Bỏ viên đá lạnh vào cốc nước ấm','nước trong cốc',0]];
NX(26,{
  nn:['TH',r=>{const x=r.pick(NOI);return{q:`${x[0]}. Nội năng của ${x[1]} thay đổi thế nào?`,a:x[2]?'Tăng, vì nhiệt độ tăng.':'Giảm, vì nhiệt độ giảm.',w:[x[2]?'Giảm, vì nhiệt độ giảm.':'Tăng, vì nhiệt độ tăng.','Không đổi, vì khối lượng không đổi.','Không đổi, vì vật đứng yên.'],s:x[2]?'Vật nóng lên nên động năng phân tử tăng, nội năng tăng.':'Vật nguội đi nên động năng phân tử giảm, nội năng giảm.'}}],
  chon:['TH',r=>{const T=r.shuffle(r.pick([[20,40,60,80],[10,30,50,90],[15,35,55,75]])),k=r.chance(.5),v=k?Math.max(...T):Math.min(...T);return{q:`Có bốn cốc đựng cùng lượng nước ở các nhiệt độ ${T.map(x=>x+' °C').join(', ')}. Thả vào mỗi cốc một viên đường như nhau. Các phân tử nước chuyển động ${k?'nhanh':'chậm'} nhất ở cốc nào?`,a:`Cốc ${v} °C.`,w:T.filter(x=>x!==v).map(x=>`Cốc ${x} °C.`),s:`Nhiệt độ càng ${k?'cao':'thấp'}, phân tử chuyển động càng ${k?'nhanh':'chậm'}.`}}],
  cach:['VD',r=>{const x=r.pick([['miếng kim loại nóng lên khi cọ xát nhiều lần trên sàn','ma sát'],['ống bơm nóng lên khi bơm xe đạp','nén khí và ma sát'],['đinh nóng lên khi bị đóng vào gỗ','va đập và ma sát']]);return{q:`Hiện tượng ${x[0]} được giải thích thế nào?`,a:'Vật nhận thêm năng lượng, các phân tử chuyển động nhanh hơn, nội năng tăng.',w:['Vật mất năng lượng nên nội năng tăng.','Số phân tử của vật tăng lên nên vật nóng lên.','Các phân tử chuyển động chậm lại nên vật nóng lên.'],s:`Năng lượng chuyển hoá thành năng lượng nhiệt của vật do ${x[1]}.`}}]
});
DB(26,{
  d1:['TH',()=>({d:'Nhỏ một giọt mực vào cốc nước lạnh và một giọt mực như vậy vào cốc nước nóng, để yên cả hai cốc.',i:[
    ['Sau một thời gian, mực loang ra cả hai cốc.','Mực chỉ loang trong cốc nước nóng, không loang trong cốc nước lạnh.','Phân tử ở nhiệt độ nào cũng chuyển động không ngừng.'],
    ['Mực loang nhanh hơn trong cốc nước nóng.','Mực loang nhanh hơn trong cốc nước lạnh.','Nhiệt độ cao thì phân tử chuyển động nhanh hơn.'],
    ['Hiện tượng chứng tỏ các phân tử chuyển động không ngừng.','Hiện tượng chứng tỏ các phân tử nước đứng yên.','Các phân tử nước và mực tự xen lẫn vào nhau.'],
    ['Giữa các phân tử có khoảng cách nên mực và nước xen lẫn vào nhau được.','Giữa các phân tử không có khoảng cách nên mực đẩy hết nước ra.','Phân tử mực xen vào khoảng cách giữa các phân tử nước.']]})],
  d2:['VD',r=>{const m=r.pick(['đồng','sắt','nhôm']);return{d:`Thả một miếng ${m} đã nung nóng vào cốc nước ở nhiệt độ phòng.`,i:[
    [`Nội năng của miếng ${m} giảm.`,`Nội năng của miếng ${m} tăng.`,`Miếng ${m} toả nhiệt, nhiệt độ giảm.`],
    ['Nội năng của nước tăng.','Nội năng của nước giảm.','Nước nhận năng lượng, nóng lên.'],
    ['Các phân tử nước chuyển động nhanh hơn trước.','Các phân tử nước chuyển động chậm hơn trước.','Nhiệt độ của nước tăng.'],
    ['Quá trình truyền năng lượng dừng lại khi nhiệt độ của hai vật bằng nhau.','Quá trình truyền năng lượng dừng lại khi miếng kim loại nguội đến 0 °C.','Nhiệt truyền từ vật nóng hơn sang vật lạnh hơn cho đến khi nhiệt độ bằng nhau.']]}}],
  d3:['VD',()=>({d:'Đun nước trên bếp từ nhiệt độ phòng cho đến khi sôi rồi tiếp tục đun.',i:[
    ['Trước khi sôi, nội năng của nước tăng dần.','Trước khi sôi, nội năng của nước không đổi.','Nhiệt độ tăng, động năng phân tử tăng.'],
    ['Khi nước sôi, nhiệt độ của nước không đổi.','Khi nước sôi, nhiệt độ của nước tiếp tục tăng.','Năng lượng dùng để nước hoá hơi.'],
    ['Khi nước sôi, nước vẫn nhận năng lượng nhiệt từ bếp.','Khi nước sôi, nước không nhận thêm năng lượng.','Năng lượng này làm tăng thế năng phân tử khi nước hoá hơi.'],
    ['Phân tử nước ở 80 °C chuyển động nhanh hơn ở 30 °C.','Phân tử nước ở 80 °C chuyển động chậm hơn ở 30 °C.','Nhiệt độ cao thì phân tử chuyển động nhanh.']]})]
});
DEM(26,'dem','TH','phân tử và nội năng',[
  ['Mọi vật đều có nội năng.','Vật lạnh không có nội năng.','Các phân tử của mọi vật luôn chuyển động nên vật nào cũng có nội năng.'],
  ['Các phân tử khí ở xa nhau hơn so với các phân tử lỏng.','Các phân tử khí ở gần nhau hơn so với các phân tử lỏng.','Lực tương tác giữa các phân tử khí rất yếu.'],
  ['Phân tử của vật rắn dao động quanh vị trí cố định.','Phân tử của vật rắn đứng yên.','Phân tử chuyển động không ngừng.'],
  ['Khi vật nguội đi thì các phân tử chuyển động chậm lại.','Khi vật nguội đi thì các phân tử chuyển động nhanh lên.','Nhiệt độ giảm, động năng phân tử giảm.'],
  ['Khi nước bay hơi, một số phân tử nước thoát ra khỏi mặt nước.','Khi nước bay hơi, các phân tử nước bị biến mất.','Phân tử chuyển vào không khí.'],
  ['Khuấy nước làm đường tan nhanh hơn.','Khuấy nước làm đường tan chậm hơn.','Khuấy giúp phân tử đường và nước xen lẫn nhanh hơn.']]);
TA(26,{
  t1:['TH',()=>({d:'Pha hai cốc nước chanh đường: một cốc dùng nước nóng, một cốc dùng nước lạnh.',p:[
    ['Vì sao nên cho đường vào nước nóng trước rồi mới cho đá vào?',[['Trong nước nóng, đường tan nhanh hơn',.25],['Vì nhiệt độ cao thì các phân tử đường và nước chuyển động nhanh hơn',.25]]],
    ['Khi cho đá vào cốc nước nóng, nội năng của nước trong cốc thay đổi thế nào? Vì sao?',[['Nội năng của nước giảm',.25],['Nước truyền năng lượng cho đá nên nhiệt độ của nước giảm',.25]]]]})],
  t2:['VD',()=>({d:'Một lọ nước hoa mở nắp để ở góc phòng.',p:[
    ['Vì sao một lúc sau cả phòng đều có mùi thơm?',[['Các phân tử nước hoa chuyển động không ngừng',.25],['Chúng xen lẫn vào không khí và toả ra khắp phòng',.25]]],
    ['Để lọ nước hoa ở phòng ấm hay phòng lạnh thì mùi thơm lan nhanh hơn? Giải thích.',[['Ở phòng ấm mùi thơm lan nhanh hơn',.25],['Nhiệt độ cao, các phân tử chuyển động nhanh hơn',.25]]]]})]
});

/* ---------------- Bài 27. Thực hành đo năng lượng nhiệt bằng joulemeter ---------------- */
const CTQ=`Biết năng lượng nhiệt cần cung cấp để làm nóng nước là ${Qc} = ${M_}${c_}(${t2} ${MINUS} ${t1}) với ${c_} = 4 200 J/(kg·K).`,CC=4.2;
LT(27,'dc','NB','dụng cụ đo năng lượng nhiệt',[
  ['Joulemeter dùng để đo năng lượng điện cung cấp cho dây đốt.','Joulemeter dùng để đo khối lượng của nước.','Số chỉ của joulemeter có đơn vị jun (J).'],
  ['Nhiệt lượng kế giúp hạn chế năng lượng nhiệt truyền ra môi trường.','Nhiệt lượng kế dùng để đo cường độ dòng điện.','Nhiệt lượng kế có vỏ cách nhiệt.'],
  ['Trong thí nghiệm cần khuấy nước liên tục để nhiệt độ của nước đồng đều.','Trong thí nghiệm không được khuấy nước.','Khuấy để nhiệt độ ở mọi chỗ trong nước như nhau.'],
  ['Năng lượng nhiệt có đơn vị là jun (J).','Năng lượng nhiệt có đơn vị là niutơn (N).','Niutơn là đơn vị của lực.'],
  ['Dây đốt chuyển hoá năng lượng điện thành năng lượng nhiệt.','Dây đốt chuyển hoá năng lượng nhiệt thành năng lượng điện.','Dòng điện làm dây đốt nóng lên.'],
  ['Khối lượng nước càng lớn thì cần càng nhiều năng lượng nhiệt để nước nóng lên cùng số độ.','Khối lượng nước càng lớn thì cần càng ít năng lượng nhiệt để nước nóng lên cùng số độ.','Lượng nước nhiều hơn cần nhiều năng lượng hơn.']]);
LT(27,'sl','TH','năng lượng nhiệt làm nóng nước',[
  ['Với cùng một lượng nước, độ tăng nhiệt độ càng lớn thì năng lượng cần cung cấp càng lớn.','Với cùng một lượng nước, độ tăng nhiệt độ càng lớn thì năng lượng cần cung cấp càng nhỏ.','Năng lượng tăng theo độ tăng nhiệt độ.'],
  ['Đun sôi một ấm đầy nước lâu hơn đun sôi nửa ấm nước với cùng một bếp.','Đun sôi một ấm đầy nước nhanh hơn đun sôi nửa ấm nước với cùng một bếp.','Lượng nước nhiều hơn cần nhiều năng lượng hơn.'],
  ['Số chỉ của joulemeter lớn hơn năng lượng nước nhận được do một phần năng lượng truyền ra vỏ bình, môi trường.','Số chỉ của joulemeter nhỏ hơn năng lượng nước nhận được.','Luôn có hao phí năng lượng.'],
  ['Muốn giảm hao phí nên dùng bình có vỏ cách nhiệt tốt, có nắp đậy.','Muốn giảm hao phí nên mở nắp bình và dùng bình kim loại mỏng.','Hạn chế nhiệt truyền ra môi trường.'],
  ['Phải nhúng dây đốt chìm trong nước khi có dòng điện chạy qua.','Nên bật điện trước rồi mới nhúng dây đốt vào nước.','Dây đốt để ngoài không khí dễ bị cháy hỏng.'],
  ['Nên chọn lượng nước vừa đủ ngập dây đốt và cốc.','Nên chọn lượng nước không ngập dây đốt.','Dây đốt phải ngập trong nước để truyền nhiệt cho nước.']]);
HD(27,{
  tnjm:['NB','Trong thí nghiệm đo năng lượng nhiệt cung cấp cho nước, số chỉ của joulemeter cho biết','năng lượng điện đã cung cấp cho dây đốt.',['nhiệt độ của nước.','khối lượng của nước.','thời gian đun nước.'],'Joulemeter đo năng lượng, đơn vị jun.'],
  tnnk:['NB','Dụng cụ dùng để đo độ tăng nhiệt độ của nước trong thí nghiệm là','nhiệt kế.',['ampe kế.','cân điện tử.','joulemeter.'],'Nhiệt kế đo nhiệt độ của nước trước và sau khi đun.'],
  tnkhuay:['TH','Trong thí nghiệm phải khuấy nước thường xuyên để','nhiệt độ của nước ở mọi chỗ đều như nhau.',['nước bay hơi nhanh hơn.','joulemeter chỉ đúng 0.','dây đốt nguội đi.'],'Nếu không khuấy, nước gần dây đốt nóng hơn chỗ khác.'],
  tnhp:['TH','Năng lượng điện đo bằng joulemeter lớn hơn năng lượng tính được từ độ tăng nhiệt độ của nước chủ yếu vì','một phần năng lượng làm nóng bình, que khuấy và truyền ra môi trường.',['joulemeter luôn bị hỏng.','nước tự sinh ra năng lượng.','khối lượng nước tăng khi đun.'],'Không thể cách nhiệt hoàn toàn.'],
  tnsai:['TH','Việc làm nào sau đây <b>không</b> đúng khi tiến hành thí nghiệm?','Cho dòng điện chạy qua dây đốt khi dây đốt chưa nhúng vào nước.',['Đậy nắp nhiệt lượng kế.','Khuấy đều nước.','Đọc nhiệt độ ban đầu trước khi bật điện.'],'Dây đốt để ngoài không khí dễ bị cháy.'],
  tnthu:['TH','Ghi kết quả thí nghiệm để rút ra kết luận về năng lượng nhiệt làm nóng nước cần ghi','số chỉ của joulemeter và nhiệt độ của nước tương ứng.',['chỉ thời gian đun.','chỉ khối lượng của nhiệt lượng kế.','số chỉ của ampe kế.'],'Từ hai số liệu này suy ra quan hệ giữa năng lượng và độ tăng nhiệt độ.'],
  tnmuc:['TH','Mục đích của việc dùng nhiệt lượng kế có vỏ cách nhiệt là','hạn chế năng lượng nhiệt truyền ra môi trường.',['làm nước nóng lên mà không cần điện.','tăng khối lượng của nước.','giữ cho dây đốt không nóng lên.'],'Kết quả đo càng sát với năng lượng nước nhận được.']
});
const NQ=tich([.1,.15,.2,.25,.3,.4,.5,1,1.5,2],[3,5,6,9,10,20,30,40,50,60]).map(([m,d])=>[m,d,lam(m*CC*d,3)]).filter(x=>tk(x[2]));
BT(27,{
  Q:['TH',r=>{const [m,d,Q]=r.pick(NQ),a=r.int(18,28);return{d:`Đun ${so(m)} kg nước từ ${a} °C đến ${a+d} °C. ${CTQ}`,h:'năng lượng nhiệt cần cung cấp cho nước (bỏ qua hao phí)',a:Q,u:'kJ',w:[lam(m*CC*(a+d),2),Q*10,Q/10],s:`Q = ${so(m)}·4 200·(${a+d} − ${a}) = ${so(Q*1000)} J = ${so(Q)} kJ.`}}],
  t:['VD',r=>{const [m,d,Q]=r.pick(NQ);return{d:`Cung cấp năng lượng nhiệt ${so(Q)} kJ cho ${so(m)} kg nước, coi toàn bộ năng lượng làm nóng nước. ${CTQ}`,h:'độ tăng nhiệt độ của nước',a:d,u:'°C',w:[d*2,d*10,d/2],s:`Độ tăng nhiệt độ: ${so(Q*1000)}/(${so(m)}·4 200) = ${d} °C.`}}],
  m:['VD',r=>{const [m,d,Q]=r.pick(NQ);return{d:`Cung cấp ${so(Q)} kJ thì nhiệt độ của một lượng nước tăng thêm ${d} °C, coi toàn bộ năng lượng làm nóng nước. ${CTQ}`,h:'khối lượng nước',a:m,u:'kg',w:[m*10,m*2,m/2],s:`m = ${so(Q*1000)}/(4 200·${d}) = ${so(m)} kg.`}}],
  tnti:['VD',r=>{const [a,x,k]=r.pick(tich([3,4,5],[1.2,1.5,2.1,2.5,3.2],[2,3,4]).filter(([a,x,k])=>tk(x*k)));return{d:`Trong thí nghiệm với cùng một lượng nước, khi nhiệt độ của nước tăng thêm ${a} °C thì joulemeter chỉ ${so(x)} kJ. Biết năng lượng cần cung cấp tỉ lệ thuận với độ tăng nhiệt độ.`,h:`số chỉ của joulemeter khi nhiệt độ của nước tăng thêm ${a*k} °C`,a:x*k,u:'kJ',w:[x,x+k,x*k*2],s:`${a*k}/${a} = ${k} nên số chỉ là ${k}·${so(x)} = ${so(x*k)} kJ.`}}],
  tnkl:['VD',r=>{const [m,x,k]=r.pick(tich([100,150,200],[1.3,1.8,2.2,2.6,3.5],[2,3]).filter(([m,x,k])=>tk(x*k)));return{d:`Để làm nóng ${m} g nước thêm 3 °C, joulemeter chỉ ${so(x)} kJ. Biết với cùng độ tăng nhiệt độ, năng lượng cần cung cấp tỉ lệ thuận với khối lượng nước.`,h:`số chỉ của joulemeter khi làm nóng ${m*k} g nước thêm 3 °C`,a:x*k,u:'kJ',w:[x,x/k,x+k],s:`Khối lượng gấp ${k} lần nên số chỉ là ${k}·${so(x)} = ${so(x*k)} kJ.`}}],
  hs:['VDC',r=>{const [m,d,H]=r.pick(tich([.2,.25,.5,1],[5,10,20,50],[80,75,60,50]).filter(([m,d,H])=>tk(m*CC*d/H*100)));const q=lam(m*CC*d,3),A=q/H*100;return{d:`Đun ${so(m)} kg nước để nhiệt độ tăng thêm ${d} °C. Chỉ có ${H}% năng lượng điện do joulemeter đo được dùng để làm nóng nước. ${CTQ}`,h:'số chỉ của joulemeter',a:A,u:'kJ',w:[q,lam(q*H/100,3),2*A],s:`Q = ${so(q)} kJ; số chỉ: ${so(q)}/${so(H/100)} = ${so(A)} kJ.`}}]
});
NX(27,{
  tntt:['TH',r=>{const L=['Đổ nước vào nhiệt lượng kế cho ngập dây đốt','Đọc nhiệt độ ban đầu của nước','Bật nguồn điện, khuấy đều nước','Đọc số chỉ joulemeter khi nhiệt độ tăng thêm 3 °C, 6 °C, 9 °C'],p=r.shuffle([0,1,2,3]),v=[0,1,2,3].map(x=>p.indexOf(x)+1),f=a=>a.map(x=>`(${x})`).join(' → ')+'.',sw=(i,j)=>{const b=v.slice();[b[i],b[j]]=[b[j],b[i]];return b};return{q:`Các bước đo năng lượng nhiệt cung cấp cho nước được ghi chưa đúng thứ tự: ${p.map((x,i)=>`(${i+1}) ${L[x]}`).join('; ')}. Thứ tự đúng là`,a:f(v),w:[f(sw(0,2)),f(sw(1,2)),f(sw(2,3))],s:'Đổ nước, đọc nhiệt độ ban đầu, bật nguồn và khuấy, đọc số chỉ theo độ tăng nhiệt độ.'}}],
  ss:['TH',r=>{const L=r.shuffle(r.pick([[[100,10],[200,10],[300,10],[400,10]],[[200,5],[200,10],[200,15],[200,20]],[[100,10],[200,20],[300,30],[400,40]]])),k=r.chance(.5),q=L.map(x=>x[0]*x[1]),i=q.indexOf(k?Math.max(...q):Math.min(...q)),T=x=>`Làm nóng ${x[0]} g nước thêm ${x[1]} °C.`;return{q:`Trường hợp nào sau đây cần cung cấp ${k?'nhiều':'ít'} năng lượng nhiệt nhất?`,a:T(L[i]),w:L.filter((_,j)=>j!==i).map(T),s:'Khối lượng nước càng lớn, độ tăng nhiệt độ càng lớn thì cần càng nhiều năng lượng.'}}]
});
DB(27,{
  tnd1:['VD',r=>{const x=r.pick([[2.1,4.2,6.3],[1.9,3.8,5.7],[2.6,5.2,7.8]]);return{d:`Đun một lượng nước không đổi trong nhiệt lượng kế, kết quả đo như bảng sau.${tableHTML(['Độ tăng nhiệt độ của nước (°C)','3','6','9'],[['Số chỉ joulemeter (kJ)',...x.map(y=>so(y))]])}`,i:[
    ['Độ tăng nhiệt độ càng lớn thì năng lượng cung cấp càng lớn.','Độ tăng nhiệt độ càng lớn thì năng lượng cung cấp càng nhỏ.','Đọc số liệu trong bảng.'],
    [`Để nước nóng thêm 6 °C cần ${so(x[1]*1000)} J.`,`Để nước nóng thêm 6 °C cần ${so(x[1]*100)} J.`,`${so(x[1])} kJ = ${so(x[1]*1000)} J.`],
    [`Theo quy luật của bảng, để nước nóng thêm 12 °C cần khoảng ${so(x[0]*4)} kJ.`,`Theo quy luật của bảng, để nước nóng thêm 12 °C cần khoảng ${so(x[2]+1)} kJ.`,`Năng lượng tỉ lệ thuận với độ tăng nhiệt độ: ${so(x[0])}·4 = ${so(x[0]*4)} kJ.`],
    ['Nếu lượng nước tăng gấp đôi thì số chỉ tương ứng đều lớn hơn trong bảng.','Nếu lượng nước tăng gấp đôi thì số chỉ tương ứng đều nhỏ hơn trong bảng.','Lượng nước lớn hơn cần nhiều năng lượng hơn.']]}}],
  tnd2:['VD',r=>{const [m,d,A]=r.pick([[.2,10,10],[.5,10,25],[.25,20,24],[.4,10,20],[1,10,50]]),q=lam(m*CC*d,3);return{d:`Dùng dây đốt làm nóng ${so(m)} kg nước, nhiệt độ của nước tăng thêm ${d} °C, joulemeter chỉ ${A} kJ. ${CTQ}`,i:[
    [`Năng lượng nhiệt nước nhận được là ${so(q)} kJ.`,`Năng lượng nhiệt nước nhận được là ${A} kJ.`,`Q = ${so(m)}·4 200·${d} = ${so(q*1000)} J.`],
    [`Phần năng lượng không dùng để làm nóng nước là ${so(A-q)} kJ.`,`Phần năng lượng không dùng để làm nóng nước là ${so(A+q)} kJ.`,`${A} − ${so(q)} = ${so(A-q)} kJ.`],
    ['Một phần năng lượng đã truyền cho nhiệt lượng kế và môi trường.','Toàn bộ năng lượng điện đều làm nóng nước.','Luôn có hao phí.'],
    ['Dùng bình cách nhiệt tốt hơn thì phần hao phí giảm.','Mở nắp bình thì phần hao phí giảm.','Cách nhiệt tốt hạn chế nhiệt truyền ra ngoài.']]}}]
});
DEM(27,'tndem','TH','thí nghiệm đo năng lượng nhiệt bằng joulemeter',[
  ['Cần đọc nhiệt độ ban đầu của nước trước khi đun.','Không cần đọc nhiệt độ ban đầu của nước.','Cần nhiệt độ ban đầu để tính độ tăng.'],
  ['Joulemeter cần được đưa về số 0 trước khi đo.','Joulemeter không cần đưa về số 0 trước khi đo.','Để số chỉ đúng bằng năng lượng cung cấp.'],
  ['Dây đốt phải ngập trong nước khi có dòng điện chạy qua.','Dây đốt phải để ngoài không khí khi có dòng điện chạy qua.','Tránh cháy dây đốt.'],
  ['Khuấy nước giúp nhiệt độ của nước đồng đều.','Khuấy nước làm sai toàn bộ kết quả.','Nhiệt kế chỉ đúng nhiệt độ chung của nước.'],
  ['Đo nhiều lần với cùng lượng nước giúp kết quả tin cậy hơn.','Mỗi lần đo lại phải thay một lượng nước khác nhau tuỳ ý.','Giữ nguyên các điều kiện khác khi lặp lại phép đo.'],
  ['Nắp đậy của nhiệt lượng kế giúp giảm hao phí năng lượng.','Nắp đậy của nhiệt lượng kế làm tăng hao phí năng lượng.','Hạn chế nhiệt truyền ra không khí.']]);
TA(27,{
  tnt1:['TH',()=>({d:'Để đo năng lượng nhiệt cung cấp cho nước, một nhóm học sinh dùng nguồn điện, joulemeter, nhiệt lượng kế có dây đốt, que khuấy, nhiệt kế, cốc đong.',p:[
    ['Nêu tác dụng của joulemeter và của nhiệt lượng kế.',[['Joulemeter đo năng lượng điện cung cấp cho dây đốt',.25],['Nhiệt lượng kế chứa nước, hạn chế năng lượng truyền ra môi trường',.25]]],
    ['Vì sao phải khuấy nước và đậy nắp khi đun?',[['Khuấy để nhiệt độ của nước đồng đều, nhiệt kế chỉ đúng nhiệt độ của nước',.25],['Đậy nắp để giảm hao phí năng lượng ra không khí',.25]]]]})],
  t2:['VDC',r=>{const [m,d,H]=r.pick([[1,50,70],[1.5,40,60],[2,60,80],[2,50,70],[1,60,75]]),q=lam(m*CC*d,3),A=lam(q/H*100,3);return{d:`Dùng ấm điện đun ${so(m)} kg nước, nhiệt độ của nước tăng thêm ${d} °C. Chỉ có ${H}% năng lượng điện làm nóng nước. ${CTQ}`,p:[
    ['Tính năng lượng nhiệt nước nhận được.',[[`Q = ${so(m)}·4 200·${d}`,.25],[`Q = ${so(q*1000)} J = ${so(q)} kJ`,.25]]],
    ['Tính năng lượng điện ấm đã dùng và nêu một cách giảm hao phí khi đun nước.',[[`A = ${so(q)}/${so(H/100)} = ${so(A)} kJ`,.25],['Đậy kín nắp, chỉ đun vừa đủ lượng nước cần dùng, dùng ấm cách nhiệt tốt',.25]]]]}}],
  t3:['VD',r=>{const [m,a,b]=r.pick([[.5,25,35],[.2,20,50],[1,25,55],[2,20,30],[.5,28,48]]),q=lam(m*CC*(b-a),3);return{d:`Một bình đựng ${so(m)} kg nước ở ${a} °C được đun nóng đến ${b} °C. ${CTQ}`,p:[
    ['Tính năng lượng nhiệt nước nhận được.',[[`Độ tăng nhiệt độ: ${b} − ${a} = ${b-a} °C`,.25],[`Q = ${so(m)}·4 200·${b-a} = ${so(q*1000)} J`,.25]]],
    ['Nếu lượng nước gấp đôi và cung cấp năng lượng như trên thì nhiệt độ của nước tăng thêm bao nhiêu?',[['Khối lượng gấp đôi, năng lượng không đổi thì độ tăng nhiệt độ giảm một nửa',.25],[`Độ tăng: ${b-a}/2 = ${so((b-a)/2)} °C`,.25]]]]}}]
});

/* ---------------- Bài 28. Sự truyền nhiệt ---------------- */
LT(28,'ht','NB','các hình thức truyền nhiệt',[
  ['Dẫn nhiệt là hình thức truyền nhiệt chủ yếu của chất rắn.','Đối lưu là hình thức truyền nhiệt chủ yếu của chất rắn.','Đối lưu chỉ xảy ra trong chất lỏng và chất khí.'],
  ['Đối lưu là hình thức truyền nhiệt chủ yếu của chất lỏng và chất khí.','Dẫn nhiệt là hình thức truyền nhiệt chủ yếu của chất khí.','Chất lỏng, chất khí dẫn nhiệt kém, truyền nhiệt chủ yếu bằng đối lưu.'],
  ['Bức xạ nhiệt xảy ra được cả trong chân không.','Dẫn nhiệt xảy ra được cả trong chân không.','Tia nhiệt truyền được qua chân không; dẫn nhiệt và đối lưu cần có chất.'],
  ['Kim loại dẫn nhiệt tốt.','Không khí dẫn nhiệt tốt.','Không khí là chất cách nhiệt tốt.'],
  ['Mặt Trời truyền nhiệt xuống Trái Đất bằng bức xạ nhiệt.','Mặt Trời truyền nhiệt xuống Trái Đất bằng đối lưu.','Giữa Mặt Trời và Trái Đất chủ yếu là chân không.'],
  ['Trong đối lưu, năng lượng nhiệt được truyền nhờ dòng chất lỏng hoặc chất khí.','Trong đối lưu, năng lượng nhiệt được truyền nhờ tia nhiệt.','Tia nhiệt là của bức xạ nhiệt.']]);
LT(28,'ud','TH','ứng dụng của sự truyền nhiệt',[
  ['Nồi làm bằng kim loại, tay cầm làm bằng nhựa vì kim loại dẫn nhiệt tốt, nhựa dẫn nhiệt kém.','Nồi làm bằng kim loại, tay cầm làm bằng nhựa vì kim loại dẫn nhiệt kém, nhựa dẫn nhiệt tốt.','Nồi cần truyền nhiệt nhanh cho thức ăn, tay cầm cần cách nhiệt.'],
  ['Mùa hè mặc áo sáng màu mát hơn vì áo sáng màu hấp thụ tia nhiệt kém.','Mùa hè mặc áo sáng màu mát hơn vì áo sáng màu hấp thụ tia nhiệt tốt.','Vật sẫm màu hấp thụ tia nhiệt mạnh, vật sáng màu phản xạ tia nhiệt mạnh.'],
  ['Mặc nhiều áo mỏng ấm hơn mặc một áo dày vì giữa các lớp áo có không khí cách nhiệt.','Mặc nhiều áo mỏng ấm hơn mặc một áo dày vì các lớp áo tự sinh ra nhiệt.','Không khí dẫn nhiệt kém.'],
  ['Ruột phích có hai lớp thuỷ tinh, ở giữa là chân không để ngăn dẫn nhiệt và đối lưu.','Ruột phích có hai lớp thuỷ tinh, ở giữa là chân không để ngăn bức xạ nhiệt.','Bức xạ nhiệt truyền được qua chân không, được hạn chế nhờ lớp tráng bạc.'],
  ['Mặt trong của ruột phích được tráng bạc để phản xạ tia nhiệt.','Mặt trong của ruột phích được tráng bạc để dẫn nhiệt tốt hơn.','Bề mặt nhẵn, sáng phản xạ tia nhiệt mạnh.'],
  ['Khí carbon dioxide trong khí quyển làm tăng hiệu ứng nhà kính.','Khí carbon dioxide trong khí quyển làm giảm hiệu ứng nhà kính.','CO₂ giữ lại bức xạ nhiệt từ mặt đất.']]);
HD(28,{
  soi:['TH','Khi đun nước, người ta đun từ đáy ấm vì','nước ở đáy nóng lên, nhẹ hơn nên đi lên, nước lạnh đi xuống, tạo dòng đối lưu.',['nước ở đáy dẫn nhiệt tốt nhất.','bức xạ nhiệt chỉ truyền lên trên.','nước ở trên không nóng được.'],'Truyền nhiệt trong nước chủ yếu bằng đối lưu.'],
  dh:['TH','Điều hoà nhiệt độ khi làm lạnh phòng thường được lắp trên cao vì','không khí lạnh nặng hơn đi xuống, không khí nóng đi lên, tạo dòng đối lưu.',['không khí lạnh nhẹ hơn nên đi lên.','ở trên cao không khí dẫn nhiệt tốt.','để tránh bức xạ nhiệt.'],'Không khí lạnh có khối lượng riêng lớn hơn.'],
  sat:['TH','Vào mùa đông, chạm tay vào thanh sắt thấy lạnh hơn chạm vào thanh gỗ để cùng phòng vì','sắt dẫn nhiệt tốt hơn nên lấy nhiệt từ tay nhanh hơn.',['nhiệt độ của sắt thấp hơn của gỗ.','gỗ tự sinh ra nhiệt.','sắt bức xạ nhiệt mạnh hơn.'],'Hai thanh có nhiệt độ như nhau, chỉ khác khả năng dẫn nhiệt.'],
  chim:['TH','Về mùa đông chim thường xù lông để','tạo lớp không khí cách nhiệt giữa các lông, giữ ấm cơ thể.',['tăng bức xạ nhiệt ra ngoài.','cơ thể dẫn nhiệt tốt hơn.','làm cơ thể nhẹ hơn.'],'Không khí dẫn nhiệt kém.'],
  leu:['TH','Nhà kính trồng cây có mái bằng kính vì','ánh sáng Mặt Trời truyền qua được còn bức xạ nhiệt từ bên trong bị giữ lại.',['kính dẫn nhiệt tốt hơn kim loại.','kính làm tăng đối lưu với bên ngoài.','kính ngăn hết ánh sáng Mặt Trời.'],'Hiệu ứng nhà kính giúp bên trong ấm hơn.'],
  lo:['TH','Ngồi cạnh lò sưởi ta thấy ấm. Nhiệt truyền từ lò đến người chủ yếu bằng','bức xạ nhiệt.',['dẫn nhiệt qua không khí.','đối lưu từ dưới lên trên.','dẫn nhiệt qua sàn nhà.'],'Không khí dẫn nhiệt kém, dòng không khí nóng đi lên trên nên nhiệt tới người ngồi bên cạnh chủ yếu là tia nhiệt.'],
  xang:['TH','Các bồn chứa xăng thường được sơn màu trắng bạc để','phản xạ tia nhiệt, tránh làm xăng nóng lên.',['hấp thụ tia nhiệt tốt hơn.','dẫn nhiệt tốt hơn.','bồn nhẹ hơn.'],'Bề mặt sáng màu hấp thụ tia nhiệt kém.'],
  ao:['TH','Biện pháp nào góp phần làm giảm hiệu ứng nhà kính?','Trồng thêm cây xanh và giảm dùng nhiên liệu hoá thạch.',['Đốt rác thải ngoài trời.','Tăng sử dụng than đá.','Chặt phá rừng lấy đất.'],'Cây xanh hấp thụ CO₂; đốt nhiên liệu hoá thạch thải ra CO₂.']
});
const DNH=[['len',2],['gỗ',7],['nước',25],['thuỷ tinh',44],['đất',65],['thép',2860],['nhôm',8770],['đồng',17370]];
const HTT=[['Cầm một đầu thìa kim loại nhúng trong nước nóng thấy nóng dần',0],['Cầm đầu thanh sắt có đầu kia đang nung trong lửa thấy nóng dần',0],['Đáy nồi nóng làm thức ăn đặt sát đáy nồi nóng lên',0],['Nước trong ấm được đun từ đáy, nóng đều dần',1],['Khói từ nén hương bay lên cao',1],['Gió biển thổi vào đất liền ban ngày',1],['Phơi quần áo ngoài nắng thì quần áo nóng lên',2],['Ngồi cách bếp lửa một đoạn vẫn thấy nóng mặt',2],['Mặt Trời làm nóng mặt đường',2]],HTN=['dẫn nhiệt.','đối lưu.','bức xạ nhiệt.'];
NX(28,{
  ht:['TH',r=>{const x=r.pick(HTT);return{q:`${x[0]}. Nhiệt được truyền chủ yếu bằng hình thức nào?`,a:hoaD(HTN[x[1]]),w:[...HTN.filter((_,i)=>i!==x[1]).map(hoaD),'Không có sự truyền nhiệt.'],s:['Năng lượng truyền qua vật rắn nhờ dẫn nhiệt.','Năng lượng truyền nhờ dòng chất lỏng, chất khí chuyển động.','Năng lượng truyền bằng các tia nhiệt.'][x[1]]}}],
  dan:['TH',r=>{const L=r.shuffle(DNH).slice(0,4),k=r.chance(.5),S=L.slice().sort((a,b)=>b[1]-a[1]),x=k?S[0]:S[3];return{q:`Khả năng dẫn nhiệt của một số chất so với không khí (lấy bằng 1): ${L.map(y=>`${y[0]} ${so(y[1])}`).join('; ')}. Chất nào dẫn nhiệt ${k?'tốt':'kém'} nhất trong các chất này?`,a:hoaD(x[0])+'.',w:L.filter(y=>y!==x).map(y=>hoaD(y[0])+'.'),s:`Số càng ${k?'lớn':'nhỏ'} thì dẫn nhiệt càng ${k?'tốt':'kém'}.`}}],
  mau:['TH',r=>{const k=r.chance(.5),T=r.pick([['tấm kim loại','sơn đen, nhám','sơn trắng, nhẵn bóng'],['áo','màu đen','màu trắng'],['bình nước','sơn đen','phủ lớp bạc sáng']]);return{q:`Hai ${T[0]} giống nhau, một ${T[1]}, một ${T[2]}, cùng đặt dưới ánh nắng trong cùng thời gian. Vật nào nóng lên ${k?'nhanh':'chậm'} hơn?`,a:`Vật ${k?T[1]:T[2]}.`,w:[`Vật ${k?T[2]:T[1]}.`,'Cả hai nóng lên như nhau.','Cả hai đều không nóng lên.'],s:'Bề mặt xù xì, sẫm màu hấp thụ tia nhiệt mạnh; bề mặt nhẵn, sáng màu phản xạ tia nhiệt mạnh.'}}],
  chat:['VD',r=>{const k=r.pick([[0,'xoong nấu thức ăn','nhôm','dẫn nhiệt tốt'],[1,'cán chảo','gỗ','dẫn nhiệt kém'],[0,'đáy nồi cơm điện','hợp kim nhôm','dẫn nhiệt tốt'],[1,'vỏ hộp giữ lạnh','xốp','dẫn nhiệt kém'],[1,'miếng lót nồi nóng','tre, gỗ','dẫn nhiệt kém']]);const w=k[0]?['đồng','thép','nhôm']:['gỗ','xốp','nhựa'];return{q:`Nên chọn vật liệu nào để làm ${k[1]}?`,a:`${hoaD(k[2])}, vì ${k[3]}.`,w:w.filter(z=>!k[2].includes(z)).slice(0,3).map(z=>`${hoaD(z)}, vì ${k[0]?'dẫn nhiệt tốt':'dẫn nhiệt kém'}.`),s:`Bộ phận này cần vật liệu ${k[3]}.`}}]
});
BT(28,{
  sl:['TH',r=>{const [a,b]=r.pick([['đồng','thuỷ tinh'],['nước','gỗ'],['đồng','nhôm'],['thép','đất'],['nhôm','thép'],['thuỷ tinh','nước'],['đất','nước'],['thuỷ tinh','len'],['nước','len'],['thép','thuỷ tinh'],['thép','len'],['gỗ','len']]),g=x=>DNH.find(y=>y[0]===x)[1],q=lam(g(a)/g(b),g(a)/g(b)<100?1:0);return{d:`Khả năng dẫn nhiệt so với không khí (lấy bằng 1) của ${a} là ${so(g(a))}, của ${b} là ${so(g(b))}.`,h:`khả năng dẫn nhiệt của ${a} gấp bao nhiêu lần của ${b} (làm tròn đến ${q<100?'hàng phần mười':'hàng đơn vị'})`,nq:`${hoaD(a)} dẫn nhiệt tốt gấp khoảng bao nhiêu lần ${b}?`,a:q,u:'lần',w:[lam(q*2,1),lam(q/2,1),lam(q+q*.4,1)],s:`${so(g(a))}/${so(g(b))} ${gan(q,g(a)/g(b))?'=':'≈'} ${so(q)}.`}},'nlc']
});
DB(28,{
  d1:['TH',()=>({d:'Phích nước có ruột là bình thuỷ tinh hai lớp, giữa hai lớp là chân không, hai mặt đối diện nhau của hai lớp được tráng bạc, miệng phích có nút kín.',i:[
    ['Lớp chân không hạn chế dẫn nhiệt và đối lưu.','Lớp chân không giúp nước dẫn nhiệt ra ngoài nhanh hơn.','Dẫn nhiệt và đối lưu cần có chất.'],
    ['Lớp tráng bạc phản xạ các tia nhiệt.','Lớp tráng bạc hấp thụ mạnh các tia nhiệt.','Bề mặt nhẵn, sáng phản xạ tia nhiệt mạnh.'],
    ['Nút kín hạn chế sự truyền nhiệt bằng đối lưu ra ngoài.','Nút kín làm tăng đối lưu ra ngoài.','Hơi nóng không thoát ra được.'],
    ['Phích có thể giữ lạnh cho nước đá.','Phích chỉ giữ nóng, không thể giữ lạnh.','Phích hạn chế truyền nhiệt theo cả hai chiều.']]})],
  d2:['VD',()=>({d:'Úp hai bình thuỷ tinh giống nhau, một bình phủ muội đen, một bình trong suốt, mỗi bình có một nhiệt kế, cùng đặt cách bóng đèn dây tóc đang sáng một khoảng như nhau.',i:[
    ['Nhiệt được truyền từ đèn đến hai bình chủ yếu bằng bức xạ nhiệt.','Nhiệt được truyền từ đèn đến hai bình chủ yếu bằng đối lưu.','Tia nhiệt truyền từ đèn ra mọi phía.'],
    ['Nhiệt độ của không khí trong bình phủ muội đen tăng nhanh hơn.','Nhiệt độ của không khí trong bình trong suốt tăng nhanh hơn.','Bề mặt sẫm màu hấp thụ tia nhiệt mạnh hơn.'],
    ['Nếu đặt một tấm gỗ chắn giữa đèn và bình thì nhiệt độ trong bình tăng chậm lại.','Nếu đặt một tấm gỗ chắn giữa đèn và bình thì nhiệt độ trong bình tăng nhanh hơn.','Tấm gỗ chắn bớt tia nhiệt.'],
    ['Thí nghiệm cho thấy khả năng hấp thụ tia nhiệt phụ thuộc vào bề mặt của vật.','Thí nghiệm cho thấy mọi bề mặt hấp thụ tia nhiệt như nhau.','Hai bình chỉ khác nhau ở bề mặt.']]})],
  d3:['TH',()=>({d:'Hiệu ứng nhà kính của khí quyển có ảnh hưởng lớn tới nhiệt độ Trái Đất.',i:[
    ['Khí CO₂ giữ lại một phần bức xạ nhiệt từ mặt đất.','Khí CO₂ để cho toàn bộ bức xạ nhiệt từ mặt đất thoát ra ngoài.','Nhờ vậy mặt đất ấm hơn.'],
    ['Lượng CO₂ tăng làm nhiệt độ trung bình của Trái Đất tăng.','Lượng CO₂ tăng làm nhiệt độ trung bình của Trái Đất giảm.','Hiệu ứng nhà kính mạnh lên.'],
    ['Trồng rừng góp phần làm giảm hiệu ứng nhà kính.','Trồng rừng làm tăng hiệu ứng nhà kính.','Cây xanh hấp thụ CO₂.'],
    ['Đốt than, dầu, xăng làm tăng lượng CO₂ trong khí quyển.','Đốt than, dầu, xăng không ảnh hưởng đến lượng CO₂ trong khí quyển.','Sản phẩm cháy có CO₂.']]})]
});
DEM(28,'dem1','TH','sự truyền nhiệt',[
  ['Đối lưu không xảy ra trong chất rắn.','Đối lưu xảy ra mạnh nhất trong chất rắn.','Phân tử chất rắn không di chuyển thành dòng.'],
  ['Mọi vật nóng đều phát ra tia nhiệt.','Chỉ Mặt Trời mới phát ra tia nhiệt.','Lò sưởi, bóng đèn, cơ thể người cũng phát tia nhiệt.'],
  ['Khi đun nước, đun từ đáy ấm thì nước nóng đều hơn.','Khi đun nước, đun từ trên mặt thì nước nóng đều hơn.','Đun từ đáy mới có đối lưu.'],
  ['Trong sự dẫn nhiệt, năng lượng được truyền nhờ va chạm giữa các hạt.','Trong sự dẫn nhiệt, năng lượng được truyền bằng các tia nhiệt.','Hạt dao động mạnh va chạm truyền năng lượng cho hạt bên cạnh.'],
  ['Vải bông, len giữ ấm tốt vì chứa nhiều không khí.','Vải bông, len giữ ấm tốt vì dẫn nhiệt tốt.','Không khí dẫn nhiệt kém.'],
  ['Mái nhà màu trắng hấp thụ nhiệt Mặt Trời ít hơn mái màu đen.','Mái nhà màu trắng hấp thụ nhiệt Mặt Trời nhiều hơn mái màu đen.','Màu sáng phản xạ tia nhiệt.']]);
DEM(28,'dem2','VD','giữ nóng, giữ lạnh',[
  ['Đậy nắp nồi khi đun giúp tiết kiệm nhiên liệu.','Đậy nắp nồi khi đun làm tốn nhiên liệu hơn.','Hạn chế nhiệt thoát ra do đối lưu.'],
  ['Hộp xốp giữ lạnh cho kem được lâu vì xốp dẫn nhiệt kém.','Hộp xốp giữ lạnh cho kem được lâu vì xốp tự làm lạnh.','Nhiệt từ ngoài khó truyền vào trong.'],
  ['Tủ lạnh có lớp cách nhiệt trong vỏ để hạn chế nhiệt truyền vào.','Vỏ tủ lạnh làm bằng kim loại đặc để dẫn nhiệt tốt.','Lớp xốp cách nhiệt ở giữa vỏ tủ.'],
  ['Bọc ấm trà bằng vải bông giúp trà nóng lâu hơn.','Bọc ấm trà bằng vải bông làm trà nguội nhanh hơn.','Vải bông chứa nhiều không khí nên cách nhiệt tốt.'],
  ['Kính hai lớp có không khí ở giữa cách nhiệt tốt hơn kính một lớp.','Kính hai lớp có không khí ở giữa dẫn nhiệt tốt hơn kính một lớp.','Lớp không khí dẫn nhiệt kém.'],
  ['Tay cầm nồi bằng nhựa giúp tránh bị bỏng.','Tay cầm nồi bằng nhôm giúp tránh bị bỏng hơn nhựa.','Nhựa dẫn nhiệt kém.']]);
TA(28,{
  t1:['TH',()=>({d:'Trong bếp có nồi nhôm, đũa tre, muôi sắt cán nhựa.',p:[
    ['Vì sao nồi thường làm bằng nhôm còn cán muôi bọc nhựa?',[['Nhôm dẫn nhiệt tốt nên thức ăn nhanh chín',.25],['Nhựa dẫn nhiệt kém nên cầm không bị nóng',.25]]],
    ['Nhiệt từ bếp truyền tới nước trong nồi và lan ra khắp nồi nước nhờ những hình thức nào?',[['Truyền qua đáy nồi: dẫn nhiệt',.25],['Lan ra khắp nồi nước: chủ yếu nhờ đối lưu',.25]]]]})],
  t2:['VD',()=>({d:'Hãy vận dụng kiến thức về sự truyền nhiệt để giải thích.',p:[
    ['Vì sao vào mùa hè nên mặc áo sáng màu, không nên mặc áo tối màu khi đi nắng?',[['Áo tối màu hấp thụ tia nhiệt mạnh nên nóng hơn',.25],['Áo sáng màu phản xạ tia nhiệt tốt nên mát hơn',.25]]],
    ['Vì sao mùa đông mặc nhiều áo mỏng ấm hơn mặc một áo dày (cùng độ dày tổng cộng)?',[['Giữa các lớp áo mỏng có các lớp không khí',.25],['Không khí dẫn nhiệt kém nên hạn chế nhiệt từ cơ thể truyền ra ngoài',.25]]]]})],
  t3:['VDC',()=>({d:'Một bạn muốn chế tạo hộp giữ nóng cơm trưa mang đến trường từ vật liệu dễ kiếm: hộp xốp, giấy bạc, vải bông.',p:[
    ['Nêu cách sử dụng các vật liệu trên và tác dụng của từng vật liệu.',[['Hộp xốp, vải bông hạn chế dẫn nhiệt, đối lưu ra ngoài',.25],['Giấy bạc lót bên trong, mặt sáng phản xạ tia nhiệt trở lại',.25]]],
    ['Hộp này có dùng để giữ lạnh được không? Vì sao?',[['Có thể dùng để giữ lạnh',.25],['Các lớp vật liệu cũng hạn chế nhiệt từ ngoài truyền vào trong hộp',.25]]]]})],
  t4:['VD',()=>({d:'Lượng khí CO₂ trong khí quyển đang tăng lên.',p:[
    ['Giải thích vì sao khí CO₂ tăng làm Trái Đất nóng lên.',[['CO₂ cho ánh sáng Mặt Trời truyền tới mặt đất nhưng giữ lại bức xạ nhiệt từ mặt đất',.25],['Năng lượng nhiệt bị giữ lại nhiều hơn nên nhiệt độ Trái Đất tăng',.25]]],
    ['Nêu hai việc học sinh có thể làm để góp phần giảm phát thải CO₂.',[['Việc đúng thứ nhất (đi bộ, đi xe đạp, dùng phương tiện công cộng, tiết kiệm điện…)',.25],['Việc đúng thứ hai (trồng và chăm sóc cây xanh, hạn chế đồ dùng một lần…)',.25]]]]})]
});

/* ---------------- Bài 29. Sự nở vì nhiệt ---------------- */
LT(29,'n','NB','sự nở vì nhiệt',[
  ['Hầu hết các chất rắn nở ra khi nóng lên và co lại khi lạnh đi.','Hầu hết các chất rắn co lại khi nóng lên và nở ra khi lạnh đi.','Vật nóng lên thì thể tích tăng.'],
  ['Các chất rắn khác nhau nở vì nhiệt khác nhau.','Mọi chất rắn nở vì nhiệt như nhau.','Ví dụ nhôm nở nhiều hơn đồng, đồng nở nhiều hơn sắt.'],
  ['Các chất lỏng khác nhau nở vì nhiệt khác nhau.','Mọi chất lỏng nở vì nhiệt như nhau.','Ví dụ rượu nở vì nhiệt nhiều hơn nước.'],
  ['Các chất khí khác nhau nở vì nhiệt gần như giống nhau.','Các chất khí khác nhau nở vì nhiệt rất khác nhau.','Cùng thể tích ban đầu, cùng độ tăng nhiệt độ, các khí nở gần như nhau.'],
  ['Chất khí nở vì nhiệt nhiều hơn chất lỏng, chất lỏng nở vì nhiệt nhiều hơn chất rắn.','Chất rắn nở vì nhiệt nhiều hơn chất lỏng, chất lỏng nở vì nhiệt nhiều hơn chất khí.','Xếp theo thứ tự nở vì nhiệt giảm dần: khí, lỏng, rắn.'],
  ['Khi vật rắn nóng lên, khối lượng của vật không đổi.','Khi vật rắn nóng lên, khối lượng của vật tăng.','Chỉ thể tích thay đổi, khối lượng riêng giảm.']]);
LT(29,'ud','TH','ứng dụng và tác hại của sự nở vì nhiệt',[
  ['Giữa các đoạn ray đường sắt cũ có khe hở để ray nở ra khi trời nóng mà không bị cong.','Giữa các đoạn ray đường sắt cũ có khe hở để tiết kiệm sắt.','Khi nhiệt độ tăng, ray dài thêm.'],
  ['Băng kép được dùng trong rơle nhiệt để tự động đóng ngắt mạch điện.','Băng kép được dùng để đo cường độ dòng điện.','Khi nóng, băng kép cong lại làm ngắt mạch.'],
  ['Nhiệt kế thuỷ ngân hoạt động dựa trên sự nở vì nhiệt của chất lỏng.','Nhiệt kế thuỷ ngân hoạt động dựa trên sự dẫn điện của chất lỏng.','Thuỷ ngân nở ra khi nóng lên, dâng lên trong ống.'],
  ['Không nên đổ đầy nước vào ấm khi đun vì nước nở ra sẽ tràn ra ngoài.','Nên đổ đầy nước vào ấm khi đun để nước sôi nhanh hơn.','Nước nở ra khi nóng lên.'],
  ['Rót nước sôi vào cốc thuỷ tinh dày dễ làm cốc vỡ hơn cốc mỏng.','Rót nước sôi vào cốc thuỷ tinh mỏng dễ làm cốc vỡ hơn cốc dày.','Thành trong nóng lên nở trước, thành ngoài chưa kịp nở.'],
  ['Khí cầu nóng bay lên được vì khối lượng riêng của không khí nóng nhỏ hơn.','Khí cầu nóng bay lên được vì khối lượng riêng của không khí nóng lớn hơn.','Không khí nóng nở ra nên khối lượng riêng giảm.']]);
HD(29,{
  nut:['TH','Nút thuỷ tinh của một lọ thuỷ tinh bị kẹt. Có thể mở nút bằng cách','hơ nóng cổ lọ.',['hơ nóng nút.','hơ nóng cả nút và cổ lọ.','làm lạnh cổ lọ.'],'Cổ lọ nóng lên, nở ra nên nút lỏng ra.'],
  bong:['TH','Quả bóng bàn bị móp nhưng chưa thủng, nhúng vào nước nóng thì phồng lên như cũ vì','không khí trong bóng nóng lên, nở ra đẩy vỏ bóng.',['vỏ bóng nóng lên và co lại.','nước nóng tràn vào trong bóng.','không khí trong bóng co lại.'],'Chất khí nở vì nhiệt nhiều.'],
  lop:['TH','Không nên bơm căng lốp xe rồi để ngoài trời nắng gắt vì','không khí trong lốp nóng lên, nở ra dễ làm nổ lốp.',['cao su bị co lại và nứt.','khối lượng khí trong lốp tăng.','lốp bị nhiễm điện.'],'Áp suất khí trong lốp tăng khi nhiệt độ tăng.'],
  nuoc:['TH','Khi nhiệt độ của nước tăng từ 0 °C đến 4 °C thì','thể tích của nước giảm.',['thể tích của nước tăng.','khối lượng của nước giảm.','nước sôi.'],'Nước co lại khi nóng lên từ 0 °C đến 4 °C; đây là sự nở vì nhiệt đặc biệt của nước.'],
  ho:['TH','Nước ở 4 °C có','khối lượng riêng lớn nhất.',['khối lượng riêng nhỏ nhất.','thể tích lớn nhất (với cùng khối lượng).','nhiệt độ sôi.'],'Ở 4 °C cùng một lượng nước có thể tích nhỏ nhất.'],
  day:['TH','Dây điện mắc trên các cột vào mùa hè thường võng nhiều hơn mùa đông vì','trời nóng làm dây dài ra.',['trời nóng làm dây co lại.','trời nóng làm dây nặng hơn.','mùa hè gió nhiều hơn.'],'Dây kim loại nở dài khi nhiệt độ tăng.'],
  ong:['TH','Đường ống dẫn khí hoặc nước nóng thường có những đoạn uốn cong để','ống có thể co dãn khi nhiệt độ thay đổi mà không bị gãy, vỡ.',['dòng khí chảy nhanh hơn.','tiết kiệm vật liệu.','ống dẫn nhiệt kém hơn.'],'Đoạn cong có thể biến dạng khi ống nở ra.'],
  eif:['TH','Tháp Eiffel bằng thép vào mùa hè cao hơn mùa đông vì','thép nở ra khi nhiệt độ tăng.',['nền đất dưới tháp nhô lên.','trọng lượng của tháp giảm.','mùa hè có nhiều gió.'],'Vật rắn dài ra khi nóng lên.']
});
const NO=[['rượu',58],['dầu hoả',55],['thuỷ ngân',9],['không khí',183],['nhôm',3.45],['đồng',2.55],['sắt',1.8]];
const CTN=`Biết 1 000 ${CM3}`;
BT(29,{
  tang:['TH',r=>{const [x,V]=r.pick(tich(NO,[2000,3000,4000,5000,10000]).filter(([x,V])=>tk(x[1]*V/1000)));return{d:`${CTN} ${x[0]} khi nhiệt độ tăng thêm 50 °C thì thể tích tăng thêm ${so(x[1])} ${CM3}. Độ tăng thể tích tỉ lệ thuận với thể tích ban đầu.`,h:`độ tăng thể tích của ${so(V)} ${CM3} ${x[0]} khi nhiệt độ tăng thêm 50 °C`,a:x[1]*V/1000,u:CM3,w:[x[1],x[1]*V/500,x[1]*V/10000],s:`${so(V)}/1 000·${so(x[1])} = ${so(x[1]*V/1000)} cm³.`}}],
  Vs:['TH',r=>{const [x,V]=r.pick(tich(NO.filter(y=>y[1]>=55),[1000,2000,3000,5000]).filter(([x,V])=>V+x[1]*V/1000<=9999));const a=V+x[1]*V/1000;return{d:`${CTN} ${x[0]} khi nhiệt độ tăng thêm 50 °C thì thể tích tăng thêm ${so(x[1])} ${CM3}. Có ${so(V)} ${CM3} ${x[0]}.`,h:'thể tích khi nhiệt độ tăng thêm 50 °C',a,u:CM3,w:[V-x[1]*V/1000,x[1]*V/1000,V+2*x[1]*V/1000],s:`${so(V)} + ${so(V/1000)}·${so(x[1])} = ${so(a)} cm³.`}}],
  ray:['VD',r=>{const [L,d]=r.pick(tich([10,12,12.5,15,20,25],[20,25,30,40,50]).filter(([L,d])=>tk(L*.012*d)));const a=lam(L*.012*d,3);return{d:`Mỗi mét thép dài thêm 0,012 mm khi nhiệt độ tăng thêm 1 °C. Một thanh ray thép dài ${so(L)} m.`,h:`độ dài tăng thêm của thanh ray khi nhiệt độ tăng thêm ${d} °C`,a,u:'mm',w:[lam(.012*d,3),a*10,a/2],s:`0,012·${so(L)}·${d} = ${so(a)} mm.`}}],
  can:['VDC',r=>{const [b,k,V]=r.pick([[1.1,.04,20],[1.1,.06,15],[1.2,.05,20],[1.1,.05,20],[1.1,.02,20],[1.1,.03,20]]);const t=lam(1+k,3);const V0=r.pick([10,20,25,40,50]);return{d:`Khi nhiệt độ tăng từ 20 °C lên 50 °C, mỗi lít xăng nở thêm ${so(k)} lít. Một can chứa được tối đa ${so(V0*t)} lít, bỏ qua sự nở vì nhiệt của can.`,h:'thể tích xăng ở 20 °C được phép đổ vào can để khi lên 50 °C xăng không tràn ra ngoài',a:V0,u:'lít',w:[lam(V0*t,2),lam(V0*(1-k),2),lam(V0*k,2)],s:`V·(1 + ${so(k)}) = ${so(V0*t)} nên V = ${so(V0*t)}/${so(t)} = ${V0} lít.`}}],
  so:['VD',r=>{const [a,b]=r.pick([['không khí','thuỷ ngân'],['rượu','dầu hoả'],['nhôm','sắt'],['nhôm','đồng'],['đồng','sắt'],['không khí','rượu'],['rượu','thuỷ ngân'],['không khí','nhôm']]),g=x=>NO.find(y=>y[0]===x)[1],V=r.pick([1000,2000]);const q=lam((g(a)-g(b))*V/1000,2);return{d:`${CTN} ${a} nở thêm ${so(g(a))} ${CM3}, 1 000 ${CM3} ${b} nở thêm ${so(g(b))} ${CM3} khi nhiệt độ tăng thêm 50 °C.`,h:`độ chênh lệch thể tích tăng thêm của ${so(V)} ${CM3} ${a} và ${so(V)} ${CM3} ${b} khi nhiệt độ tăng thêm 50 °C`,a:q,u:CM3,w:[lam(g(a)*V/1000,2),lam((g(a)+g(b))*V/1000,2),lam(q/2,2)],s:`(${so(g(a))} − ${so(g(b))})·${V/1000} = ${so(q)} cm³.`}}]
});
const BK=[['đồng','sắt'],['nhôm','sắt'],['nhôm','đồng']];
NX(29,{
  bk:['TH',r=>{const [a,b]=r.pick(BK),t=r.chance(.5),n=r.chance(.6),tr=t?a:b,du=t?b:a;/* nóng: cong về phía chất nở ít hơn (b) */
    const ve=n?b:a;return{q:`Băng kép gồm hai thanh ${tr} (ở trên) và ${du} (ở dưới) gắn chặt với nhau, lúc đầu thẳng. Biết ${a} nở vì nhiệt nhiều hơn ${b}. Khi ${n?'nung nóng':'làm lạnh'}, băng kép${hinhBK(tr,du,0,n)}`,a:`cong về phía thanh ${ve}.`,w:[`cong về phía thanh ${ve===a?b:a}.`,'vẫn thẳng.','dài ra nhưng không cong.'],s:n?`Khi nóng, ${a} dài hơn ${b} nên băng kép cong về phía thanh ${b}.`:`Khi lạnh, ${a} co lại nhiều hơn ${b} nên băng kép cong về phía thanh ${a}.`}}],
  bk2:['VD',r=>{const [a,b]=r.pick(BK),t=r.chance(.5),tr=t?a:b,du=t?b:a,c=t?-1:1;return{q:`Một băng kép bằng ${a} và ${b} khi bị nung nóng có dạng như hình vẽ (chưa ghi tên kim loại). Biết ${a} nở vì nhiệt nhiều hơn ${b}. Thanh nằm ở phía trên làm bằng chất gì?${hinhBK('(1)','(2)',c)}`,a:`${hoaD(tr)}.`,w:[`${hoaD(du)}.`,'Hai thanh cùng một chất.','Không xác định được.'],s:`Khi nóng, thanh ${a} dài hơn nên nằm ở phía ngoài của cung; phía ngoài là thanh ${t?'trên':'dưới'}.`}}],
  xep:['TH',r=>{const L=r.pick([['không khí','rượu','sắt'],['oxygen','dầu hoả','đồng'],['hydrogen','thuỷ ngân','nhôm'],['không khí','nước','đồng']]),k=r.chance(.5),S=k?L:L.slice().reverse(),f=a=>hoaD(a.join(', '))+'.';return{q:`Sắp xếp các chất ${r.shuffle(L).join(', ')} theo thứ tự nở vì nhiệt ${k?'giảm':'tăng'} dần (cùng thể tích ban đầu, cùng độ tăng nhiệt độ).`,a:f(S),w:[f([S[2],S[1],S[0]]),f([S[1],S[0],S[2]]),f([S[0],S[2],S[1]])],s:'Chất khí nở nhiều nhất, rồi đến chất lỏng, chất rắn nở ít nhất.'}}],
  bang:['TH',r=>{const K=r.chance(.5),L=r.shuffle(NO.filter(y=>K?y[1]>=9:y[1]<200)).slice(0,4),k=r.chance(.5),S=L.slice().sort((a,b)=>b[1]-a[1]),x=k?S[0]:S[3];return{q:`Độ tăng thể tích của 1 000 ${CM3} một số chất khi nhiệt độ tăng thêm 50 °C cho trong bảng. Chất nào nở vì nhiệt ${k?'nhiều':'ít'} nhất?${tableHTML(['Chất',...L.map(y=>hoaD(y[0]))],[[`Độ tăng thể tích (${CM3})`,...L.map(y=>so(y[1]))]])}`,a:hoaD(x[0])+'.',w:L.filter(y=>y!==x).map(y=>hoaD(y[0])+'.'),s:`${hoaD(x[0])} có độ tăng thể tích ${k?'lớn':'nhỏ'} nhất: ${so(x[1])} cm³.`}}]
});
DB(29,{
  d1:['VD',r=>{const [a,b]=r.pick(BK);return{d:`Một băng kép gồm thanh ${a} ở trên và thanh ${b} ở dưới, lúc đầu thẳng. Biết ${a} nở vì nhiệt nhiều hơn ${b}.${hinhBK(a,b,0)}`,i:[
    [`Khi nung nóng, băng kép cong về phía thanh ${b}.`,`Khi nung nóng, băng kép cong về phía thanh ${a}.`,`Thanh ${a} dài hơn nên nằm ở phía ngoài.`],
    [`Khi làm lạnh so với lúc đầu, băng kép cong về phía thanh ${a}.`,`Khi làm lạnh so với lúc đầu, băng kép cong về phía thanh ${b}.`,`Thanh ${a} co lại nhiều hơn.`],
    ['Băng kép có thể dùng để đóng, ngắt mạch điện tự động.','Băng kép không thể dùng trong các thiết bị điện.','Ứng dụng trong bàn là, nồi cơm điện.'],
    ['Nếu hai thanh cùng làm bằng một chất thì băng kép không bị cong khi nóng lên đều.','Nếu hai thanh cùng làm bằng một chất thì băng kép cong nhiều hơn.','Hai thanh nở như nhau.']]}}],
  d2:['TH',()=>({d:'Dùng bình cầu có nút cao su cắm ống thuỷ tinh, trong ống có giọt nước màu bịt kín, bình chứa không khí. Áp tay ấm vào bình cầu.',i:[
    ['Giọt nước màu trong ống bị đẩy đi lên.','Giọt nước màu trong ống bị hút đi xuống.','Không khí trong bình nóng lên và nở ra.'],
    ['Thể tích của không khí trong bình tăng.','Thể tích của không khí trong bình giảm.','Chất khí nở ra khi nóng lên.'],
    ['Khi bỏ tay ra, giọt nước màu dần trở lại vị trí cũ.','Khi bỏ tay ra, giọt nước màu tiếp tục đi lên.','Không khí nguội đi và co lại.'],
    ['Thay không khí bằng khí oxygen thì hiện tượng xảy ra gần như vậy.','Thay không khí bằng khí oxygen thì giọt nước màu đi xuống.','Các chất khí khác nhau nở vì nhiệt gần như nhau.']]})],
  d3:['VD',r=>{const [x,V]=r.pick([[NO[0],2000],[NO[1],2000],[NO[0],5000],[NO[2],3000],[NO[1],4000]]);const a=x[1]*V/1000;return{d:`${CTN} ${x[0]} nở thêm ${so(x[1])} ${CM3} khi nhiệt độ tăng thêm 50 °C. Đổ đầy ${so(V)} ${CM3} ${x[0]} vào một bình, bỏ qua sự nở vì nhiệt của bình.`,i:[
    [`Khi nhiệt độ tăng thêm 50 °C, ${x[0]} nở thêm ${so(a)} ${CM3}.`,`Khi nhiệt độ tăng thêm 50 °C, ${x[0]} nở thêm ${so(x[1])} ${CM3}.`,`${so(V/1000)}·${so(x[1])} = ${so(a)} cm³.`],
    [`Khi đó một phần ${x[0]} tràn ra khỏi bình.`,`Khi đó mực ${x[0]} trong bình hạ xuống.`,'Thể tích chất lỏng lớn hơn dung tích của bình.'],
    [`Khối lượng riêng của ${x[0]} giảm khi nóng lên.`,`Khối lượng riêng của ${x[0]} tăng khi nóng lên.`,'Khối lượng không đổi, thể tích tăng.'],
    ['Nếu nhiệt độ giảm trở lại như ban đầu thì chất lỏng co lại.','Nếu nhiệt độ giảm trở lại như ban đầu thì chất lỏng vẫn giữ thể tích khi nóng.','Chất lỏng co lại khi lạnh đi.']]}}]
});
DEM(29,'dem','TH','sự nở vì nhiệt',[
  ['Đun nóng một lượng chất lỏng thì khối lượng riêng của chất lỏng giảm (trừ nước từ 0 °C đến 4 °C).','Đun nóng một lượng chất lỏng thì khối lượng của chất lỏng tăng.','Thể tích tăng, khối lượng không đổi.'],
  ['Mái tôn có dạng lượn sóng để có thể co dãn vì nhiệt.','Mái tôn có dạng lượn sóng để tăng khối lượng.','Khi nóng, tôn nở ra mà không bị rách, bung đinh.'],
  ['Khi nóng, đồng nở nhiều hơn sắt.','Khi nóng, sắt nở nhiều hơn đồng.','Thứ tự nở giảm dần: nhôm, đồng, sắt.'],
  ['Khi bị đun nóng, chất khí nở nhiều hơn chất rắn.','Khi bị đun nóng, chất rắn nở nhiều hơn chất khí.','Chất khí nở vì nhiệt nhiều nhất.'],
  ['Người ta chừa khe hở giữa các tấm bê tông trên đường.','Các tấm bê tông trên đường phải ghép khít để không bị nứt.','Khe hở để bê tông nở ra khi nóng.'],
  ['Khâu dao được nung nóng rồi tra vào cán, khi nguội khâu xiết chặt cán.','Khâu dao phải làm lạnh rồi tra vào cán để khâu nở ra.','Khi nóng khâu nở ra dễ tra, khi nguội co lại.']]);
TA(29,{
  t1:['TH',()=>({d:'Người ta thường không đóng chai nước ngọt thật đầy và cũng không để chai nước đầy trong ngăn đá tủ lạnh.',p:[
    ['Vì sao không đóng chai nước ngọt thật đầy?',[['Khi nóng lên, nước ngọt trong chai nở ra',.25],['Nếu đóng đầy, nước nở ra bị nắp cản lại gây lực lớn làm bật nắp hoặc vỡ chai',.25]]],
    ['Vì sao để chai thuỷ tinh đầy nước trong ngăn đá thì chai có thể bị vỡ?',[['Nước khi đông đặc thành đá thì thể tích tăng',.25],['Đá nở ra ép vào vỏ chai làm chai vỡ',.25]]]]})],
  t2:['VD',r=>{const [L,d]=r.pick([[12.5,40],[25,40],[10,30],[20,35],[15,40]]),a=lam(L*.012*d,3);return{d:`Mỗi mét thép dài thêm 0,012 mm khi nhiệt độ tăng thêm 1 °C. Một thanh ray thép dài ${so(L)} m được đặt vào ngày nhiệt độ 15 °C.`,p:[
    [`Tính độ dài tăng thêm của thanh ray khi nhiệt độ lên tới ${15+d} °C.`,[[`Độ tăng nhiệt độ: ${15+d} − 15 = ${d} °C`,.25],[`0,012·${so(L)}·${d} = ${so(a)} mm`,.25]]],
    ['Vì sao phải để khe hở ở chỗ nối các thanh ray?',[['Khi nóng lên, các thanh ray dài ra',.25],['Nếu không có khe hở, các thanh ray đẩy nhau làm cong đường ray, gây nguy hiểm',.25]]]]}}],
  t3:['VDC',r=>{const [k,V0]=r.pick([[.055,20],[.058,10],[.05,40],[.055,10],[.058,50]]),n=k*1000;return{d:`${CTN} một chất lỏng nở thêm ${so(n)} ${CM3} khi nhiệt độ tăng thêm 50 °C. Một bình có dung tích ${so(lam(V0*(1+k),2))} lít, bỏ qua sự nở vì nhiệt của bình.`,p:[
    ['Tính thể tích lớn nhất của chất lỏng được đổ vào bình để khi nhiệt độ tăng thêm 50 °C chất lỏng không tràn ra ngoài.',[[`Mỗi lít chất lỏng khi nóng có thể tích 1 + ${so(k)} = ${so(1+k)} lít`,.25],[`V = ${so(lam(V0*(1+k),2))}/${so(1+k)} = ${V0} lít`,.25]]],
    ['Từ đó rút ra lưu ý gì khi chứa xăng, dầu trong can, bồn?',[['Không đổ đầy, chừa khoảng trống cho chất lỏng nở ra',.25],['Để nơi mát, tránh nắng nóng',.25]]]]}}]
});
}
