/* Số có bốn chữ số: thẻ nghìn, trăm, chục, đơn vị */
moPhong({a:23,x:45,dap:[[40,5],[99,99],[10,50]],oa:v=>v+' trăm',ox:v=>v,
  ve(h,k){const n=h*100+k,C=[Math.floor(h/10),h%10,Math.floor(k/10),k%10],G=[1000,100,10,1],M=['pen','accent','ok','muted'],L=['Nghìn','Trăm','Chục','Đơn vị'];let s='';
    C.forEach((c,i)=>{const x=10+i*84;s+=tO(x,30,80,250,'')+tT(x+40,22,L[i],'');for(let j=0;j<c;j++)s+=tO(x+13,38+j*23,54,20,M[i],.45,'rx="5"')+tT(x+40,53+j*23,tN(G[i]),'','style="font-size:14px"');s+=tT(x+40,272,c,'n','style="font-size:24px"')});
    const D=C.map((c,i)=>c?tN(c*G[i]):'').filter(Boolean).join(' + ');
    return{svg:s+tT(175,330,tN(n),'n','style="font-size:30px"'),chu:`${tN(n)} gồm ${C[0]} nghìn, ${C[1]} trăm, ${C[2]} chục, ${C[3]} đơn vị.<br>${tN(n)} = ${D}.${n===9999?'<br>Thêm 1 nữa là <b>10 000</b>.':''}`}},
  tt:[['Tạo số 4 005.',(h,k)=>h===40&&k===5],['Tạo số lớn nhất có bốn chữ số.',(h,k)=>h===99&&k===99],['Tạo số gồm 1 nghìn và 5 chục.',(h,k)=>h===10&&k===50]]});
