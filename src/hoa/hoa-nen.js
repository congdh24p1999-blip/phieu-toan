/* ================================================================
   Xưởng đề Hoá học: phần nền, ghép sau core1.js, core2.js, mon-nen.js (xem tools/ghep-hoa.js).
   Cách đăng kí dạng câu chung (LT, HD, NX, BT, DB, DEM, TA): xem đầu file ../mon-nen.js. Thêm riêng cho môn Hoá:
     CH(b, {hậu tố:[mức, [[câu hỏi, đáp án, [nhiễu…], giải thích], …]]})   kho câu lí thuyết cùng loại, mỗi lần lấy một câu
     PL(b, hậu tố, mức, {n:'Chất', p:'là base', g:'giải thích'}, [đúng…], [sai…])
        phân loại → “chất nào …”, “chất nào không …” (hậu tố + k), trả lời ngắn đếm số chất (hậu tố + t)
   Cách viết trong mọi chuỗi (hàm cx tự đổi sang thẻ HTML khi sinh câu):
     H2SO4 → chỉ số dưới; SO4^2-, Na^+ → điện tích; _{n}, ^{…} → chỉ số tuỳ ý; -> , <-> → mũi tên; ->{t°} → mũi tên có điều kiện;
     --> → sơ đồ CHƯA cân bằng (bộ kiểm tra tools/kiem-tra-hoa.js xét mọi phương trình viết bằng -> hoặc <->, bỏ qua -->).
   ================================================================ */
/* ---- Tên bài, nhóm bài (SGK Hoá học 10, 11, 12 và phần Hoá học của Khoa học tự nhiên 6 – 9, Kết nối tri thức với cuộc sống) ---- */
const LESSON_TITLES={
 6:{9:'Sự đa dạng của chất',10:'Các thể của chất và sự chuyển thể',11:'Oxygen. Không khí',12:'Một số vật liệu',13:'Một số nguyên liệu',14:'Một số nhiên liệu',15:'Một số lương thực, thực phẩm',16:'Hỗn hợp các chất',17:'Tách chất khỏi hỗn hợp'},
 7:{2:'Nguyên tử',3:'Nguyên tố hoá học',4:'Sơ lược về bảng tuần hoàn các nguyên tố hoá học',5:'Phân tử – Đơn chất – Hợp chất',6:'Giới thiệu về liên kết hoá học',7:'Hoá trị và công thức hoá học'},
 8:{1:'Sử dụng một số hoá chất, thiết bị cơ bản trong phòng thí nghiệm',2:'Phản ứng hoá học',3:'Mol và tỉ khối chất khí',4:'Dung dịch và nồng độ',5:'Định luật bảo toàn khối lượng và phương trình hoá học',6:'Tính theo phương trình hoá học',7:'Tốc độ phản ứng và chất xúc tác',
  8:'Acid',9:'Base. Thang pH',10:'Oxide',11:'Muối',12:'Phân bón hoá học'},
 9:{18:'Tính chất chung của kim loại',19:'Dãy hoạt động hoá học',20:'Tách kim loại và việc sử dụng hợp kim',21:'Sự khác nhau cơ bản giữa phi kim và kim loại',
  22:'Giới thiệu về hợp chất hữu cơ',23:'Alkane',24:'Alkene',25:'Nguồn nhiên liệu',26:'Ethylic alcohol',27:'Acetic acid',
  28:'Lipid',29:'Carbohydrate. Glucose và saccharose',30:'Tinh bột và cellulose',31:'Protein',32:'Polymer',
  33:'Sơ lược về hoá học vỏ Trái Đất và khai thác tài nguyên từ vỏ Trái Đất',34:'Khai thác đá vôi. Công nghiệp silicate',35:'Khai thác nhiên liệu hoá thạch. Nguồn carbon. Chu trình carbon và sự ấm lên toàn cầu'},
 10:{1:'Thành phần của nguyên tử',2:'Nguyên tố hoá học',3:'Cấu trúc lớp vỏ electron nguyên tử',4:'Ôn tập chương 1',
  5:'Cấu tạo của bảng tuần hoàn các nguyên tố hoá học',6:'Xu hướng biến đổi một số tính chất của nguyên tử các nguyên tố trong một chu kì và trong một nhóm',7:'Xu hướng biến đổi thành phần và một số tính chất của hợp chất trong một chu kì',8:'Định luật tuần hoàn. Ý nghĩa của bảng tuần hoàn các nguyên tố hoá học',9:'Ôn tập chương 2',
  10:'Quy tắc octet',11:'Liên kết ion',12:'Liên kết cộng hoá trị',13:'Liên kết hydrogen và tương tác van der Waals',14:'Ôn tập chương 3',
  15:'Phản ứng oxi hoá – khử',16:'Ôn tập chương 4',17:'Biến thiên enthalpy trong các phản ứng hoá học',18:'Ôn tập chương 5',19:'Tốc độ phản ứng',20:'Ôn tập chương 6',
  21:'Nhóm halogen',22:'Hydrogen halide. Muối halide',23:'Ôn tập chương 7'},
 11:{1:'Khái niệm về cân bằng hoá học',2:'Cân bằng trong dung dịch nước',3:'Ôn tập chương 1',
  4:'Nitrogen',5:'Ammonia. Muối ammonium',6:'Một số hợp chất của nitrogen với oxygen',7:'Sulfur và sulfur dioxide',8:'Sulfuric acid và muối sulfate',9:'Ôn tập chương 2',
  10:'Hợp chất hữu cơ và hoá học hữu cơ',11:'Phương pháp tách biệt và tinh chế hợp chất hữu cơ',12:'Công thức phân tử hợp chất hữu cơ',13:'Cấu tạo hoá học hợp chất hữu cơ',14:'Ôn tập chương 3',
  15:'Alkane',16:'Hydrocarbon không no',17:'Arene (hydrocarbon thơm)',18:'Ôn tập chương 4',
  19:'Dẫn xuất halogen',20:'Alcohol',21:'Phenol',22:'Ôn tập chương 5',23:'Hợp chất carbonyl',24:'Carboxylic acid',25:'Ôn tập chương 6'},
 12:{1:'Ester – Lipid',2:'Xà phòng và chất giặt rửa',3:'Ôn tập chương 1',4:'Giới thiệu về carbohydrate. Glucose và fructose',5:'Saccharose và maltose',6:'Tinh bột và cellulose',7:'Ôn tập chương 2',
  8:'Amine',9:'Amino acid và peptide',10:'Protein và enzyme',11:'Ôn tập chương 3',12:'Đại cương về polymer',13:'Vật liệu polymer',14:'Ôn tập chương 4',
  15:'Thế điện cực và nguồn điện hoá học',16:'Điện phân',17:'Ôn tập chương 5',
  18:'Cấu tạo và liên kết trong tinh thể kim loại',19:'Tính chất vật lí và tính chất hoá học của kim loại',20:'Kim loại trong tự nhiên và phương pháp tách kim loại',21:'Hợp kim',22:'Sự ăn mòn kim loại',23:'Ôn tập chương 6',
  24:'Nguyên tố nhóm IA',25:'Nguyên tố nhóm IIA',26:'Ôn tập chương 7',27:'Đại cương về kim loại chuyển tiếp dãy thứ nhất',28:'Sơ lược về phức chất',29:'Một số tính chất và ứng dụng của phức chất',30:'Ôn tập chương 8'}};
const CHH6={1:'Chương II. Chất quanh ta (Bài 9 – 10)',2:'Chương II. Chất quanh ta (Bài 11)',3:'Chương III. Một số vật liệu, nguyên liệu, nhiên liệu, lương thực – thực phẩm thông dụng (Bài 12 – 15)',4:'Chương IV. Hỗn hợp. Tách chất ra khỏi hỗn hợp (Bài 16 – 17)'};
const CHH7={1:'Chương I. Nguyên tử. Sơ lược về bảng tuần hoàn các nguyên tố hoá học (Bài 2 – 3)',2:'Chương I. Nguyên tử. Sơ lược về bảng tuần hoàn các nguyên tố hoá học (Bài 4)',3:'Chương II. Phân tử. Liên kết hoá học (Bài 5 – 6)',4:'Chương II. Phân tử. Liên kết hoá học (Bài 7)'};
const CHH8={1:'Mở đầu và Chương I. Phản ứng hoá học (Bài 1 – 2)',2:'Chương I. Phản ứng hoá học (Bài 3 – 4)',3:'Chương I. Phản ứng hoá học (Bài 5 – 6)',4:'Chương I. Phản ứng hoá học (Bài 7)',
  5:'Chương II. Một số hợp chất thông dụng (Bài 8 – 9)',6:'Chương II. Một số hợp chất thông dụng (Bài 10)',7:'Chương II. Một số hợp chất thông dụng (Bài 11)',8:'Chương II. Một số hợp chất thông dụng (Bài 12)'};
const CHH9={1:'Chương VI. Kim loại. Sự khác nhau cơ bản giữa phi kim và kim loại (Bài 18 – 19)',2:'Chương VI. Kim loại. Sự khác nhau cơ bản giữa phi kim và kim loại (Bài 20 – 21)',
  3:'Chương VII. Giới thiệu về chất hữu cơ. Hydrocarbon và nguồn nhiên liệu (Bài 22 – 23)',4:'Chương VII. Giới thiệu về chất hữu cơ. Hydrocarbon và nguồn nhiên liệu (Bài 24 – 25)',5:'Chương VIII. Ethylic alcohol và acetic acid (Bài 26 – 27)',
  6:'Chương IX. Lipid. Carbohydrate. Protein. Polymer (Bài 28 – 30)',7:'Chương IX. Lipid. Carbohydrate. Protein. Polymer (Bài 31 – 32)',8:'Chương X. Khai thác tài nguyên từ vỏ Trái Đất (Bài 33 – 35)'};
const CHH10={1:'Chương 1. Cấu tạo nguyên tử (Bài 1 – 2)',2:'Chương 1. Cấu tạo nguyên tử (Bài 3 – 4)',3:'Chương 2. Bảng tuần hoàn các nguyên tố hoá học (Bài 5 – 6)',4:'Chương 2. Bảng tuần hoàn các nguyên tố hoá học (Bài 7 – 9)',
  5:'Chương 3. Liên kết hoá học (Bài 10 – 11)',6:'Chương 3. Liên kết hoá học (Bài 12 – 14)',7:'Chương 4. Phản ứng oxi hoá – khử (Bài 15 – 16)',8:'Chương 5. Năng lượng hoá học (Bài 17 – 18)',9:'Chương 6. Tốc độ phản ứng (Bài 19 – 20)',10:'Chương 7. Nguyên tố nhóm halogen (Bài 21 – 23)'};
const CHH11={1:'Chương 1. Cân bằng hoá học (Bài 1 – 3)',2:'Chương 2. Nitrogen – Sulfur (Bài 4 – 6)',3:'Chương 2. Nitrogen – Sulfur (Bài 7 – 9)',4:'Chương 3. Đại cương về hoá học hữu cơ (Bài 10 – 11)',5:'Chương 3. Đại cương về hoá học hữu cơ (Bài 12 – 14)',
  6:'Chương 4. Hydrocarbon (Bài 15 – 16)',7:'Chương 4. Hydrocarbon (Bài 17 – 18)',8:'Chương 5. Dẫn xuất halogen – Alcohol – Phenol (Bài 19 – 22)',9:'Chương 6. Hợp chất carbonyl – Carboxylic acid (Bài 23 – 25)'};
const CHH12={1:'Chương 1. Ester – Lipid (Bài 1 – 3)',2:'Chương 2. Carbohydrate (Bài 4 – 7)',3:'Chương 3. Hợp chất chứa nitrogen (Bài 8 – 11)',4:'Chương 4. Polymer (Bài 12 – 14)',5:'Chương 5. Pin điện và điện phân (Bài 15 – 17)',
  6:'Chương 6. Đại cương về kim loại (Bài 18 – 20)',7:'Chương 6. Đại cương về kim loại (Bài 21 – 23)',8:'Chương 7. Nguyên tố nhóm IA và nhóm IIA (Bài 24 – 26)',9:'Chương 8. Kim loại chuyển tiếp dãy thứ nhất và phức chất (Bài 27 – 30)'};
/* Bài cuối của từng nhóm; bài ôn tập chương dùng lại dạng của các bài trong chương (KHTN 6 – 9 không có bài ôn tập) */
const NHOMH={6:[10,11,15,17],7:[3,4,6,7],8:[2,4,6,7,9,10,11,12],9:[19,21,23,25,27,30,32,35],10:[2,4,6,9,11,14,16,18,20,23],11:[3,6,9,11,14,16,18,22,25],12:[3,7,11,14,17,20,23,26,30]};
const ONTAP={6:[],7:[],8:[],9:[],10:[4,9,14,16,18,20,23],11:[3,9,14,18,22,25],12:[3,7,11,14,17,23,26,30]};
let LY_G=10;
/* dấu = hoặc ≈ tuỳ số viết ra có đúng bằng giá trị thật không; xi(v,n): viết luôn cả số làm tròn n chữ số thập phân */
const dauB=(a,b)=>gan(a,b,1e-9)?'=':'≈',xi=(v,n)=>dauB(lam(v,n),v)+' '+so(lam(v,n));
const MA_MON='h',HK1_CUOI={6:17,7:7,8:7,9:25,10:16,11:14,12:17};
const lNhom=b=>NHOMH[LY_G].findIndex(x=>b<=x)+1;
const BAI=b=>{const L=[].concat(b),o=ONTAP[LY_G].find(x=>L[0]<=x);return o&&!L.includes(o)?[...L,o]:L};

/* ---- Viết công thức ---- */
const NTK={H:1,He:4,Li:7,Be:9,B:11,C:12,N:14,O:16,F:19,Ne:20,Na:23,Mg:24,Al:27,Si:28,P:31,S:32,Cl:35.5,Ar:40,K:39,Ca:40,Sc:45,Ti:48,V:51,Cr:52,Mn:55,Fe:56,Co:59,Ni:59,Cu:64,Zn:65,Ga:70,Ge:73,As:75,Se:79,Br:80,Kr:84,Rb:85.5,Sr:88,Ag:108,Cd:112,Sn:119,Sb:122,I:127,Xe:131,Cs:133,Ba:137,Pt:195,Au:197,Hg:201,Pb:207,Ra:226,Rn:222};
const CHU_CT=new Set([...Object.keys(NTK),'X','Y','Z','R','M','T','E','A','V','K','D','G','Q']);
const cxChu=s=>{
  s=s.replace(/\s*(?:->|-->)\{([^}]*)\}\s*/g,(m,d)=>` —<sup>${d}</sup>→ `).replace(/\s*(?:<->)\s*/g,' ⇌ ').replace(/\s*(?:-->|->)\s*/g,' → ');
  s=s.replace(/_\{([^}]*)\}/g,'<sub>$1</sub>').replace(/\^\{([^}]*)\}/g,'<sup>$1</sup>').replace(/\^(\d*)([+\-−])/g,(m,a,b)=>`<sup>${a}${b==='+'?'+':MINUS}</sup>`);
  return s.replace(/(?:(?<!\p{L})|(?<=(?<!\p{L})n))(?:(?:[A-Z][a-z]?|\)|\])\d*|[(\[])+(?![\p{Ll}])/gu,t=>{
    if(!/[A-Za-z)\]]\d/.test(t))return t;const e=t.match(/[A-Z][a-z]?/g);if(!e||!e.every(x=>CHU_CT.has(x)))return t;
    return t.replace(/([A-Za-z)\]])(\d+)/g,'$1<sub>$2</sub>')});
};
/* mọi chuỗi đã qua cx được ghi lại khi chạy bộ kiểm tra (CX_LOG) để xét cân bằng phương trình */
let CX_LOG=null;
const cx=s=>{if(CX_LOG&&/->/.test(s))CX_LOG.push(s);return s.split(/(<svg[\s\S]*?<\/svg>|<\/?[a-z][^>]*>)/).map((p,i)=>i%2?p:cxChu(p)).join('')};
const deepCx=o=>{if(typeof o==='string')return cx(o);if(Array.isArray(o))return o.map(deepCx);if(o&&typeof o==='object'&&Object.getPrototypeOf(o)===Object.prototype){for(const k in o)if(typeof o[k]!=='function'&&k!=='kind'&&k!=='unit')o[k]=deepCx(o[k])}return o};
const VIET_CT=deepCx;
/* Đếm nguyên tử trong công thức (nhận ngoặc, ·nH2O, liên kết – = ≡, trạng thái (s), (l), (g), (aq), điện tích ^2-) → {el:{…}, q} hoặc null */
function phanTich(f){
  let q=0;f=f.trim().replace(/\((?:s|l|g|aq|r|k|graphite)\)$/,'').replace(/\^(\d*)([+\-−])$/,(m,a,b)=>{q=(b==='+'?1:-1)*(a?+a:1);return''}).replace(/[–=≡]/g,'');
  if(f==='e')return{el:{},q:-1};
  const el={},them=(m,k)=>{for(const x in m)el[x]=(el[x]||0)+m[x]*k};
  for(const p0 of f.split('·')){
    const h=p0.match(/^(\d*)(.+)$/);if(!h)return null;const k=h[1]?+h[1]:1,s=h[2];let i=0;
    const doc=()=>{const m={};while(i<s.length&&s[i]!==')'&&s[i]!==']'){let t,n;
      if(s[i]==='('||s[i]==='['){i++;t=doc();if(!t||i>=s.length)return null;i++}
      else{const e=s.slice(i).match(/^[A-Z][a-z]?/);if(!e||!(e[0] in NTK))return null;t={[e[0]]:1};i+=e[0].length}
      n=s.slice(i).match(/^\d+/);if(n)i+=n[0].length;for(const x in t)m[x]=(m[x]||0)+t[x]*(n?+n[0]:1)}return m};
    const m=doc();if(!m||i<s.length)return null;them(m,k)}
  return{el,q};
}
/* Khối lượng mol */
const Mo=f=>{const p=phanTich(f);if(!p)throw new Error('Mo: công thức lạ '+f);return +Object.entries(p.el).reduce((a,[e,n])=>a+NTK[e]*n,0).toFixed(6)};
/* Đọc phương trình "2H2 + O2 -> 2H2O" → [[hệ số, chất], …] từng vế */
const docPT=s=>s.split(/\s*(?:<->|->\{[^}]*\}|->)\s*/).map(v=>v.split(/ \+ /).map(x=>{const m=x.trim().match(/^(\d+(?=[A-Z(\[e]))?(.+)$/);return[m[1]?+m[1]:1,m[2].trim()]}));
const tongHS=s=>docPT(s).flat().reduce((a,[n])=>a+n,0);
const heSo=(s,c)=>(docPT(s).flat().find(x=>x[1]===c)||[0])[0];
/* Bỏ hệ số: dùng cho đề bài “lập phương trình” */
const boHS=s=>docPT(s).map(v=>v.map(x=>x[1]).join(' + ')).join(' --> ');
const canBang=s=>{const V=docPT(s);if(V.length!==2)return false;const t=V.map(v=>{const a={q:0};for(const [n,c] of v){const p=phanTich(c);if(!p)return null;a.q+=n*p.q;for(const e in p.el)a[e]=(a[e]||0)+n*p.el[e]}return a});return !!t[0]&&!!t[1]&&Object.keys({...t[0],...t[1]}).every(e=>(t[0][e]||0)===(t[1][e]||0))};
/* Phương trình nhiều bước hoặc có chất viết tắt: chuỗi đã bỏ dấu ngoặc của điều kiện */
const VM=24.79,cVM='1 mol khí ở điều kiện chuẩn (25 °C, 1 bar) chiếm thể tích 24,79 L';
const DHr='Δ<sub>r</sub><i>H</i><sup>o</sup><sub>298</sub>',DHf='Δ<sub>f</sub><i>H</i><sup>o</sup><sub>298</sub>',Eb='<i>E</i><sub>b</sub>',CM='<i>C</i><sub>M</sub>',Eo='<i>E</i><sup>o</sup>',KC='<i>K</i><sub>C</sub>',Ka='<i>K</i><sub>a</sub>';
const am=(x,u)=>(x>0?'+':'')+DV(x,u);
const ds=(L,n='; ')=>L.join(n);

/* ---- Thêm cách đăng kí ---- */
function CH(b,o){for(const [suf,[lv,L]] of Object.entries(o))lreg('nlc',b,suf,lv,r=>{const [q,a,w,s]=r.pick(L);return mkTxt(r,{stem:q,correct:a,wrongs:r.shuffle(w),sol:s})})}
function PL(b,suf,lv,o,D,S){
  const id=`h${LY_G}-${[].concat(b)[0]}-${suf}`,n=o.n||'Chất',nt=n.charAt(0).toLowerCase()+n.slice(1),L=[].concat(lv),p=o.p,kp=o.kp||(/^là /.test(p)?'<b>không</b> phải '+p:'<b>không</b> '+p),g=o.g||'',bo=d=>d.replace(/\.$/,''),C=x=>ds(x.map(bo),x.some(d=>/, /.test(d)||d.length>24)?'; ':', ');
  lreg('nlc',b,suf,L[0],r=>{const d=r.pick(D);return mkTxt(r,{stem:`${n} nào sau đây ${p}?`,correct:d,wrongs:r.shuffle(S),sol:`${g} ${n} thoả mãn: ${bo(d)}.`.trim()})},id);
  if(D.length>2)lreg('nlc',b,suf+'k',L[0],r=>{const d=r.pick(S);return mkTxt(r,{stem:`${n} nào sau đây ${kp}?`,correct:d,wrongs:r.shuffle(D),sol:`${g} Các ${nt} còn lại ${p}. ${n} không thoả mãn: ${bo(d)}.`.trim()})},id);
  if(D.length+S.length>5)lreg('tln',b,suf+'t',L[1]||L[0],r=>{const k=r.int(Math.max(1,6-S.length),Math.min(D.length,5)),x=r.shuffle(D).slice(0,k),A=r.shuffle([...x,...r.shuffle(S).slice(0,6-k)]);
    return{kind:'tln',stem:`Cho các ${nt} sau: ${C(A)}. Có bao nhiêu ${nt} ${p}?`,ans:k,unit:'',sol:`${g} Các ${nt} thoả mãn: ${C(A.filter(y=>x.includes(y)))}.`.trim()}},id);
}

/* ---- Hình vẽ ---- */
const ln_=(a,b,c,d,w=1.2,x='')=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#000" stroke-width="${w}"${x}/>`;
const tx_=(x,y,t,k=11,a='middle')=>`<text x="${x}" y="${y}" font-size="${k}" text-anchor="${a}">${t}</text>`;
const ten_=(x,y,g)=>{const c=Math.cos(g),s=Math.sin(g),f=(u,v)=>`${(x-u*c+v*s).toFixed(1)},${(y-u*s-v*c).toFixed(1)}`;return `<path d="M${f(8,3.4)} L${x},${y} L${f(8,-3.4)}" fill="none" stroke="#000" stroke-width="1.2"/>`};
/* Sơ đồ enthalpy: toa: true toả nhiệt; a, b: chữ ở hai mức; h: chữ hiệu enthalpy */
function hinhH(toa,a,b,h){
  const W=300,H=150,y1=toa?38:108,y2=toa?108:38;
  return svgH(W,H,'Sơ đồ biến thiên enthalpy',ln_(34,136,34,14)+ten_(34,12,-Math.PI/2)+tx_(20,18,'H',12)+ln_(48,y1,150,y1,2)+ln_(150,y2,262,y2,2)+tx_(99,y1-7,a)+tx_(206,toa?y2+16:y2-7,b)+ln_(150,y1,262,y1,.8,' stroke-dasharray="4 3"').replace('x2="262"',`x2="${toa?236:236}"`)+ln_(222,y1,222,toa?y2-2:y2+2)+ten_(222,toa?y2-1:y2+1,toa?Math.PI/2:-Math.PI/2)+tx_(228,76,h,11,'start'));
}
/* Ô orbital: L = [[tên phân lớp, [số e từng ô]], …] */
function hinhAO(L){
  let x=16,s='';const y=24,o=22;
  for(const [n,A] of L){A.forEach((e,i)=>{const X=x+i*o;s+=`<rect x="${X}" y="${y}" width="${o}" height="${o}" fill="#fff" stroke="#000" stroke-width="1.2"/>`;
    const m=(cx,l)=>ln_(cx,y+4,cx,y+o-4,1.2)+(l?ten_(cx,y+3.5,-Math.PI/2):ten_(cx,y+o-3.5,Math.PI/2));if(e===1)s+=m(X+o/2,1);if(e===2)s+=m(X+7,1)+m(X+15,0);if(e===-2)s+=m(X+7,1)+m(X+15,1)});
    s+=tx_(x+A.length*o/2,y+o+15,n,12);x+=A.length*o+14}
  return svgH(x+4,66,'Sự phân bố electron vào các orbital',s);
}
/* Biểu đồ cột (phổ khối lượng): L = [[nhãn, giá trị %]] */
function hinhCot(L,nx,ny){
  const W=300,H=160,m=Math.max(...L.map(x=>x[1])),b=60/L.length+20;let s=ln_(44,128,284,128)+ln_(44,128,44,14)+ten_(44,12,-Math.PI/2)+ten_(286,128,0)+tx_(50,14,ny,10,'start')+tx_(284,152,nx,10,'end');
  L.forEach(([n,v],i)=>{const x=80+i*(180/Math.max(1,L.length-1||1)),h=92*v/m;s+=ln_(x,128,x,(128-h).toFixed(1),5)+tx_(x,(122-h).toFixed(1),so(v),10)+tx_(x,141,n,10)});
  return svgH(W,H,'Biểu đồ cột',s);
}
/* Đồ thị nồng độ theo thời gian. L = [{f, t}] (f: hàm 0–1 → 0–1), tx: [[vị trí 0–1, nhãn]], ny */
function hinhCt(L,tx=[],ny='Nồng độ',nx='Thời gian'){
  const W=300,H=165,X=v=>44+225*v,Y=v=>132-104*v;let s=ln_(44,132,284,132)+ln_(44,132,44,14)+ten_(44,12,-Math.PI/2)+ten_(286,132,0)+tx_(50,16,ny,10.5,'start')+tx_(286,158,nx,10.5,'end');
  L.forEach((o,k)=>{let d='';for(let i=0;i<=80;i++)d+=(i?'L':'M')+X(i/80).toFixed(1)+','+Y(o.f(i/80)).toFixed(1)+' ';s+=`<path d="${d}" fill="none" stroke="#000" stroke-width="1.6"${k?' stroke-dasharray="6 3"':''}/>`+(o.t?tx_(X(1)-2,(Y(o.f(1))+(o.duoi?14:-6)).toFixed(1),o.t,11,'end'):'')});
  for(const [v,n] of tx)s+=ln_(X(v).toFixed(1),132,X(v).toFixed(1),24,.7,' stroke-dasharray="3 3"')+tx_(X(v).toFixed(1),145,n,10.5);
  return svgH(W,H,'Đồ thị theo thời gian',s);
}
/* Đồ thị có lưới, đọc được số. L = [{p:[[x, y], …], t: nhãn, cong: nối trơn}], o = {X, dx, Y, dy, nx, ny} */
function hinhLuoi(L,o){
  const x0=48,y0=150,W=216,H=122,X=v=>+(x0+W*v/o.X).toFixed(1),Y=v=>+(y0-H*v/o.Y).toFixed(1);let s='';
  for(let v=0;v<=o.X+1e-9;v+=o.dx){if(v)s+=ln_(X(v),y0,X(v),y0-H,.5,' stroke-dasharray="2 2"');s+=tx_(X(v),y0+13,so(v),10)}
  for(let v=o.dy;v<=o.Y+1e-9;v+=o.dy)s+=ln_(x0,Y(v),x0+W,Y(v),.5,' stroke-dasharray="2 2"')+tx_(x0-5,Y(v)+3.5,so(v),10,'end');
  s+=ln_(x0,y0,x0+W+14,y0)+ln_(x0,y0,x0,y0-H-10)+ten_(x0+W+16,y0,0)+ten_(x0,y0-H-12,-Math.PI/2)+tx_(x0+6,y0-H-8,o.ny,10.5,'start')+tx_(x0+W+14,y0+27,o.nx,10.5,'end');
  L.forEach((l,k)=>{const P=l.p.map(([a,b])=>[X(a),Y(b)]);let d='M'+P[0].join(',');for(let i=1;i<P.length;i++){if(l.cong){const a=P[i-2]||P[i-1],b=P[i-1],c=P[i],e=P[i+1]||c;d+=` C${[b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6].map(z=>z.toFixed(1))} ${[c[0]-(e[0]-b[0])/6,c[1]-(e[1]-b[1])/6].map(z=>z.toFixed(1))} ${c}`}else d+=' L'+P[i].join(',')}
    s+=`<path d="${d}" fill="none" stroke="#000" stroke-width="1.7"${k?' stroke-dasharray="6 3"':''}/>`;if(l.cham)for(const q of P)s+=`<circle cx="${q[0]}" cy="${q[1]}" r="2.4" fill="#000"/>`;if(l.t){const q=P[P.length-1];s+=tx_(q[0]-2,q[1]+(l.duoi?14:-6),l.t,11,'end')}});
  return svgH(290,182,'Đồ thị',s);
}
/* Vòng benzene: nhom = {vị trí 1–6: chữ}, vị trí 1 ở đỉnh trên, đánh số theo chiều kim đồng hồ */
function hinhBz(nhom){
  const cx0=85,cy=74,R=28;let s='';const P=k=>[cx0+R*Math.sin(k*Math.PI/3),cy-R*Math.cos(k*Math.PI/3)];
  for(let k=0;k<6;k++){const a=P(k),b=P(k+1);s+=ln_(a[0].toFixed(1),a[1].toFixed(1),b[0].toFixed(1),b[1].toFixed(1),1.4)}
  s+=`<circle cx="${cx0}" cy="${cy}" r="17" fill="none" stroke="#000" stroke-width="1.2"/>`;
  const chu=t=>t.replace(/(\d+)/g,'<tspan dy="3" font-size="9">$1</tspan><tspan dy="-3">\u200b</tspan>');
  for(const k in nhom){const a=P(k-1),d=[a[0]-cx0,a[1]-cy],x=a[0]+d[0]*.5,y=a[1]+d[1]*.5;s+=ln_(a[0].toFixed(1),a[1].toFixed(1),x.toFixed(1),y.toFixed(1),1.4)+`<text x="${(x+Math.sign(Math.round(d[0]))*3).toFixed(1)}" y="${(y+(d[1]<-20?-4:d[1]>20?13:4)).toFixed(1)}" font-size="12" text-anchor="${Math.abs(d[0])<2?'middle':d[0]>0?'start':'end'}">${chu(nhom[k])}</text>`}
  return svgH(170,150,'Công thức cấu tạo có vòng benzene',s);
}
/* Công thức cấu tạo đầy đủ: A = [[kí hiệu, x, y], …] (đơn vị ô), B = [[i, j, bậc liên kết], …] */
function hinhPT(A,B,o=32){
  const mx=Math.max(...A.map(a=>a[1])),my=Math.max(...A.map(a=>a[2])),X=v=>18+v*o,Y=v=>16+v*o;let s='';
  for(const [i,j,b=1] of B){const p=[X(A[i][1]),Y(A[i][2])],q=[X(A[j][1]),Y(A[j][2])],l=Math.hypot(q[0]-p[0],q[1]-p[1]),u=[(q[0]-p[0])/l,(q[1]-p[1])/l];
    for(const d of b===2?[-2.2,2.2]:[0])s+=ln_(...[p[0]+9*u[0]-d*u[1],p[1]+9*u[1]+d*u[0],q[0]-9*u[0]-d*u[1],q[1]-9*u[1]+d*u[0]].map(v=>+v.toFixed(1)),1.3)}
  for(const [t,x,y] of A)s+=tx_(X(x).toFixed(1),(Y(y)+4.5).toFixed(1),t,13);
  return svgH(Math.round(36+mx*o),Math.round(32+my*o),'Công thức cấu tạo dạng đầy đủ',s);
}
/* Công thức cấu tạo đầy đủ của vài chất hữu cơ ở lớp 9; mạch n nguyên tử C nằm ngang, cuoi: phần nối thêm vào nguyên tử C cuối */
const mach9=n=>{const A=[],B=[];for(let i=0;i<n;i++){A.push(['C',i+1,1]);if(i)B.push([i-1,i])}for(let i=0;i<n;i++){A.push(['H',i+1,0],['H',i+1,2]);B.push([i,A.length-2],[i,A.length-1])}return[A,B]};
const PT9={
  CH4:()=>{const [A,B]=mach9(1);A.push(['H',0,1],['H',2,1]);B.push([0,3],[0,4]);return hinhPT(A,B)},
  C2H6:()=>{const [A,B]=mach9(2);A.push(['H',0,1],['H',3,1]);B.push([0,6],[1,7]);return hinhPT(A,B)},
  C3H8:()=>{const [A,B]=mach9(3);A.push(['H',0,1],['H',4,1]);B.push([0,9],[2,10]);return hinhPT(A,B)},
  C4H10:()=>{const [A,B]=mach9(4);A.push(['H',0,1],['H',5,1]);B.push([0,12],[3,13]);return hinhPT(A,B)},
  C2H5OH:()=>{const [A,B]=mach9(2);A.push(['H',0,1],['O',3,1],['H',4,1]);B.push([0,6],[1,7],[7,8]);return hinhPT(A,B)},
  CH3Cl:()=>{const [A,B]=mach9(1);A.push(['H',0,1],['Cl',2,1]);B.push([0,3],[0,4]);return hinhPT(A,B)},
  C2H4:()=>hinhPT([['C',.8,.8],['C',2,.8],['H',0,0],['H',0,1.6],['H',2.8,0],['H',2.8,1.6]],[[0,1,2],[0,2],[0,3],[1,4],[1,5]]),
  CH3COOH:()=>hinhPT([['C',1,1],['C',2,1],['H',1,0],['H',1,2],['H',0,1],['O',2,0],['O',3,1],['H',4,1]],[[0,1],[0,2],[0,3],[0,4],[1,5,2],[1,6],[6,7]])
};
/* Pin điện hoá: kim loại trái (anode), phải (cathode), ion */
function hinhPin(a,b,ia,ib,an){
  const coc=(x,t)=>`<path d="M${x},62 V132 H${x+84} V62" fill="none" stroke="#000" stroke-width="1.4"/>`+ln_(x,84,x+84,84,.7,' stroke-dasharray="4 3"')+tx_(x+42,125,t,10.5);
  const thanh=(x,t)=>`<rect x="${x}" y="46" width="11" height="64" fill="#ddd" stroke="#000" stroke-width="1.1"/>`+tx_(x+5,42,t,11.5);
  return svgH(300,142,'Pin điện hoá',coc(30,ia)+coc(186,ib)+thanh(46,a)+thanh(242,b)+`<path d="M96,104 V56 H204 V104" fill="none" stroke="#000" stroke-width="7"/><path d="M96,105 V56 H204 V105" fill="none" stroke="#fff" stroke-width="4.6"/>`+tx_(150,72,'cầu muối',10)+ln_(51,30,51,14)+ln_(51,14,138,14)+ln_(162,14,247,14)+ln_(247,14,247,30)+`<circle cx="150" cy="14" r="12" fill="#fff" stroke="#000" stroke-width="1.2"/>`+tx_(150,18,'V',12)+(an||''));
}

/* ---- Cấu hình electron, vị trí trong bảng tuần hoàn (Z = 1 – 36) ---- */
const KH=['','H','He','Li','Be','B','C','N','O','F','Ne','Na','Mg','Al','Si','P','S','Cl','Ar','K','Ca','Sc','Ti','V','Cr','Mn','Fe','Co','Ni','Cu','Zn','Ga','Ge','As','Se','Br','Kr'];
const TENNT={H:'hydrogen',He:'helium',Li:'lithium',Be:'beryllium',B:'boron',C:'carbon',N:'nitrogen',O:'oxygen',F:'fluorine',Ne:'neon',Na:'sodium',Mg:'magnesium',Al:'aluminium',Si:'silicon',P:'phosphorus',S:'sulfur',Cl:'chlorine',Ar:'argon',K:'potassium',Ca:'calcium',Cr:'chromium',Mn:'manganese',Fe:'iron',Cu:'copper',Zn:'zinc',Br:'bromine',Ag:'silver',I:'iodine',Ba:'barium',Pb:'lead',Ni:'nickel',Co:'cobalt',Sn:'tin',Au:'gold',Hg:'mercury'};
/* Lớp 7: vị trí trong bảng tuần hoàn (z ≤ 20), mô hình nguyên tử theo Bo, ô nguyên tố, ba chu kì đầu của bảng tuần hoàn */
const viTri=z=>{const L=lopE(z),n=L[L.length-1];return{ck:L.length,nh:z===2?8:n}};
function hinhVo(z,L=lopE(z),nhan){
  const R=16+L.length*17+6,c=R+4;let s=`<circle cx="${c}" cy="${c}" r="13" fill="#ddd" stroke="#000"/>`+tx_(c,c+4,nhan||'+'+z,11);
  L.forEach((n,i)=>{const r=13+(i+1)*17;s+=`<circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="#000" stroke-width=".9"/>`;for(let k=0;k<n;k++){const g=2*Math.PI*k/n-Math.PI/2+i*.35;s+=`<circle cx="${(c+r*Math.cos(g)).toFixed(1)}" cy="${(c+r*Math.sin(g)).toFixed(1)}" r="3.4" fill="#000"/>`}});
  return svgH(2*c,2*c,'Mô hình nguyên tử theo Bo',s);
}
const hinhO=(z,kh,ten,m)=>svgH(110,92,'Ô nguyên tố',`<rect x="8" y="6" width="94" height="80" fill="#fff" stroke="#000" stroke-width="1.4"/>`+tx_(16,22,z,12,'start')+tx_(55,45,kh,22)+tx_(55,62,ten,11)+tx_(55,79,m,11));
/* A: [kí hiệu, x, y]; B: [i, j, số cặp dùng chung]; R: cặp electron riêng [nguyên tử, hướng] (L, R, U, D) */
const LW={
  HCl:{A:[['H',0,0],['Cl',1,0]],B:[[0,1,1]],R:[[1,'U'],[1,'D'],[1,'R']]},
  HF:{A:[['H',0,0],['F',1,0]],B:[[0,1,1]],R:[[1,'U'],[1,'D'],[1,'R']]},
  Cl2:{A:[['Cl',0,0],['Cl',1,0]],B:[[0,1,1]],R:[[0,'U'],[0,'D'],[0,'L'],[1,'U'],[1,'D'],[1,'R']]},
  O2:{A:[['O',0,0],['O',1,0]],B:[[0,1,2]],R:[[0,'U'],[0,'D'],[1,'U'],[1,'D']]},
  N2:{A:[['N',0,0],['N',1,0]],B:[[0,1,3]],R:[[0,'L'],[1,'R']]},
  H2O:{A:[['O',1,0],['H',0,0],['H',2,0]],B:[[0,1,1],[0,2,1]],R:[[0,'U'],[0,'D']]},
  H2S:{A:[['S',1,0],['H',0,0],['H',2,0]],B:[[0,1,1],[0,2,1]],R:[[0,'U'],[0,'D']]},
  NH3:{A:[['N',1,0],['H',0,0],['H',2,0],['H',1,1]],B:[[0,1,1],[0,2,1],[0,3,1]],R:[[0,'U']]},
  CH4:{A:[['C',1,1],['H',0,1],['H',2,1],['H',1,0],['H',1,2]],B:[[0,1,1],[0,2,1],[0,3,1],[0,4,1]],R:[]},
  CO2:{A:[['C',1,0],['O',0,0],['O',2,0]],B:[[0,1,2],[0,2,2]],R:[[1,'U'],[1,'D'],[2,'U'],[2,'D']]},
  HCN:{A:[['C',1,0],['H',0,0],['N',2,0]],B:[[0,1,1],[0,2,3]],R:[[2,'R']]},
  C2H2:{A:[['C',1,0],['C',2,0],['H',0,0],['H',3,0]],B:[[0,1,3],[0,2,1],[1,3,1]],R:[]}
};
/* ve = 0: công thức electron (cặp dùng chung là hai chấm); ve = 1: công thức Lewis (cặp dùng chung là gạch nối) */
function hinhLewis(m,ve,ten){
  const o=44,mx=Math.max(...m.A.map(a=>a[1])),my=Math.max(...m.A.map(a=>a[2])),X=v=>28+v*o,Y=v=>28+v*o,ch=(x,y)=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="1.9" fill="#000"/>`;let s='';
  for(const [i,j,b] of m.B){const p=[X(m.A[i][1]),Y(m.A[i][2])],q=[X(m.A[j][1]),Y(m.A[j][2])],ng=p[1]===q[1],cx=(p[0]+q[0])/2,cy=(p[1]+q[1])/2;
    for(let k=0;k<b;k++){const d=(k-(b-1)/2)*(ve?5:6);
      if(ve)s+=ng?ln_(cx-9,cy+d,cx+9,cy+d,1.4):ln_(cx+d,cy-9,cx+d,cy+9,1.4);
      else s+=ng?ch(cx+d,cy-3.2)+ch(cx+d,cy+3.2):ch(cx-3.2,cy+d)+ch(cx+3.2,cy+d)}}
  for(const [i,h] of m.R){const x=X(m.A[i][1]),y=Y(m.A[i][2]);s+=h==='U'||h==='D'?ch(x-3.2,y+(h==='U'?-13:13))+ch(x+3.2,y+(h==='U'?-13:13)):ch(x+(h==='L'?-14:14),y-3.2)+ch(x+(h==='L'?-14:14),y+3.2)}
  for(const [t,x,y] of m.A)s+=tx_(X(x),Y(y)+5,t,15);
  return svgH(56+mx*o,56+my*o,ten||(ve?'Công thức Lewis':'Công thức electron'),s);
}
/* D: {z: chữ ghi trong ô}; các ô khác để trống */
function hinhBang(D){
  const w=34,h=24,x0=40,y0=22;let s='';for(let i=1;i<=8;i++)s+=tx_(x0+(i-.5)*w,15,LAMA[i]+'A',10);
  for(let k=1;k<=3;k++)s+=tx_(16,y0+(k-.5)*h+4,k,11);
  for(let z=1;z<=18;z++){const {ck,nh}=viTri(z),x=x0+(nh-1)*w,y=y0+(ck-1)*h;s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${D[z]?'#eee':'#fff'}" stroke="#000" stroke-width="1"/>`;if(D[z])s+=tx_(x+w/2,y+h/2+4.5,D[z],13)}
  return svgH(x0+8*w+6,y0+3*h+6,'Ba chu kì đầu của bảng tuần hoàn',s);
}
/* [[phân lớp, số e], …] theo thứ tự lớp */
function cauHinh(z){const L=[['1s',2],['2s',2],['2p',6],['3s',2],['3p',6],['4s',2],['3d',10],['4p',6]],o=[];let n=z;for(const [t,m] of L){if(!n)break;const k=Math.min(n,m);o.push([t,k]);n-=k}
  if(z===24||z===29){o.find(x=>x[0]==='4s')[1]=1;o.find(x=>x[0]==='3d')[1]++}
  return o.sort((a,b)=>a[0]<b[0]?-1:1).sort((a,b)=>+a[0][0]-+b[0][0]||'spdf'.indexOf(a[0][1])-'spdf'.indexOf(b[0][1]))}
const cfgS=L=>L.filter(x=>x[1]).map(([t,n])=>t+sup(n)).join('');
const cfg=z=>cfgS(cauHinh(z));
const LAMA=['0','I','II','III','IV','V','VI','VII','VIII'];
const chuKi=z=>Math.max(...cauHinh(z).map(x=>+x[0][0]));
const eNgoai=z=>{const n=chuKi(z);return cauHinh(z).filter(x=>+x[0][0]===n).reduce((a,x)=>a+x[1],0)};
const nhomA=z=>z===2?'VIIIA':LAMA[eNgoai(z)]+'A';
const lopE=z=>{const o=[];for(const [t,n] of cauHinh(z))o[+t[0]-1]=(o[+t[0]-1]||0)+n;return o};
