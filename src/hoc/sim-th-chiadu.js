/* Phép chia hết, phép chia có dư: xếp bánh vào hộp */
moPhong({a:17,x:5,dap:[[20,4],[23,7],[26,9]],oa:v=>v+' cái',ox:v=>v+' cái',
  ve(n,k){const q=Math.floor(n/k),d=n%k,c=3,h=Math.ceil(k/c),w=62,H=h*18+10,tr=5;let s='';for(let i=0;i<q;i++){const x=12+(i%tr)*(w+4),y=20+Math.floor(i/tr)*(H+6);s+=tO(x,y,w,H,'accent',.15,'rx="8"');for(let j=0;j<k;j++)s+=tC(x+13+(j%c)*18,y+14+Math.floor(j/c)*18,7,'accent',.85)}
    const y2=20+Math.ceil(q/tr)*(H+6)+16;for(let j=0;j<d;j++)s+=tC(24+j*22,y2,8,'pen',.9);if(d)s+=tT(30+d*22+34,y2+5,`thừa ${d} cái`,'');
    return{svg:s+tT(175,350,`${n} : ${k} = ${q}${d?` (dư ${d})`:''}`,'n','style="font-size:22px"'),chu:`Xếp đầy được ${q} hộp, ${d?`còn thừa ${d} cái`:'vừa hết'}.<br><b>${n} : ${k} = ${q}${d?` (dư ${d})`:''}</b>: ${d?`phép chia có dư, số dư ${d} bé hơn số chia ${k}`:'phép chia hết'}.<br>Thử lại: ${k} × ${q}${d?` + ${d}`:''} = ${n}.`}},
  tt:[['Tính 20 : 4.',(n,k)=>n===20&&k===4],['Tính 23 : 7.',(n,k)=>n===23&&k===7],['Tạo phép chia có số dư bằng 8.',(n,k)=>n%k===8]]});
