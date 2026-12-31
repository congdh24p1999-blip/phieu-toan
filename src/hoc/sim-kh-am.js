/* Độ to và độ cao của âm trên màn hình dao động kí; âm mẫu: biên độ 3, tần số 300 Hz */
moPhong({a:3,x:200,dap:[[5,300],[3,100],[1,500]],oa:v=>v+' ô',ox:v=>v+' Hz',
  ve(A,f){const X=t=>20+t*31,Y=v=>160-v*24,F=(b,g)=>t=>b*Math.sin(2*Math.PI*g*t/1000);let s=`<rect x="20" y="28" width="310" height="264" rx="8" style="fill:var(--accent-soft);stroke:var(--muted);stroke-width:1.5"/>`;
    for(let i=1;i<10;i++)s+=lT(X(i),28,X(i),292,'l');for(let k=-5;k<=5;k++)s+=lT(20,Y(k),330,Y(k),k?'l':'t');
    s+=lDt(F(3,300),0,10,X,Y,'t',lK,200)+lDt(F(A,f),0,10,X,Y,'c','',240);
    s+=lT(8,Y(0),8,Y(A),'p')+`<text x="20" y="312">mỗi ô ngang: 1 ms</text><text x="330" y="312" text-anchor="end">nét đứt: âm mẫu 300 Hz</text>`;
    const to=A>3?'to hơn':A<3?'nhỏ hơn':'to bằng',cao=f>300?'cao hơn':f<300?'thấp hơn':'cao bằng';
    s+=lD(344,`Trong 10 ms có ${simSo(f/100)} dao động`,'ink',16)+lD(369,`Tần số ${f} Hz: ${cao} âm mẫu`,'accent',16)+lD(394,`Biên độ ${A} ô: ${to} âm mẫu`,'pen',16);
    return{svg:s,chu:`Biên độ quyết định <b>độ to</b>, tần số quyết định <b>độ cao</b>. ${A===3&&f===300?'Lúc này âm trùng với âm mẫu.':`Âm này ${to} và ${cao} âm mẫu.`}`}},
  tt:[['Tạo âm to hơn âm mẫu nhưng cao bằng âm mẫu.',(a,f)=>a>3&&f===300],['Tạo âm thấp hơn âm mẫu nhưng to bằng âm mẫu.',(a,f)=>a===3&&f<300],['Tạo âm nhỏ nhất và cao nhất.',(a,f)=>a===1&&f===500]]});
