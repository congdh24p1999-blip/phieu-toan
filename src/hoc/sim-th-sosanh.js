/* So sánh phân số có mẫu 4 với phân số có mẫu 8 */
moPhong({a:3,x:5,dap:[[3,5],[2,4],[2,5]],oa:v=>v+'/4',ox:v=>v+'/8',
  ve(a,b){const B=(y,t,m,c)=>{let s='';for(let j=0;j<m;j++)s+=tO(25+j*300/m,y,300/m,56,j<t?c:'',.5);return s},d=2*a>b?'>':2*a<b?'<':'=';
    return{svg:tT(175,56,`${a}/4`)+B(70,a,4,'accent')+tT(175,176,`${b}/8`)+B(190,b,8,'pen')+tL(25+75*a,62,25+75*a,256,'c','stroke-dasharray="6 5" style="stroke-width:1.6"')+tT(175,310,`${a}/4 ${d.replace('<','&lt;').replace('>','&gt;')} ${b}/8`,'n','style="font-size:24px"'),
      chu:`Quy đồng: ${tF(a,4)} = ${tF(2*a,8)}.<br>So sánh ${2*a} với ${b}: ${tF(a,4)} <b>${d.replace('<','&lt;').replace('>','&gt;')}</b> ${tF(b,8)}.`}},
  tt:[[`So sánh ${tF(3,4)} và ${tF(5,8)}.`,(a,b)=>a===3&&b===5],[`Tìm phân số có mẫu số 8 bằng ${tF(2,4)}.`,(a,b)=>a===2&&b===4],[`Tạo phân số có mẫu số 8 lớn hơn ${tF(2,4)} nhưng bé hơn ${tF(3,4)}.`,(a,b)=>a===2&&b===5]]});
