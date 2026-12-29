/* Cấp số cộng (d) và cấp số nhân (q) cùng số hạng đầu bằng 1 */
{
const cs=(d,q)=>[Array.from({length:8},(_,i)=>1+i*d),Array.from({length:8},(_,i)=>q**i)];
moPhong({a:3,x:1.5,dap:[[1,2],[5,2],[1,0.5]],oa:v=>simSo(v),ox:v=>simSo(v),
  ve(d,q){const [C,N]=cs(d,q),M=Math.max(...C,...N),H=130,W=32,cot=(L,y,m)=>L.map((v,i)=>{const h=Math.max(1.5,v/M*H),x=30+i*39;return`<rect x="${x}" y="${(y-h).toFixed(1)}" width="${W}" height="${h.toFixed(1)}" rx="3" fill="${m}"/><text x="${x+W/2}" y="${(y-h-5).toFixed(1)}" text-anchor="middle" style="font-size:12px">${v>=1000?simSo(v,0):simSo(v,v<1?2:1)}</text><text x="${x+W/2}" y="${y+16}" text-anchor="middle" style="font-size:12px">${i+1}</text>`}).join('');
    const vuot=N.findIndex((v,i)=>i&&v>C[i]);
    return{svg:`<text x="18" y="20" style="fill:var(--accent);font-weight:700;font-size:15px">Cấp số cộng: 1, d = ${simSo(d)}</text>${cot(C,186,'var(--accent)')}<path class="t" d="M22 187H340"/><text x="18" y="230" style="fill:var(--ok);font-weight:700;font-size:15px">Cấp số nhân: 1, q = ${simSo(q)}</text>${cot(N,396,'var(--ok)')}<path class="t" d="M22 397H340"/><text x="340" y="426" text-anchor="end">số thứ tự n</text>`,
      chu:`Cộng: mỗi bước <b>thêm ${simSo(d)}</b>, u₈ = ${simSo(C[7])}.<br>Nhân: mỗi bước <b>gấp ${simSo(q)} lần</b>, u₈ ${Math.abs(N[7]*100-Math.round(N[7]*100))<1e-9?'=':'≈'} ${simSo(N[7],2)}.<br>${q===1?'q = 1: mọi số hạng bằng nhau.':q<1?'q &lt; 1: các số hạng giảm dần về 0.':vuot>0?`Từ số hạng thứ ${vuot+1}, cấp số nhân lớn hơn cấp số cộng.`:'Trong 8 số hạng đầu, cấp số nhân chưa vượt cấp số cộng.'}`}},
  tt:[['Chọn d và q để số hạng thứ 2 của hai cấp số bằng nhau (q khác 1).',(d,q)=>1+d===q],['Đặt d = 5 rồi tìm q để cấp số nhân vượt cấp số cộng trong 8 số hạng đầu.',(d,q)=>{const [C,N]=cs(d,q);return d===5&&N[7]>C[7]}],['Tìm q để cấp số nhân giảm dần.',(d,q)=>q<1]]});
}
