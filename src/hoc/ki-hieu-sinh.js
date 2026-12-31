/* Kí hiệu khi viết bài học Sinh học. module.exports=bai(số bài, {…}, lớp).
   Chữ thường viết như trong ngân hàng (hàm cxS ở src/sinh/sinh-nen.js): CO2, H2O, C6H12O6, F1, K^+, Ca^2+, X^{A}X^{a}, I^A, ->.
   Biểu thức tính viết trong $…$ như môn Vật lí (ki-hieu-ly.js): $[A|2]$, $2^k$, $p^2 + 2pq + q^2$. Chỉ số ngoài công thức viết <sub>: P<sub>680</sub>.
   moTa là chữ thường. Hình lấy từ ngân hàng: hinh:'@hinhDienThe()'. bang(['đầu cột 1', …], [[…], …]) là bảng có hàng tiêu đề, dùng khi so sánh từ hai cột. */
const {bt}=require('./ki-hieu-ly.js');
let CX;const cx=s=>(CX=CX||require('../../tools/hoc-kho.js').kho('sinh').hinh('cxS'))(s);
const chu=s=>{const L=[];return cx(s.replace(/\$([^$]+)\$/g,(m,x)=>`<b data-k="${L.push(bt(x))-1}">`)).replace(/<b data-k="(\d+)">/g,(m,k)=>L[k])};
const doi=(o,k)=>typeof o==='string'?(o[0]==='@'||k==='moTa'||k==='sim'?o:chu(o)):Array.isArray(o)?o.map(x=>doi(x)):o&&typeof o==='object'?Object.fromEntries(Object.entries(o).map(([k,v])=>[k,k==='ids'||k==='bo'?v:doi(v,k)])):o;
const bang=(dau,hang)=>`<div class="cuon"><table class="nho"><tr>${dau.map(x=>`<th scope="col">${x}</th>`).join('')}</tr>${hang.map(r=>`<tr>${r.map((x,i)=>i?`<td>${x}</td>`:`<th scope="row">${x}</th>`).join('')}</tr>`).join('')}</table></div>`;
/* bảng hai cột không có hàng tiêu đề: tên – nội dung */
const y=hang=>`<table class="nho">${hang.map(([a,b])=>`<tr><th scope="row">${a}</th><td>${b}</td></tr>`).join('')}</table>`;
const giua=s=>`<p style="text-align:center;font-size:1.1em">${s}</p>`;   /* dòng công thức hoặc sơ đồ đứng riêng */
module.exports={giua,bang,y,bai:(n,o,lop=10)=>({mon:'sinh',lop,bai:n,...doi(o)})};
