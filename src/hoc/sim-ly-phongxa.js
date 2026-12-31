/* 160 hạt nhân; thứ tự phân rã xáo cố định, số còn lại lấy đúng theo định luật phóng xạ */
moPhong({a:5,x:0,dap:[[4,8],[5,15],[10,10]],oa:v=>v+' ngày',ox:v=>v+' ngày',
  ve(T,t){const r=2**(-t/T),n=Math.round(160*r),X=46,B=330,kx=9,ky=132;let s='',g='';
    for(let i=0;i<160;i++){const c=i%20,h=i>>3>>2,hh=Math.floor(i/20),con=(i*67+13)%160<n;s+=`<rect x="${14+c*16.1}" y="${14+hh*16.1}" width="13" height="13" rx="3" style="fill:var(--${con?'pen':'line'})"/>`}
    for(const v of [40,80,120,160])g+=lT(X,B-v/160*ky,X+30*kx,B-v/160*ky)+`<text x="${X-6}" y="${B-v/160*ky+4}" text-anchor="end">${v}</text>`;for(const v of [10,20,30])g+=`<text x="${X+v*kx}" y="${B+16}" text-anchor="middle">${v}</text>`;
    for(let k=1;k*T<=30&&k<4;k++)g+=lT(X+k*T*kx,B,X+k*T*kx,B-ky*2**-k,'t',lK);
    const dep=Number.isInteger(t/T);
    return{svg:s+g+lTr(X,B,30*kx+8,ky+12,'t (ngày)','số hạt nhân còn lại')+lDt(v=>2**(-v/T),0,30,v=>X+v*kx,v=>B-v*ky)+`<circle cx="${X+t*kx}" cy="${(B-r*ky).toFixed(1)}" r="7" fill="var(--pen)"/>`
        +lD(388,`Còn lại ${dep?'':'khoảng '}${n} hạt, đã phân rã ${160-n} hạt`,'pen',16)+lD(413,`t : T ${xx(t/T,2)} ${simSo(t/T,2)}, còn ${xx(r*100)==='='?'':'khoảng '}${simSo(r*100)}%`,'ink',16),
      chu:!t?'Lúc đầu chưa hạt nhân nào phân rã.':dep?`Đúng <b>${t/T} chu kì</b>: số hạt nhân đã giảm một nửa ${t/T} lần liên tiếp.`:'Mỗi chu kì, số còn lại giảm <b>một nửa</b> chứ không giảm một lượng như nhau.'}},
  tt:[['Với chu kì bán rã 4 ngày, tìm lúc còn lại một phần tư.',(T,t)=>T===4&&t===8],['Tìm lúc đã phân rã đúng bảy phần tám.',(T,t)=>t===3*T],['Tìm chu kì bán rã để sau 10 ngày còn đúng một nửa.',(T,t)=>T===10&&t===10]]});
