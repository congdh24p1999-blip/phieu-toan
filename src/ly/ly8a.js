/* ================================================================
   Vật lí 8 (phần Vật lí của Khoa học tự nhiên 8): Bài 1, Bài 13 Khối lượng riêng, Bài 14 Thực hành xác định khối lượng riêng
   Đối chiếu SGK Khoa học tự nhiên 8 (Kết nối tri thức, bản đọc trên taphuan.nxbgd.vn, 12/2026). Bài 1 chỉ lấy phần dụng cụ, thiết bị đo, thiết bị điện, an toàn.
   Khối lượng riêng D = m/V, trọng lượng riêng d = P/V, trọng lượng P = 10m. Mỗi file lớp 8 nằm trong một khối { } nên hằng số không trùng với lớp khác.
   ================================================================ */
LY_G=8;
{
const KGM=`kg/m${sup(3)}`,GCM=`g/cm${sup(3)}`,CM3=`cm${sup(3)}`,M3=`m${sup(3)}`;
/* ---------------- Bài 1. Sử dụng một số hoá chất, thiết bị cơ bản trong phòng thí nghiệm (phần dụng cụ, thiết bị, an toàn) ---------------- */
const TBD=[
  ['Ampe kế dùng để đo cường độ dòng điện.','Ampe kế dùng để đo hiệu điện thế.','Hiệu điện thế được đo bằng vôn kế.'],
  ['Vôn kế dùng để đo hiệu điện thế.','Vôn kế dùng để đo cường độ dòng điện.','Cường độ dòng điện được đo bằng ampe kế.'],
  ['Joulemeter đo được năng lượng điện cung cấp cho mạch điện.','Joulemeter chỉ dùng để đo nhiệt độ của nước.','Joulemeter đo dòng điện, điện áp, công suất và năng lượng điện; nhiệt độ được đo bằng nhiệt kế.'],
  ['Biến áp nguồn chuyển điện áp 220 V thành điện áp nhỏ, an toàn hơn cho thí nghiệm.','Biến áp nguồn chuyển điện áp nhỏ của pin thành điện áp 220 V để làm thí nghiệm.','Đầu ra của biến áp nguồn có điện áp nhỏ: 3 V, 6 V, 9 V, 12 V…'],
  ['Cầu chì, công tắc, dây nối là các thiết bị điện hỗ trợ.','Cầu chì, công tắc, dây nối là các thiết bị đo điện.','Thiết bị đo điện là ampe kế, vôn kế, joulemeter.'],
  ['Huyết áp kế dùng để đo huyết áp.','Huyết áp kế dùng để đo cường độ dòng điện.','Tên gọi cho biết công dụng: đo huyết áp.']];
const ATD=[
  ['Phải mắc nối tiếp với đèn LED một điện trở thích hợp để đèn không bị hỏng.','Đèn LED có thể mắc trực tiếp vào nguồn điện bất kì mà không cần điện trở.','Điện trở hạn chế dòng điện, bảo vệ đèn LED.'],
  ['Trước khi đo phải ước lượng giá trị cần đo để chọn thang đo hợp lí.','Khi đo luôn chọn thang đo nhỏ nhất, không cần ước lượng giá trị cần đo.','Giá trị đo vượt quá thang đo sẽ làm hỏng ampe kế, vôn kế.'],
  ['Khi dùng nguồn điện một chiều, chốt màu đỏ là cực dương, chốt màu đen là cực âm.','Khi dùng nguồn điện một chiều, chốt màu đỏ là cực âm, chốt màu đen là cực dương.','Theo quy ước màu của biến áp nguồn: đỏ là cực dương, đen là cực âm.'],
  ['Phải ngắt nguồn điện trước khi lắp hoặc thay đổi mạch điện.','Có thể lắp, tháo dây nối khi mạch điện đang có dòng điện chạy qua.','Ngắt nguồn trước khi lắp mạch để tránh bị điện giật, chập điện.'],
  ['Khi phát hiện dây điện bị hở, cần báo ngay cho giáo viên.','Khi phát hiện dây điện bị hở, có thể dùng tay ướt để che lại.','Tay ướt dẫn điện, chạm vào chỗ hở rất nguy hiểm.'],
  ['Cần đọc kĩ hướng dẫn trước khi sử dụng một thiết bị mới.','Nên bật thiết bị lên trước rồi mới đọc hướng dẫn sử dụng.','Dùng sai cách có thể làm hỏng thiết bị hoặc gây tai nạn.']];
LT(1,'tb','NB','thiết bị trong phòng thí nghiệm',TBD);
LT(1,'at','TH','cách sử dụng thiết bị điện an toàn trong phòng thí nghiệm',ATD);
LT(1,'od','TH','cách dùng dụng cụ và hoá chất trong phòng thí nghiệm',[
  ['Không dùng hoá chất đựng trong lọ không có nhãn hoặc nhãn bị mờ.','Có thể dùng hoá chất trong lọ mất nhãn nếu nó không có mùi.','Không biết chắc là chất gì thì không được dùng.'],
  ['Khi đun ống nghiệm, miệng ống phải nghiêng về phía không có người.','Khi đun ống nghiệm, miệng ống phải hướng về phía mình để dễ quan sát.','Chất lỏng sôi có thể bắn ra khỏi miệng ống nghiệm.'],
  ['Hoá chất dùng còn thừa không được đổ trở lại bình chứa.','Hoá chất dùng còn thừa nên đổ trở lại bình chứa để tiết kiệm.','Đổ lại có thể làm bẩn, hỏng cả bình hoá chất.'],
  ['Ống hút nhỏ giọt dùng để lấy chất lỏng với lượng nhỏ.','Ống hút nhỏ giọt dùng để lấy hoá chất rắn dạng hạt.','Hoá chất rắn dạng hạt, bột được lấy bằng thìa.'],
  ['Ống đong (bình chia độ) dùng để đo thể tích chất lỏng.','Ống đong (bình chia độ) dùng để đo khối lượng chất lỏng.','Khối lượng được đo bằng cân.'],
  ['Khi bị hoá chất dính vào người cần báo ngay cho giáo viên.','Khi bị hoá chất dính vào người chỉ cần lau khô, không cần báo cho giáo viên.','Giáo viên sẽ hướng dẫn cách xử lí đúng với từng loại hoá chất.']]);
HD(1,{
  dc:['NB','Đầu ra một chiều của biến áp nguồn được kí hiệu là','DC.',['AC.','LED.','pH.'],'DC là dòng điện một chiều, AC là dòng điện xoay chiều.'],
  led:['TH','Để đèn LED phát sáng và không bị hỏng, cần','nối cực dương của đèn với cực dương của nguồn và mắc nối tiếp đèn với một điện trở.',['nối cực dương của đèn với cực âm của nguồn và mắc nối tiếp đèn với một điện trở.','nối đèn trực tiếp vào hai cực của biến áp nguồn 24 V.','nối cả hai cực của đèn với cực dương của nguồn.'],'Đèn LED chỉ cho dòng điện đi theo một chiều; điện trở giúp dòng điện qua đèn không quá lớn.'],
  thang:['TH','Cường độ dòng điện cần đo vào khoảng 0,4 A. Ampe kế có các thang đo 0,2 A; 0,6 A; 3 A; 10 A. Nên chọn thang đo','0,6 A.',['0,2 A.','3 A.','10 A.'],'Thang đo phải lớn hơn giá trị cần đo và gần giá trị đó nhất để đo chính xác.'],
  reset:['NB','Nút Reset trên joulemeter dùng để','cài đặt lại thiết bị, đưa số hiển thị về 0.',['bật nguồn điện cho cả lớp.','tăng hiệu điện thế của nguồn điện.','đo nhiệt độ của nước.'],'Trước mỗi lần đo cần nhấn Reset để số chỉ bắt đầu từ 0.'],
  on:['TH','Khi đun hoá chất trong ống nghiệm, cần kẹp ống nghiệm ở vị trí nào?','Khoảng 1/3 ống nghiệm tính từ miệng ống.',['Sát đáy ống nghiệm.','Đúng giữa phần có hoá chất.','Bất kì vị trí nào, miễn là chắc tay.'],'Kẹp gần miệng ống để ngọn lửa không đốt vào kẹp và ống không bị rơi.'],
  chay:['TH','Khi có đám cháy nhỏ do chập điện trong phòng thí nghiệm, việc cần làm đầu tiên là','ngắt nguồn điện.',['dội nước vào chỗ cháy.','dùng tay gỡ dây điện.','tiếp tục làm xong thí nghiệm.'],'Phải ngắt điện trước; nước dẫn điện nên không dội nước khi chưa ngắt điện.'],
  do:['NB','Dụng cụ nào sau đây đo được năng lượng điện cung cấp cho dây đốt trong bình nhiệt lượng kế?','Joulemeter.',['Nhiệt kế.','Ampe kế.','Cân điện tử.'],'Joulemeter đo được dòng điện, điện áp, công suất, năng lượng điện.'],
  sua:['TH','Việc làm nào sau đây <b>không</b> an toàn khi sử dụng điện trong phòng thí nghiệm?','Cắm phích điện khi tay đang ướt.',['Kiểm tra lớp vỏ cách điện của dây trước khi dùng.','Ngắt nguồn điện khi làm thí nghiệm xong.','Chọn điện áp đầu ra phù hợp với thí nghiệm.'],'Nước làm tay dẫn điện tốt hơn, dễ bị điện giật.']
});
const TB1=[['Ampe kế','đo cường độ dòng điện'],['Vôn kế','đo hiệu điện thế'],['Joulemeter','đo năng lượng điện cung cấp cho mạch điện'],['Nhiệt kế','đo nhiệt độ'],['Ống đong','đo thể tích chất lỏng'],['Huyết áp kế','đo huyết áp'],['Cân điện tử','đo khối lượng']];
NX(1,{
  dung:['NB',r=>{const L=r.shuffle(TB1),x=L[0];return{q:`Thiết bị nào sau đây dùng để ${x[1]}?`,a:x[0]+'.',w:L.slice(1).map(y=>y[0]+'.'),s:`${x[0]} dùng để ${x[1]}.`}}],
  cd:['NB',r=>{const L=r.shuffle(TB1),x=L[0];return{q:`${x[0]} dùng để`,a:x[1]+'.',w:L.slice(1).map(y=>y[1]+'.'),s:`${x[0]} dùng để ${x[1]}.`}}],
  td:['TH',r=>{const u=r.pick(['mA','V']),L=u==='mA'?[50,100,250,500]:[3,6,15,30],i=r.int(1,3),x=u==='mA'?r.int(L[i-1]+5,L[i]-5):r.int(L[i-1]+1,L[i]-1);return{q:`Giá trị cần đo vào khoảng ${x} ${u}. ${u==='mA'?'Ampe kế':'Vôn kế'} có các thang đo ${L.map(y=>y+' '+u).join('; ')}. Nên chọn thang đo nào?`,a:`${L[i]} ${u}.`,w:L.filter((_,j)=>j!==i).map(y=>`${y} ${u}.`),s:`Chọn thang đo nhỏ nhất mà vẫn lớn hơn giá trị cần đo: ${L[i]} ${u}.`}}]
});
BT(1,{
  pin:['NB',r=>{const n=r.pick([2,3,4,6,8]);return{d:`Mắc ${n} pin 1,5 V nối tiếp nhau (cực dương của pin này nối với cực âm của pin kia) để làm bộ nguồn.`,h:'hiệu điện thế của bộ nguồn',a:1.5*n,u:'V',w:[n,1.5,3*n],s:`${n}·1,5 = ${so(1.5*n)} V.`}}],
  spin:['TH',r=>{const U=r.pick([3,4.5,6,9,12]);return{d:`Cần bộ nguồn ${so(U)} V cho thí nghiệm nhưng chỉ có các pin loại 1,5 V mắc nối tiếp.`,h:'số pin cần dùng',a:U/1.5,u:'pin',w:[U,U*1.5,U/1.5+1],s:`${so(U)}/1,5 = ${so(U/1.5)} pin.`}}]
});
DEM(1,'dem1','NB','thiết bị trong phòng thí nghiệm',TBD);
DEM(1,'dem2','TH','sử dụng thiết bị điện an toàn',ATD);
DB(1,{
  d1:['TH',r=>{const U=r.pick([3,6]);return{d:`Một nhóm học sinh lắp mạch điện gồm bộ nguồn ${U} V (dùng các pin 1,5 V mắc nối tiếp), công tắc, điện trở và đèn LED.`,i:[
    [`Bộ nguồn cần ${U/1.5} pin loại 1,5 V.`,`Bộ nguồn cần ${U} pin loại 1,5 V.`,`${U}/1,5 = ${U/1.5} pin.`],
    ['Điện trở mắc nối tiếp với đèn LED để đèn không bị hỏng.','Điện trở mắc nối tiếp với đèn LED để đèn sáng hơn.','Điện trở làm giảm dòng điện qua đèn, bảo vệ đèn.'],
    ['Nếu đảo ngược hai cực của đèn LED thì đèn không sáng.','Nếu đảo ngược hai cực của đèn LED thì đèn vẫn sáng như cũ.','Đèn LED chỉ sáng khi cực dương của đèn nối về phía cực dương của nguồn.'],
    ['Khi lắp mạch, công tắc nên để ở trạng thái mở.','Khi lắp mạch, công tắc nên để ở trạng thái đóng.','Để mở công tắc trong khi lắp để không có dòng điện chạy trong mạch.']]}}],
  d2:['VD',()=>({d:'Một học sinh dùng ampe kế có hai thang đo 0,6 A và 3 A để đo cường độ dòng điện qua bóng đèn, biết dòng điện vào khoảng 0,45 A.',i:[
    ['Nên chọn thang đo 0,6 A.','Nên chọn thang đo 3 A vì số chỉ sẽ chính xác hơn.','Thang 0,6 A lớn hơn giá trị cần đo và có độ chia nhỏ hơn.'],
    ['Nếu chưa ước lượng được giá trị cần đo thì nên bắt đầu từ thang đo lớn.','Nếu chưa ước lượng được giá trị cần đo thì nên bắt đầu từ thang đo nhỏ.','Bắt đầu từ thang lớn để kim không vượt quá giới hạn, tránh hỏng ampe kế.'],
    ['Dòng điện phải đi vào chốt dương và đi ra từ chốt âm của ampe kế.','Dòng điện phải đi vào chốt âm và đi ra từ chốt dương của ampe kế.','Mắc ngược chốt thì kim quay ngược, có thể hỏng ampe kế.'],
    ['Không được nối hai chốt của ampe kế trực tiếp vào hai cực của pin.','Có thể nối hai chốt của ampe kế trực tiếp vào hai cực của pin để kiểm tra pin.','Dòng điện khi đó rất lớn, làm hỏng ampe kế và pin.']]})]
});
TA(1,{
  t1:['TH',()=>({d:'Trong phòng thí nghiệm có pin 1,5 V, biến áp nguồn, ampe kế, vôn kế, joulemeter, công tắc, cầu chì, đèn LED.',p:[
    ['Kể tên các thiết bị cung cấp điện và các thiết bị đo điện.',[['Thiết bị cung cấp điện: pin, biến áp nguồn',.25],['Thiết bị đo điện: ampe kế, vôn kế, joulemeter',.25]]],
    ['Nêu hai lưu ý để dùng ampe kế, vôn kế không bị hỏng.',[['Ước lượng giá trị cần đo để chọn thang đo phù hợp',.25],['Mắc đúng chốt dương, chốt âm (hoặc: không mắc ampe kế trực tiếp vào hai cực của nguồn)',.25]]]]})]
});

/* ---------------- Bài 13. Khối lượng riêng ---------------- */
const CR=[['sắt',7800],['nhôm',2700],['chì',11300],['đồng',8900],['đá',2600],['gỗ tốt',800],['gạo',1200]],CL_=[['nước',1000],['xăng',700],['dầu hoả',800],['dầu ăn',800],['thuỷ ngân',13600]];
LT(13,'klr','NB','khối lượng riêng',[
  ['Khối lượng riêng của một chất cho biết khối lượng của một đơn vị thể tích chất đó.','Khối lượng riêng của một chất cho biết thể tích của một đơn vị khối lượng chất đó.','D = m/V là khối lượng tính cho một đơn vị thể tích.'],
  [`Đơn vị thường dùng của khối lượng riêng là ${KGM}.`,`Đơn vị thường dùng của khối lượng riêng là N/m${sup(3)}.`,'N/m³ là đơn vị của trọng lượng riêng.'],
  ['Các vật đặc làm từ cùng một chất có tỉ số giữa khối lượng và thể tích như nhau.','Trong các vật đặc làm từ cùng một chất, vật nào to hơn thì có khối lượng riêng lớn hơn.','Khối lượng riêng không phụ thuộc vào kích thước của vật.'],
  ['Các chất khác nhau thường có khối lượng riêng khác nhau.','Mọi chất rắn đều có khối lượng riêng bằng nhau.','Ví dụ sắt 7 800 kg/m³, nhôm 2 700 kg/m³.'],
  ['Nói “sắt nặng hơn nhôm” là so sánh khối lượng riêng của hai chất.','Nói “sắt nặng hơn nhôm” nghĩa là vật bằng sắt nào cũng có khối lượng lớn hơn vật bằng nhôm.','Một cái đinh sắt vẫn nhẹ hơn một cái thang nhôm.'],
  [`1 ${GCM} = 1 000 ${KGM}.`,`1 ${GCM} = 0,001 ${KGM}.`,'1 kg/m³ = 0,001 g/cm³ nên 1 g/cm³ = 1 000 kg/m³.']]);
LT(13,'tlr','TH','khối lượng riêng và trọng lượng riêng',[
  ['Trọng lượng của một mét khối một chất gọi là trọng lượng riêng của chất đó.','Khối lượng của một mét khối một chất gọi là trọng lượng riêng của chất đó.','Khối lượng của một mét khối là khối lượng riêng.'],
  [`Đơn vị của trọng lượng riêng là N/m${sup(3)}.`,`Đơn vị của trọng lượng riêng là ${KGM}.`,'d = P/V, P đo bằng N, V đo bằng m³.'],
  ['Trọng lượng riêng (N/m³) của một chất có số đo gấp khoảng 10 lần khối lượng riêng (kg/m³) của chất đó.','Trọng lượng riêng (N/m³) của một chất có số đo bằng khối lượng riêng (kg/m³) của chất đó.','P = 10m nên d = 10D.'],
  ['Biết khối lượng riêng của vật, có thể đoán được vật làm bằng chất gì.','Biết khối lượng của vật là đủ để đoán được vật làm bằng chất gì.','Phải đối chiếu khối lượng riêng với bảng khối lượng riêng của các chất.'],
  ['Hai vật đặc cùng thể tích, vật làm bằng chất có khối lượng riêng lớn hơn thì nặng hơn.','Hai vật đặc cùng thể tích thì luôn có khối lượng bằng nhau.','m = DV, cùng V thì m tỉ lệ thuận với D.'],
  ['Hai vật đặc cùng khối lượng, vật làm bằng chất có khối lượng riêng lớn hơn thì có thể tích nhỏ hơn.','Hai vật đặc cùng khối lượng, vật làm bằng chất có khối lượng riêng lớn hơn thì có thể tích lớn hơn.','V = m/D, cùng m thì V tỉ lệ nghịch với D.']]);
HD(13,{
  ct:['NB','Công thức tính khối lượng riêng của một chất theo khối lượng m và thể tích V là',`${D_} = ${fr(M_,Vt_)}.`,[`${D_} = ${fr(Vt_,M_)}.`,`${D_} = ${M_}${Vt_}.`,`${D_} = ${M_} + ${Vt_}.`],'Khối lượng riêng bằng khối lượng chia cho thể tích.'],
  dv:['NB','Đơn vị nào sau đây là đơn vị của khối lượng riêng?','g/mL.',[`N/m${sup(3)}.`,'kg.',`m${sup(3)}/kg.`],'Khối lượng riêng = khối lượng/thể tích: kg/m³, g/cm³, g/mL.'],
  y:['TH',`Khối lượng riêng của nhôm là 2 700 ${KGM}. Điều đó có nghĩa là`,`1 ${M3} nhôm có khối lượng 2 700 kg.`,[`1 kg nhôm có thể tích 2 700 ${M3}.`,'mọi vật bằng nhôm đều có khối lượng 2 700 kg.',`1 ${M3} nhôm có trọng lượng 2 700 N.`],'Khối lượng riêng cho biết khối lượng của 1 m³ chất đó.'],
  cat:['TH','Cắt một thanh sắt đặc thành hai phần không bằng nhau. So với phần nhỏ, phần lớn có','khối lượng lớn hơn nhưng khối lượng riêng như nhau.',['khối lượng và khối lượng riêng đều lớn hơn.','khối lượng như nhau nhưng khối lượng riêng lớn hơn.','khối lượng lớn hơn và khối lượng riêng nhỏ hơn.'],'Hai phần cùng làm từ sắt nên khối lượng riêng bằng nhau.'],
  nd:['TH','Khi đun nóng một lượng nước từ 20 °C đến 80 °C thì khối lượng riêng của nước giảm vì','khối lượng không đổi còn thể tích tăng.',['khối lượng giảm còn thể tích không đổi.','khối lượng và thể tích đều giảm.','khối lượng tăng còn thể tích không đổi.'],'Nước nở ra khi nóng lên: V tăng, m không đổi nên D = m/V giảm.'],
  noi:['TH','Đổ dầu ăn vào cốc nước, dầu ăn nổi lên trên vì','khối lượng riêng của dầu ăn nhỏ hơn khối lượng riêng của nước.',['khối lượng riêng của dầu ăn lớn hơn khối lượng riêng của nước.','dầu ăn có thể tích lớn hơn nước.','dầu ăn không có khối lượng.'],'Chất lỏng có khối lượng riêng nhỏ hơn nổi lên trên.'],
  tyso:['NB','Đo khối lượng của ba thỏi sắt đặc có thể tích V, 2V, 3V rồi tính tỉ số giữa khối lượng và thể tích của mỗi thỏi. Kết quả là ba tỉ số','bằng nhau.',['tăng dần theo thể tích.','giảm dần theo thể tích.','bằng 1; 2; 3.'],'Tỉ số m/V là khối lượng riêng của sắt, không phụ thuộc vào kích thước thỏi sắt.']
});
const KH=[[2.7,'nhôm'],[7.8,'sắt'],[11.3,'chì'],[8.9,'đồng'],[2.6,'đá']],KM=tich(KH,[5,10,20,30,40,50,100,200]).map(([[D,n],V])=>[D,V,D*V,n]).filter(x=>tk(x[2]));
const CLV=tich([['xăng',700],['dầu hoả',800],['nước',1000],['rượu',790],['dầu ăn',800]],[.5,1,1.5,2,3,5,10,20]).map(([[n,D],V])=>[n,D,V,D*V/1000]).filter(x=>tk(x[3]));
BT(13,{
  D:['NB',r=>{const [D,V,m]=r.pick(KM);return{d:`Một vật đặc có khối lượng ${so(m)} g và thể tích ${V} ${CM3}.`,h:'khối lượng riêng của chất làm vật',a:D,u:GCM,w:[V/m,D*10,D/2],s:`D = m/V = ${so(m)}/${V} = ${so(D)} g/cm³.`}}],
  m:['NB',r=>{const [D,V,m,n]=r.pick(KM);return{d:`Một thỏi ${n} đặc có thể tích ${V} ${CM3}. Khối lượng riêng của ${n} là ${so(D)} ${GCM}.`,h:`khối lượng của thỏi ${n}`,a:m,u:'g',w:[V/D,m/10,m*2],s:`m = DV = ${so(D)}·${V} = ${so(m)} g.`}}],
  V:['TH',r=>{const [D,V,m,n]=r.pick(KM);return{d:`Một khối ${n} đặc có khối lượng ${so(m)} g. Khối lượng riêng của ${n} là ${so(D)} ${GCM}.`,h:`thể tích của khối ${n}`,a:V,u:CM3,w:[D/m,V*2,V/2],s:`V = m/D = ${so(m)}/${so(D)} = ${V} cm³.`}}],
  lit:['TH',r=>{const [n,D,V,m]=r.pick(CLV);return{d:`Khối lượng riêng của ${n} là ${so(D)} ${KGM}. Cho 1 L = 0,001 ${M3}.`,h:`khối lượng của ${so(V)} L ${n}`,a:m,u:'kg',w:[m*10,m*2,m/10],s:`V = ${so(V/1000)} m³; m = DV = ${so(D)}·${so(V/1000)} = ${so(m)} kg.`}}],
  hop:['TH',r=>{const [a,b,c]=r.pick([[2,3,5],[2,4,5],[3,4,5],[2,5,10],[4,5,5],[2,5,6]]),[D,n]=r.pick([[7,'gang'],[2.7,'nhôm'],[7.8,'sắt'],[2.6,'đá'],[.8,'gỗ']].filter(x=>tk(x[0]*a*b*c)));const V=a*b*c;return{d:`Một khối ${n} đặc hình hộp chữ nhật có các cạnh ${a} cm, ${b} cm, ${c} cm và khối lượng ${so(D*V)} g.`,h:`khối lượng riêng của ${n}`,a:D,u:GCM,w:[D*V/(a+b+c),D*10,V/(D*V)],s:`V = ${a}·${b}·${c} = ${V} cm³; D = ${so(D*V)}/${V} = ${so(D)} g/cm³.`}}],
  doi:['NB',r=>{const D=r.pick([.7,.79,.8,1.2,2.6,2.7,7.8,8.9]);return{d:`Một chất có khối lượng riêng ${so(D)} ${GCM}.`,h:`khối lượng riêng của chất đó tính theo đơn vị ${KGM}`,a:D*1000,u:KGM,w:[D/1000,D*100,D*10],s:`1 g/cm³ = 1 000 kg/m³ nên D = ${so(D*1000)} kg/m³.`}}],
  P:['TH',r=>{const [n,D]=r.pick([['nước',1000],['xăng',700],['dầu hoả',800],['gỗ',800]]),V=r.pick([.01,.02,.05,.1,.2,.5]);return{d:`Khối lượng riêng của ${n} là ${so(D)} ${KGM}. Trọng lượng P = 10m.`,h:`trọng lượng của ${so(V)} ${M3} ${n}`,a:10*D*V,u:'N',w:[D*V,D*V/10,100*D*V>9999?5*D*V:100*D*V],s:`m = DV = ${so(D*V)} kg; P = 10m = ${so(10*D*V)} N.`}}],
  be:['VD',r=>{const [a,b,c]=r.pick(tich([2,3,4,5],[1,1.5,2],[.5,.8,1,1.2]).filter(([a,b,c])=>a>b&&tk(a*b*c)));return{d:`Một bể nước hình hộp chữ nhật dài ${a} m, rộng ${so(b)} m, mực nước trong bể cao ${so(c)} m. Khối lượng riêng của nước là 1 000 ${KGM}. Cho 1 tấn = 1 000 kg.`,h:'khối lượng nước trong bể',a:a*b*c,u:'tấn',w:[a+b+c,a*b*c*10,a*b/c],s:`V = ${a}·${so(b)}·${so(c)} = ${so(a*b*c)} m³; m = 1 000·${so(a*b*c)} = ${so(a*b*c*1000)} kg = ${so(a*b*c)} tấn.`}}],
  rong:['VDC',r=>{const [D,n]=r.pick([[2.7,'nhôm'],[7.8,'sắt'],[8.9,'đồng']]),[V,R]=r.pick(tich([50,100,150,200,300],[10,20,30,40,50,60]).filter(([V,R])=>R<V*.6&&tk((V-R)*D)));const m=(V-R)*D;return{d:`Một quả cầu bằng ${n} có thể tích ngoài ${V} ${CM3} và khối lượng ${so(m)} g, bên trong có một phần rỗng (bỏ qua khối lượng không khí). Khối lượng riêng của ${n} là ${so(D)} ${GCM}.`,h:'thể tích phần rỗng',a:R,u:CM3,w:[V-R,V-R/2,R/2],s:`Thể tích ${n}: ${so(m)}/${so(D)} = ${V-R} cm³; phần rỗng: ${V} − ${V-R} = ${R} cm³.`}}],
  hon:['VDC',r=>{const [D1,V1,D2,V2,n1,n2]=r.pick([[1,300,.8,200,'nước','rượu'],[1,200,.8,300,'nước','rượu'],[1,100,.8,300,'nước','rượu'],[1.2,100,1,300,'nước muối đặc','nước'],[1.2,200,1,200,'nước muối đặc','nước'],[1.2,300,1,100,'nước muối đặc','nước'],[1,150,.8,50,'nước','rượu']]),D=(D1*V1+D2*V2)/(V1+V2);return{d:`Trộn ${V1} mL ${n1} (khối lượng riêng ${so(D1)} g/mL) với ${V2} mL ${n2} (khối lượng riêng ${so(D2)} g/mL). Coi thể tích hỗn hợp bằng tổng thể tích hai chất.`,h:'khối lượng riêng của hỗn hợp',a:D,u:'g/mL',w:[D1+D2,gan((D1+D2)/2,D)?D1:(D1+D2)/2,(D1*V2+D2*V1)/(V1+V2)],s:`m = ${so(D1)}·${V1} + ${so(D2)}·${V2} = ${so(D1*V1+D2*V2)} g; V = ${V1+V2} mL; D = ${so(D)} g/mL.`}}]
});
NX(13,{
  chat:['TH',r=>{const L=r.shuffle(KH.slice(0,4)),[D,n]=L[0],V=r.pick([20,40,50,100]);return{q:`Một vật đặc có khối lượng ${so(D*V)} g và thể tích ${V} ${CM3}. Cho khối lượng riêng (${GCM}): nhôm 2,7; sắt 7,8; đồng 8,9; chì 11,3. Vật đó được làm bằng`,a:n+'.',w:L.slice(1).map(x=>x[1]+'.'),s:`D = ${so(D*V)}/${V} = ${so(D)} g/cm³, bằng khối lượng riêng của ${n}.`}}],
  ss:['TH',r=>{const L=r.shuffle(KH).slice(0,4),to=r.chance(.5),S=L.slice().sort((a,b)=>b[0]-a[0]),x=to?S[0]:S[3];return{q:`Bốn khối đặc có cùng thể tích, làm bằng ${L.map(y=>`${y[1]} (${so(y[0])} ${GCM})`).join(', ')}. Khối nào có khối lượng ${to?'lớn':'nhỏ'} nhất?`,a:`Khối ${x[1]}.`,w:L.filter(y=>y!==x).map(y=>`Khối ${y[1]}.`),s:`m = DV, cùng thể tích nên khối có khối lượng riêng ${to?'lớn':'nhỏ'} nhất thì khối lượng ${to?'lớn':'nhỏ'} nhất.`}}],
  ssV:['VD',r=>{const L=r.shuffle(KH).slice(0,4),S=L.slice().sort((a,b)=>b[0]-a[0]),to=r.chance(.5),x=to?S[3]:S[0];return{q:`Bốn vật đặc có cùng khối lượng, làm bằng ${L.map(y=>`${y[1]} (${so(y[0])} ${GCM})`).join(', ')}. Vật nào có thể tích ${to?'lớn':'nhỏ'} nhất?`,a:`Vật bằng ${x[1]}.`,w:L.filter(y=>y!==x).map(y=>`Vật bằng ${y[1]}.`),s:`V = m/D, cùng khối lượng nên vật có khối lượng riêng ${to?'nhỏ':'lớn'} nhất thì thể tích ${to?'lớn':'nhỏ'} nhất.`}}]
});
DB(13,{
  d1:['TH',r=>{const [a,b,c]=r.pick([[2,4,5],[2,5,10],[4,5,5],[5,5,4]]),[D,n]=r.pick(KH.slice(0,3)),V=a*b*c;return{d:`Một khối kim loại đặc hình hộp chữ nhật có các cạnh ${a} cm, ${b} cm, ${c} cm và khối lượng ${so(D*V)} g. Khối lượng riêng (${GCM}): nhôm 2,7; sắt 7,8; chì 11,3.`,i:[
    [`Thể tích của khối kim loại là ${V} ${CM3}.`,`Thể tích của khối kim loại là ${2*V} ${CM3}.`,`V = ${a}·${b}·${c} = ${V} cm³.`],
    [`Khối lượng riêng của kim loại là ${so(D)} ${GCM}.`,`Khối lượng riêng của kim loại là ${so(D*10)} ${GCM}.`,`D = ${so(D*V)}/${V} = ${so(D)} g/cm³.`],
    [`Kim loại đó là ${n}.`,`Kim loại đó là ${n==='sắt'?'nhôm':'sắt'}.`,'Đối chiếu với bảng khối lượng riêng.'],
    ['Cưa đôi khối kim loại thì mỗi nửa vẫn có khối lượng riêng như cũ.','Cưa đôi khối kim loại thì mỗi nửa có khối lượng riêng giảm một nửa.','Khối lượng và thể tích cùng giảm một nửa nên tỉ số m/V không đổi.']]}}],
  d2:['VD',r=>{const V=r.pick([2,5,10,20]),[n,D]=r.pick([['xăng',700],['dầu hoả',800]]);return{d:`Một can chứa đầy ${V} L ${n}. Khối lượng riêng của ${n} là ${D} ${KGM}, của nước là 1 000 ${KGM}. Bỏ qua khối lượng của can.`,i:[
    [`Thể tích ${n} trong can là ${so(V/1000)} ${M3}.`,`Thể tích ${n} trong can là ${so(V/100)} ${M3}.`,'1 L = 0,001 m³.'],
    [`Khối lượng ${n} trong can là ${so(D*V/1000)} kg.`,`Khối lượng ${n} trong can là ${V} kg.`,`m = ${D}·${so(V/1000)} = ${so(D*V/1000)} kg.`],
    [`Nếu can đó chứa đầy nước thì nặng hơn khi chứa đầy ${n}.`,`Nếu can đó chứa đầy nước thì nhẹ hơn khi chứa đầy ${n}.`,'Cùng thể tích, nước có khối lượng riêng lớn hơn nên nặng hơn.'],
    [`Trọng lượng ${n} trong can là ${so(D*V/100)} N.`,`Trọng lượng ${n} trong can là ${so(D*V/1000)} N.`,`P = 10m = ${so(D*V/100)} N.`]]}}],
  d3:['VD',r=>{const [D1,n1,D2,n2]=r.pick([[7.8,'sắt',2.7,'nhôm'],[8.9,'đồng',2.7,'nhôm'],[11.3,'chì',7.8,'sắt']]),V=r.pick([10,20,50,100]);return{d:`Hai quả cầu đặc có cùng thể tích ${V} ${CM3}, một quả bằng ${n1} (${so(D1)} ${GCM}), một quả bằng ${n2} (${so(D2)} ${GCM}).`,i:[
    [`Quả cầu ${n1} có khối lượng ${so(D1*V)} g.`,`Quả cầu ${n1} có khối lượng ${so(D1*V/10)} g.`,`m = ${so(D1)}·${V} = ${so(D1*V)} g.`],
    [`Quả cầu ${n1} nặng hơn quả cầu ${n2} là ${so((D1-D2)*V)} g.`,`Quả cầu ${n1} nặng hơn quả cầu ${n2} là ${so((D1+D2)*V)} g.`,`(${so(D1)} − ${so(D2)})·${V} = ${so((D1-D2)*V)} g.`],
    [`Khối lượng riêng của ${n1} là ${so(D1*1000)} ${KGM}.`,`Khối lượng riêng của ${n1} là ${so(D1*100)} ${KGM}.`,'1 g/cm³ = 1 000 kg/m³.'],
    [`Muốn có quả cầu ${n2} đặc nặng bằng quả cầu ${n1} thì thể tích của nó phải lớn hơn ${V} ${CM3}.`,`Muốn có quả cầu ${n2} đặc nặng bằng quả cầu ${n1} thì thể tích của nó phải nhỏ hơn ${V} ${CM3}.`,'V = m/D: khối lượng riêng nhỏ hơn thì cần thể tích lớn hơn.']]}}]
});
TA(13,{
  t1:['TH',r=>{const [a,b,c]=r.pick([[2,3,5],[2,4,5],[5,5,4],[2,5,10]]),D=r.pick([7,7.8,2.7,2.6]),V=a*b*c;return{d:`Một khối vật liệu đặc hình hộp chữ nhật có các cạnh ${a} cm, ${b} cm, ${c} cm và khối lượng ${so(D*V)} g.`,p:[
    ['Tính khối lượng riêng của vật liệu đó.',[[`V = ${a}·${b}·${c} = ${V} cm³`,.25],[`D = m/V = ${so(D*V)}/${V} = ${so(D)} g/cm³`,.25]]],
    [`Tính khối lượng của ${V*3} ${CM3} vật liệu đó.`,[['m = DV',.25],[`m = ${so(D)}·${V*3} = ${so(D*V*3)} g`,.25]]]]}}],
  t2:['VD',r=>{const [a,b,c]=r.pick([[3,2,1.5],[4,2,1.2],[2,1.5,1],[5,2,1]]),V=a*b*c;return{d:`Một bể nước hình hộp chữ nhật dài ${a} m, rộng ${so(b)} m, cao ${so(c)} m. Khối lượng riêng của nước là 1 000 ${KGM}, trọng lượng P = 10m.`,p:[
    ['Tính khối lượng nước khi bể chứa đầy nước.',[[`V = ${a}·${so(b)}·${so(c)} = ${so(V)} m³`,.25],[`m = 1 000·${so(V)} = ${so(1000*V)} kg`,.25]]],
    ['Tính trọng lượng của nước khi chỉ chứa nửa bể.',[[`Khối lượng nước nửa bể: ${so(500*V)} kg`,.25],[`P = 10·${so(500*V)} = ${so(5000*V)} N`,.25]]]]}}],
  t3:['VDC',r=>{const [D,n]=r.pick([[2.7,'nhôm'],[7.8,'sắt'],[8.9,'đồng']]),[V,R]=r.pick([[100,40],[200,50],[150,50],[200,100],[300,100]]),m=D*(V-R);return{d:`Một quả cầu bằng ${n} có thể tích ngoài ${V} ${CM3}, khối lượng ${so(m)} g. Khối lượng riêng của ${n} là ${so(D)} ${GCM}.`,p:[
    ['Bằng tính toán, chứng tỏ quả cầu rỗng bên trong.',[[`Nếu quả cầu đặc thì khối lượng là ${so(D)}·${V} = ${so(D*V)} g`,.25],[`${so(D*V)} g > ${so(m)} g nên quả cầu rỗng`,.25]]],
    ['Tính thể tích phần rỗng (bỏ qua khối lượng không khí bên trong).',[[`Thể tích ${n}: ${so(m)}/${so(D)} = ${V-R} cm³`,.25],[`Thể tích phần rỗng: ${V} − ${V-R} = ${R} cm³`,.25]]]]}}]
});

/* ---------------- Bài 14. Thực hành xác định khối lượng riêng ---------------- */
LT(14,'dc','NB','dụng cụ và phép đo khi xác định khối lượng riêng',[
  ['Khối lượng của vật được đo bằng cân điện tử.','Khối lượng của vật được đo bằng ống đong.','Ống đong dùng để đo thể tích chất lỏng.'],
  ['Các cạnh của khối gỗ hình hộp chữ nhật được đo bằng thước có độ chia nhỏ nhất tới milimét.','Các cạnh của khối gỗ hình hộp chữ nhật được đo bằng cân điện tử.','Cân dùng để đo khối lượng.'],
  ['Thể tích của khối hộp chữ nhật được tính theo công thức V = abc.','Thể tích của khối hộp chữ nhật được tính theo công thức V = a + b + c.','Thể tích hình hộp bằng tích ba cạnh.'],
  ['Thể tích của hòn sỏi được xác định nhờ mực nước dâng lên trong ống đong.','Thể tích của hòn sỏi được xác định bằng cách cân hòn sỏi.','Phần thể tích nước dâng lên bằng thể tích hòn sỏi chìm trong nước.'],
  ['Nên đo ít nhất ba lần rồi tính giá trị trung bình.','Chỉ cần đo một lần vì các lần đo luôn cho kết quả giống hệt nhau.','Lấy trung bình của nhiều lần đo để giảm sai số.'],
  ['Khối lượng riêng được tính bằng tỉ số giữa khối lượng trung bình và thể tích trung bình.','Khối lượng riêng được tính bằng tích của khối lượng trung bình và thể tích trung bình.','D = m/V.']]);
LT(14,'tn','TH','cách tiến hành thí nghiệm xác định khối lượng riêng',[
  ['Để tìm khối lượng nước, lấy khối lượng ống đong có nước trừ đi khối lượng ống đong.','Để tìm khối lượng nước, chỉ cần đọc khối lượng của ống đong có nước.','Số chỉ của cân gồm cả khối lượng ống đong.'],
  ['Cần cân hòn sỏi khi còn khô, trước khi thả vào nước.','Nên cân hòn sỏi ngay sau khi vớt từ nước ra, không cần lau.','Nước bám vào sỏi làm khối lượng đo được lớn hơn thực tế.'],
  ['Khi đọc thể tích, mắt nhìn ngang với mực chất lỏng.','Khi đọc thể tích, mắt nhìn từ trên xuống mực chất lỏng.','Nhìn không ngang mực chất lỏng sẽ gây sai số.'],
  ['Hòn sỏi phải chìm hoàn toàn trong nước khi đọc thể tích.','Chỉ cần nhúng một phần hòn sỏi vào nước khi đọc thể tích.','Nếu không chìm hẳn, thể tích đo được nhỏ hơn thể tích hòn sỏi.'],
  ['Phải thả hòn sỏi từ từ để nước không bắn ra ngoài.','Nên thả rơi mạnh hòn sỏi để nước dâng nhanh.','Nước bắn ra ngoài làm sai kết quả, có thể vỡ ống đong.'],
  ['Cách dùng ống đong chứa nước chỉ áp dụng cho vật không thấm nước.','Cách dùng ống đong chứa nước áp dụng tốt cho cả viên phấn, viên đường.','Phấn thấm nước, đường tan trong nước nên không đo được theo cách này.']]);
HD(14,{
  tn1:['NB','Để xác định khối lượng riêng của một khối gỗ hình hộp chữ nhật, cần các dụng cụ là','thước đo và cân.',['nhiệt kế và cân.','thước đo và nhiệt kế.','ampe kế và vôn kế.'],'Dùng thước để tính thể tích, dùng cân để đo khối lượng.'],
  tn2:['TH','Để xác định khối lượng riêng của một hòn sỏi, cần các dụng cụ là','cân, ống đong và nước.',['thước kẻ và nhiệt kế.','chỉ cần một cái cân.','chỉ cần một ống đong.'],'Cân đo khối lượng, ống đong chứa nước giúp đo thể tích vật có hình dạng bất kì.'],
  tn3:['TH','Trình tự hợp lí để xác định khối lượng riêng của một lượng nước là','cân ống đong rỗng; rót nước vào, đọc thể tích; cân ống đong có nước; tính D.',['rót nước vào, đọc thể tích; tính D; cân ống đong rỗng; cân ống đong có nước.','cân ống đong có nước; tính D; đọc thể tích; cân ống đong rỗng.','tính D; đọc thể tích; cân ống đong rỗng; cân ống đong có nước.'],'Phải có khối lượng nước và thể tích nước rồi mới tính được D.'],
  tn4:['VD','Khi đo khối lượng riêng của hòn sỏi, một bạn cân hòn sỏi lúc còn ướt. Kết quả khối lượng riêng tính được sẽ','lớn hơn giá trị đúng.',['nhỏ hơn giá trị đúng.','bằng giá trị đúng.','bằng 0.'],'Khối lượng đo được lớn hơn do có nước bám nên D = m/V lớn hơn.'],
  tn5:['VD','Khi đo thể tích hòn sỏi bằng ống đong, một ít nước bị bắn ra ngoài. Thể tích hòn sỏi đo được','nhỏ hơn thực tế nên khối lượng riêng tính được lớn hơn thực tế.',['lớn hơn thực tế nên khối lượng riêng tính được nhỏ hơn thực tế.','nhỏ hơn thực tế nên khối lượng riêng tính được nhỏ hơn thực tế.','đúng bằng thực tế.'],'Mực nước sau khi thả thấp hơn đúng ra nên V nhỏ hơn, D = m/V lớn hơn.'],
  ttk:['NB','Dụng cụ dùng để đo trực tiếp khối lượng riêng của chất lỏng là','tỉ trọng kế.',['nhiệt kế.','lực kế.','áp kế.'],'Thả tỉ trọng kế nổi trong chất lỏng rồi đọc số chỉ ở mặt chất lỏng.']
});
const SOI=tich([20,30,40,50,60],[10,15,20,25,30],[2.4,2.5,2.6,2.8]).map(([v,V,D])=>[v,V,D,D*V]).filter(x=>x[0]+x[1]<=95&&tk(x[3]));
BT(14,{
  tnV:['NB',r=>{const [v,V]=r.pick(tich([30,40,50,60],[10,16,20,24,30]).filter(([a,b])=>a+b<=96));return{d:`Mực nước trong ống đong trước và sau khi thả chìm một hòn sỏi được vẽ trong hình (độ chia nhỏ nhất 2 ${CM3}).${hinhOD(v,v+V,100,2)}`,h:'thể tích của hòn sỏi',a:V,u:CM3,w:[v+V,v,2*v+V],s:`V = ${v+V} − ${v} = ${V} cm³.`}}],
  tnsoi:['TH',r=>{const [v,V,D,m]=r.pick(SOI);return{d:`Một hòn sỏi có khối lượng ${so(m)} g. Thả chìm hòn sỏi vào ống đong đang chứa ${v} ${CM3} nước thì mực nước dâng lên đến vạch ${v+V} ${CM3}.`,h:'khối lượng riêng của hòn sỏi',a:D,u:GCM,w:[m/(v+V),m/v,V/m],tr:null,s:`V = ${v+V} − ${v} = ${V} cm³; D = ${so(m)}/${V} = ${so(D)} g/cm³.`}}],
  tnnuoc:['TH',r=>{const m1=r.pick([40,50,60,80,100,120]),V=r.pick([50,80,100,150,200]),[n,D]=r.pick([['nước',1],['rượu',.8],['nước muối',1.1],['dầu ăn',.8],['nước đường',1.2]]);return{d:`Ống đong rỗng có khối lượng ${m1} g. Rót vào ống ${V} mL ${n} thì khối lượng cả ống là ${so(m1+D*V)} g.`,h:`khối lượng riêng của ${n}`,a:D,u:'g/mL',w:[(m1+D*V)/V,m1/V,V/(m1+D*V)],s:`Khối lượng ${n}: ${so(m1+D*V)} − ${m1} = ${so(D*V)} g; D = ${so(D*V)}/${V} = ${so(D)} g/mL.`}}],
  tngo:['TH',r=>{const [a,b,c]=r.pick([[10,5,2],[10,5,4],[8,5,5],[10,10,2],[12,5,5],[20,5,2]]),D=r.pick([.5,.6,.7,.75,.8]),V=a*b*c;return{d:`Đo một khối gỗ hình hộp chữ nhật được các cạnh ${a} cm, ${b} cm, ${c} cm và khối lượng ${so(D*V)} g.`,h:'khối lượng riêng của gỗ',a:D,u:GCM,w:[1/D,D*V/(a+b+c),D/10],s:`V = ${V} cm³; D = ${so(D*V)}/${V} = ${so(D)} g/cm³.`}}],
  tntb:['VD',r=>{const V0=r.pick([20,25,40,50]),e=r.pick([.2,.3,.4]),L=r.shuffle([V0-e,V0,V0+e]);return{d:`Ba lần đo thể tích của cùng một vật cho kết quả: ${L.map(x=>so(x)).join('; ')} (${CM3}). Khối lượng trung bình của vật là ${so(V0*2.6)} g.`,h:`khối lượng riêng của vật (lấy theo giá trị trung bình của thể tích)`,a:2.6,u:GCM,w:[2.6/3,7.8,V0/(V0*2.6)],s:`V trung bình = ${so(V0)} cm³; D = ${so(V0*2.6)}/${so(V0)} = 2,6 g/cm³.`}}],
  tntran:['VDC',r=>{const [M,mn,D]=r.pick([[250,100,2.5],[300,120,2.5],[260,100,2.6],[390,150,2.6],[270,100,2.7],[540,200,2.7],[780,100,7.8],[390,50,7.8]]);return{d:`Một bình chứa đầy nước có khối lượng 800 g. Thả nhẹ một vật rắn không thấm nước, khối lượng ${M} g, chìm hẳn trong bình thì nước tràn ra ngoài và khối lượng cả bình (gồm vật và nước còn lại) là ${so(800+M-mn)} g. Khối lượng riêng của nước là 1 ${GCM}.`,h:'khối lượng riêng của vật',a:D,u:GCM,w:[M/(800-mn),mn/M,D+1],s:`Nước tràn ra: 800 + ${M} − ${so(800+M-mn)} = ${mn} g, thể tích ${mn} cm³ bằng thể tích vật; D = ${M}/${mn} = ${so(D)} g/cm³.`}}]
});
DEM(14,'tndem','TH','thí nghiệm xác định khối lượng riêng',[
  ['Khối lượng nước bằng khối lượng ống đong có nước trừ khối lượng ống đong rỗng.','Khối lượng nước bằng khối lượng ống đong có nước cộng khối lượng ống đong rỗng.','Phải trừ khối lượng ống đong.'],
  ['Thể tích hòn sỏi bằng hiệu thể tích nước sau và trước khi thả sỏi.','Thể tích hòn sỏi bằng tổng thể tích nước sau và trước khi thả sỏi.','Phần nước dâng lên bằng thể tích sỏi.'],
  ['Đo nhiều lần rồi lấy trung bình giúp giảm sai số.','Đo nhiều lần rồi lấy trung bình làm tăng sai số.','Giá trị trung bình gần giá trị thực hơn.'],
  ['Với khối hộp chữ nhật có thể tính thể tích từ ba cạnh.','Với khối hộp chữ nhật bắt buộc phải thả vào nước mới tìm được thể tích.','V = abc.'],
  ['Tỉ trọng kế đo được khối lượng riêng của chất lỏng.','Tỉ trọng kế đo được nhiệt độ của chất lỏng.','Nhiệt độ được đo bằng nhiệt kế.'],
  ['Khi đặt cân điện tử cần chọn mặt bàn phẳng, nằm ngang.','Có thể đặt cân điện tử trên mặt nghiêng mà không ảnh hưởng kết quả.','Cân đặt nghiêng cho số chỉ sai.']]);
DB(14,{
  tnd1:['TH',r=>{const [v,V,D,m]=r.pick(SOI.filter(x=>x[0]!==x[1]));return{d:`Một nhóm học sinh cân được hòn sỏi có khối lượng ${so(m)} g. Mực nước trong ống đong lúc đầu là ${v} ${CM3}, khi thả chìm hòn sỏi là ${v+V} ${CM3}.`,i:[
    [`Thể tích của hòn sỏi là ${V} ${CM3}.`,`Thể tích của hòn sỏi là ${v+V} ${CM3}.`,`${v+V} − ${v} = ${V} cm³.`],
    [`Khối lượng riêng của hòn sỏi là ${so(D)} ${GCM}.`,`Khối lượng riêng của hòn sỏi là ${so(D*10)} ${GCM}.`,`D = ${so(m)}/${V} = ${so(D)} g/cm³.`],
    ['Cần cân hòn sỏi trước khi thả vào nước hoặc sau khi đã lau khô.','Nên cân hòn sỏi khi còn ướt để kết quả chính xác hơn.','Nước bám vào sỏi làm tăng khối lượng đo được.'],
    ['Cách đo này không dùng được cho viên đường.','Cách đo này dùng được cho viên đường.','Đường tan trong nước.']]}}],
  tnd2:['VD',r=>{const m1=r.pick([50,60,80]),V=r.pick([50,100]),e=r.pick([1,2]);return{d:`Để đo khối lượng riêng của nước, một nhóm học sinh cân ống đong rỗng được ${m1} g; ống đong chứa ${V} mL nước được ${so(m1+V+e)} g. Giá trị đúng của khối lượng riêng của nước là 1 g/mL.`,i:[
    [`Khối lượng nước đo được là ${V+e} g.`,`Khối lượng nước đo được là ${m1+V+e} g.`,`${m1+V+e} − ${m1} = ${V+e} g.`],
    [`Khối lượng riêng của nước tính được là ${so((V+e)/V)} g/mL.`,`Khối lượng riêng của nước tính được là ${so(lam((m1+V+e)/V,2))} g/mL.`,`D = ${V+e}/${V} = ${so((V+e)/V)} g/mL.`],
    ['Kết quả lớn hơn giá trị đúng có thể do thành ngoài ống đong bị ướt khi cân.','Kết quả lớn hơn giá trị đúng có thể do một ít nước bị đổ ra trước khi cân lần hai.','Nước bám ngoài ống làm số chỉ của cân tăng; nước bị đổ thì khối lượng giảm.'],
    ['Nên đo thêm hai lần nữa rồi tính giá trị trung bình.','Kết quả lệch so với giá trị đúng nên phải sửa số liệu cho khớp.','Phải trung thực với số liệu, giảm sai số bằng cách đo nhiều lần.']]}}]
});
TA(14,{
  tnt1:['TH',()=>({d:'Cho các dụng cụ: cân điện tử, ống đong có chứa nước, sợi chỉ, một hòn sỏi bỏ lọt ống đong.',p:[
    ['Trình bày cách xác định thể tích của hòn sỏi.',[['Đọc thể tích nước V₁ trong ống đong; buộc chỉ, thả từ từ hòn sỏi cho chìm hẳn, đọc thể tích V₂',.25],['Thể tích hòn sỏi: V = V₂ − V₁',.25]]],
    ['Nêu các bước còn lại để tìm khối lượng riêng của hòn sỏi.',[['Cân khối lượng m của hòn sỏi khi khô; đo ít nhất 3 lần, lấy trung bình',.25],['Tính D = m/V',.25]]]]})],
  tnt2:['VD',r=>{const V=r.pick([20,25,40]),m=[V*2.6-1,V*2.6,V*2.6+1],vv=[V-.5,V,V+.5];return{d:`Kết quả ba lần đo của một hòn sỏi:${tableHTML(['Lần đo','m (g)',`V (${CM3})`],m.map((x,i)=>[i+1,so(x),so(vv[i])]))}`,p:[
    ['Tính khối lượng trung bình và thể tích trung bình của hòn sỏi.',[[`m trung bình = (${m.map(so).join(' + ')})/3 = ${so(V*2.6)} g`,.25],[`V trung bình = (${vv.map(so).join(' + ')})/3 = ${V} cm³`,.25]]],
    ['Tính khối lượng riêng của hòn sỏi và nêu một nguyên nhân làm kết quả các lần đo khác nhau.',[[`D = ${so(V*2.6)}/${V} = 2,6 g/cm³`,.25],['Nguyên nhân: đọc vạch chia chưa ngang mắt, sỏi chưa lau khô hẳn, sai số của dụng cụ…',.25]]]]}}],
  tnt3:['VDC',()=>({d:'Cho một cái cân, một cái cốc, nước (khối lượng riêng đã biết là 1 g/mL) và một lượng dầu ăn đủ dùng. Không có ống đong.',p:[
    ['Nêu cách xác định thể tích phần chứa của cốc.',[['Cân cốc rỗng được m₀, đổ đầy nước rồi cân được m₁',.25],['Khối lượng nước m₁ − m₀ (g) có số đo bằng thể tích cốc V (mL) vì D nước = 1 g/mL',.25]]],
    ['Nêu cách tìm khối lượng riêng của dầu ăn.',[['Đổ hết nước, lau khô cốc, đổ đầy dầu ăn rồi cân được m₂; khối lượng dầu là m₂ − m₀',.25],['D = (m₂ − m₀)/(m₁ − m₀) (g/mL)',.25]]]]})]
});
}
