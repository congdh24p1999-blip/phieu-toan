/* Túi bi đỏ, xanh: xác suất lấy được bi đỏ trên thang từ 0 đến 1 */
{
const uc=(a,b)=>b?uc(b,a%b):a;
moPhong({a:3,x:5,dap:[[5,0],[0,4],[2,6]],oa:v=>v+' viên',ox:v=>v+' viên',chan:(d,x)=>d+x?[d,x]:[d,1],
  ve(d,x){const n=d+x,k=uc(d,n),p=d/n;let s='';for(let i=0;i<n;i++){const c=i<d,cx=79+i%5*48,cy=76+(i/5|0)*52;s+=`<circle cx="${cx}" cy="${cy}" r="19" style="fill:var(--${c?'pen':'accent'})"/><text x="${cx}" y="${cy+5}" text-anchor="middle" style="fill:var(--bg);font-weight:700">${c?'Đ':'X'}</text>`}
    const X=30+p*290;
    return{svg:`<rect class="t" x="40" y="36" width="270" height="240" rx="26"/><text class="n" x="175" y="26" text-anchor="middle">${n} viên bi</text>${s}<path class="t" d="M30 350H320M30 343v14M175 345v10M320 343v14"/><path class="p" d="M30 350H${X.toFixed(1)}"/><circle cx="${X.toFixed(1)}" cy="350" r="7" fill="var(--pen)"/><text x="30" y="378" text-anchor="middle">0</text><text x="175" y="378" text-anchor="middle">0,5</text><text x="320" y="378" text-anchor="middle">1</text><text x="30" y="400">không thể</text><text x="334" y="400" text-anchor="end">chắc chắn</text><text class="n" x="${Math.min(300,Math.max(50,X)).toFixed(1)}" y="330" text-anchor="middle">${d&&x?`${d/k}/${n/k}`:p}</text>`,
      chu:`Có ${n} kết quả đồng khả năng, ${d} kết quả thuận lợi.<br>Xác suất lấy được bi đỏ: ${d}/${n}${d&&x&&k>1?` = ${d/k}/${n/k}`:''} ${d&&x?(Number.isInteger(p*100)?'= ':'≈ ')+`<b>${simSo(p,2)}</b>`:`= <b>${p}</b>`}.<br>“Lấy được bi đỏ” là biến cố <b>${!d?'không thể':!x?'chắc chắn':'ngẫu nhiên'}</b>.`}},
  tt:[['Làm cho “Lấy được bi đỏ” thành biến cố chắc chắn.',(d,x)=>x===0],['Làm cho “Lấy được bi đỏ” thành biến cố không thể.',(d,x)=>d===0],['Chọn số bi để xác suất lấy được bi đỏ bằng 1/4.',(d,x)=>d>0&&x===3*d]]});
}
