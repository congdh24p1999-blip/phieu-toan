/* ================================================================
   5 câu Toán mỗi ngày (?moingay=<lớp>): mỗi ngày một bộ 5 câu cho từng lớp,
   giống nhau với mọi người trong cùng ngày (tính theo giờ Việt Nam).
   Câu hỏi lấy từ các bài thường đã học đến thời điểm đó của năm học:
   2 câu ở các bài vừa học, 3 câu ôn lại các bài trước. Làm ở chế độ luyện từng câu, có lời giải.
   Đổi sang đường dẫn làm bài online (online.js) với md=<ngày> để ghi tiêu đề và lưu chuỗi ngày.
   Ghép trước online.js.
   ================================================================ */
const MN_KEY='xdt-moingay';
function mnToday(){const d=new Date(Date.now()+7*3600e3);return{y:d.getUTCFullYear(),m:d.getUTCMonth()+1,d:d.getUTCDate(),iso:d.toISOString().slice(0,10)}}
/* các bài thường đã học đến ngày t: học kì I từ 5/9 đến 10/1, học kì II từ 17/1 đến 20/5, hè ôn cả năm */
function mnLessons(g,t){
  const L=wsLessons(g).filter(l=>l.n<100),day=(y,m,d)=>Date.UTC(y,m-1,d)/864e5,now=day(t.y,t.m,t.d);
  const sy=t.m>=8?t.y:t.y-1,h1=L.filter(l=>l.hk!==2),h2=L.filter(l=>l.hk===2);
  const s1=day(sy,9,5),e1=day(sy+1,1,10),s2=day(sy+1,1,17),e2=day(sy+1,5,20);
  const upto=(arr,f)=>arr.slice(0,Math.min(arr.length,Math.max(3,Math.ceil(arr.length*Math.min(1,Math.max(0,f))))));
  if(now<s1||now>e2)return{all:L,recent:[]};
  if(now<s2){const a=upto(h1,(now-s1)/(e1-s1));return{all:a,recent:a.slice(-4)}}
  const b=upto(h2,(now-s2)/(e2-s2));return{all:h1.concat(b),recent:b.slice(-4)};
}
/* tham số đường dẫn bài làm của ngày t, lớp g */
function mnParams(g,t){
  const{all,recent}=mnLessons(g,t),r=new RNG(`moingay|${t.iso}|${g}`);
  const pick=r.shuffle(recent).slice(0,2),rest=r.shuffle(all.filter(l=>!pick.includes(l)));
  const les=pick.concat(rest).slice(0,5).map(l=>l.n);
  const dn=Date.UTC(t.y,t.m-1,t.d)/864e5,code=100+((dn*373+g*101)%900);
  return new URLSearchParams({lam:'1',tu:'1',m:'ws',g,les:les.sort((a,b)=>a-b).join('.'),n:'5',wk:'mix',d:'chuan',c:String(code),luyen:'1',sol:'1',md:t.iso});
}
/* lưu kết quả theo ngày để trang chủ hiện chuỗi ngày liên tiếp (chỉ trên máy học sinh) */
function mnSave(iso,g,o){
  try{const M=JSON.parse(localStorage.getItem(MN_KEY)||'{}')||{};const old=M[iso]||{};
    if(old.done&&!o.done)return;
    M[iso]=Object.assign({g},o);const ks=Object.keys(M).sort().slice(-90),N={};ks.forEach(k=>N[k]=M[k]);
    localStorage.setItem(MN_KEY,JSON.stringify(N))}catch(e){}
}
(function(){
  const Q=new URLSearchParams(location.search);if(!Q.has('moingay'))return;
  let g=+Q.get('moingay');if(!(g>=6&&g<=12)){try{g=+(JSON.parse(localStorage.getItem('xdt-tuluyen')||'{}').g)}catch(e){}}
  if(!(g>=6&&g<=12))g=9;
  if(typeof trackEv==='function')trackEv(`moi-ngay/${g}`);
  history.replaceState(null,'','?'+mnParams(g,mnToday()).toString());
})();
