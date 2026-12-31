{const m=(I,t)=>32*I*t/96500,so=v=>simSo(v).replace(/\B(?=(\d{3})+$)/g,' ');
moPhong({a:1,x:965,dap:[[5,1930],[4,4825],[3,9650]],oa:v=>v+' A',ox:v=>so(v)+" s",
  ve(I,t){const M=m(I,t),ne=I*t/96500,d=2+M*.62;let s='';
    s+=`<rect x="70" y="138" width="210" height="122" style="fill:var(--accent-soft)"/><path class="t" d="M70 108V260H280V108"/>`;
    s+=`<path class="t" d="M120 100V44H160M190 44H230V100"/>`+lT(160,30,160,58,'t')+lT(190,36,190,52,'t','style="stroke-width:5"')+`<text class="n" x="152" y="30" text-anchor="end">+</text><text class="n" x="198" y="30">−</text>`;
    s+=lM(244,52,40,-90,'pen')+`<text x="256" y="76" style="fill:var(--pen);font-weight:700">electron</text>`;
    s+=`<rect x="112" y="98" width="16" height="142" rx="2" style="fill:var(--muted)"/><rect x="222" y="98" width="16" height="142" rx="2" style="fill:var(--muted)"/>`;
    s+=`<rect x="${(222-d).toFixed(1)}" y="140" width="${(16+2*d).toFixed(1)}" height="${(100+Math.min(d,14)).toFixed(1)}" rx="3" style="fill:var(--pen)"/><rect x="222" y="98" width="16" height="142" rx="2" style="fill:var(--muted)"/>`;
    for(let i=0;i<Math.min(16,3+I);i++)s+=`<circle cx="${i%2?103-(i*5)%9:137+(i*7)%10}" cy="${232-(i*37)%92}" r="${3+i%3}" style="fill:var(--surface);stroke:var(--accent);stroke-width:1.5"/>`;
    s+=`<text x="120" y="282" text-anchor="middle" style="font-weight:700;fill:var(--accent)">anode: O₂</text><text x="230" y="282" text-anchor="middle" style="font-weight:700;fill:var(--pen)">cathode: Cu</text>`;
    return{svg:s+lD(314,`n(e) = It : 96 500 ${xx(ne,3)} ${simSo(ne,3)} mol`,'ink',16)+lD(340,`n(Cu) = n(e) : 2 ${xx(ne/2,4)} ${simSo(ne/2,4)} mol`,'ink',16)+lD(368,`m(Cu) ${xx(M,2)} ${simSo(M,2)} g`,'pen',18)+lD(396,`V(O₂) ${xx(ne/4*24.79,2)} ${simSo(ne/4*24.79,2)} L (điều kiện chuẩn)`,'accent',15.5),
      chu:'Khối lượng đồng tỉ lệ thuận với tích <b>I · t</b>: tăng gấp đôi dòng điện hay gấp đôi thời gian đều cho lượng đồng gấp đôi.'}},
  tt:[['Thu được 3,2 g đồng (có nhiều cách).',(I,t)=>I*t===9650],['Dòng điện 4 A: tìm thời gian để thu được 6,4 g đồng.',(I,t)=>I===4&&t===4825],['Điện phân trong 9 650 s: tìm dòng điện để thu được 9,6 g đồng.',(I,t)=>t===9650&&I===3]]});}
