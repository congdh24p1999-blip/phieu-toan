/* x²/((a − x)(b − x)) = 4 → 3x² − 4(a + b)x + 4ab = 0 */
{const x_=(a,b)=>(4*(a+b)-Math.sqrt(16*(a+b)**2-48*a*b))/6;
moPhong({a:2,x:1.5,dap:[[1,1],[1,2],[1,3]],oa:v=>simSo(v)+' mol',ox:v=>simSo(v)+' mol',
  ve(a,b){const e=x_(a,b),H=100*e/Math.min(a,b),B=250,k=38,T=[['acid',a,a-e],['alcohol',b,b-e],['ester',0,e],['nước',0,e]];let s='';
    T.forEach(([t,d,c],i)=>{const x=28+i*78;s+=`<rect x="${x}" y="${(B-d*k).toFixed(1)}" width="26" height="${(d*k).toFixed(1)}" fill="var(--line)"/><rect x="${x+29}" y="${(B-c*k).toFixed(1)}" width="26" height="${(c*k).toFixed(1)}" fill="var(--${i===2?'pen':'accent'})"/><text class="n" x="${x+42}" y="${(B-c*k-6).toFixed(1)}" text-anchor="middle" style="font-size:13px">${simSo(c,2)}</text>`+lC(x+27,B+20,t,'ink')});
    return{svg:s+lT(16,B,336,B,'t')+`<rect x="40" y="290" width="14" height="14" fill="var(--line)"/><text x="60" y="302">lúc đầu</text><rect x="150" y="290" width="14" height="14" fill="var(--accent)"/><text x="170" y="302">lúc cân bằng (mol)</text>`
        +lD(338,`Ester thu được: ${simSo(e,2)} mol`,'pen',17)+lD(366,a===b?'Hai chất đầu bằng nhau':`Chất thiếu: ${a<b?'acid':'alcohol'} (${simSo(Math.min(a,b))} mol)`,'ink',15)+lD(394,`Hiệu suất ≈ ${Math.round(H)}%`,'accent',17),
      chu:a===b?'Hai chất đầu bằng nhau thì hiệu suất luôn khoảng <b>67%</b>, dù lấy nhiều hay ít.':`Chất ${a<b?'alcohol':'acid'} dư càng nhiều, cân bằng càng chuyển dịch theo chiều tạo ester, nên hiệu suất tính theo chất thiếu càng <b>cao</b>.`}},
  tt:[['Lấy 1 mol mỗi chất, đọc hiệu suất.',(a,b)=>a===1&&b===1],['Dùng 2 mol ethanol, chỉnh lượng acid để hiệu suất vượt 80%.',(a,b)=>b===2&&100*x_(a,b)/Math.min(a,b)>80],['Dùng 1 mol acid, tăng ethanol để hiệu suất vượt 90%.',(a,b)=>a===1&&100*x_(a,b)/Math.min(a,b)>90]]});}
