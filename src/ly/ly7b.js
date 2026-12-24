/* ================================================================
   Vật lí 7 (phần Vật lí của Khoa học tự nhiên 7): Chương IV Âm thanh (Bài 12 – 14)
   Tốc độ truyền âm không có trong bài học của SGK nên luôn được cho sẵn trong đề.
   ================================================================ */
LY_G=7;
{
const v_=I('v'),s_=I('s'),t_=I('t');
/* ---------------- Bài 12. Sóng âm ---------------- */
LT(12,'da','NB','dao động và nguồn âm',[
  ['Dao động là chuyển động qua lại quanh một vị trí cân bằng.','Dao động là chuyển động thẳng theo một hướng.','Con lắc, dây đàn khi gảy chuyển động qua lại quanh vị trí cân bằng.'],
  ['Các vật phát ra âm đều dao động.','Vật đứng yên hoàn toàn cũng có thể phát ra âm.','Muốn phát ra âm thì vật (nguồn âm) phải dao động.'],
  ['Khi gõ trống, mặt trống dao động và phát ra âm.','Khi gõ trống, mặt trống phát ra âm mà không dao động.','Mặt trống là nguồn âm nên dao động.'],
  ['Khi thổi sáo, cột không khí trong ống sáo dao động.','Khi thổi sáo, chỉ các ngón tay dao động nên phát ra âm.','Nguồn âm của sáo là cột không khí trong ống.'],
  ['Khi nói, dây thanh trong cổ họng dao động.','Khi nói, dây thanh trong cổ họng đứng yên.','Đặt tay lên cổ khi nói sẽ cảm nhận được sự rung.'],
  ['Khi dây đàn ngừng dao động thì đàn ngừng phát ra âm.','Khi dây đàn ngừng dao động thì đàn vẫn tiếp tục phát ra âm.','Không còn dao động thì không còn nguồn âm.']]);
const TRU=[
  ['Sóng âm truyền được trong chất rắn, chất lỏng, chất khí.','Sóng âm chỉ truyền được trong chất khí.','Chất rắn, chất lỏng, chất khí đều truyền được âm.'],
  ['Sóng âm không truyền được trong chân không.','Sóng âm truyền trong chân không nhanh hơn trong không khí.','Chân không không có các hạt để truyền dao động.'],
  ['Trong không khí, sóng âm truyền đi nhờ sự dãn, nén của các lớp không khí.','Trong không khí, sóng âm truyền đi nhờ các lớp không khí bay thẳng từ nguồn âm đến tai.','Các lớp không khí chỉ dao động tại chỗ, truyền dao động cho lớp bên cạnh.'],
  ['Áp tai xuống bàn có thể nghe rõ tiếng gõ nhẹ ở đầu bàn bên kia.','Áp tai xuống bàn thì không nghe được tiếng gõ ở đầu bàn bên kia vì gỗ không truyền âm.','Gỗ là chất rắn, truyền âm tốt.'],
  ['Người ở trên bờ nói to, cá dưới nước có thể nghe thấy vì nước truyền được âm.','Cá dưới nước không thể nghe thấy âm trên bờ vì nước không truyền âm.','Âm truyền qua không khí rồi qua nước.'],
  ['Sóng âm là các dao động lan truyền từ nguồn âm ra môi trường.','Sóng âm là các hạt nhỏ bay ra từ nguồn âm.','Âm truyền đi dưới dạng sóng, là sự lan truyền dao động.']];
LT(12,'tr','TH','sự truyền sóng âm',TRU);
HD(12,{
  ng:['NB','Vật phát ra âm được gọi là','nguồn âm.',['biên độ.','sóng âm.','môi trường truyền âm.'],'Nguồn âm là vật phát ra âm, các nguồn âm đều dao động.'],
  ck:['NB','Sóng âm <b>không</b> truyền được trong môi trường nào sau đây?','Chân không.',['Không khí.','Nước.','Thép.'],'Sóng âm chỉ truyền được trong chất rắn, chất lỏng, chất khí.'],
  gi:['TH','Khi gảy đàn ghi ta, bộ phận nào dao động đầu tiên và phát ra âm?','Dây đàn.',['Cần đàn.','Khoá lên dây.','Tay người gảy.'],'Dây đàn dao động là nguồn âm.'],
  sao:['TH','Khi thổi sáo, vật dao động phát ra âm là','cột không khí trong ống sáo.',['các ngón tay bịt lỗ sáo.','lớp sơn trên thân sáo.','môi trường bên ngoài ống sáo.'],'Luồng hơi thổi làm cột không khí trong sáo dao động.'],
  vu:['TH','Các nhà du hành ở ngoài khoảng không vũ trụ không thể nói chuyện trực tiếp với nhau như trên mặt đất vì','trong chân không không có môi trường truyền âm.',['ở đó quá lạnh nên không nói được.','âm ở đó quá to.','ở đó không có ánh sáng.'],'Âm không truyền được trong chân không nên phải dùng bộ đàm.'],
  la:['TH','Loa phát ra âm được vì','màng loa dao động làm không khí trước loa dao động theo.',['màng loa nóng lên.','màng loa phát sáng.','không khí bay từ loa đến tai người.'],'Màng loa dao động tạo ra các lớp không khí dãn, nén truyền đi.'],
  dat:['VD','Ngày xưa, người ta áp tai xuống đất để nghe tiếng vó ngựa từ xa. Cách làm này dựa vào tính chất nào?','Đất truyền âm tốt hơn không khí.',['Đất không truyền được âm.','Đất làm âm to lên.','Đất tự phát ra âm.'],'Âm truyền trong chất rắn tốt hơn và nhanh hơn trong không khí.'],
  cg:['TH','Đặt một chuông đang kêu vào bình thuỷ tinh kín rồi hút dần không khí trong bình. Hiện tượng xảy ra là','tiếng chuông nhỏ dần rồi gần như không nghe thấy.',['tiếng chuông to dần lên.','tiếng chuông không thay đổi.','tiếng chuông cao dần lên.'],'Không khí càng ít thì âm truyền ra càng yếu, chân không không truyền âm.']
});
const NGA=[['Đàn ghi ta','Dây đàn'],['Trống','Mặt trống'],['Sáo','Cột không khí trong ống sáo'],['Loa','Màng loa'],['Âm thoa','Hai nhánh của âm thoa']];
const MOT=[['Không khí','khí'],['Nước biển','lỏng'],['Thanh thép','rắn'],['Tấm gỗ','rắn'],['Dầu ăn','lỏng'],['Khí oxygen','khí']];
NX(12,{
  bp:['NB',r=>{const L=r.shuffle(NGA),x=L[0];return{q:`${x[0]} phát ra âm khi bộ phận nào dao động?`,a:x[1]+'.',w:L.slice(1,4).map(y=>y[1]+'.'),s:`Nguồn âm của ${x[0].toLowerCase()} là ${x[1].charAt(0).toLowerCase()+x[1].slice(1)}.`}}],
  mt:['NB',r=>{const c=r.pick(['rắn','lỏng','khí']),x=r.pick(MOT.filter(y=>y[1]===c)),W=r.shuffle(MOT.filter(y=>y[1]!==c)).slice(0,3);return{q:`Trường hợp nào sau đây âm truyền trong chất ${c}?`,a:`Âm truyền trong ${x[0].toLowerCase()}.`,w:W.map(y=>`Âm truyền trong ${y[0].toLowerCase()}.`),s:`${x[0]} là chất ${c}.`}}]
});
const VK=[['không khí',340],['nước',1500],['thép',6000],['gỗ',3400]];
BT(12,{
  set:['TH',r=>{const t=r.pick([2,3,4,5,6,8,10]);return{d:`Một người nhìn thấy tia chớp, sau ${t} s mới nghe thấy tiếng sấm. Biết âm truyền trong không khí với tốc độ 340 m/s, thời gian ánh sáng truyền đến mắt rất nhỏ, bỏ qua.`,h:'khoảng cách từ chỗ có sấm sét đến người đó',a:340*t,u:'m',w:[170*t,340/t,340+t*10],s:`${s_} = ${v_}·${t_} = 340·${t} = ${so(340*t)} m.`}}],
  tg:['TH',r=>{const [m,v]=r.pick(VK),t=r.pick([.5,2,3,4]);return{d:`Tốc độ truyền âm trong ${m} là ${so(v)} m/s.`,h:`thời gian để âm truyền đi được ${so(v*t)} m trong ${m}`,a:t,u:'s',w:[1/t,t+1,2*t],s:`${t_} = ${s_}/${v_} = ${so(v*t)}/${so(v)} = ${so(t)} s.`}}],
  vt:['NB',r=>{const [m,v]=r.pick(VK),t=r.pick([2,3,4,5]);return{d:`Trong ${m}, âm truyền được ${so(v*t)} m trong ${t} s.`,h:`tốc độ truyền âm trong ${m}`,a:v,u:'m/s',w:[v*t,v/t,v*2],s:`${v_} = ${s_}/${t_} = ${so(v*t)}/${t} = ${so(v)} m/s.`}}],
  ray:['VDC',r=>{const k=r.pick([1,2,3]),s=1020*k,t1=s/340,t2=s/6000;return{d:`Gõ mạnh vào một đầu đường ray thép dài ${so(s)} m. Người đứng ở đầu kia áp tai vào đường ray nghe thấy tiếng gõ, sau đó lại nghe thấy tiếng gõ truyền qua không khí. Tốc độ truyền âm trong thép là 6 000 m/s, trong không khí là 340 m/s.`,h:'thời gian giữa hai lần nghe thấy tiếng gõ',a:t1-t2,u:'s',w:[t1,t2,t1+t2],s:`Qua không khí: ${so(s)}/340 = ${so(t1)} s; qua thép: ${so(s)}/6&nbsp;000 = ${so(t2)} s; chênh lệch ${so(t1)} − ${so(t2)} = ${so(t1-t2)} s.`}}],
  ss:['VD',r=>{const s=r.pick([3000,6000,1500,4500]);return{d:`Tốc độ truyền âm trong nước biển là 1 500 m/s. Một tàu phát ra âm, một thợ lặn ở cách tàu ${so(s)} m nghe được âm đó truyền qua nước.`,h:'thời gian âm truyền từ tàu đến thợ lặn',a:s/1500,u:'s',w:[s/340,s/3000,s/1500+1],s:`${t_} = ${so(s)}/1&nbsp;500 = ${so(s/1500)} s.`}}]
});
DEM(12,'dem1','TH','sự truyền sóng âm',TRU);
DEM(12,'dem2','NB','nguồn âm',[
  ['Mặt trống dao động khi được gõ.','Mặt trống đứng yên khi phát ra âm.','vật phát ra âm phải dao động.'],
  ['Vật phát ra âm gọi là nguồn âm.','Vật nghe được âm gọi là nguồn âm.','nguồn âm là vật phát ra âm.'],
  ['Dây đàn dao động thì phát ra âm.','Dây đàn đứng yên thì phát ra âm.','dây đàn phải dao động.'],
  ['Khi nói, dây thanh dao động.','Khi nói, chỉ có răng dao động.','âm phát ra do dây thanh dao động.'],
  ['Con lắc chuyển động qua lại quanh vị trí cân bằng là dao động.','Hòn đá rơi thẳng xuống đất là dao động.','rơi thẳng không phải chuyển động qua lại quanh một vị trí.']]);
DB(12,{
  d1:['TH',()=>({d:'Gảy một dây đàn ghi ta, ta nghe được âm phát ra. Sau đó dùng tay chạm nhẹ giữ dây đàn lại.',i:[
    ['Khi được gảy, dây đàn dao động quanh vị trí cân bằng.','Khi được gảy, dây đàn đứng yên.','Dây đàn là nguồn âm nên phải dao động.'],
    ['Khi tay giữ dây đàn lại, âm tắt.','Khi tay giữ dây đàn lại, âm to hơn.','Dây đàn ngừng dao động thì ngừng phát âm.'],
    ['Âm truyền từ dây đàn đến tai người nghe qua không khí.','Âm truyền từ dây đàn đến tai người nghe qua chân không.','Không khí là môi trường truyền âm.'],
    ['Các lớp không khí gần dây đàn bị nén, dãn khi dây đàn dao động.','Các lớp không khí gần dây đàn bay thẳng đến tai người nghe.','Không khí chỉ dao động tại chỗ và truyền dao động cho lớp bên cạnh.']]})],
  d2:['VD',r=>{const t=r.pick([3,4,5,6]);return{d:`Trong cơn dông, một bạn nhìn thấy tia chớp và ${t} s sau nghe thấy tiếng sấm. Biết tốc độ truyền âm trong không khí là 340 m/s, thời gian ánh sáng truyền đến mắt không đáng kể.`,i:[
    ['Tiếng sấm truyền đến tai bạn đó qua không khí.','Tiếng sấm truyền đến tai bạn đó qua chân không.','Âm không truyền được trong chân không.'],
    [`Chỗ có sấm sét cách bạn đó khoảng ${so(340*t)} m.`,`Chỗ có sấm sét cách bạn đó khoảng ${so(170*t)} m.`,`340·${t} = ${so(340*t)} m.`],
    ['Bạn đó thấy chớp trước khi nghe tiếng sấm vì ánh sáng truyền nhanh hơn âm.','Bạn đó thấy chớp trước khi nghe tiếng sấm vì chớp xảy ra trước tiếng sấm nhiều giây.','Chớp và sấm xảy ra gần như cùng lúc, ánh sáng truyền nhanh hơn âm rất nhiều.'],
    ['Nếu lần sau khoảng thời gian giữa chớp và sấm ngắn hơn thì sét ở gần hơn.','Nếu lần sau khoảng thời gian giữa chớp và sấm ngắn hơn thì sét ở xa hơn.','s = v·t: t nhỏ hơn thì s nhỏ hơn.']]}}],
  tn1:['VD',()=>({d:'Đặt một đồng hồ báo thức đang kêu trong bình thuỷ tinh kín, dùng bơm hút dần không khí trong bình ra, sau đó cho không khí vào lại.',i:[
    ['Khi hút không khí ra, tiếng chuông nghe được nhỏ dần.','Khi hút không khí ra, tiếng chuông nghe được to dần.','Càng ít không khí thì âm truyền ra ngoài càng kém.'],
    ['Khi cho không khí vào lại, ta lại nghe rõ tiếng chuông.','Khi cho không khí vào lại, ta vẫn không nghe thấy tiếng chuông.','Có không khí thì âm lại truyền được.'],
    ['Thí nghiệm chứng tỏ âm không truyền được trong chân không.','Thí nghiệm chứng tỏ âm truyền tốt nhất trong chân không.','Gần như không còn không khí thì gần như không nghe được âm.'],
    ['Trong lúc hút không khí, đồng hồ vẫn dao động và phát ra âm.','Trong lúc hút không khí, đồng hồ ngừng dao động.','Đồng hồ vẫn kêu, chỉ có môi trường truyền âm thay đổi.']]})]
});
TA(12,{
  t1:['TH',r=>{const [a,b]=r.pick([['trống','mặt trống'],['đàn ghi ta','dây đàn'],['loa','màng loa']]);return{d:`Một chiếc ${a} đang phát ra âm, người đứng gần nghe thấy.`,p:[
    [`Bộ phận nào của ${a} dao động phát ra âm? Nêu một cách kiểm tra bộ phận đó đang dao động.`,[[`Bộ phận dao động là ${b}`,.25],[`Rắc vụn giấy nhẹ lên (hoặc chạm nhẹ tay vào) ${b}, thấy vụn giấy nảy lên (hoặc thấy rung)`,.25]]],
    ['Mô tả sự truyền âm từ nguồn âm đến tai người nghe trong không khí.',[['Nguồn âm dao động làm lớp không khí bên cạnh bị nén, dãn (dao động theo)',.25],['Dao động đó truyền lần lượt cho các lớp không khí tiếp theo đến tai',.25]]]]}}],
  t2:['VD',r=>{const t=r.pick([3,4,5,6,7]);return{d:`Một bạn nhìn thấy tia chớp rồi sau ${t} s nghe thấy tiếng sấm. Tốc độ truyền âm trong không khí là 340 m/s; bỏ qua thời gian ánh sáng truyền đến mắt.`,p:[
    ['Tính khoảng cách từ chỗ có sấm sét đến bạn đó.',[['s = v·t',.25],[`s = 340·${t} = ${so(340*t)} m`,.25]]],
    ['Vì sao bạn đó nhìn thấy tia chớp trước khi nghe thấy tiếng sấm?',[['Chớp và sấm xảy ra gần như cùng lúc',.25],['Ánh sáng truyền trong không khí nhanh hơn âm rất nhiều',.25]]]]}}],
  t3:['VDC',()=>({d:'Hai nhà du hành ở ngoài khoảng không vũ trụ (chân không) muốn trao đổi với nhau.',p:[
    ['Vì sao họ không thể nói chuyện trực tiếp như khi ở trên mặt đất?',[['Sóng âm chỉ truyền được trong chất rắn, lỏng, khí',.25],['Trong chân không không có môi trường truyền âm nên không nghe được tiếng của nhau',.25]]],
    ['Nếu không có bộ đàm, hai người chạm mũ bảo hiểm vào nhau rồi nói thì có thể nghe được không? Vì sao?',[['Có thể nghe được',.25],['Âm truyền qua không khí trong mũ và qua vỏ mũ (chất rắn) sang mũ người kia',.25]]]]})]
});

/* ---------------- Bài 13. Độ to và độ cao của âm ---------------- */
const NOT=[['đô',523],['rê',587],['mi',629],['fa',698],['son',784],['la',880],['si',988]];
LT(13,'to','NB','độ to của âm',[
  ['Biên độ dao động là độ lệch lớn nhất của vật dao động so với vị trí cân bằng.','Biên độ dao động là số dao động vật thực hiện trong một giây.','Số dao động trong một giây là tần số.'],
  ['Biên độ dao động của nguồn âm càng lớn thì âm nghe được càng to.','Biên độ dao động của nguồn âm càng lớn thì âm nghe được càng cao.','Độ cao của âm phụ thuộc tần số.'],
  ['Gõ trống càng mạnh thì tiếng trống càng to.','Gõ trống càng mạnh thì tiếng trống càng nhỏ.','Gõ mạnh làm mặt trống dao động với biên độ lớn.'],
  ['Âm to có đường biểu diễn trên màn hình dao động kí với biên độ lớn.','Âm to có đường biểu diễn trên màn hình dao động kí là đường nằm ngang.','Biên độ càng lớn thì âm càng to.'],
  ['Khi vặn nhỏ âm lượng của loa, biên độ dao động của màng loa giảm.','Khi vặn nhỏ âm lượng của loa, biên độ dao động của màng loa tăng.','Âm nhỏ hơn ứng với biên độ nhỏ hơn.'],
  ['Gảy nhẹ dây đàn thì âm phát ra nhỏ.','Gảy nhẹ dây đàn thì âm phát ra to.','Gảy nhẹ thì biên độ dao động của dây nhỏ.']]);
LT(13,'cao','TH','tần số và độ cao của âm',[
  ['Tần số là số dao động vật thực hiện được trong một giây.','Tần số là thời gian vật thực hiện một dao động.','Tần số = số dao động/thời gian (s).'],
  ['Đơn vị của tần số là héc, kí hiệu Hz.','Đơn vị của tần số là giây, kí hiệu s.','1 Hz ứng với 1 dao động trong 1 giây.'],
  ['Âm càng cao (càng bổng) khi tần số càng lớn.','Âm càng cao (càng bổng) khi tần số càng nhỏ.','Tần số lớn thì âm cao, tần số nhỏ thì âm thấp.'],
  ['Âm thấp (âm trầm) có tần số nhỏ hơn âm cao (âm bổng).','Âm thấp (âm trầm) có tần số lớn hơn âm cao (âm bổng).','Âm trầm ứng với tần số nhỏ.'],
  ['Dây đàn càng căng thì âm phát ra càng cao.','Dây đàn càng căng thì âm phát ra càng thấp.','Dây căng dao động nhanh hơn, tần số lớn hơn.'],
  ['Tai người bình thường nghe được âm có tần số từ 20 Hz đến 20 000 Hz.','Tai người bình thường nghe được mọi âm có tần số bất kì.','Âm dưới 20 Hz và trên 20 000 Hz tai người không nghe được.']]);
HD(13,{
  hz:['NB','Đơn vị đo tần số là','héc (Hz).',['mét (m).','giây (s).','niutơn (N).'],'Tần số đo bằng số dao động trong 1 giây, đơn vị Hz.'],
  tph:['NB','Độ to của âm phụ thuộc vào','biên độ dao động của nguồn âm.',['tần số dao động của nguồn âm.','màu sắc của nguồn âm.','nhiệt độ của nguồn âm.'],'Biên độ càng lớn, âm càng to.'],
  cph:['NB','Độ cao của âm phụ thuộc vào','tần số dao động của nguồn âm.',['biên độ dao động của nguồn âm.','khối lượng của người nghe.','khoảng cách từ người nghe đến nguồn âm.'],'Tần số càng lớn, âm càng cao.'],
  tru:['TH','Muốn tiếng trống to hơn, người đánh trống cần','gõ mạnh hơn vào mặt trống.',['gõ nhẹ hơn vào mặt trống.','gõ vào thành trống.','gõ chậm hơn vào mặt trống.'],'Gõ mạnh thì biên độ dao động của mặt trống lớn.'],
  dan:['TH','Khi vặn cho dây đàn căng hơn rồi gảy, âm phát ra','cao hơn.',['thấp hơn.','không đổi.','to hơn vì tần số giảm.'],'Dây căng hơn thì tần số dao động lớn hơn.'],
  tai:['NB','Tai người bình thường có thể nghe được âm có tần số trong khoảng','từ 20 Hz đến 20 000 Hz.',['dưới 20 Hz.','trên 20 000 Hz.','từ 20 000 Hz đến 50 000 Hz.'],'Đây là khoảng tần số tai người nghe được.'],
  bk:['TH','Hai âm có cùng tần số nhưng biên độ khác nhau thì','cao như nhau nhưng to, nhỏ khác nhau.',['to như nhau nhưng cao, thấp khác nhau.','khác nhau cả về độ to và độ cao.','giống nhau cả về độ to và độ cao.'],'Cùng tần số thì cùng độ cao, biên độ khác nhau thì độ to khác nhau.'],
  muo:['VD','Khi bay, muỗi phát ra âm cao hơn ong đất. Kết luận nào đúng?','Cánh muỗi vỗ nhiều lần trong một giây hơn cánh ong đất.',['Cánh muỗi vỗ ít lần trong một giây hơn cánh ong đất.','Cánh muỗi vỗ với biên độ lớn hơn cánh ong đất.','Muỗi bay nhanh hơn ong đất.'],'Âm cao hơn ứng với tần số lớn hơn.']
});
const FT=tich([10,20,25,40,50,60,100,200,250],[2,3,4,5,8,10]).map(([f,t])=>({f,t,n:f*t}));
const DKH=r=>{const c=r.shuffle([[.9,3],[.45,3],[.9,6],[.45,6]]);return c};
NX(13,{
  to:['TH',r=>{const A=r.shuffle([.25,.45,.65,.9]),to=r.chance(.5),x=(to?Math.max:Math.min)(...A);return{q:`Hình vẽ là đường biểu diễn của bốn sóng âm trên màn hình dao động kí (cùng cách điều chỉnh máy). Âm nào ${to?'to':'nhỏ'} nhất?${hinhDK(A.map((a,i)=>[a,4,'Âm '+(i+1)]))}`,a:`Âm ${A.indexOf(x)+1}.`,w:A.map((_,i)=>`Âm ${i+1}.`).filter((_,i)=>A[i]!==x),s:`Âm ${A.indexOf(x)+1} có biên độ ${to?'lớn':'nhỏ'} nhất nên ${to?'to':'nhỏ'} nhất.`}}],
  cao:['TH',r=>{const F=r.shuffle([2,3,5,7]),to=r.chance(.5),x=(to?Math.max:Math.min)(...F);return{q:`Hình vẽ là đường biểu diễn của bốn sóng âm trên màn hình dao động kí (cùng cách điều chỉnh máy). Âm nào ${to?'cao':'thấp'} nhất?${hinhDK(F.map((k,i)=>[.7,k,'Âm '+(i+1)]))}`,a:`Âm ${F.indexOf(x)+1}.`,w:F.map((_,i)=>`Âm ${i+1}.`).filter((_,i)=>F[i]!==x),s:`Trong cùng một khoảng thời gian, âm ${F.indexOf(x)+1} thực hiện ${to?'nhiều':'ít'} dao động nhất nên tần số ${to?'lớn':'nhỏ'} nhất, âm ${to?'cao':'thấp'} nhất.`}}],
  hai:['VD',r=>{const A=DKH(r),a=A[0],b=A[1];const t=a[0]===b[0]?'to như nhau':a[0]>b[0]?'âm 1 to hơn':'âm 2 to hơn',c=a[1]===b[1]?'cao như nhau':a[1]>b[1]?'âm 1 cao hơn':'âm 2 cao hơn';const al=['to như nhau','âm 1 to hơn','âm 2 to hơn'].flatMap(x=>['cao như nhau','âm 1 cao hơn','âm 2 cao hơn'].map(y=>`${hoa1(x)}, ${y}.`)),d=`${hoa1(t)}, ${c}.`;return{q:`Hình vẽ là đường biểu diễn của hai sóng âm trên màn hình dao động kí (cùng cách điều chỉnh máy). So sánh độ to và độ cao của hai âm.${hinhDK([[a[0],a[1],'Âm 1'],[b[0],b[1],'Âm 2']])}`,a:d,w:r.shuffle(al.filter(x=>x!==d&&x!=='To như nhau, cao như nhau.')).slice(0,3),s:`Biên độ quyết định độ to: ${t}. Số dao động trong cùng một khoảng thời gian quyết định độ cao: ${c}.`}}],
  not:['NB',r=>{const L=r.shuffle(NOT).slice(0,4),to=r.chance(.5),S=L.slice().sort((a,b)=>a[1]-b[1]),x=to?S[3]:S[0];return{q:`Tần số của một số nốt nhạc: ${L.map(y=>`${y[0]} ${y[1]} Hz`).join('; ')}. Nốt nào ${to?'cao':'thấp'} nhất?`,a:`Nốt ${x[0]}.`,w:L.filter(y=>y!==x).map(y=>`Nốt ${y[0]}.`),s:`Nốt ${x[0]} có tần số ${to?'lớn':'nhỏ'} nhất (${x[1]} Hz) nên ${to?'cao':'thấp'} nhất.`}}],
  ngh:['TH',r=>{const a=r.pick([50,100,440,1000,5000,15000]),W=r.shuffle([5,10,15,25000,30000,40000]).slice(0,3);return{q:'Tai người bình thường nghe được âm có tần số nào sau đây?',a:`${so(a)} Hz.`,w:W.map(x=>`${so(x)} Hz.`),s:`Tai người nghe được âm có tần số từ 20 Hz đến 20&nbsp;000 Hz.`}}]
});
BT(13,{
  f:['NB',r=>{const {f,t,n}=r.pick(FT);return{d:`Một vật thực hiện được ${so(n)} dao động trong ${t} s.`,h:'tần số dao động của vật',a:f,u:'Hz',w:[n,t/n*1000,f/2],s:`Tần số = ${so(n)}/${t} = ${so(f)} Hz.`}}],
  n:['TH',r=>{const {f,t,n}=r.pick(FT.filter(x=>x.n<=9999));return{d:`Một vật dao động với tần số ${f} Hz.`,h:`số dao động vật thực hiện được trong ${t} s`,a:n,u:'dao động',w:[f/t,f,f+t],s:`Số dao động = ${f}·${t} = ${so(n)}.`}}],
  t:['TH',r=>{const {f,t,n}=r.pick(FT);return{d:`Một dây đàn dao động với tần số ${f} Hz.`,h:`thời gian để dây đàn thực hiện ${so(n)} dao động`,a:t,u:'s',w:[2*t,t/2,t+1],s:`${so(n)}/${f} = ${t} s.`}}],
  ph:['VD',r=>{const f=r.pick([2,5,10,15,20,25,30,40,50]),m=r.pick([1,2,.5]);return{d:`Một vật thực hiện được ${so(f*60*m)} dao động trong ${so(m)} phút.`,h:'tần số dao động của vật',a:f,u:'Hz',w:[f*60,f*m*60,f*6],s:`${so(m)} phút = ${so(60*m)} s; tần số = ${so(f*60*m)}/${so(60*m)} = ${f} Hz.`}}],
  ct:['VDC',r=>{const f=r.pick([200,300,400,500,600]),t=r.pick([2,3,5]);return{d:`Cánh muỗi vỗ ${so(f*t)} lần trong ${t} s, cánh ong vỗ ${so(f/2*t)} lần trong ${t} s.`,h:'hiệu tần số vỗ cánh của muỗi và ong',a:f/2,u:'Hz',w:[f,f/2*t,f*1.5],s:`Muỗi: ${so(f*t)}/${t} = ${f} Hz; ong: ${so(f/2*t)}/${t} = ${f/2} Hz; hiệu là ${f/2} Hz.`}}]
});
DEM(13,'dem','TH','độ to và độ cao của âm',[
  ['Biên độ dao động càng lớn thì âm càng to.','Biên độ dao động càng lớn thì âm càng cao.','độ cao phụ thuộc tần số.'],
  ['Tần số dao động càng lớn thì âm càng cao.','Tần số dao động càng lớn thì âm càng thấp.','tần số lớn ứng với âm cao.'],
  ['Đơn vị tần số là Hz.','Đơn vị tần số là m/s.','m/s là đơn vị tốc độ.'],
  ['Vật thực hiện 100 dao động trong 2 s có tần số 50 Hz.','Vật thực hiện 100 dao động trong 2 s có tần số 200 Hz.','100/2 = 50 Hz.'],
  ['Âm có tần số 440 Hz cao hơn âm có tần số 200 Hz.','Âm có tần số 200 Hz cao hơn âm có tần số 440 Hz.','tần số nhỏ hơn thì âm thấp hơn.'],
  ['Tai người không nghe được âm có tần số 30 000 Hz.','Tai người nghe rõ âm có tần số 30 000 Hz.','tai người chỉ nghe được âm từ 20 Hz đến 20 000 Hz.']]);
DB(13,{
  d1:['TH',r=>{const [f1,f2]=r.shuffle([[70,350],[100,250],[60,200],[150,440]][r.int(0,3)]),t=r.pick([2,4,5]),n=f1>f2;return{d:`Trong ${t} s, vật A thực hiện được ${so(f1*t)} dao động, vật B thực hiện được ${so(f2*t)} dao động.`,i:[
    [`Tần số dao động của vật A là ${f1} Hz.`,`Tần số dao động của vật A là ${so(f1*t)} Hz.`,`${so(f1*t)}/${t} = ${f1} Hz.`],
    [`Vật ${n?'A':'B'} phát ra âm cao hơn.`,`Vật ${n?'B':'A'} phát ra âm cao hơn.`,`Tần số của A là ${f1} Hz, của B là ${f2} Hz.`],
    ['Tai người bình thường nghe được âm do cả hai vật phát ra.','Tai người bình thường không nghe được âm do cả hai vật phát ra.','Hai tần số đều nằm trong khoảng từ 20 Hz đến 20 000 Hz.'],
    ['Từ các số liệu trên chưa kết luận được âm nào to hơn.','Từ các số liệu trên kết luận được vật có tần số lớn phát ra âm to hơn.','Độ to phụ thuộc biên độ, đề không cho biên độ.']]}}],
  d2:['VD',r=>{const A=DKH(r),a=A[0],b=A.find(x=>x[0]!==a[0]&&x[1]!==a[1]);return{d:`Hình vẽ là đường biểu diễn của hai sóng âm trên màn hình dao động kí (cùng cách điều chỉnh máy).${hinhDK([[a[0],a[1],'Âm 1'],[b[0],b[1],'Âm 2']])}`,i:[
    [`Âm ${a[0]>b[0]?1:2} có biên độ lớn hơn.`,`Âm ${a[0]>b[0]?2:1} có biên độ lớn hơn.`,'So sánh độ lệch lớn nhất của hai đường biểu diễn so với đường nằm ngang ở giữa.'],
    [`Âm ${a[1]>b[1]?1:2} có tần số lớn hơn.`,`Âm ${a[1]>b[1]?2:1} có tần số lớn hơn.`,'Âm có nhiều dao động hơn trong cùng khoảng thời gian thì tần số lớn hơn.'],
    [`Âm ${a[0]>b[0]?1:2} nghe to hơn.`,`Âm ${a[0]>b[0]?2:1} nghe to hơn.`,'Biên độ lớn hơn thì âm to hơn.'],
    [`Tần số âm ${a[1]>b[1]?1:2} gấp 2 lần tần số âm ${a[1]>b[1]?2:1}.`,`Tần số âm ${a[1]>b[1]?1:2} gấp 3 lần tần số âm ${a[1]>b[1]?2:1}.`,'Trên màn hình đếm được 6 dao động và 3 dao động.']]}}]
});
TA(13,{
  t1:['TH',r=>{const [f1,f2]=r.pick([[70,350],[100,250],[250,60],[150,440]]),t=r.pick([2,4,5]);return{d:`Trong ${t} s, vật thứ nhất thực hiện được ${so(f1*t)} dao động, vật thứ hai thực hiện được ${so(f2*t)} dao động.`,p:[
    ['Tính tần số dao động của mỗi vật.',[[`Vật thứ nhất: ${so(f1*t)}/${t} = ${f1} Hz`,.25],[`Vật thứ hai: ${so(f2*t)}/${t} = ${f2} Hz`,.25]]],
    ['Vật nào phát ra âm thấp hơn? Vì sao?',[[`Vật thứ ${f1<f2?'nhất':'hai'} phát ra âm thấp hơn`,.25],['Vì có tần số dao động nhỏ hơn',.25]]]]}}],
  t2:['VD',()=>({d:'Một bạn chơi đàn ghi ta.',p:[
    ['Muốn âm phát ra to hơn thì bạn đó làm thế nào? Giải thích.',[['Gảy dây đàn mạnh hơn',.25],['Dây đàn dao động với biên độ lớn hơn nên âm to hơn',.25]]],
    ['Muốn âm phát ra cao hơn (cùng một dây) thì bạn đó làm thế nào? Giải thích.',[['Vặn cho dây căng hơn hoặc bấm phím để phần dây dao động ngắn lại',.25],['Dây dao động với tần số lớn hơn nên âm cao hơn',.25]]]]})],
  t3:['VDC',()=>({d:'Đổ nước vào các chai thuỷ tinh giống nhau với lượng nước khác nhau rồi thổi vào miệng chai, ta nghe được các âm khác nhau.',p:[
    ['Vật nào dao động phát ra âm? Vì sao âm phát ra từ các chai cao, thấp khác nhau?',[['Cột không khí trong chai dao động phát ra âm',.25],['Các cột không khí dài, ngắn khác nhau nên dao động với tần số khác nhau',.25]]],
    ['Thổi mạnh hơn vào cùng một chai thì âm thay đổi thế nào? Vì sao?',[['Âm to hơn',.25],['Thổi mạnh làm biên độ dao động của cột không khí lớn hơn',.25]]]]})]
});

/* ---------------- Bài 14. Phản xạ âm, chống ô nhiễm tiếng ồn ---------------- */
LT(14,'px','NB','sự phản xạ âm',[
  ['Âm dội lại khi gặp vật chắn gọi là âm phản xạ.','Âm phát ra trực tiếp từ nguồn âm gọi là âm phản xạ.','Âm phản xạ là âm bị dội lại từ vật chắn.'],
  ['Vật cứng, bề mặt nhẵn phản xạ âm tốt.','Vật mềm, xốp, bề mặt gồ ghề phản xạ âm tốt.','Vật mềm, xốp phản xạ âm kém, hấp thụ âm tốt.'],
  ['Vật mềm, xốp, bề mặt sần sùi phản xạ âm kém.','Vật cứng, bề mặt nhẵn phản xạ âm kém.','Vật cứng, nhẵn phản xạ âm tốt.'],
  ['Mặt gương, mặt đá hoa phản xạ âm tốt.','Rèm vải, miếng xốp phản xạ âm tốt.','Rèm vải, xốp phản xạ âm kém.'],
  ['Nghe được tiếng vang khi âm phản xạ đến tai chậm hơn âm phát ra trực tiếp hơn 1/15 giây.','Nghe được tiếng vang khi âm phản xạ và âm trực tiếp đến tai cùng một lúc.','Hai âm đến cùng lúc thì tai không phân biệt được.'],
  ['Có thể dùng sự phản xạ của siêu âm để đo độ sâu của biển.','Không thể dùng sóng âm để đo độ sâu của biển vì nước không truyền âm.','Siêu âm truyền trong nước, gặp đáy biển thì phản xạ lại.']]);
LT(14,'on','NB','ô nhiễm tiếng ồn và cách chống ô nhiễm tiếng ồn',[
  ['Tiếng ồn to, kéo dài gây ảnh hưởng xấu đến sức khoẻ là ô nhiễm tiếng ồn.','Mọi âm thanh nghe được đều là ô nhiễm tiếng ồn.','Chỉ tiếng ồn to, kéo dài, có hại cho sức khoẻ và hoạt động bình thường mới gây ô nhiễm.'],
  ['Trồng cây xanh dọc đường giúp giảm tiếng ồn truyền vào nhà.','Chặt hết cây xanh dọc đường giúp giảm tiếng ồn truyền vào nhà.','Lá cây làm phân tán âm trên đường truyền.'],
  ['Treo rèm dày, dùng cửa kính nhiều lớp giúp ngăn bớt tiếng ồn.','Mở toang cửa sổ giúp ngăn bớt tiếng ồn.','Cần ngăn không cho âm truyền đến tai.'],
  ['Cấm bóp còi gần bệnh viện, trường học là hạn chế nguồn gây tiếng ồn.','Cấm bóp còi gần bệnh viện, trường học làm tăng tiếng ồn.','Giảm số lần bóp còi tức là giảm nguồn âm.'],
  ['Người làm việc cạnh máy khoan cần đeo dụng cụ bảo vệ tai.','Người làm việc cạnh máy khoan không cần bảo vệ tai.','Tiếng ồn to, kéo dài làm hại tai.'],
  ['Sống lâu trong môi trường ồn có thể gây mất ngủ, giảm thính lực.','Sống lâu trong môi trường ồn làm tai thính hơn.','Tiếng ồn có hại cho sức khoẻ.']]);
HD(14,{
  to:['NB','Vật nào sau đây phản xạ âm tốt?','Mặt đá hoa.',['Miếng xốp.','Áo len.','Tấm thảm nhung.'],'Vật cứng, nhẵn phản xạ âm tốt.'],
  ke:['NB','Vật nào sau đây phản xạ âm kém?','Rèm nhung.',['Tường gạch.','Mặt gương.','Tấm kim loại.'],'Vật mềm, xốp, sần sùi phản xạ âm kém.'],
  ch:['TH','Tường của phòng thu âm, phòng hoà nhạc thường được làm sần sùi hoặc phủ dạ, treo rèm nhung để','làm giảm âm phản xạ.',['làm tăng âm phản xạ.','làm cho phòng sáng hơn.','cho âm truyền ra ngoài dễ hơn.'],'Bề mặt sần sùi, mềm phản xạ âm kém nên giảm tiếng vang.'],
  vg:['TH','Nói to trong phòng lớn trống trải ta nghe được tiếng vang, còn trong phòng nhỏ thì không, vì trong phòng nhỏ','âm phản xạ đến tai gần như cùng lúc với âm trực tiếp.',['không có âm phản xạ.','âm không truyền được.','tường phòng nhỏ mềm hơn.'],'Âm phản xạ phải đến chậm hơn 1/15 giây thì tai mới nghe thấy tiếng vang.'],
  doi:['TH','Dơi bay trong đêm tối vẫn tránh được vật cản là nhờ','phát ra siêu âm và thu lại âm phản xạ.',['nhìn rất rõ trong đêm tối.','phát ra ánh sáng.','ngửi thấy mùi của vật cản.'],'Siêu âm gặp vật cản thì phản xạ lại, dơi nhận biết được vị trí vật cản.'],
  on:['TH','Trường hợp nào sau đây là ô nhiễm tiếng ồn?','Tiếng máy cưa, máy khoan kéo dài cả ngày gần khu dân cư.',['Tiếng chim hót buổi sáng.','Tiếng cô giáo giảng bài trong lớp học.','Tiếng trống báo hết giờ học.'],'Tiếng ồn to, kéo dài ảnh hưởng xấu đến sức khoẻ.'],
  bp:['TH','Biện pháp nào sau đây tác động vào nguồn âm để giảm tiếng ồn?','Lắp ống xả giảm thanh cho xe máy.',['Trồng cây xanh ven đường.','Lắp cửa kính hai lớp.','Đeo nút tai chống ồn.'],'Ba biện pháp còn lại tác động vào đường truyền hoặc ngăn âm đến tai.'],
  sa:['NB','Âm có tần số lớn hơn 20 000 Hz gọi là','siêu âm.',['hạ âm.','âm thanh nghe được.','tiếng vang.'],'Siêu âm có tần số lớn hơn 20 000 Hz, tai người không nghe được.']
});
const PXV=[['Mặt gương',1],['Tường gạch',1],['Tấm kim loại',1],['Mặt đá hoa',1],['Miếng xốp',0],['Rèm nhung',0],['Áo len',0],['Tấm thảm',0],['Ghế đệm mút',0]];
const BP=[['Cấm bóp còi gần bệnh viện','hạn chế nguồn gây tiếng ồn'],['Bảo dưỡng để máy chạy êm hơn','hạn chế nguồn gây tiếng ồn'],['Trồng nhiều cây xanh dọc đường','phân tán tiếng ồn trên đường truyền'],['Xây tường chắn ven đường cao tốc','phân tán tiếng ồn trên đường truyền'],['Đeo nút tai khi làm việc cạnh máy khoan','ngăn cản tiếng ồn truyền đến tai'],['Lắp cửa kính hai lớp cho phòng ngủ','ngăn cản tiếng ồn truyền đến tai']];
NX(14,{
  pl:['NB',r=>{const to=r.int(0,1),a=r.pick(PXV.filter(x=>x[1]===to)),W=r.shuffle(PXV.filter(x=>x[1]!==to)).slice(0,3);return{q:`Vật nào sau đây phản xạ âm ${to?'tốt':'kém'} nhất?`,a:a[0]+'.',w:W.map(x=>x[0]+'.'),s:`${a[0]} ${to?'cứng, nhẵn nên phản xạ âm tốt':'mềm, xốp hoặc sần sùi nên phản xạ âm kém'}.`}}],
  bpn:['TH',r=>{const x=r.pick(BP);return{q:`“${x[0]}” là cách giảm tiếng ồn bằng biện pháp nào?`,a:hoa1(x[1])+'.',w:[...new Set(BP.map(y=>y[1]))].filter(y=>y!==x[1]).map(y=>hoa1(y)+'.').concat('Làm tăng âm phản xạ.'),s:`${x[0]} giúp ${x[1]}.`}}]
});
BT(14,{
  bien:['TH',r=>{const t=r.pick([.4,.6,.8,1,1.2,1.4,1.6,2,3,4]);return{d:`Một tàu thăm dò phát siêu âm thẳng đứng xuống đáy biển, sau ${so(t)} s thì thu được âm phản xạ. Tốc độ truyền âm trong nước biển là 1 500 m/s.`,h:'độ sâu của biển tại đó',a:1500*t/2,u:'m',w:[1500*t,750/t,3000*t],s:`Quãng đường âm đi và về: 1&nbsp;500·${so(t)} = ${so(1500*t)} m; độ sâu: ${so(1500*t)}/2 = ${so(750*t)} m.`}}],
  vach:['TH',r=>{const t=r.pick([.5,1,1.5,2,3,4]);return{d:`Một người đứng trước vách núi hét to, sau ${so(t)} s thì nghe thấy tiếng vang. Tốc độ truyền âm trong không khí là 340 m/s.`,h:'khoảng cách từ người đó đến vách núi',a:170*t,u:'m',w:[340*t,170/t===170*t?85*t:170/t,680*t],s:`Âm đi và về: 340·${so(t)} = ${so(340*t)} m; khoảng cách: ${so(340*t)}/2 = ${so(170*t)} m.`}}],
  tgb:['VD',r=>{const h=r.pick([300,450,600,750,900,1500,2250,3000]);return{d:`Biển ở một nơi sâu ${so(h)} m. Tốc độ truyền âm trong nước biển là 1 500 m/s.`,h:'thời gian từ lúc tàu trên mặt biển phát siêu âm xuống đáy đến lúc thu được âm phản xạ',a:2*h/1500,u:'s',w:[h/1500,4*h/1500,h/3000],s:`${t_} = 2·${so(h)}/1&nbsp;500 = ${so(2*h/1500)} s.`}}],
  cach:['VDC',r=>{const x=r.pick([330,336,339,345]),v=x;return{d:`Tai người nghe được tiếng vang khi âm phản xạ đến tai chậm hơn âm trực tiếp ít nhất 1/15 s. Tốc độ truyền âm trong không khí là ${v} m/s.`,h:'khoảng cách ngắn nhất từ người nói đến tường để nghe được tiếng vang của tiếng mình',a:v/30,u:'m',w:[v/15,v/10,v/60],s:`Âm đi và về ${v}·1/15 = ${so(v/15)} m; khoảng cách ngắn nhất: ${so(v/15)}/2 = ${so(v/30)} m.`}}],
  ca:['VD',r=>{const t=r.pick([.02,.04,.06,.08,.1,.12]);return{d:`Máy dò cá trên thuyền phát siêu âm xuống nước, sau ${so(t)} s thì thu được âm phản xạ từ đàn cá ở ngay dưới thuyền. Tốc độ truyền âm trong nước là 1 500 m/s.`,h:'khoảng cách từ thuyền đến đàn cá',a:750*t,u:'m',w:[1500*t,3000*t,375*t],s:`${s_} = 1&nbsp;500·${so(t)}/2 = ${so(750*t)} m.`}}],
  ph:['TH',r=>{const d=r.pick([17,34,51,68,85]);return{d:`Một người đứng cách bức tường ${d} m và vỗ tay. Tốc độ truyền âm trong không khí là 340 m/s.`,h:'thời gian từ lúc vỗ tay đến lúc nghe được âm phản xạ',a:2*d/340,u:'s',w:[d/340,4*d/340,340/d/10],s:`${t_} = 2·${d}/340 = ${so(2*d/340)} s.`}}]
});
DEM(14,'dem1','TH','sự phản xạ âm',[
  ['Mặt tường nhẵn phản xạ âm tốt.','Tấm xốp phản xạ âm tốt.','vật xốp phản xạ âm kém.'],
  ['Rèm nhung giúp giảm âm phản xạ.','Rèm nhung giúp tăng âm phản xạ.','rèm nhung mềm nên phản xạ âm kém.'],
  ['Khi đo độ sâu của biển bằng siêu âm, âm đi quãng đường gấp đôi độ sâu.','Khi đo độ sâu của biển bằng siêu âm, âm chỉ đi quãng đường bằng độ sâu.','âm đi xuống đáy rồi trở lại.'],
  ['Âm gặp vật chắn bị dội lại gọi là âm phản xạ.','Âm truyền thẳng từ nguồn đến tai gọi là âm phản xạ.','đó là âm trực tiếp.'],
  ['Dơi dùng siêu âm phản xạ để tránh vật cản.','Dơi dùng ánh sáng do mình phát ra để tránh vật cản.','dơi phát ra siêu âm chứ không phát sáng.']]);
DEM(14,'dem2','TH','các biện pháp chống ô nhiễm tiếng ồn',[
  ['Trồng cây xanh ven đường giúp giảm tiếng ồn.','Phát loa công suất lớn giúp giảm tiếng ồn.','loa công suất lớn làm tiếng ồn tăng thêm.'],
  ['Lắp cửa kính hai lớp giúp giảm tiếng ồn vào nhà.','Tháo bỏ cửa kính giúp giảm tiếng ồn vào nhà.','không có cửa thì tiếng ồn truyền vào nhiều hơn.'],
  ['Đeo nút tai giúp bảo vệ tai ở nơi ồn ào.','Bật nhạc thật to qua tai nghe giúp bảo vệ tai ở nơi ồn ào.','nghe nhạc quá to cũng làm hại tai.'],
  ['Cấm bóp còi gần bệnh viện làm giảm nguồn gây ồn.','Khuyến khích bóp còi gần bệnh viện làm giảm nguồn gây ồn.','bóp còi nhiều làm tăng tiếng ồn.'],
  ['Dùng vật liệu xốp ốp tường giúp hấp thụ tiếng ồn.','Ốp tường bằng đá nhẵn giúp hấp thụ tiếng ồn tốt hơn vật liệu xốp.','đá nhẵn phản xạ âm tốt, hấp thụ âm kém.']]);
DB(14,{
  d1:['VD',r=>{const t=r.pick([.6,.8,1.2,1.4,2]);return{d:`Để đo độ sâu của biển, một tàu phát siêu âm thẳng đứng xuống nước và ${so(t)} s sau thu được âm phản xạ từ đáy biển. Tốc độ truyền âm trong nước biển là 1 500 m/s.`,i:[
    [`Trong ${so(t)} s, âm đi được quãng đường ${so(1500*t)} m.`,`Trong ${so(t)} s, âm đi được quãng đường ${so(750*t)} m.`,`1 500·${so(t)} = ${so(1500*t)} m.`],
    [`Độ sâu của biển tại đó là ${so(750*t)} m.`,`Độ sâu của biển tại đó là ${so(1500*t)} m.`,`Âm đi xuống rồi trở lại nên độ sâu bằng ${so(1500*t)}/2 = ${so(750*t)} m.`],
    ['Tai người bình thường không nghe được siêu âm.','Tai người bình thường nghe rất rõ siêu âm.','Siêu âm có tần số lớn hơn 20 000 Hz.'],
    ['Nếu biển sâu hơn thì thời gian thu được âm phản xạ dài hơn.','Nếu biển sâu hơn thì thời gian thu được âm phản xạ ngắn hơn.','Quãng đường dài hơn, tốc độ không đổi thì thời gian dài hơn.']]}}],
  d2:['TH',()=>({d:'Một phòng thu âm có tường sần sùi, ốp vật liệu xốp, cửa treo rèm nhung dày.',i:[
    ['Vật liệu xốp và rèm nhung phản xạ âm kém.','Vật liệu xốp và rèm nhung phản xạ âm tốt.','Vật mềm, xốp hấp thụ âm tốt, phản xạ âm kém.'],
    ['Cách bố trí này giúp giảm tiếng vang trong phòng.','Cách bố trí này giúp tăng tiếng vang trong phòng.','Âm phản xạ ít thì tiếng vang giảm.'],
    ['Nếu thay rèm nhung bằng tấm kính phẳng thì âm phản xạ tăng.','Nếu thay rèm nhung bằng tấm kính phẳng thì âm phản xạ giảm.','Kính cứng, nhẵn phản xạ âm tốt.'],
    ['Rèm dày cũng giúp giảm bớt tiếng ồn từ bên ngoài.','Rèm dày làm tiếng ồn từ bên ngoài truyền vào nhiều hơn.','Rèm hấp thụ một phần âm truyền qua.']]})],
  d3:['VD',()=>({d:'Một gia đình sống cạnh đường có nhiều xe tải chạy suốt ngày đêm.',i:[
    ['Tiếng ồn kéo dài như vậy có thể gây mất ngủ, mệt mỏi.','Tiếng ồn kéo dài như vậy giúp ngủ ngon hơn.','Tiếng ồn to, kéo dài ảnh hưởng xấu đến sức khoẻ.'],
    ['Trồng hàng cây trước nhà giúp phân tán tiếng ồn.','Trồng hàng cây trước nhà làm tiếng ồn tăng lên.','Lá cây làm âm phản xạ theo nhiều hướng khác nhau.'],
    ['Lắp cửa kính hai lớp là biện pháp ngăn tiếng ồn truyền đến tai.','Lắp cửa kính hai lớp là biện pháp hạn chế nguồn gây tiếng ồn.','Nguồn gây ồn là xe tải, cửa kính không tác động vào nguồn.'],
    ['Quy định giờ cấm xe tải là biện pháp hạn chế nguồn gây tiếng ồn.','Quy định giờ cấm xe tải không làm giảm tiếng ồn.','Ít xe tải hơn thì ít nguồn gây ồn hơn.']]})]
});
TA(14,{
  t1:['TH',r=>{const t=r.pick([.8,1.2,1.4,2,3]);return{d:`Một tàu phát siêu âm xuống đáy biển và thu được âm phản xạ sau ${so(t)} s. Tốc độ truyền âm trong nước biển là 1 500 m/s.`,p:[
    ['Tính quãng đường siêu âm đã truyền đi.',[['s = v·t',.25],[`s = 1 500·${so(t)} = ${so(1500*t)} m`,.25]]],
    ['Tính độ sâu của biển tại đó.',[['Âm truyền xuống đáy rồi phản xạ trở lại nên độ sâu bằng một nửa quãng đường',.25],[`h = ${so(1500*t)}/2 = ${so(750*t)} m`,.25]]]]}}],
  t2:['VD',()=>({d:'Nhà bạn Lan ở cạnh một xưởng cơ khí có nhiều tiếng ồn.',p:[
    ['Nêu một tác hại của tiếng ồn kéo dài và một biện pháp tác động vào nguồn gây ồn.',[['Nêu đúng một tác hại, ví dụ mất ngủ, mệt mỏi, giảm thính lực',.25],['Nêu đúng một biện pháp, ví dụ quy định giờ làm việc, lắp thiết bị giảm ồn cho máy',.25]]],
    ['Nêu hai biện pháp gia đình Lan có thể tự làm để giảm tiếng ồn vào nhà.',[['Nêu đúng biện pháp thứ nhất, ví dụ trồng cây xanh, xây tường rào',.25],['Nêu đúng biện pháp thứ hai, ví dụ lắp cửa kính hai lớp, treo rèm dày',.25]]]]})],
  t3:['VDC',r=>{const d=r.pick([6,8,17,34]),t=2*d/340,o=t>1/15;return{d:`Một bạn đứng cách bức tường ${d} m và vỗ tay. Tốc độ truyền âm trong không khí là 340 m/s. Tai người nghe được tiếng vang khi âm phản xạ đến chậm hơn âm trực tiếp ít nhất 1/15 s (khoảng 0,067 s).`,p:[
    ['Tính thời gian từ lúc vỗ tay đến lúc âm phản xạ trở lại.',[[`Âm đi và về: 2·${d} = ${2*d} m`,.25],[`t = ${2*d}/340 = ${tk(t)?so(t):'khoảng '+so(lam(t,3))} s`,.25]]],
    ['Bạn đó có nghe được tiếng vang không? Vì sao?',[[`${tk(t)?so(t):so(lam(t,3))} s ${o?'>':'<'} 0,067 s`,.25],[`${o?'Nghe':'Không nghe'} được tiếng vang`,.25]]]]}}]
});
}
