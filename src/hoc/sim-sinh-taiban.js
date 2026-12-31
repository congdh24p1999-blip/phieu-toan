moPhong({a:1,x:1800,dap:[[1,1800],[3,1200],[4,1200]],oa:v=>v+' lần',ox:v=>simSo(v),
  ve(k,N){let s='';const n=2**k;for(let h=0;h<=k;h++){const m=2**h,y=30+h*46,W=330/m;for(let i=0;i<m;i++){const x=10+W*(i+.5),cu1=i===0,cu2=i===m-1,H=30,d=Math.min(5,W*.17),w=Math.min(5,W*.2);
      s+=`<path d="M${(x-d).toFixed(1)} ${y}v${H}" style="stroke:var(--${cu1?'pen':'accent'});stroke-width:${w}"/><path d="M${(x+d).toFixed(1)} ${y}v${H}" style="stroke:var(--${cu2?'pen':'accent'});stroke-width:${w}"/>`}}
    s+=`<path d="M20 272h24" style="stroke:var(--pen);stroke-width:5"/><text x="50" y="277">mạch cũ</text><path d="M130 272h24" style="stroke:var(--accent);stroke-width:5"/><text x="160" y="277">mạch mới tổng hợp</text>`;const cc=N*(n-1);
    return{svg:s+lD(308,`Số DNA con: ${n}`,'accent',18)+lD(334,k?`Còn mạch cũ: 2; chỉ gồm mạch mới: ${n-2}`:'Chưa tái bản','ink',15)+lD(360,`Môi trường cung cấp ${simSo(N)} · (${n} − 1)`,'ink',15)+lD(386,`= ${simSo(cc)} nucleotide`,'ok',18),
      chu:'Mỗi DNA con giữ một mạch của DNA mẹ (<b>bán bảo toàn</b>). Dù tái bản bao nhiêu lần, hai mạch cũ vẫn chỉ nằm trong hai phân tử.'}},
  tt:[['Tái bản một lần: mọi DNA con đều có mạch cũ.',k=>k===1],['Tạo đúng 6 phân tử DNA chỉ gồm mạch mới.',k=>k===3],['Gene 1 200 nucleotide, môi trường cung cấp 18 000 nucleotide.',(k,N)=>N===1200&&k===4]]});
