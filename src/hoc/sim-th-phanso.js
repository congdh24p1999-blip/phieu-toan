/* Phân số: hình tròn chia phần bằng nhau, tô màu */
moPhong({a:4,x:1,dap:[[4,3],[8,4],[6,6]],oa:v=>v+' phần',ox:v=>v+' phần',chan:(m,t)=>[m,Math.min(m,t)],
  ve(m,t){const R=125,c=[175,165],P=g=>[c[0]+R*Math.sin(g),c[1]-R*Math.cos(g)].map(v=>v.toFixed(1)).join(' ');let s='';for(let i=0;i<m;i++)s+=`<path d="M175 165L${P(i*2*Math.PI/m)}A${R} ${R} 0 0 1 ${P((i+1)*2*Math.PI/m)}Z" fill="var(--${i<t?'accent':'surface'})" fill-opacity="${i<t?.55:1}" stroke="var(--ink)" stroke-width="1.6"/>`;
    return{svg:s+tT(175,345,`${t}/${m}`,'n','style="font-size:30px"'),chu:`Chia thành ${m} phần bằng nhau, tô ${t} phần: đã tô ${tF(t,m)} hình.<br>${t===m?'Tô hết cả hình: '+tF(t,m)+' = 1.':`Còn ${tF(m-t,m)} hình chưa tô.`}`}},
  tt:[[`Tô ${tF(3,4)} hình tròn.`,(m,t)=>m===4&&t===3],[`Chia 8 phần rồi tô đúng một nửa hình tròn.`,(m,t)=>m===8&&t===4],['Tạo phân số bằng 1 có mẫu số 6.',(m,t)=>m===6&&t===6]]});
