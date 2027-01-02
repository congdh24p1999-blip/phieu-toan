/* Câu số học, suy luận toán học (không có trong ngân hàng lớp 10–12) cho đề TSA, V-ACT. */
const {CHUM,f,i_,mu,M,MS,S}=require('./nen.js');
const C1=(ma,ten,loai,gen)=>CHUM(loai==='dien'?'so-dien':'so-mot',ma,ten,'',r=>({q:[gen(r)]}));
const gcd=(a,b)=>b?gcd(b,a%b):a,bcnn=(a,b)=>a*b/gcd(a,b);

C1('s-chuso','Chữ số tận cùng','mot',r=>{const a=r.pick([2,3,7,8]),n=2027-r.int(0,3),c=[1,2,3,4].map(k=>a**k%10),d=c[(n-1)%4];
  return MS(r,`Chữ số tận cùng của ${mu(a,n)} là`,d,[...c.filter(x=>x!==d)],`Chữ số tận cùng của luỹ thừa cơ số ${a} lặp theo chu kì 4: ${c.join(', ')}. ${n} chia 4 dư ${n%4} nên chữ số tận cùng là ${d}.`,{k:0})});
C1('s-chan','Đèn nháy cùng lúc','mot',r=>{const [a,b,c]=r.pick([[12,18,20],[15,20,24],[10,12,18]]),m=bcnn(bcnn(a,b),c);
  return MS(r,`Ba đèn nháy sau mỗi ${a} giây, ${b} giây và ${c} giây. Lúc 20 giờ cả ba đèn cùng nháy. Sau ít nhất bao nhiêu giây thì cả ba đèn lại cùng nháy?`,m,[a*b*c,bcnn(a,b),m*2,a+b+c],`Số giây là bội chung nhỏ nhất của ${a}, ${b}, ${c}, bằng ${m}.`,{dv:'giây',k:0})});
C1('s-canchi','Chu kì Can Chi','mot',r=>{const CAN=['Canh','Tân','Nhâm','Quý','Giáp','Ất','Bính','Đinh','Mậu','Kỷ'],CHI=['Thân','Dậu','Tuất','Hợi','Tý','Sửu','Dần','Mão','Thìn','Tỵ','Ngọ','Mùi'],n=r.pick([2035,2040,2045,2050,2042]),t=y=>CAN[y%10]+' '+CHI[y%12];
  return M(r,`Tên năm âm lịch ghép từ 10 can (${[4,5,6,7,8,9,0,1,2,3].map(i=>CAN[i]).join(', ')}) và 12 chi (${[4,5,6,7,8,9,10,11,0,1,2,3].map(i=>CHI[i]).join(', ')}), mỗi năm cả can và chi đều chuyển sang tên kế tiếp. Năm 2027 là năm Đinh Mùi. Năm ${n} là năm`,t(n),[CAN[(n+1)%10]+' '+CHI[n%12],CAN[n%10]+' '+CHI[(n+2)%12],CAN[(n+8)%10]+' '+CHI[(n+10)%12]],`${n} − 2027 = ${n-2027}. Can: ${n-2027} chia 10 dư ${(n-2027)%10}, từ Đinh đếm tới được ${CAN[n%10]}. Chi: ${n-2027} chia 12 dư ${(n-2027)%12}, từ Mùi đếm tới được ${CHI[n%12]}.`)});
C1('s-chiahet','Đếm số chia hết','dien',r=>{const [a,b]=r.pick([[3,5],[4,6],[2,7],[6,8]]),n=r.pick([200,300,500]),m=bcnn(a,b),x=Math.floor(n/a),y=Math.floor(n/b),z=Math.floor(n/m);
  return S(`Từ 1 đến ${n} có bao nhiêu số nguyên chia hết cho ${a} hoặc cho ${b}?`,x+y-z,`Chia hết cho ${a}: ${x} số; cho ${b}: ${y} số; cho cả hai (chia hết cho ${m}): ${z} số. Số cần tìm: ${x} + ${y} − ${z} = ${x+y-z}.`)});
C1('s-dirichlet','Nguyên lí Dirichlet','mot',r=>{const k=r.int(4,7),m=r.int(3,5),v=k*(m-1)+1;
  return MS(r,`Một hộp có rất nhiều viên bi gồm ${k} màu. Phải lấy ra ít nhất bao nhiêu viên (không nhìn) để chắc chắn có ${m} viên cùng màu?`,v,[k*m,k*(m-1),k+m,(m-1)*k+2],`Trường hợp xấu nhất: mỗi màu đã lấy ${m-1} viên, tức ${k}·${m-1} = ${k*(m-1)} viên. Lấy thêm 1 viên thì chắc chắn có ${m} viên cùng màu.`,{dv:'viên',k:0})});
C1('s-congviec','Cùng làm một việc','dien',r=>{const [a,b]=r.pick([[6,3],[12,6],[10,15],[20,30],[12,4]]),v=a*b/(a+b);
  return S(`Máy thứ nhất làm xong một việc trong ${a} giờ, máy thứ hai làm xong việc đó trong ${b} giờ. Hai máy cùng làm thì sau bao nhiêu giờ xong việc?`,v,`Mỗi giờ hai máy làm được 1/${a} + 1/${b} = 1/${f(v)} công việc nên cần ${f(v)} giờ.`)});
C1('s-phandao','Mệnh đề tương đương','mot',r=>{const [p,q,kp,kq]=r.pick([['trời mưa','đường trơn','trời không mưa','đường không trơn'],['một số chia hết cho 6','số đó chia hết cho 3','số đó không chia hết cho 6','một số không chia hết cho 3'],['bạn An được nghỉ học','bạn An đi bơi','bạn An không được nghỉ học','bạn An không đi bơi']]);
  return M(r,`Mệnh đề nào tương đương với mệnh đề “Nếu ${p} thì ${q}”?`,`Nếu ${kq} thì ${kp}.`,[`Nếu ${kp.replace('số đó','một số')} thì ${kq.replace('một số','số đó')}.`,`Nếu ${q.replace('số đó','một số')} thì ${p.replace('một số','số đó')}.`,`${p[0].toUpperCase()+p.slice(1)} khi và chỉ khi ${q}.`],'P ⇒ Q tương đương với mệnh đề phản đảo: không Q ⇒ không P. Mệnh đề đảo và mệnh đề phủ định hai vế không tương đương với mệnh đề ban đầu.')});
C1('s-bieuthuc','Giá trị của biểu thức đối xứng','dien',r=>{const s=r.int(3,7),p=r.int(1,2)*(r.chance(.5)?1:-1),v=s**3-3*s*p,x=i_('x'),y=i_('y');
  return S(`Cho hai số thực ${x}, ${y} thoả mãn ${x} + ${y} = ${s} và ${x}${y} = ${f(p)}. Giá trị của ${mu(x,3)} + ${mu(y,3)} bằng bao nhiêu?`,v,`x³ + y³ = (x + y)³ − 3xy(x + y) = ${s**3} ${p>0?'−':'+'} ${Math.abs(3*s*p)} = ${f(v)}.`)});
C1('s-dongho','Số dư và ngày trong tuần','mot',r=>{const T=['Chủ nhật','thứ Hai','thứ Ba','thứ Tư','thứ Năm','thứ Sáu','thứ Bảy'],n=r.pick([100,150,200,365]),d=r.int(1,6),v=T[(d+n)%7],H=s=>s[0].toUpperCase()+s.slice(1);
  return M(r,`Hôm nay là ${T[d]}. Sau ${n} ngày nữa là`,H(v),[1,2,6].map(k=>H(T[(d+n+k)%7])),`${n} chia 7 dư ${n%7} nên ngày cần tìm là ${n%7} ngày sau ${T[d]}, tức ${v}.`)});
