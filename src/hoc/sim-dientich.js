/* Diện tích dưới y = x² trên [0; b] xấp xỉ bằng n cột chữ nhật (chiều cao lấy ở mép phải) */
{
const X=t=>30+t*74,Y=v=>392-v*22;
moPhong({a:3,x:4,dap:[[3,20],[3,60],[2,50]],oa:v=>simSo(v),ox:v=>v+' cột',
  ve(b,n){const h=b/n;let s='',T=0;for(let i=0;i<n;i++){const r=(i+1)*h,v=r*r;T+=v*h;s+=`<rect x="${X(i*h).toFixed(1)}" y="${Y(v).toFixed(1)}" width="${(h*74).toFixed(2)}" height="${(v*22).toFixed(1)}" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="${n>30?.5:1.2}"/>`}
    let p='';for(let i=0;i<=80;i++){const t=4.05*i/80;p+=(i?'L':'M')+X(t).toFixed(1)+' '+Y(t*t).toFixed(1)}const I=b**3/3;
    return{svg:`${s}<path class="t" d="M12 392H344M30 408V24"/>${[1,2,3,4].map(v=>`<text x="${X(v)}" y="410" text-anchor="middle">${v}</text>`).join('')}${[4,9,16].map(v=>`<text x="24" y="${Y(v)+4}" text-anchor="end">${v}</text><path class="t" d="M27 ${Y(v)}h6"/>`).join('')}<path class="d" d="${p}"/><path class="p" d="M${X(b)} 392V${Y(b*b)}" stroke-dasharray="6 4"/><text x="${X(2.1)}" y="${Y(9.6)}" text-anchor="middle" style="fill:var(--ok);font-size:15px;font-weight:700">y = x²</text>`,
      chu:`Tổng diện tích ${n} cột: <b>${simSo(T,2)}</b>.<br>Tích phân từ 0 đến ${simSo(b)}: ${simSo(b)}³ : 3 = <b>${simSo(I,2)}</b>.<br>Chênh lệch ${simSo(T-I,2)}. ${n<10?'Các cột nhô lên khỏi đồ thị khá nhiều.':n<40?'Phần nhô lên đã nhỏ đi.':'Các cột gần như lấp vừa khít hình.'}`}},
  tt:[['Giữ b = 3, tăng số cột để chênh lệch nhỏ hơn 0,8.',(b,n)=>b===3&&(b**3/3)*((1+1/n)*(1+1/(2*n))-1)<.8],['Dùng 60 cột xem tổng diện tích tới gần số nào.',(b,n)=>n===60],['Tìm b để tích phân bằng 8 : 3.',b=>b===2]]});
}
