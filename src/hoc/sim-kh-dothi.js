/* Đồ thị quãng đường – thời gian: đi 2 giờ, nghỉ 1 giờ, đi tiếp với tốc độ 30 km/h */
moPhong({a:40,x:1.5,dap:[[40,2.5],[50,2],[40,4]],oa:v=>v+' km/h',ox:v=>simSo(v,2)+' giờ',
  ve(v,t){const S=u=>u<=2?v*u:u<=3?2*v:2*v+30*(u-3),s0=S(t),X=u=>46+u*56,Y=s=>338-s*1.12,XE=s=>30+s*1.55;
    let s=lNen(12,338,74)+lXe(XE(s0),74)+lC(XE(s0),46,simSo(s0)+' km','accent',XE(s0)>300?'end':XE(s0)<50?'start':'middle');
    for(let i=1;i<=5;i++)s+=lT(X(i),338,X(i),118,'l')+`<text x="${X(i)}" y="354" text-anchor="middle">${i}</text>`;
    for(let k=40;k<=160;k+=40)s+=lT(46,Y(k),326,Y(k),'l')+`<text x="40" y="${Y(k)+4}" text-anchor="end">${k}</text>`;
    s+=lTr(46,338,284,226,'t (giờ)','s (km)').replace(/y="369"/,'y="372"');
    s+=lDt(S,0,5,X,Y,'t','stroke-dasharray="4 5"',100)+(t>0?lDt(S,0,t,X,Y,'c','',100):'')+simCham(X(t),Y(s0),'','var(--accent)');
    const nghi=t>2&&t<=3,g=t<=2?'chạy '+v+' km/h':nghi?'đang nghỉ':'chạy 30 km/h';
    s+=lD(396,`Sau ${simSo(t,2)} giờ: s = ${simSo(s0)} km`,'accent',17)+lD(420,`Lúc này xe ${g}.`,nghi?'pen':'ink',15);
    return{svg:s,chu:nghi?'Đoạn nằm ngang: thời gian vẫn trôi mà quãng đường không tăng, xe <b>đứng yên</b>.':t<=2?`Đoạn nghiêng thứ nhất: mỗi giờ đi thêm ${v} km.`:`${v>30?'Đoạn này thoải hơn đoạn đầu nên xe chạy chậm hơn':v<30?'Đoạn này dốc hơn đoạn đầu nên xe chạy nhanh hơn':'Đoạn này dốc như đoạn đầu'}. Tốc độ trung bình tính cả lúc nghỉ: ${simSo(s0)} : ${simSo(t,2)} ${xx(s0/t)} ${simSo(s0/t)} km/h.`}},
  tt:[['Đưa xe đến lúc đang nghỉ.',(v,t)=>t>2&&t<3],['Chọn tốc độ để sau 2 giờ đi được 100 km.',(v,t)=>v===50&&t===2],['Với tốc độ đầu 40 km/h, tìm lúc xe đi được 110 km.',(v,t)=>v===40&&t===4]]});
