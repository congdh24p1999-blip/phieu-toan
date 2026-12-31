moPhong({a:20,x:2000,dap:[[30,2000],[25,2000],[10,3000]],oa:v=>v+'%',ox:v=>simSo(v),
  ve(a,N){const at=a/5,A=N*a/100,G=N/2-A,K=[['A','T'],['G','C'],['T','A'],['C','G']];let s='';
    /* rải đều cặp A–T trong 10 cặp */
    for(let i=0,d=0;i<10;i++){const la=Math.floor((i+1)*at/10+1e-9)>d;if(la)d++;const [p,q]=K[la?(i%2?2:0):(i%2?3:1)],y=40+i*22,m=la?'accent':'ok';
      s+=`<rect x="96" y="${y-9}" width="34" height="18" rx="4" style="fill:var(--${m})"/><rect x="190" y="${y-9}" width="34" height="18" rx="4" style="fill:var(--${m})"/>`;
      for(let k=0;k<(la?2:3);k++)s+=lT(134,y+(k-(la?.5:1))*5,186,y+(k-(la?.5:1))*5,'t','stroke-dasharray="4 3"');
      s+=`<text x="113" y="${y+5}" text-anchor="middle" style="fill:var(--surface);font-weight:700">${p}</text><text x="207" y="${y+5}" text-anchor="middle" style="fill:var(--surface);font-weight:700">${q}</text>`}
    s+=`<path d="M92 28V250M228 28V250" style="stroke:var(--muted);stroke-width:6;stroke-linecap:round"/>`+lC(92,22,"5′")+lC(92,268,"3′")+lC(228,22,"3′")+lC(228,268,"5′")+`<text x="246" y="120">A–T: 2 liên kết</text><text x="246" y="142">G–C: 3 liên kết</text>`;
    const H=2*A+3*G;
    return{svg:s+lD(300,`A = T = ${simSo(A)}`,'accent',17)+`<text x="180" y="300" style="fill:var(--ok);font-size:17px;font-weight:700">G = C = ${simSo(G)}</text>`+lD(328,`%G = 50% − ${a}% = ${50-a}%`,'ink',15)+lD(354,`H = 2A + 3G = ${simSo(H)}`,'pen',17)+lD(380,`Dài ${simSo(N/2)} · 0,34 = ${simSo(N/2*.34)} nm`,'ink',15)+`<text x="14" y="406">Hình vẽ 10 cặp đại diện đúng tỉ lệ A–T và G–C.</text>`,
      chu:`Cùng ${simSo(N)} nucleotide, càng nhiều cặp G–C thì càng nhiều liên kết hydrogen, phân tử càng <b>bền</b> với nhiệt.`}},
  tt:[['Tạo gene 2 000 nucleotide có 600 nucleotide loại A.',(a,N)=>N===2000&&a===30],['Tạo gene có số A bằng số G.',a=>a===25],['Tạo gene dài 510 nm bền nhất với nhiệt.',(a,N)=>N===3000&&a===10]]});
