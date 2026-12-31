/* Tìm hai số khi biết tổng (hiệu) và tỉ số: sơ đồ đoạn thẳng */
{const H=BIEN==='hieu',S=H?60:120;
moPhong({a:2,x:3,dap:H?[[2,5],[1,4],[1,2]]:[[3,5],[1,3],[1,7]],oa:v=>v+' phần',ox:v=>v+' phần',chan:(a,x)=>[a,Math.max(x,a+1)],
  ve(a,b){const p=H?b-a:a+b,m=S/p,u=270/7,x0=50,D=(y,k,t,v)=>{let s=tL(x0,y,x0+k*u,y);for(let i=0;i<=k;i++)s+=tL(x0+i*u,y-9,x0+i*u,y+9);return s+tT(x0+k*u/2,y-18,v)+tT(24,y+5,t,'')},chan=Number.isInteger(m)?'':'≈ ';
    let s=D(110,a,'Bé',chan+tN(m*a,1))+D(230,b,'Lớn',chan+tN(m*b,1));
    if(H)s+=tL(x0+a*u,110,x0+b*u,110,'p','style="stroke-width:2" stroke-dasharray="6 5"')+tT(x0+(a+b)*u/2,138,'hơn 60','n','style="fill:var(--pen)"');else s+=tT(175,300,'Cả hai số: 120','n','style="fill:var(--pen)"');
    return{svg:s+tT(175,350,`${H?`${b} - ${a}`.replace('-','−'):`${a} + ${b}`} = ${p} (phần)`,'n'),
      chu:`Tỉ số của số bé và số lớn là ${tF(a,b)}.<br>${H?'Hiệu':'Tổng'} số phần: ${H?`${b} − ${a}`:`${a} + ${b}`} = ${p} (phần).<br>`+(Number.isInteger(m)?`Một phần: ${S} : ${p} = ${m}.<br>Số bé: ${m} × ${a} = <b>${m*a}</b>; số lớn: ${m} × ${b} = <b>${m*b}</b>.`:`${S} : ${p} không được số tự nhiên, em thử tỉ số khác.`)}},
  tt:H?[[`Hiệu 60, tỉ số ${tF(2,5)}. Tìm hai số.`,(a,b)=>a===2&&b===5],['Hiệu 60, số lớn gấp 4 lần số bé. Tìm hai số.',(a,b)=>a===1&&b===4],['Tạo trường hợp số bé đúng bằng hiệu.',(a,b)=>a===b-a]]
    :[[`Tổng 120, tỉ số ${tF(3,5)}. Tìm hai số.`,(a,b)=>a===3&&b===5],['Tổng 120, số lớn gấp 3 lần số bé. Tìm hai số.',(a,b)=>a===1&&b===3],['Tạo trường hợp số bé bằng 15.',(a,b)=>a===1&&b===7]]});}
