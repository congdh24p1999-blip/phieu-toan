/* Trung bình cộng của hai số: san cho hai cột bằng nhau */
moPhong({a:4,x:8,dap:[[4,8],[3,9],[5,5]],
  ve(a,b){const z=26,y0=330,t=a+b,k=t/2;let s='';for(let i=0;i<a;i++)s+=tO(80,y0-(i+1)*z,60,z,'accent');for(let i=0;i<b;i++)s+=tO(210,y0-(i+1)*z,60,z,'pen');
    s+=tL(40,y0,310,y0,'t')+tT(110,y0+24,a)+tT(240,y0+24,b)+tL(50,y0-k*z,300,y0-k*z,'d','stroke-dasharray="7 5"')+(t%2?'':tT(320,y0-k*z+5,k));
    return{svg:s,chu:`Tổng: ${a} + ${b} = ${t}.<br>`+(t%2?`${t} không chia hết cho 2, em thử hai số khác.`:`Trung bình cộng: (${a} + ${b}) : 2 = <b>${k}</b>.<br>`+(a===b?'Hai số bằng nhau thì trung bình cộng bằng chính số đó.':`Chuyển ${Math.abs(a-b)/2} ô từ cột cao sang cột thấp thì hai cột bằng nhau.`))}},
  tt:[['Tìm trung bình cộng của 4 và 8.',(a,b)=>a===4&&b===8],['Tìm trung bình cộng của 3 và 9.',(a,b)=>a===3&&b===9],['Tạo hai số bằng nhau có trung bình cộng là 5.',(a,b)=>a===5&&b===5]]});
