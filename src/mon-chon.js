/* Chọn môn: cả năm môn dùng chung một trang; ngân hàng câu hỏi của môn nằm ở mon/<mã>.js, chỉ tải môn đang chọn.
   Thứ tự ưu tiên: ?mon= trong đường dẫn → trang riêng của môn (vat-li.html… có <html data-mon>) → link Toán cũ (?lop=, ?lam=1…) → môn dùng lần trước → Toán.
   Đoạn này chạy ngay sau phần đầu trang để tên môn, nút môn hiện đúng từ đầu. MON_DS do tools/ghep-trang.js điền. */
const MON_DS=/*@MON-DS@*/{};
const MON_MD=(()=>{
  const P=new URLSearchParams(location.search),m=P.get('mon'),co=k=>Object.prototype.hasOwnProperty.call(MON_DS,k);
  if(P.get('tuluyen')==='1'||P.has('moingay'))return'toan';   /* tự luyện, 5 câu mỗi ngày: chỉ có Toán */
  if(m&&co(m))return m;
  const t=document.documentElement.dataset.mon;if(t)return t;
  if(P.has('lop')||P.has('lam'))return'toan';
  try{const s=localStorage.getItem('xdt-mon');if(s&&co(s))return s}catch(e){}
  return'toan';
})();
(()=>{
  const M=MON_DS[MON_MD],P=new URLSearchParams(location.search);
  document.body.dataset.mon=MON_MD;
  document.querySelector('.brand .tenmon').textContent=M.ten;
  if(MON_MD!==(document.documentElement.dataset.mon||'toan')){
    document.title=M.td;const c=document.querySelector('link[rel=canonical]');if(c)c.href=new URL(M.trang||'./',c.href).href;
    document.getElementById('tagline').textContent=`Tạo đề kiểm tra ${M.ten} có đáp án và hướng dẫn chấm. Mỗi lần bấm là một đề khác, in thẳng ra khổ A4.`}
  document.querySelector(`#monBar [data-mon=${MON_MD}]`).setAttribute('aria-current','page');
  if(P.get('lam')!=='1'&&P.get('tuluyen')!=='1'&&!P.has('moingay'))try{localStorage.setItem('xdt-mon',MON_MD)}catch(e){}   /* học sinh mở bài làm thì không ghi nhớ */
})();
