/* Kí hiệu khi viết bài học Hoá học. module.exports=bai(số bài, {…}, lớp).
   Công thức, phương trình viết thường như trong ngân hàng (hàm cx ở src/hoa/hoa-nen.js): H2SO4, SO4^2-, Na^+, 1s^{2}, C_{n}H_{2n+2}, ->, <->, ->{t°}, --> (sơ đồ).
   Biểu thức tính viết trong $…$ như môn Vật lí (ki-hieu-ly.js), chỉ số nhiều chữ và nồng độ được đổi tiếp bằng cx: $n_{H2SO4}$, $C_M$, $K_C = [‹NH3›^2|‹N2›·‹H2›^3]$ (‹A› là nồng độ [A]).
   Viết tắt: {dH} biến thiên enthalpy chuẩn, {dHf} nhiệt tạo thành chuẩn, {Eb} năng lượng liên kết, {Eo} thế điện cực chuẩn, {KC}, {Ka}, {Kb}, {CM}; đồng vị viết {35,17,Cl}.
   Chữ hoa kèm số mà không phải công thức thì tránh viết liền (T1, A2). moTa là chữ thường, không có công thức. Hình lấy từ ngân hàng: hinh:'@hinhVo(11)'. */
const {bt}=require('./ki-hieu-ly.js');
let CX;const cx=s=>(CX=CX||require('../../tools/hoc-kho.js').kho('hoa').hinh('cx'))(s);
const G=(a,b)=>`<i>${a}</i><sub>${b}</sub>`,TAT={dH:'Δ<sub>r</sub><i>H</i><sup>o</sup><sub>298</sub>',dHf:'Δ<sub>f</sub><i>H</i><sup>o</sup><sub>298</sub>',Eb:G('E','b'),Eo:'<i>E</i><sup>o</sup>',KC:G('K','C'),Ka:G('K','a'),Kb:G('K','b'),CM:G('C','M')};
const toan=s=>{const L=[],giu=h=>`§${String.fromCharCode(0xe000+L.push(h)-1)}`;
  const t=s.replace(/‹([^›]*)›/g,(m,x)=>giu(`[${cx(x)}]`)).replace(/_\{([^}]*)\}/g,(m,x)=>giu(`<sub>${cx(x)}</sub>`));
  let h=bt(t);for(let k=0;k<2;k++)h=h.replace(/§([\ue000-\uf8ff])/g,(m,c)=>L[c.charCodeAt(0)-0xe000]);return h};
const chu=s=>{const L=[];
  const t=s.replace(/\$([^$]+)\$/g,(m,x)=>`<b data-k="${L.push(toan(x))-1}">`).replace(/\{(\d+),(\d+),([A-Z][a-z]?)\}/g,'<span style="white-space:nowrap"><sup>$1</sup><sub>$2</sub>$3</span>').replace(/\{([A-Za-z]+)\}/g,(m,k)=>TAT[k]||m);
  return cx(t).replace(/<b data-k="(\d+)">/g,(m,k)=>L[k])};
const doi=(o,k)=>typeof o==='string'?(o[0]==='@'||k==='moTa'||k==='sim'?o:chu(o)):Array.isArray(o)?o.map(x=>doi(x)):o&&typeof o==='object'?Object.fromEntries(Object.entries(o).map(([k,v])=>[k,k==='ids'||k==='bo'?v:doi(v,k)])):o;
const giua=s=>`<p style="text-align:center;font-size:1.1em">${s}</p>`;   /* dòng công thức hoặc phương trình đứng riêng */
module.exports={giua,bai:(n,o,lop=10)=>({mon:'hoa',lop,bai:n,...doi(o)})};
