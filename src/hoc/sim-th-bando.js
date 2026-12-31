/* Tỉ lệ bản đồ */
moPhong({a:4,x:500,dap:[[4,100],[6,500],[5,1000]],oa:v=>v+' cm',ox:v=>`1 : ${tN(v*1000)}`,
  ve(c,t){const km=c*t/100,x0=30,u=29;let s=tO(15,50,320,150,'',1)+tL(x0,150,x0+c*u,95,'c')+tC(x0,150,6,'pen',1)+tC(x0+c*u,95,6,'pen',1)+tT(x0+4,176,'A')+tT(x0+c*u,82,'B')+tT(175,40,'Bản đồ','')+tT(x0+c*u/2+6,150,c+' cm');
    s+=tL(20,330,330,330,'t');for(let i=0;i<=10;i++)s+=tL(25+i*30,324,25+i*30,336,'t')+(i%2?'':tT(25+i*30,354,i*10,''));s+=tL(25,330,25+km*3,330,'p','style="stroke-width:6"')+tT(175,300,`Ngoài thực tế: ${tN(km)} km`)+tT(175,380,'(thước tính bằng ki-lô-mét)','');
    return{svg:s,chu:`1 cm trên bản đồ là ${tN(t*1000)} cm = ${tN(t/100)} km ngoài thực tế.<br>${c} × ${tN(t*1000)} = ${tN(c*t*1000)} (cm) = <b>${tN(km)} km</b>.`}},
  tt:[['Trên bản đồ 1 : 100 000, hai điểm cách nhau 4 cm. Độ dài thật là bao nhiêu?',(c,t)=>c===4&&t===100],['Tạo quãng đường thật dài 30 km trên bản đồ 1 : 500 000.',(c,t)=>c===6&&t===500],['Quãng đường thật dài 50 km, trên bản đồ 1 : 1 000 000 dài mấy xăng-ti-mét?',(c,t)=>c===5&&t===1000]]});
