/* Ghép trang Khoa học tự nhiên 6 – 9 (../khoa-hoc-tu-nhien.html): đề chung ba phân môn Lí, Hoá, Sinh.
   Lấy phần lớp 6 – 9 của src/ly/, src/hoa/ và phần Sinh học ở src/sinh/; khung đề, phạm vi, giao diện riêng ở src/khtn/.
   Chạy trong build.sh, sau ghep-hoa.js. Đầu ra: src/core-khtn.js (cho các bộ kiểm tra: CORE=core-khtn.js) và khoa-hoc-tu-nhien.html (chưa nén). */
const vm=require('vm');
/* yêu cầu cần đạt lớp 6 – 9 của ba phân môn gộp theo bài */
function yccd(rd){
  const Y={6:{},7:{},8:{},9:{}};
  for(const f of ['ly/ly-yccd.js','hoa/hoa-yccd.js','sinh/sinh-yccd.js']){const c=vm.createContext({YCCD:{}});vm.runInContext(rd(f),c);for(const g in Y)for(const l in c.YCCD[g]||{})if(!Y[g][l])Y[g][l]=c.YCCD[g][l]}
  return`const YCCD=${JSON.stringify(Y)};`;
}
/* Phần Lí lớp 6 – 9 dùng lại vài kí hiệu, hàm khai báo trong các file lớp 10 – 12: chỉ lấy đúng những khai báo được nhắc tới (kể cả nhắc gián tiếp) */
function khaiBao(rd,files,dung,acorn){
  const D=[],theoTen={};
  for(const f of files){const js=rd(f);for(const n of acorn.parse(js,{ecmaVersion:2022}).body){
    const mot=(ten,ma)=>{const d={ma,ten};D.push(d);ten.forEach(t=>theoTen[t]=d)};
    if(n.type==='FunctionDeclaration')mot([n.id.name],js.slice(n.start,n.end));
    else if(n.type==='VariableDeclaration')for(const v of n.declarations){const ten=v.id.type==='Identifier'?[v.id.name]:[...js.slice(v.id.start,v.id.end).matchAll(/[\p{L}_$][\p{L}\d_$]*/gu)].map(x=>x[0]);mot(ten,`${n.kind} ${js.slice(v.start,v.end)};`)}}}
  const lay=new Set(),xet=s=>{for(const [w] of s.matchAll(/[\p{L}_$][\p{L}\d_$]*/gu)){const d=Object.hasOwn(theoTen,w)&&theoTen[w];if(d&&!lay.has(d)){lay.add(d);xet(d.ma)}}};
  xet(dung);return D.filter(d=>lay.has(d)).map(d=>d.ma).join('\n');
}
function core({rd,ds,boDang,acorn}){
  const lop=[9,8,7,6],nen=rd('mon-nen.js'); /* lớp 9 trước, như thứ tự ghép của trang Vật lí (lớp sau dùng lại kí hiệu lớp trước) */
  /* mỗi phân môn một khối riêng, có bản mon-nen.js riêng vì hàm đăng kí đọc LY_G, MA_MON, lNhom của phân môn đó */
  const khoi=(tm,ma,nenF)=>{const cau=lop.flatMap(g=>ds(tm,ma,g)).map(f=>rd(`${tm}/${f}`)).join('\n');
    return`(()=>{\nconst reg=khReg;\n${nen}\n${rd(`${tm}/${nenF}`)}\n${khaiBao(rd,tm==='sinh'?[]:[11,12,10].flatMap(g=>ds(tm,ma,g)).map(f=>`${tm}/${f}`),cau,acorn)}\n${cau}\nreturn typeof LESSON_TITLES_RIENG==='undefined'?{}:LESSON_TITLES_RIENG;\n})()`};
  const tenRieng=s=>s.replace('const LESSON_TITLES=','const LESSON_TITLES_RIENG=');
  return[boDang(rd('core1.js')),boDang(rd('core2.js')),nen,rd('khtn/khtn-nen.js'),
    `for(const L of [${tenRieng(khoi('ly','ly','ly-nen.js'))},${tenRieng(khoi('hoa','hoa','hoa-nen.js'))},${khoi('sinh','sinh','sinh-nen.js')}])for(const g in LESSON_TITLES)LESSON_TITLES[g]={...(L[g]||{}),...LESSON_TITLES[g]};`,
    rd('core3.js'),rd('khtn/khtn-khung.js'),yccd(rd),rd('core9ws.js'),
    'for(const g of [6,7,8,9]){WS_CH_NAMES[g]={};KH_NHOM[g].forEach(([b,t],i)=>{const L=pvBai(g).filter(l=>khNhom(g,l)===i+1);WS_CH_NAMES[g][i+1]=`${t} (Bài ${L[0]}${L.length>1?" – "+L[L.length-1]:""})`})}',
    rd('figtidy.js')].join('\n');
}
const hang=p=>`<div class="pvh"><span>${{L:'Lí',H:'Hoá',S:'Sinh'}[p]}</span><select id="pvA${p}" aria-label="${{L:'Lí',H:'Hoá',S:'Sinh'}[p]}: từ bài"></select><select id="pvB${p}" aria-label="${{L:'Lí',H:'Hoá',S:'Sinh'}[p]}: đến bài"></select></div>`;
require('./ghep-mon.js')({
  ma:'khtn',trang:'khoa-hoc-tu-nhien.html',ten:'Khoa học tự nhiên',dai:'6 – 9',nutLop:[6,7,8,9],core,giaoDien:['khtn/khtn-ui.js'],
  oPhamVi:`<span class="lbl" id="pvLbl">Phạm vi bài</span>
        <select id="pvDay" aria-labelledby="pvLbl"><option value="ss">Trường dạy song song Lí, Hoá, Sinh</option><option value="nt">Trường dạy nối tiếp theo sách</option><option value="tc">Tự chọn từng phần</option></select>
        <div id="pvHang" hidden>${['L','H','S'].map(hang).join('')}</div>
        <p class="hint" id="pvDiem"></p>`,
  css:'.pvh{display:grid;grid-template-columns:2.4em minmax(0,1fr) minmax(0,1fr);gap:6px;align-items:center;font-size:.9rem;margin-top:6px}\n.pvh select{text-overflow:ellipsis}\n.pvh.mo #pvBL,.pvh.mo #pvBH,.pvh.mo #pvBS{opacity:.45}',
  moTa:'Tạo đề kiểm tra Khoa học tự nhiên 6, 7, 8, 9 (Kết nối tri thức) gồm cả Lí, Hoá, Sinh trong một đề, có đáp án, ma trận, xuất Word, in khổ A4. Miễn phí.',
  MON:`const MON_HOC={ten:'Khoa học tự nhiên',hoa:'KHOA HỌC TỰ NHIÊN',file:'KHTN',xuong:'Xưởng đề Khoa học tự nhiên',trang:'khoa-hoc-tu-nhien.html',ls:'-khtn',ev:'khtn-',lop:[6,7,8,9],phut:90,chDu:true,day:true,
  /* dòng phạm vi dưới ô chọn lớp, hiện theo lớp đang chọn */
  phamVi:{6:'KHTN 6: Bài 1 – 55, cả Lí, Hoá, Sinh',7:'KHTN 7: Bài 1 – 42, cả Lí, Hoá, Sinh',8:'KHTN 8: Bài 1 – 47, cả Lí, Hoá, Sinh',9:'KHTN 9: Bài 1 – 51, cả Lí, Hoá, Sinh'},
  /* thành phần năng lực khoa học tự nhiên; câu về dụng cụ, thí nghiệm, bài thực hành là “tìm hiểu tự nhiên” */
  nl:(q,l)=>/^l6-[1-8]-|^l7-(1|9|20)-|^l8-(1|14|25|27)-|^l9-(1|9)-|^[lh][6-9]-\\d+-tn/.test(q.id||'')||(/^s/.test(q.id||'')&&/^Thực hành/.test(LESSON_TITLES[+q.id[1]][q.les[0]]||''))?'TH':l<2?'NT':'VD',
  nlTxt:'NT – nhận thức khoa học tự nhiên; TH – tìm hiểu tự nhiên; VD – vận dụng kiến thức, kĩ năng đã học',
  ghiMx:bp=>bp.pmD?'<li>Điểm theo phân môn: '+khDiem(bp)+'. Điểm chia theo số bài trong phạm vi (bài thực hành tính nửa'+(/^Cuối/.test(bp.short)?', bài đã kiểm tra giữa kì tính nửa':'')+').</li>':'',
  vdc:'“vận dụng cao” ở đây là bài cần thêm một bước suy luận, không phải bài thi học sinh giỏi',de:'Tạo đề kiểm tra Khoa học tự nhiên'};`
});
