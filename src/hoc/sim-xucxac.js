/* Gieo hai con xúc xắc: bảng 36 ô, biến cố "tổng bằng s", so xác suất với tần số tương đối khi gieo nhiều lần */
{
let G=[];const gieo=()=>{G=Array.from({length:2000},()=>2+Math.floor(Math.random()*6)+Math.floor(Math.random()*6))};gieo();
const n=s=>6-Math.abs(s-7),dp=(a,b)=>`<span class="fr"><span>${a}</span><span>${b}</span></span>`;
moPhong({a:4,x:0,dap:[[7,0],[5,0],[7,1000]],moi:gieo,ox:v=>String(v),
  ve(s,x){const O=48,x0=46,y0=66;let h='';for(let i=1;i<=6;i++){h+=`<text class="n" x="${x0+(i-.5)*O}" y="${y0-10}" text-anchor="middle">${i}</text><text class="n" x="${x0-16}" y="${y0+(i-.5)*O+6}" text-anchor="middle">${i}</text>`;
      for(let j=1;j<=6;j++){const t=i+j===s;h+=`<rect x="${x0+(i-1)*O+1.5}" y="${y0+(j-1)*O+1.5}" width="${O-3}" height="${O-3}" rx="7" fill="${t?'var(--accent)':'var(--surface)'}" stroke="var(--line)"/><text x="${x0+(i-.5)*O}" y="${y0+(j-.5)*O+6}" text-anchor="middle" style="font-size:16px;fill:${t?'var(--surface)':'var(--muted)'};font-weight:${t?700:400}">${i+j}</text>`}}
    const d=G.slice(0,x).filter(v=>v===s).length,f=x?d/x:0,p=n(s)/36,W=288,cot=(y,v,m,c)=>`<rect x="${x0}" y="${y}" width="${Math.max(2,v*W*2)}" height="13" rx="4" fill="${m}"/><text x="${x0+Math.max(2,v*W*2)+6}" y="${y+11}">${c}</text>`;
    return{svg:`<text x="${x0}" y="22">Mỗi ô là một kết quả, số trong ô là tổng số chấm</text>${h}${cot(372,p,'var(--accent)','xác suất '+simSo(p,3))}${x?cot(394,f,'var(--ok)','tần số tương đối '+simSo(f,3)):''}`,
      chu:`Biến cố “tổng số chấm bằng ${s}” có <b>${n(s)}</b> kết quả thuận lợi trên 36 ô.<br>P = ${dp(n(s),36)} ≈ ${simSo(p,3)}.${x?`<br>Máy gieo ${x} lần: ${d} lần ra tổng ${s}, tần số tương đối ${simSo(f,3)}.`:''}`}},
  tt:[['Tìm tổng có xác suất lớn nhất.',s=>s===7],[`Tìm một tổng có xác suất bằng ${dp(1,9)}.`,s=>n(s)===4],['Giữ tổng bằng 7, cho máy gieo từ 1000 lần trở lên rồi so sánh hai thanh.',(s,x)=>s===7&&x>=1000]]});
}
