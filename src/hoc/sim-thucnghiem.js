/* Lấy bi có trả lại từ hộp 10 viên: xác suất thực nghiệm tiến gần xác suất khi số lần lấy tăng */
{
let U=[];const moi=()=>{U=[...Array(1000)].map(()=>Math.random())};moi();
moPhong({a:20,x:3,moi,dap:[[20,6],[900,6],[600,5]],oa:v=>v+' lần',ox:v=>v+' viên',
  ve(n,d){const p=d/10,X=i=>48+i*284/1000,Y=t=>360-t*220;let k=0,s='';for(let i=1;i<=n;i++){if(U[i-1]<p)k++;if(i%5===0||i<10)s+=(s?'L':'M')+X(i).toFixed(1)+' '+Y(k/i).toFixed(1)}
    let g='';for(let i=0;i<10;i++)g+=`<circle cx="${62+i*25}" cy="60" r="10" style="fill:${i<d?'var(--pen)':'#E8B23A'}"/>`;
    for(const t of [0,.2,.4,.6,.8,1])g+=`<path class="l" d="M48 ${Y(t)}H335"/><text x="40" y="${Y(t)+4}" text-anchor="end">${simSo(t)}</text>`;for(const t of [0,500,1000])g+=`<text x="${X(t)-(t===1000?10:0)}" y="380" text-anchor="middle">${t}</text>`;
    return{svg:g+`<path class="d" stroke-dasharray="7 5" d="M48 ${Y(p)}H335"/><path class="c" style="stroke-width:2.2" d="${s}"/><text class="n" x="175" y="28" text-anchor="middle">Hộp có ${d} bi đỏ, ${10-d} bi vàng</text><text x="175" y="410" text-anchor="middle">Nét đứt: xác suất. Nét liền: xác suất thực nghiệm</text>`,
      chu:`Xác suất lấy bi đỏ: <b>${simSo(p)}</b><br>Lấy ${n} lần, có ${k} lần đỏ. Xác suất thực nghiệm: ${k} : ${n} ≈ <b>${simSo(k/n,3)}</b><br>Lệch nhau: ${simSo(Math.abs(k/n-p),3)}`}},
  tt:[['Chỉ lấy 20 lần. Bấm “Lấy lại từ đầu” vài lần, xem kết quả thay đổi nhiều hay ít.',n=>n===20],['Lấy ít nhất 800 lần. Đường nét liền có tiến sát nét đứt không?',n=>n>=800],['Hộp có 5 bi đỏ, lấy ít nhất 500 lần. Có chắc chắn được đúng một nửa số lần là đỏ không?',(n,d)=>d===5&&n>=500]]});
}
