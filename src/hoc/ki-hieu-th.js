/* Viết bài học lớp 1 – 5 (Toán) thật gọn: mỗi file th-<lớp>-<k>.js là một danh sách bài. module.exports=lop(5,[bai…]) với mỗi bài
   {n: số bài, m: [mục tiêu], l: [[tên ý, nội dung, [câu hỏi, 'pa1 ¦ pa2 ¦ pa3', số thứ tự đáp án đúng (từ 0), giải thích], {sai, hinh}?]], nho: [[…]],
    d: [[tên dạng, 'mã mã …', nhận ra, [cách giải], [đề, bước, bước…], hay sai, hình?]], g: {mã: gợi ý}, bo: 'mã …', sim}
   Mã dạng viết tắt: 'rut' ở Bài 3 lớp 5 là th5-3-rut, tự lấy cả câu trả lời ngắn cùng số liệu th5-3-rutt; '10-doc' là dạng của Bài 10; 'ds' là câu đúng – sai.
   Phân số viết [3|5], hỗn số 4[3|5]; dấu trừ gõ ' - '. moTa, tuLuyen, giai mặc định do hoc-kho.js (chuanTH) điền. */
const fr=s=>{for(let k=0;k<3;k++)s=s.replace(/\[([^[\]|<>]*)\|([^[\]|<>]*)\]/g,'<span class="fr"><span>$1</span><span>$2</span></span>');return s.replace(/ - (?=[\d(<?…a-z])/g,' − ')};
const doi=o=>typeof o==='string'?fr(o):Array.isArray(o)?o.map(doi):o&&typeof o==='object'?Object.fromEntries(Object.entries(o).map(([k,v])=>[k,doi(v)])):o;
const p=(...s)=>s.map(x=>`<p>${x}</p>`).join(''),ul=(...s)=>`<ul>${s.map(x=>`<li>${x}</li>`).join('')}</ul>`,g=s=>`<p style="text-align:center;font-size:1.15em"><b>${s}</b></p>`;
const lop=(L,ds)=>ds.map(b=>{const {n,m,l,nho,d,...k}=doi(b);return{mon:'toan',lop:L,bai:n,th:1,mucTieu:m,
  lyThuyet:l.map(([t,h,[q,o,dd,gi],x={}])=>({t,h:/^\s*</.test(h)?h:p(h),hinh:x.hinh,saiHay:x.sai,hoi:{q,o:o.split(' ¦ '),d:dd,g:gi}})),nhoNhanh:nho,
  dang:d.map(([t,ids,nhan,cach,vd,sai,hinh])=>({t,ids:ids.split(' '),nhan,cach,vd:{de:vd[0],giai:vd.slice(1),hinh},sai})),goiY:k.g||{},bo:(k.bo||'').split(' ').filter(Boolean),sim:k.sim,tuLuyen:k.tu}});
module.exports={lop,p,ul,g,...require('./hinh-th.js')};
