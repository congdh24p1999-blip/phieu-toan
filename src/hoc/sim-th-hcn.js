/* Hình chữ nhật trên lưới ô 1 cm: chu vi (đi quanh cạnh) hoặc diện tích (đếm ô) */
{const V=BIEN==='chuvi';
moPhong({a:5,x:3,dap:V?[[6,4],[5,5],[8,2]]:[[7,4],[5,5],[8,3]],oa:v=>v+' cm',ox:v=>v+' cm',
  ve(a,b){const z=36,x0=175-a*z/2,y0=40;let s='';for(let i=0;i<a;i++)for(let j=0;j<b;j++)s+=tO(x0+i*z,y0+j*z,z,z,V?'':j===0?'pen':'accent',.3,V?'stroke-opacity=".25"':'');
    if(V)s+=tL(x0,y0,x0+a*z,y0,'c','style="stroke-width:5"')+tL(x0,y0+b*z,x0+a*z,y0+b*z,'c','style="stroke-width:5"')+tL(x0,y0,x0,y0+b*z,'p','style="stroke-width:5"')+tL(x0+a*z,y0,x0+a*z,y0+b*z,'p','style="stroke-width:5"');
    s+=tT(175,28,a+' cm')+tT(a>7?175:x0+a*z+30,a>7?y0+b*z+26:y0+b*z/2+5,(a>7?'rộng ':'')+b+' cm');const S=a===b;
    return{svg:s+tT(175,325,V?`Chu vi: ${2*(a+b)} cm`:`Diện tích: ${a*b} cm²`,'n','style="font-size:22px"'),
      chu:V?`Chu vi là tổng độ dài các cạnh.<br>${S?`Hình vuông: ${a} × 4 = <b>${4*a} cm</b>.`:`(${a} + ${b}) × 2 = <b>${2*(a+b)} cm</b>.`}`:`Mỗi ô vuông nhỏ là 1 cm².<br>Mỗi hàng ${a} ô, có ${b} hàng: ${a} × ${b} = <b>${a*b} cm²</b>.${S?'<br>Đây là hình vuông: cạnh × cạnh.':''}`}},
  tt:V?[['Tạo hình dài 6 cm, rộng 4 cm. Chu vi bằng bao nhiêu?',(a,b)=>a===6&&b===4],['Tạo hình vuông có chu vi 20 cm.',(a,b)=>a===5&&b===5],['Tạo hình khác cũng có chu vi 20 cm.',(a,b)=>a+b===10&&a!==b]]
    :[['Tạo hình có diện tích 28 cm².',(a,b)=>a*b===28],['Tạo hình vuông có diện tích 25 cm².',(a,b)=>a===5&&b===5],['Tạo hình có diện tích 24 cm².',(a,b)=>a*b===24]]});}
