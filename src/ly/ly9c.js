/* ================================================================
   Vật lí 9 – Chương II. Ánh sáng: Bài 8 Thấu kính, Bài 9 Thực hành đo tiêu cự, Bài 10 Kính lúp. Bài tập thấu kính
   SGK không nêu công thức 1/f = 1/d + 1/d′: lời giải dùng tam giác đồng dạng như SGK.
   ================================================================ */
{
const fF=I('f'),dd=I('d'),dp=I('d')+'′',G2=I('G'),AB='A′B′';
/* thật: [d, f, d′]; ảo hội tụ: [d, f, d′ (độ lớn)]; phân kì: [d, f, d′ (độ lớn)] */
const chia=x=>gan(x,Math.round(x)),TH_=tich([12,15,18,20,24,25,30,36,40,45,50,60],[8,10,12,15,20,25,30]).filter(([d,f])=>d>f*1.15&&d<=4*f).map(([d,f])=>[d,f,d*f/(d-f)]).filter(x=>chia(x[2])&&x[2]<=120);
const AO=tich([3,4,5,6,8,9,10,12,15,16,18,20],[6,8,10,12,15,20,24,25,30]).filter(([d,f])=>d<f*.9&&d>=f*.3).map(([d,f])=>[d,f,d*f/(f-d)]).filter(x=>chia(x[2])&&x[2]<=90);
const PK=tich([5,6,8,10,12,15,18,20,24,30,36,40,45,60],[10,12,15,20,24,30,40]).filter(([d,f])=>d<=4*f&&d>=f*.3).map(([d,f])=>[d,f,d*f/(d+f)]).filter(x=>chia(x[2]));
const deTK=(pk,d,f,h)=>`Vật sáng AB${h?` cao ${so(h)} cm`:''} đặt vuông góc với trục chính của một thấu kính ${pk?'phân kì':'hội tụ'} có tiêu cự ${f} cm, A nằm trên trục chính và cách thấu kính ${d} cm.`;
const gTH=(d,f,x)=>`Từ hai cặp tam giác đồng dạng: ${AB}/AB = d′/d = (d′ − f)/f, suy ra d′/${d} = (d′ − ${f})/${f}, d′ = ${so(x)} cm.`;
const gAO=(d,f,x)=>`d < f nên ảnh ảo. Từ hai cặp tam giác đồng dạng: ${AB}/AB = d′/d = (d′ + f)/f, suy ra d′/${d} = (d′ + ${f})/${f}, d′ = ${so(x)} cm.`;
const gPK=(d,f,x)=>`Từ hai cặp tam giác đồng dạng: ${AB}/AB = d′/d = (f − d′)/f, suy ra d′/${d} = (${f} − d′)/${f}, d′ = ${so(x)} cm.`;
/* ---------------- Bài 8. Thấu kính ---------------- */
LT(8,'tk','NB','thấu kính',[
  ['Thấu kính là một khối trong suốt, đồng chất, giới hạn bởi hai mặt cong hoặc một mặt cong và một mặt phẳng.','Thấu kính là một khối trong suốt giới hạn bởi hai mặt phẳng song song.','Khối giới hạn bởi hai mặt phẳng song song là bản mặt song song.'],
  ['Trong không khí, thấu kính thuỷ tinh có rìa mỏng là thấu kính hội tụ.','Trong không khí, thấu kính thuỷ tinh có rìa mỏng là thấu kính phân kì.','Rìa mỏng hơn phần giữa: hội tụ; rìa dày hơn phần giữa: phân kì.'],
  ['Chùm sáng song song với trục chính qua thấu kính hội tụ cho chùm tia ló hội tụ tại một điểm trên trục chính.','Chùm sáng song song với trục chính qua thấu kính hội tụ cho chùm tia ló song song với trục chính.','Điểm hội tụ đó là tiêu điểm của thấu kính.'],
  ['Chùm sáng song song với trục chính qua thấu kính phân kì cho chùm tia ló loe rộng ra.','Chùm sáng song song với trục chính qua thấu kính phân kì cho chùm tia ló hội tụ tại một điểm.','Đường kéo dài của các tia ló cắt nhau tại tiêu điểm.'],
  ['Tiêu cự là khoảng cách từ quang tâm đến tiêu điểm.','Tiêu cự là khoảng cách giữa hai tiêu điểm của thấu kính.','Khoảng cách giữa hai tiêu điểm bằng hai lần tiêu cự.'],
  ['Tia tới qua quang tâm thì truyền thẳng, không đổi hướng.','Tia tới qua quang tâm thì tia ló song song với trục chính.','Đó là tính chất của quang tâm O.']]);
LT(8,'anh','TH','ảnh của vật qua thấu kính',[
  ['Vật đặt ngoài khoảng tiêu cự của thấu kính hội tụ cho ảnh thật, ngược chiều với vật.','Vật đặt ngoài khoảng tiêu cự của thấu kính hội tụ cho ảnh ảo, cùng chiều với vật.','d > f thì ảnh thật, ngược chiều.'],
  ['Vật đặt trong khoảng tiêu cự của thấu kính hội tụ cho ảnh ảo, cùng chiều và lớn hơn vật.','Vật đặt trong khoảng tiêu cự của thấu kính hội tụ cho ảnh thật, ngược chiều và nhỏ hơn vật.','d < f thì ảnh ảo, cùng chiều, lớn hơn vật.'],
  ['Thấu kính phân kì luôn cho ảnh ảo của vật sáng đặt trước nó.','Thấu kính phân kì luôn cho ảnh thật của vật sáng đặt trước nó.','Ảnh qua thấu kính phân kì là ảnh ảo, cùng chiều, nhỏ hơn vật.'],
  ['Ảnh thật hứng được trên màn chắn.','Ảnh ảo hứng được trên màn chắn.','Chỉ ảnh thật mới hứng được trên màn.'],
  ['Ảnh của vật sáng qua thấu kính phân kì luôn nhỏ hơn vật.','Ảnh của vật sáng qua thấu kính phân kì luôn lớn hơn vật.','Ảnh ảo qua thấu kính phân kì nằm trong khoảng tiêu cự và nhỏ hơn vật.'],
  ['Khi vật ở rất xa thấu kính hội tụ, ảnh thật của vật nằm gần tiêu điểm.','Khi vật ở rất xa thấu kính hội tụ, ảnh của vật nằm ở quang tâm.','Các tia tới gần như song song nên hội tụ gần tiêu điểm.']]);
HD(8,{
  ria:['NB','Trong không khí, thấu kính thuỷ tinh nào sau đây là thấu kính phân kì?','Thấu kính có phần rìa dày hơn phần giữa.',['Thấu kính có phần rìa mỏng hơn phần giữa.','Thấu kính có hai mặt lồi.','Thấu kính có một mặt phẳng, một mặt lồi.'],'Rìa dày: phân kì; rìa mỏng: hội tụ.'],
  ssht:['NB','Tia tới song song với trục chính của thấu kính hội tụ thì tia ló','đi qua tiêu điểm.',['truyền thẳng.','song song với trục chính.','có đường kéo dài đi qua tiêu điểm ở phía tia tới.'],'Đó là một trong các tia dùng để dựng ảnh.'],
  sspk:['NB','Tia tới song song với trục chính của thấu kính phân kì thì tia ló','có đường kéo dài đi qua tiêu điểm.',['đi qua tiêu điểm ở sau thấu kính.','song song với trục chính.','quay trở lại môi trường cũ.'],'Tia ló loe ra, đường kéo dài về phía trước thấu kính qua tiêu điểm F.'],
  ttam:['NB','Điểm nằm trên trục chính của thấu kính mà mọi tia sáng tới điểm đó đều truyền thẳng gọi là','quang tâm.',['tiêu điểm.','điểm tới.','tiêu cự.'],'Đó là quang tâm O của thấu kính.'],
  anh2f:['TH','Vật sáng đặt trước thấu kính hội tụ, cách thấu kính một khoảng bằng hai lần tiêu cự cho ảnh','thật, ngược chiều và bằng vật.',['ảo, cùng chiều và bằng vật.','thật, ngược chiều và lớn hơn vật.','ảo, cùng chiều và nhỏ hơn vật.'],'d = 2f thì d′ = 2f, ảnh thật và cao bằng vật.'],
  nb:['TH','Đặt một thấu kính sát trang sách rồi từ từ đưa ra xa một chút, thấy dòng chữ qua thấu kính nhỏ hơn dòng chữ thật. Thấu kính đó là','thấu kính phân kì.',['thấu kính hội tụ.','kính lúp.','tấm kính phẳng.'],'Ảnh ảo cùng chiều nhỏ hơn vật là ảnh qua thấu kính phân kì.'],
  hq:['TH','Có thể dùng thấu kính hội tụ để đốt cháy một mẩu giấy khô dưới ánh nắng vì','thấu kính hội tụ chùm sáng mặt trời gần như song song vào một điểm, làm điểm đó nóng lên.',['thấu kính tự phát ra nhiệt khi có ánh nắng.','thấu kính làm chùm sáng mặt trời loe rộng ra.','thấu kính phản xạ toàn bộ ánh sáng mặt trời xuống tờ giấy.'],'Chùm song song với trục chính qua thấu kính hội tụ sẽ hội tụ tại tiêu điểm.']
});
NX(8,{
  tia:['TH',r=>{const pk=r.chance(.5),S=r.shuffle(['(1)','(2)','(3)','(4)']);return{q:`Tia tới song song với trục chính của thấu kính ${pk?'phân kì':'hội tụ'} như hình vẽ. Tia ló được vẽ đúng là${hinhTia(pk,'ss',S)}`,a:`tia ${S[0]}.`,w:S.slice(1).map(x=>`tia ${x}.`),s:pk?'Tia ló có đường kéo dài đi qua tiêu điểm F ở trước thấu kính.':'Tia ló đi qua tiêu điểm F ở sau thấu kính.'}}],
  qt:['NB',r=>{const pk=r.chance(.5),S=r.shuffle(['(1)','(2)','(3)','(4)']);return{q:`Tia tới đi qua quang tâm của thấu kính như hình vẽ. Tia ló được vẽ đúng là${hinhTia(pk,'qt',S)}`,a:`tia ${S[0]}.`,w:S.slice(1).map(x=>`tia ${x}.`),s:'Tia tới qua quang tâm thì truyền thẳng.'}}],
  loai:['TH',r=>{const g=r.pick([0,1,2]);const [d,f]=g===0?r.pick(TH_):g===1?r.pick(AO):r.pick(PK),A=['thật, ngược chiều với vật.','ảo, cùng chiều và lớn hơn vật.','ảo, cùng chiều và nhỏ hơn vật.'];return{q:`${deTK(g===2,d,f)} Ảnh của vật qua thấu kính là ảnh`,a:A[g],w:[...A.filter((_,i)=>i!==g),'ảo, ngược chiều với vật.'],s:g===2?'Thấu kính phân kì luôn cho ảnh ảo, cùng chiều, nhỏ hơn vật.':g?`d = ${d} cm < f = ${f} cm nên ảnh ảo, cùng chiều, lớn hơn vật.`:`d = ${d} cm > f = ${f} cm nên ảnh thật, ngược chiều.`}}],
  hinh:['TH',r=>{const g=r.pick([0,1,2]);const [d,f]=g===0?r.pick([[30,12],[25,10],[30,15]]):g===1?r.pick([[8,15],[6,12],[10,20]]):r.pick([[20,15],[30,20],[24,12]]);const A=['Thấu kính hội tụ, ảnh thật.','Thấu kính hội tụ, ảnh ảo.','Thấu kính phân kì, ảnh ảo.'];return{q:`Hình vẽ biểu diễn sự tạo ảnh ${AB} của vật AB qua thấu kính. Loại thấu kính và tính chất ảnh là${hinhTK(d,f,4,{pk:g===2})}`,a:A[g],w:[...A.filter((_,i)=>i!==g),'Thấu kính phân kì, ảnh thật.'],s:['Các tia ló cắt nhau thật sự ở sau thấu kính: ảnh thật, thấu kính hội tụ.','Ảnh cùng chiều, lớn hơn vật: ảnh ảo qua thấu kính hội tụ, vật trong khoảng tiêu cự.','Ảnh cùng chiều, nhỏ hơn vật: ảnh ảo qua thấu kính phân kì.'][g]}}],
  ss:['VD',r=>{const f=r.pick([10,12,15,20]),k=r.pick([[1.5,'lớn hơn vật'],[3,'nhỏ hơn vật'],[2,'bằng vật']]),d=f*k[0];return{q:`Đặt vật sáng cách thấu kính hội tụ có tiêu cự ${f} cm một khoảng ${so(d)} cm. Ảnh thu được trên màn có kích thước`,a:k[1]+'.',w:['lớn hơn vật','nhỏ hơn vật','bằng vật'].filter(x=>x!==k[1]).map(x=>x+'.').concat('bằng 0 vì ảnh là ảnh ảo.'),s:`d = ${so(k[0])}f: f < d < 2f thì ảnh thật lớn hơn vật; d = 2f thì ảnh bằng vật; d > 2f thì ảnh nhỏ hơn vật.`}}]
});
DEM(8,'dem','TH','thấu kính và ảnh của vật qua thấu kính',[
  ['Thấu kính hội tụ có thể cho ảnh thật hoặc ảnh ảo.','Thấu kính hội tụ chỉ cho ảnh thật.','Khi d < f, thấu kính hội tụ cho ảnh ảo.'],
  ['Thấu kính phân kì chỉ cho ảnh ảo của vật sáng.','Thấu kính phân kì có thể cho ảnh thật của vật sáng.','Ảnh của vật sáng qua thấu kính phân kì luôn là ảnh ảo.'],
  ['Ảnh thật của vật sáng qua thấu kính luôn ngược chiều với vật.','Ảnh thật của vật sáng qua thấu kính luôn cùng chiều với vật.','Ảnh thật ngược chiều, ảnh ảo cùng chiều.'],
  ['Mỗi thấu kính có hai tiêu điểm nằm đối xứng nhau qua quang tâm.','Mỗi thấu kính chỉ có một tiêu điểm.','Hai tiêu điểm nằm ở hai phía và cách đều quang tâm.'],
  ['Ảnh ảo qua thấu kính hội tụ lớn hơn vật.','Ảnh ảo qua thấu kính hội tụ nhỏ hơn vật.','Ảnh ảo nhỏ hơn vật là ảnh qua thấu kính phân kì.'],
  ['Trục chính là đường thẳng đi qua quang tâm và vuông góc với mặt thấu kính.','Trục chính là đường thẳng nằm dọc theo mặt thấu kính.','Theo định nghĩa trục chính.']]);
BT(8,{
  f2:['TH',r=>{const f=r.pick([5,8,10,12,15,18,20,25,30]);return{d:`Một thấu kính có khoảng cách giữa hai tiêu điểm là ${2*f} cm.`,h:'tiêu cự của thấu kính',a:f,u:'cm',w:[2*f,4*f,f/2],s:`Hai tiêu điểm đối xứng qua quang tâm nên f = ${2*f}/2 = ${f} cm.`}}],
  bang:['TH',r=>{const f=r.pick([8,10,12,15,20,25]);return{d:`Đặt vật sáng trước thấu kính hội tụ, vuông góc với trục chính, thấy ảnh thật cao bằng vật. Khoảng cách từ vật đến thấu kính là ${2*f} cm.`,h:'tiêu cự của thấu kính',a:f,u:'cm',w:[2*f,4*f,f/2],s:`Ảnh thật cao bằng vật khi d = 2f, suy ra f = ${2*f}/2 = ${f} cm.`}}],
  h:['VD',r=>{const [d,f,x]=r.pick(TH_),h=r.pick([1,1.5,2,3,4]),a=h*x/d;return{d:`Vật sáng AB cao ${so(h)} cm đặt vuông góc với trục chính của một thấu kính hội tụ, cách thấu kính ${d} cm. Ảnh thật ${AB} hiện rõ trên màn đặt cách thấu kính ${so(x)} cm.`,h:'chiều cao của ảnh',a,u:'cm',tr:tk(a)?null:1,w:[h*d/x,h*x/f,h],s:`Tam giác OA′B′ đồng dạng với tam giác OAB: ${AB}/AB = OA′/OA = ${so(x)}/${d}, ${AB} ${tk(a)?'=':'≈'} ${so(lam(a,tk(a)?3:1))} cm.`}}]
});
DB(8,{
  d1:['TH',r=>{const [d,f,x]=r.pick(TH_.filter(x=>x[0]!==2*x[1]));const L=d<2*f;return{d:`${deTK(0,d,f)}`,i:[
    ['Ảnh của vật là ảnh thật.','Ảnh của vật là ảnh ảo.',`d = ${d} cm > f = ${f} cm.`],
    ['Có thể hứng được ảnh trên màn chắn.','Không thể hứng được ảnh trên màn chắn.','Ảnh thật hứng được trên màn.'],
    ['Ảnh ngược chiều với vật.','Ảnh cùng chiều với vật.','Ảnh thật luôn ngược chiều với vật.'],
    [L?'Ảnh lớn hơn vật.':'Ảnh nhỏ hơn vật.',L?'Ảnh nhỏ hơn vật.':'Ảnh lớn hơn vật.',L?`f < d < 2f = ${2*f} cm nên ảnh lớn hơn vật.`:`d > 2f = ${2*f} cm nên ảnh nhỏ hơn vật.`]]}}],
  d2:['TH',r=>{const [d,f]=r.pick([[20,15],[30,20],[24,12],[15,10]]);return{d:`Vật sáng AB đặt trước thấu kính phân kì có tiêu cự ${f} cm, cách thấu kính ${d} cm như hình vẽ.${hinhTK(d,f,4,{pk:1})}`,i:[
    [`Ảnh ${AB} là ảnh ảo.`,`Ảnh ${AB} là ảnh thật.`,'Thấu kính phân kì luôn cho ảnh ảo của vật sáng.'],
    [`Ảnh ${AB} nhỏ hơn vật.`,`Ảnh ${AB} lớn hơn vật.`,'Ảnh ảo qua thấu kính phân kì nhỏ hơn vật.'],
    [`Ảnh ${AB} nằm gần thấu kính hơn vật.`,`Ảnh ${AB} nằm xa thấu kính hơn vật.`,'Ảnh nằm trong khoảng giữa tiêu điểm và quang tâm, gần thấu kính hơn vật.'],
    ['Tia tới qua quang tâm truyền thẳng.','Tia tới qua quang tâm bị lệch ra xa trục chính.','Tính chất của quang tâm.']]}}]
});
TA(8,{
  t1:['TH',r=>{const g=r.pick([0,1,2]),[d,f]=g===0?r.pick([[30,12],[25,10],[30,15],[30,20]]):g===1?r.pick([[8,15],[6,12],[10,20]]):r.pick([[20,15],[30,20],[24,12]]);return{d:`${deTK(g===2,d,f)}`,p:[
    [`Vẽ ảnh ${AB} của AB qua thấu kính.`,[['Vẽ đúng thấu kính, trục chính, tiêu điểm, vật AB và hai tia đặc biệt xuất phát từ B',.25],[`Xác định đúng B′, hạ vuông góc xuống trục chính được A′; ${g?'dùng nét đứt cho ảnh ảo':'ảnh nằm ở phía bên kia thấu kính'}${hinhTK(d,f,4,{pk:g===2})}`,.25]]],
    ['Nêu tính chất của ảnh (thật hay ảo, chiều và kích thước so với vật).',[[g?'Ảnh ảo, cùng chiều với vật':'Ảnh thật, ngược chiều với vật',.25],[g===1?'Ảnh lớn hơn vật':g===2||d>2*f?'Ảnh nhỏ hơn vật':d===2*f?'Ảnh bằng vật':'Ảnh lớn hơn vật',.25]]]]}}],
  t2:['TH',()=>({d:'Có hai thấu kính thuỷ tinh, một thấu kính hội tụ và một thấu kính phân kì.',p:[
    ['Nêu một cách phân biệt dựa vào hình dạng của thấu kính.',[['Thấu kính hội tụ có rìa mỏng hơn phần giữa',.25],['Thấu kính phân kì có rìa dày hơn phần giữa',.25]]],
    ['Nêu một cách phân biệt dựa vào ảnh của dòng chữ khi đặt thấu kính gần trang sách.',[['Dòng chữ nhìn qua thấu kính hội tụ (đặt gần trang sách) lớn hơn dòng chữ thật',.25],['Dòng chữ nhìn qua thấu kính phân kì nhỏ hơn dòng chữ thật',.25]]]]})]
});

/* ---------------- Bài 9. Thực hành đo tiêu cự của thấu kính hội tụ ---------------- */
LT(9,'cs','TH','cơ sở của phép đo tiêu cự thấu kính hội tụ khi ảnh cao bằng vật',[
  ['Khi vật cách thấu kính một khoảng d = 2f thì ảnh thật cao bằng vật.','Khi vật cách thấu kính một khoảng d = f thì ảnh thật cao bằng vật.','d = f thì không thu được ảnh trên màn.'],
  ['Khi ảnh cao bằng vật thì khoảng cách từ vật đến thấu kính bằng khoảng cách từ ảnh đến thấu kính.','Khi ảnh cao bằng vật thì khoảng cách từ vật đến thấu kính gấp đôi khoảng cách từ ảnh đến thấu kính.','d = d′ = 2f.'],
  ['Khi ảnh cao bằng vật thì khoảng cách từ vật đến màn bằng 4f.','Khi ảnh cao bằng vật thì khoảng cách từ vật đến màn bằng 2f.','d + d′ = 2f + 2f = 4f.'],
  ['Tiêu cự được tính bằng một phần tư khoảng cách từ vật đến màn khi ảnh cao bằng vật.','Tiêu cự được tính bằng một nửa khoảng cách từ vật đến màn khi ảnh cao bằng vật.','f = (d + d′)/4.'],
  ['Phải đo nhiều lần rồi lấy giá trị trung bình để giảm sai số.','Chỉ cần đo một lần vì kết quả các lần đo luôn giống hệt nhau.','Mỗi lần đo đều có sai số nên cần đo nhiều lần.'],
  ['Ảnh cần quan sát trong thí nghiệm là ảnh thật hứng được trên màn.','Ảnh cần quan sát trong thí nghiệm là ảnh ảo nhìn qua thấu kính.','Ảnh phải hứng được trên màn để đo d′.']]);
LT(9,'tnlam','TH','cách tiến hành thí nghiệm đo tiêu cự của thấu kính hội tụ',[
  ['Vật sáng, thấu kính và màn chắn được đặt vuông góc với trục của giá quang học.','Thấu kính được đặt song song với giá quang học.','Vật, thấu kính, màn đặt song song với nhau và vuông góc với giá.'],
  ['Dịch chuyển vật và màn ra xa dần thấu kính sao cho hai khoảng cách này luôn bằng nhau.','Giữ cố định vật và màn, chỉ thay đổi độ sáng của đèn.','Cần luôn giữ d = d′ để tìm vị trí ảnh cao bằng vật.'],
  ['Chỉ đo khoảng cách khi ảnh trên màn đã rõ nét và cao bằng vật.','Đo khoảng cách ngay khi trên màn có vệt sáng mờ.','Ảnh không rõ nét thì d′ đo được không đúng.'],
  ['Khoảng cách được đọc trên thước gắn với giá quang học.','Khoảng cách được đọc trên vôn kế.','Vôn kế dùng để đo hiệu điện thế.'],
  ['Cần đo chiều cao của vật để so sánh với chiều cao của ảnh.','Không cần biết chiều cao của vật và của ảnh.','Điều kiện của phép đo là ảnh cao bằng vật.'],
  ['Kết quả đo được so sánh với tiêu cự ghi trên thấu kính.','Kết quả đo được so sánh với công suất ghi trên đèn.','So sánh với số ghi của nhà sản xuất để đánh giá phép đo.']]);
HD(9,{
  ct:['NB','Trong thí nghiệm đo tiêu cự của thấu kính hội tụ bằng cách tạo ảnh cao bằng vật, tiêu cự được tính theo công thức',`${fF} = ${fr(`${dd} + ${dp}`,4)}.`,[`${fF} = ${fr(`${dd} + ${dp}`,2)}.`,`${fF} = 4(${dd} + ${dp}).`,`${fF} = ${dd} + ${dp}.`],'d = d′ = 2f nên d + d′ = 4f.'],
  dc:['NB','Dụng cụ nào sau đây <b>không</b> cần dùng trong thí nghiệm đo tiêu cự của thấu kính hội tụ?','Ampe kế.',['Vật sáng (khe hình chữ F).','Màn chắn.','Giá quang học có thước.'],'Thí nghiệm không đo cường độ dòng điện.'],
  dau:['TH','Khi bắt đầu thí nghiệm (tạo ảnh cao bằng vật), vật và màn chắn được đặt','gần thấu kính và cách thấu kính những khoảng bằng nhau.',['ở hai đầu giá, vật gần thấu kính hơn màn.','sát nhau, ở cùng một phía của thấu kính.','ở vị trí bất kì.'],'Sau đó dịch chuyển đồng thời ra xa dần, luôn giữ hai khoảng cách bằng nhau.'],
  kt:['TH','Dấu hiệu nào sau đây cho biết đã đến đúng vị trí cần đo?','Ảnh trên màn rõ nét và có chiều cao bằng vật.',['Trên màn không còn ánh sáng.','Ảnh trên màn cùng chiều với vật.','Ảnh trên màn lớn gấp bốn lần vật.'],'Khi đó d = d′ = 2f.'],
  ss:['TH','Nguyên nhân nào sau đây <b>không</b> gây ra sai số khi đo tiêu cự của thấu kính?','Dùng giá trị trung bình của nhiều lần đo.',['Xác định chưa đúng vị trí ảnh rõ nét nhất.','Đọc thước không vuông góc với mặt thước.','Đặt vật, thấu kính và màn không song song với nhau.'],'Lấy giá trị trung bình giúp giảm sai số.']
});
const BO9=[10,12,15,20,25].flatMap(f=>[[-.2,.1,.1],[.1,.2,.3],[-.1,.1,.3],[-.3,-.1,.1],[0,.1,.2],[-.2,0,.2]].map(e=>e.map(x=>+(f+x).toFixed(1))));
BT(9,{
  f:['TH',r=>{const f=r.pick([5,8,10,12,15,20,25,12.5,7.5]);return{d:`Trong thí nghiệm đo tiêu cự của thấu kính hội tụ, khi ảnh trên màn rõ nét và cao bằng vật thì khoảng cách từ vật đến màn là ${so(4*f)} cm.`,h:'tiêu cự của thấu kính',a:f,u:'cm',w:[2*f,4*f,f/2],s:`f = (d + d′)/4 = ${so(4*f)}/4 = ${so(f)} cm.`}}],
  dd:['TH',r=>{const f=r.pick([5,8,10,12,15,20,25]);return{d:`Thấu kính hội tụ có tiêu cự ${f} cm. Trong thí nghiệm đo tiêu cự, ảnh trên màn rõ nét và cao bằng vật.`,h:'khoảng cách từ vật đến màn',a:4*f,u:'cm',w:[2*f,f,3*f],s:`d = d′ = 2f nên d + d′ = 4f = ${4*f} cm.`}}],
  tb:['VD',r=>{const L=r.shuffle(r.pick(BO9)),t=L.reduce((a,b)=>a+b)/3,a=lam(t,1);return{d:`Ba lần đo tiêu cự của một thấu kính hội tụ cho các kết quả ${L.map(x=>so(x)+' cm').join('; ')}.`,h:'giá trị trung bình của tiêu cự',a:t,u:'cm',tr:gan(a,t)?null:1,w:[Math.max(...L)+.6,Math.min(...L)-.6,t*2],s:`(${L.map(so).join(' + ')})/3 ${gan(a,t)?'=':'≈'} ${so(a)} cm.`}}],
  tb4:['VD',r=>{const f=r.pick([10,12,15,20]),e=r.pick([[-1,0,1],[-2,1,1],[-1,-1,2],[-2,0,2]]),L=r.shuffle(e.map(x=>4*f+x));return{d:`Trong thí nghiệm đo tiêu cự của thấu kính hội tụ (tạo ảnh cao bằng vật), ba lần đo khoảng cách từ vật đến màn được ${L.join(' cm; ')} cm.`,h:'giá trị trung bình của tiêu cự',a:f,u:'cm',w:[2*f,4*f,f/2],s:`Khoảng cách trung bình là ${4*f} cm; f = ${4*f}/4 = ${f} cm.`}}]
});
DB(9,{
  d1:['VD',r=>{const f=r.pick([10,12,15]),L=r.shuffle([[-1,1],[-2,2],[-1,1]][r.int(0,2)].concat(0)).map(x=>2*f+x*.5);return{d:`Một nhóm học sinh đo tiêu cự của thấu kính hội tụ bằng cách dịch chuyển đồng thời vật và màn cho đến khi ảnh cao bằng vật. Kết quả được ghi trong bảng (khoảng cách từ vật đến thấu kính bằng khoảng cách từ màn đến thấu kính).${tableHTML(['Lần đo','1','2','3'],[['Khoảng cách từ vật đến thấu kính (cm)',...L.map(so)]])}`,i:[
    ['Ảnh thu được trên màn là ảnh thật, ngược chiều với vật.','Ảnh thu được trên màn là ảnh ảo, cùng chiều với vật.','Ảnh hứng được trên màn là ảnh thật.'],
    [`Ở lần đo thứ nhất, khoảng cách từ vật đến màn là ${so(2*L[0])} cm.`,`Ở lần đo thứ nhất, khoảng cách từ vật đến màn là ${so(L[0])} cm.`,`d + d′ = 2·${so(L[0])} = ${so(2*L[0])} cm.`],
    [`Giá trị trung bình của tiêu cự là ${f} cm.`,`Giá trị trung bình của tiêu cự là ${2*f} cm.`,`Khoảng cách trung bình từ vật đến thấu kính là ${2*f} cm = 2f.`],
    ['Ba kết quả khác nhau là do phép đo có sai số.','Ba kết quả khác nhau là do tiêu cự của thấu kính thay đổi sau mỗi lần đo.','Tiêu cự là đặc trưng của thấu kính, không đổi.']]}}],
  d2:['TH',()=>({d:'Một học sinh tiến hành đo tiêu cự của thấu kính hội tụ với các dụng cụ: đèn, khe hình chữ F, thấu kính, màn chắn, giá quang học có thước.',i:[
    ['Khe hình chữ F được đèn chiếu sáng đóng vai trò là vật sáng.','Màn chắn đóng vai trò là vật sáng.','Màn chắn dùng để hứng ảnh.'],
    ['Khi ảnh cao bằng vật thì vật cách thấu kính một khoảng bằng hai lần tiêu cự.','Khi ảnh cao bằng vật thì vật nằm tại tiêu điểm của thấu kính.','d = 2f.'],
    ['Nên lặp lại phép đo ít nhất ba lần rồi lấy giá trị trung bình.','Chỉ nên đo một lần để kết quả không bị thay đổi.','Đo nhiều lần giúp giảm sai số.'],
    ['Nếu thay bằng thấu kính phân kì thì không hứng được ảnh trên màn.','Nếu thay bằng thấu kính phân kì thì vẫn hứng được ảnh trên màn như cũ.','Thấu kính phân kì cho ảnh ảo của vật sáng.']]})]
});
TA(9,{
  t1:['TH',r=>{const L=r.pick([[40.4,39.6,40],[48.4,47.6,48],[60.4,59.2,60.4],[80.4,79.6,80]]),t=lam(L.reduce((a,b)=>a+b)/3,1);return{d:'Đo tiêu cự của thấu kính hội tụ bằng cách tạo ảnh thật cao bằng vật.',p:[
    ['Chứng tỏ rằng khi đó tiêu cự bằng một phần tư khoảng cách từ vật đến màn.',[['Ảnh cao bằng vật khi d = d′ = 2f',.25],['d + d′ = 4f, suy ra f = (d + d′)/4',.25]]],
    [`Ba lần đo khoảng cách từ vật đến màn được ${L.map(so).join(' cm; ')} cm. Tính giá trị trung bình của tiêu cự.`,[[`Khoảng cách trung bình: ${so(t)} cm`,.25],[`f = ${so(t)}/4 = ${so(t/4)} cm`,.25]]]]}}]
});

/* ---------------- Bài 10. Kính lúp. Bài tập thấu kính ---------------- */
LT(10,'kl','NB','kính lúp',[
  ['Kính lúp là thấu kính hội tụ có tiêu cự ngắn.','Kính lúp là thấu kính phân kì có tiêu cự ngắn.','Kính lúp cho ảnh ảo lớn hơn vật nên phải là thấu kính hội tụ.'],
  ['Kính lúp dùng để quan sát các vật nhỏ.','Kính lúp dùng để quan sát các vật ở rất xa.','Quan sát vật ở rất xa dùng ống nhòm, kính thiên văn.'],
  ['Khi dùng kính lúp phải đặt vật trong khoảng tiêu cự của kính.','Khi dùng kính lúp phải đặt vật ngoài khoảng tiêu cự của kính.','Vật trong khoảng tiêu cự cho ảnh ảo lớn hơn vật.'],
  ['Ảnh quan sát được qua kính lúp là ảnh ảo, cùng chiều và lớn hơn vật.','Ảnh quan sát được qua kính lúp là ảnh thật, ngược chiều và lớn hơn vật.','Vật đặt trong khoảng tiêu cự của thấu kính hội tụ.'],
  ['Số bội giác ghi trên kính lúp càng lớn thì tiêu cự của kính càng ngắn.','Số bội giác ghi trên kính lúp càng lớn thì tiêu cự của kính càng dài.','G = 25/f với f tính bằng cm.'],
  ['Số bội giác của kính lúp được ghi trên vành kính, ví dụ 2x, 5x.','Số ghi 5x trên vành kính cho biết tiêu cự của kính là 5 m.','5x là số bội giác G = 5.']]);
HD(10,{
  ct:['NB','Số bội giác của kính lúp (f tính bằng cm) được tính theo công thức',`${G2} = ${fr(25,fF)}.`,[`${G2} = ${fr(fF,25)}.`,`${G2} = 25${fF}.`,`${G2} = 25 + ${fF}.`],'Công thức số bội giác ghi trên vành kính lúp.'],
  viec:['NB','Công việc nào sau đây cần dùng kính lúp?','Quan sát các chi tiết nhỏ trong đồng hồ khi sửa chữa.',['Quan sát ngôi sao trên trời.','Quan sát trận bóng đá từ khán đài.','Quan sát tàu thuyền ở ngoài khơi.'],'Kính lúp dùng để quan sát vật nhỏ ở gần.'],
  chon:['TH','Thấu kính nào sau đây có thể dùng làm kính lúp?','Thấu kính hội tụ có tiêu cự 10 cm.',['Thấu kính phân kì có tiêu cự 10 cm.','Thấu kính hội tụ có tiêu cự 200 cm.','Thấu kính phân kì có tiêu cự 50 cm.'],'Kính lúp là thấu kính hội tụ có tiêu cự ngắn.'],
  vt:['TH','Khi quan sát một con kiến bằng kính lúp mà mắt không phải điều tiết (ngắm chừng ở vô cực) thì con kiến ở','đúng tiêu điểm của kính.',['sát mặt kính.','cách kính hai lần tiêu cự.','rất xa kính.'],'Vật ở tiêu điểm thì chùm tia ló song song, ảnh ở vô cực.'],
  su:['TH','Để ảnh nhìn qua kính lúp rõ nét, ta cần','dịch chuyển kính ra xa dần vật, giữ vật trong khoảng tiêu cự, cho đến khi nhìn rõ ảnh.',['đặt vật cách kính lớn hơn hai lần tiêu cự.','đặt màn chắn sau kính để hứng ảnh.','lật ngược kính lại.'],'Ảnh qua kính lúp là ảnh ảo, quan sát trực tiếp bằng mắt.'],
  ssg:['NB','Kính lúp nào sau đây cho ảnh lớn nhất khi quan sát cùng một vật nhỏ trong cùng điều kiện?','Kính lúp ghi 10x.',['Kính lúp ghi 2x.','Kính lúp ghi 3x.','Kính lúp ghi 5x.'],'Số bội giác càng lớn, ảnh quan sát được càng lớn.']
});
const G9=[[2,12.5],[2.5,10],[5,5],[10,2.5],[4,6.25],[20,1.25],[1.25,20],[8,3.125]].filter(x=>tk(...x));
BT(10,{
  G:['NB',r=>{const [G,f]=r.pick(G9);return{d:`Một kính lúp có tiêu cự ${so(f)} cm.`,h:'số bội giác của kính',a:G,u:'',w:[f/25,25*f>9999?G*2:25*f,G+1],s:`G = 25/f = 25/${so(f)} = ${so(G)}.`}}],
  f:['NB',r=>{const [G,f]=r.pick(G9);return{d:`Trên vành của một kính lúp có ghi ${so(G)}x.`,h:'tiêu cự của kính',a:f,u:'cm',w:[25*G,G,f*2],s:`f = 25/G = 25/${so(G)} = ${so(f)} cm.`}}],
  dth:['VD',r=>{const [d,f,x]=r.pick(TH_);return{d:deTK(0,d,f),h:'khoảng cách từ ảnh đến thấu kính',a:x,u:'cm',w:[d*f/(d+f),d-f,d+f],s:gTH(d,f,x)}}],
  dao:['VD',r=>{const [d,f,x]=r.pick(AO);return{d:deTK(0,d,f),h:'khoảng cách từ ảnh đến thấu kính',a:x,u:'cm',w:[d*f/(d+f),f-d,d+f],s:gAO(d,f,x)}}],
  dpk:['VD',r=>{const [d,f,x]=r.pick(PK);return{d:deTK(1,d,f),h:'khoảng cách từ ảnh đến thấu kính',a:x,u:'cm',w:[d===f?2*f:d*f/Math.abs(d-f),Math.abs(d-f),d+f],s:gPK(d,f,x)}}],
  hth:['VD',r=>{const [d,f,x,h]=r.pick(tich(TH_,[1,2,3,4,6]).map(([a,h])=>[...a,h]).filter(([d,f,x,h])=>tk(h*x/d)));return{d:deTK(0,d,f,h),h:'chiều cao của ảnh',a:h*x/d,u:'cm',w:[h*d/x,h*x/f,h*d/f],s:`${gTH(d,f,x)} ${AB} = ${so(h)}·${so(x)}/${d} = ${so(h*x/d)} cm.`}}],
  hao:['VD',r=>{const [d,f,x,h]=r.pick(tich(AO,[.5,1,2,3]).map(([a,h])=>[...a,h]).filter(([d,f,x,h])=>tk(h*x/d)));return{d:deTK(0,d,f,h),h:'chiều cao của ảnh',a:h*x/d,u:'cm',w:[h*d/x,h*x/f,h*f/d],s:`${gAO(d,f,x)} ${AB} = ${so(h)}·${so(x)}/${d} = ${so(h*x/d)} cm.`}}],
  hpk:['VD',r=>{const [d,f,x,h]=r.pick(tich(PK,[2,3,4,5,6]).map(([a,h])=>[...a,h]).filter(([d,f,x,h])=>tk(h*x/d)));return{d:deTK(1,d,f,h),h:'chiều cao của ảnh',a:h*x/d,u:'cm',w:[h*d/x,h*x/f,h],s:`${gPK(d,f,x)} ${AB} = ${so(h)}·${so(x)}/${d} = ${so(h*x/d)} cm.`}}],
  ftim:['VDC',r=>{const [d,f,x]=r.pick(TH_);const g=lam(x/d,4);return{d:`Vật sáng đặt vuông góc với trục chính của một thấu kính hội tụ, cách thấu kính ${d} cm. Ảnh rõ nét trên màn đặt cách thấu kính ${so(x)} cm.`,h:'tiêu cự của thấu kính',a:f,u:'cm',w:[(d+x)/2,Math.abs(d-x)||4*f,(d+x)/4===f?3*f:(d+x)/4],s:`${AB}/AB = ${so(x)}/${d} = (${so(x)} − f)/f, suy ra f = ${d}·${so(x)}/(${d} + ${so(x)}) = ${f} cm.`}}],
  L:['VDC',r=>{const [f,k]=r.pick(tich([6,8,9,10,12,15,18,20],[2,3,4,5]).filter(([f,k])=>tk(f*(k+1)/k)));const d=f*(k+1)/k,x=f*(k+1);return{d:`Vật sáng đặt vuông góc với trục chính của thấu kính hội tụ, cách thấu kính ${so(d)} cm. Ảnh thật của vật cao gấp ${k} lần vật.`,h:'tiêu cự của thấu kính',a:f,u:'cm',w:[k*d,d,d+x],s:`d′ = ${k}·${so(d)} = ${so(x)} cm; (d′ − f)/f = ${k} nên f = d′/${k+1} = ${f} cm.`}}]
});
DB(10,{
  d1:['TH',r=>{const [G,f]=r.pick([[2,12.5],[2.5,10],[5,5],[4,6.25]]);return{d:`Một học sinh dùng kính lúp có ghi ${so(G)}x để quan sát một con kiến.`,i:[
    [`Tiêu cự của kính là ${so(f)} cm.`,`Tiêu cự của kính là ${so(25*G)} cm.`,`f = 25/${so(G)} = ${so(f)} cm.`],
    [`Khi quan sát, con kiến phải cách kính không quá ${so(f)} cm.`,`Khi quan sát, con kiến phải cách kính hơn ${so(2*f)} cm.`,'Vật phải đặt trong khoảng tiêu cự (tối đa là ở tiêu điểm).'],
    ['Ảnh của con kiến là ảnh ảo, cùng chiều với vật.','Ảnh của con kiến là ảnh thật, ngược chiều với vật.','Kính lúp cho ảnh ảo, cùng chiều, lớn hơn vật.'],
    [`Dùng kính lúp ghi ${so(2*G)}x thì tiêu cự nhỏ hơn.`,`Dùng kính lúp ghi ${so(2*G)}x thì tiêu cự lớn hơn.`,'G càng lớn thì f càng nhỏ.']]}}],
  d2:['VD',r=>{const [d,f,x,h]=r.pick(tich(TH_.filter(x=>x[0]!==2*x[1]),[2,3,4]).map(([a,h])=>[...a,h]).filter(([d,f,x,h])=>tk(h*x/d)));return{d:deTK(0,d,f,h),i:[
    ['Ảnh của vật là ảnh thật, ngược chiều.','Ảnh của vật là ảnh ảo, cùng chiều.',`d > f (${d} cm > ${f} cm).`],
    [`Ảnh cách thấu kính ${so(x)} cm.`,`Ảnh cách thấu kính ${so(x+f)} cm.`,gTH(d,f,x)],
    [`Ảnh cao ${so(h*x/d)} cm.`,`Ảnh cao ${so(2*h*x/d)} cm.`,`${AB} = ${h}·${so(x)}/${d} = ${so(h*x/d)} cm.`],
    [`Đưa vật vào cách thấu kính ${so(f/2)} cm thì không hứng được ảnh trên màn.`,`Đưa vật vào cách thấu kính ${so(f/2)} cm thì vẫn hứng được ảnh trên màn.`,'Khi đó d < f, ảnh là ảnh ảo.']]}}],
  d3:['VD',r=>{const [d,f,x,h]=r.pick(tich(PK,[2,3,4,6]).map(([a,h])=>[...a,h]).filter(([d,f,x,h])=>tk(h*x/d)));return{d:deTK(1,d,f,h),i:[
    ['Ảnh của vật là ảnh ảo.','Ảnh của vật là ảnh thật.','Thấu kính phân kì luôn cho ảnh ảo của vật sáng.'],
    [`Ảnh cách thấu kính ${so(x)} cm.`,`Ảnh cách thấu kính ${so(x+f)} cm.`,gPK(d,f,x)],
    [`Ảnh cao ${so(h*x/d)} cm.`,`Ảnh cao ${so(lam(h*d/x,1))} cm.`,`${AB} = ${h}·${so(x)}/${d} = ${so(h*x/d)} cm.`],
    ['Đưa vật lại gần thấu kính thì ảnh lớn dần nhưng vẫn nhỏ hơn vật.','Đưa vật lại gần thấu kính thì ảnh có lúc lớn hơn vật.','Ảnh qua thấu kính phân kì luôn nhỏ hơn vật.']]}}]
});
TA(10,{
  t1:['VD',r=>{const [d,f,x,h]=r.pick(tich([[30,10],[30,12],[36,12],[20,12],[30,20],[24,8],[15,10],[45,30]],[2,3,4]).map(([[d,f],h])=>[d,f,d*f/(d-f),h]).filter(([d,f,x,h])=>tk(h*x/d)));return{d:deTK(0,d,f,h),p:[
    [`Vẽ ảnh ${AB} của vật (theo tỉ lệ tuỳ chọn).`,[['Vẽ đúng hai tia đặc biệt từ B',.25],[`Vẽ đúng ảnh ${AB}, vuông góc với trục chính${hinhTK(d,f,4)}`,.25]]],
    ['Tính khoảng cách từ ảnh đến thấu kính và chiều cao của ảnh.',[[`${AB}/AB = d′/${d} = (d′ − ${f})/${f}, suy ra d′ = ${so(x)} cm`,.25],[`${AB} = ${h}·${so(x)}/${d} = ${so(h*x/d)} cm`,.25]]]]}}],
  t2:['VD',r=>{const [G,f,d]=r.pick([[2.5,10,8],[2.5,10,5],[5,5,4],[2,12.5,10],[5,5,3]]),x=d*f/(f-d);return{d:`Một kính lúp có ghi ${so(G)}x. Vật nhỏ cao 2 mm đặt cách kính ${so(d)} cm, vuông góc với trục chính.`,p:[
    ['Tính tiêu cự của kính. Ảnh của vật là ảnh thật hay ảnh ảo?',[[`f = 25/${so(G)} = ${so(f)} cm`,.25],[`d = ${so(d)} cm < f nên ảnh ảo`,.25]]],
    ['Tính chiều cao của ảnh.',[[`d′/${so(d)} = (d′ + ${so(f)})/${so(f)}, suy ra d′ = ${so(x)} cm`,.25],[`Ảnh cao 2·${so(x)}/${so(d)} = ${so(2*x/d)} mm`,.25]]]]}}]
});
}
