/* Điểm ở giữa và trung điểm: M chạy trên đoạn thẳng AB */
moPhong({a:10,x:3,dap:[[10,5],[8,4],[12,2]],oa:v=>v+' cm',ox:v=>v+' cm',chan:(a,b)=>[a,Math.min(b,a-1)],
  ve(a,b){const u=25,x0=175-a*u/2,X=k=>x0+k*u,y=150,G=b*2===a;let s='';for(let i=0;i<=a;i++)s+=tL(X(i),y-6,X(i),y+6,'t');
    s+=tL(X(0),y,X(b),y,'c','style="stroke-width:4"')+tL(X(b),y,X(a),y,'p','style="stroke-width:4"')+tC(X(0),y,5,'ink',1)+tC(X(a),y,5,'ink',1)+tC(X(b),y,7,G?'ok':'accent',1)+tT(X(0),y+30,'A')+tT(X(a),y+30,'B')+tT(X(b),y+30,'M')+tT(X(b/2),y-18,b+' cm','')+tT(X((a+b)/2),y-18,a-b+' cm','');
    return{svg:s+tT(175,260,G?'M là trung điểm của AB':'M ở giữa A và B','n','style="font-size:20px"')+(G?'':tT(175,288,'nhưng không là trung điểm','')),chu:`A, M, B thẳng hàng, M ở giữa A và B.<br>AM = ${b} cm, MB = ${a-b} cm.<br>${G?`AM = MB nên <b>M là trung điểm</b> của đoạn thẳng AB.<br>${a} : 2 = ${b} (cm).`:'Hai đoạn không bằng nhau nên M không là trung điểm của AB.'}`}},
  tt:[['AB dài 10 cm. Đặt M vào trung điểm.',(a,b)=>a===10&&b===5],['AB dài 8 cm. Trung điểm cách A mấy xăng-ti-mét?',(a,b)=>a===8&&b===4],['Đặt M ở giữa A và B sao cho MB dài hơn AM đúng 8 cm.',(a,b)=>a-2*b===8]]});
