/* Ngân hàng câu hỏi dùng khi dựng và kiểm tra trang bài học: ghep-hoc.js và kiem-tra-hoc.js gọi chung file này.
   kho(mon): {T, RNG, fmtAns, LESSON_TITLES, WS_CH_NAMES, dsBai(lop), tenCh(lop, c), hk1(lop), hinh(mã vẽ)} của môn; mỗi môn chạy trong một ngữ cảnh riêng.
   chuan(B): viết đủ những chỗ file bài môn khác Toán được viết tắt:
     - mã dạng ngắn: 'v' ở Vật lí 10, Bài 9 là l10-9-v và câu trả lời ngắn cùng số liệu l10-9-vt; 'dn' là cả ba câu lí thuyết l10-9-dnd, dns, dnds
     - 'c!' là chỉ câu cơ bản l12-4-c, không kèm câu lí thuyết cùng mã l12-4-cd, cs, cds
     - giai: {v: 'gợi ý'} là gợi ý rồi tới lời giải sẵn có, tách mỗi phép tính một bước; dùng cho cả hai mã
   Khoa học tự nhiên: mã dạng ghi theo phân môn của bài (l9-, h9-, s9-), hình lấy từ bộ vẽ của phân môn (B.pm); ngân hàng rút gọn của lớp ghép từ ba phân môn.
   lopKho(mon, lop): mã nguồn ngân hàng rút gọn của một lớp (chỉ dạng của lớp đó và các hàm nó cần), để điện thoại không phải tải cả môn. */
const fs=require('fs'),path=require('path'),vm=require('vm');
const SRC=path.join(__dirname,'../src'),rd=f=>fs.readFileSync(path.join(SRC,f),'utf8'),doc=f=>fs.existsSync(path.join(SRC,f))?rd(f):'';
const goi=t=>{for(const p of [t,'/opt/npm-tools/node_modules/'+t])try{return require(p)}catch(e){}try{return require(require('child_process').execSync('npm root -g').toString().trim()+'/'+t)}catch(e){return null}};
/* chương đúng như SGK (ngân hàng chia nhỏ chương để đề phủ đều bài): [số chương, tên, bài đầu, bài cuối]; hk1: số nhóm đầu thuộc học kì I.
   Khoa học tự nhiên: các trường dạy song song hoặc nối tiếp nên mục lục chia theo phân môn thay cho học kì, nhom: [tên, chương cuối] */
const CHUONG={'ly-10':{hk1:3,ds:[['I','Mở đầu',1,3],['II','Động học',4,12],['III','Động lực học (Bài 13 – 20)',13,20],['III','Động lực học (Bài 21 – 22)',21,22],['IV','Năng lượng, công, công suất',23,27],['V','Động lượng',28,30],['VI','Chuyển động tròn đều',31,32],['VII','Biến dạng của vật rắn. Áp suất chất lỏng',33,34]]},
  'ly-11':{hk1:2,ds:[['I','Dao động',1,7],['II','Sóng',8,15],['III','Điện trường',16,21],['IV','Dòng điện. Mạch điện',22,26]]},
  'ly-12':{hk1:2,ds:[['I','Vật lí nhiệt',1,7],['II','Khí lí tưởng',8,13],['III','Từ trường',14,20],['IV','Vật lí hạt nhân',21,25]]},
  'hoa-10':{hk1:4,ds:[['1','Cấu tạo nguyên tử',1,4],['2','Bảng tuần hoàn các nguyên tố hoá học và định luật tuần hoàn',5,9],['3','Liên kết hoá học',10,14],['4','Phản ứng oxi hoá – khử',15,16],['5','Năng lượng hoá học',17,18],['6','Tốc độ phản ứng',19,20],['7','Nguyên tố nhóm halogen',21,23]]},
  'hoa-11':{hk1:3,ds:[['1','Cân bằng hoá học',1,3],['2','Nitrogen – Sulfur',4,9],['3','Đại cương về hoá học hữu cơ',10,14],['4','Hydrocarbon',15,18],['5','Dẫn xuất halogen – Alcohol – Phenol',19,22],['6','Hợp chất carbonyl – Carboxylic acid',23,25]]},
  'hoa-12':{hk1:5,ds:[['1','Ester – Lipid',1,3],['2','Carbohydrate',4,7],['3','Hợp chất chứa nitrogen',8,11],['4','Polymer',12,14],['5','Pin điện và điện phân',15,17],['6','Đại cương về kim loại',18,23],['7','Nguyên tố nhóm IA và nhóm IIA',24,26],['8','Sơ lược về dãy kim loại chuyển tiếp thứ nhất và phức chất',27,30]]},
  'sinh-10':{hk1:5,ds:[['mở đầu','Giới thiệu chương trình môn Sinh học và các cấp độ tổ chức của thế giới sống',1,3],['1','Thành phần hoá học của tế bào',4,6],['2','Cấu trúc tế bào',7,9],['3','Trao đổi chất qua màng và truyền tin tế bào',10,12],['4','Chuyển hoá năng lượng trong tế bào',13,15],['5','Chu kì tế bào và phân bào',16,19],['6','Sinh học vi sinh vật',20,23],['7','Virus',24,26]]},
  'sinh-11':{hk1:1,ds:[['1','Trao đổi chất và chuyển hoá năng lượng ở sinh vật (Bài 1 – 7)',1,7],['1','Trao đổi chất và chuyển hoá năng lượng ở sinh vật (Bài 8 – 13)',8,13],['2','Cảm ứng ở sinh vật',14,18],['3','Sinh trưởng và phát triển ở sinh vật',19,23],['4','Sinh sản ở sinh vật',24,27],['5','Mối quan hệ giữa các quá trình sinh lí trong cơ thể sinh vật và một số ngành nghề liên quan đến sinh học cơ thể',28,29]]},
  'khtn-6':{nhom:[['Mở đầu và các phép đo',1],['Chất (phần Hoá học)',4],['Vật sống (phần Sinh học)',8],['Lực, năng lượng, bầu trời (phần Vật lí)',11]],ds:[['I','Mở đầu về Khoa học tự nhiên',1,8],['II','Chất quanh ta',9,11],['III','Một số vật liệu, nguyên liệu, nhiên liệu, lương thực – thực phẩm thông dụng',12,15],['IV','Hỗn hợp. Tách chất ra khỏi hỗn hợp',16,17],['V','Tế bào',18,21],['VI','Từ tế bào đến cơ thể',22,24],['VII','Đa dạng thế giới sống (Bài 25 – 29)',25,29],['VII','Đa dạng thế giới sống (Bài 30 – 39)',30,39],['VIII','Lực trong đời sống',40,45],['IX','Năng lượng',46,51],['X','Trái Đất và bầu trời',52,55]]},
  'khtn-7':{nhom:[['Mở đầu và phần Hoá học',3],['Phần Vật lí',7],['Phần Sinh học',12]],ds:[['mở đầu','Phương pháp và kĩ năng học tập môn Khoa học tự nhiên',1,1],['I','Nguyên tử. Sơ lược về bảng tuần hoàn các nguyên tố hoá học',2,4],['II','Phân tử. Liên kết hoá học',5,7],['III','Tốc độ',8,11],['IV','Âm thanh',12,14],['V','Ánh sáng',15,17],['VI','Từ',18,20],['VII','Trao đổi chất và chuyển hoá năng lượng ở sinh vật (Bài 21 – 27)',21,27],['VII','Trao đổi chất và chuyển hoá năng lượng ở sinh vật (Bài 28 – 32)',28,32],['VIII','Cảm ứng ở sinh vật',33,35],['IX','Sinh trưởng và phát triển ở sinh vật',36,38],['X','Sinh sản ở sinh vật',39,42]]},
  'khtn-8':{nhom:[['Mở đầu và phần Hoá học',3],['Phần Vật lí',7],['Phần Sinh học',10]],ds:[['mở đầu','Sử dụng hoá chất, thiết bị trong phòng thí nghiệm',1,1],['I','Phản ứng hoá học',2,7],['II','Một số hợp chất thông dụng',8,12],['III','Khối lượng riêng và áp suất',13,17],['IV','Tác dụng làm quay của lực',18,19],['V','Điện',20,25],['VI','Nhiệt',26,29],['VII','Sinh học cơ thể người (Bài 30 – 34)',30,34],['VII','Sinh học cơ thể người (Bài 35 – 40)',35,40],['VIII','Sinh vật và môi trường',41,47]]},
  'khtn-9':{nhom:[['Mở đầu và phần Vật lí',6],['Phần Hoá học',11],['Phần Sinh học',15]],ds:[['mở đầu','Nhận biết dụng cụ, hoá chất. Thuyết trình một vấn đề khoa học',1,1],['I','Năng lượng cơ học',2,4],['II','Ánh sáng',5,10],['III','Điện',11,13],['IV','Điện từ',14,15],['V','Năng lượng với cuộc sống',16,17],['VI','Kim loại. Sự khác nhau cơ bản giữa phi kim và kim loại',18,21],['VII','Giới thiệu về chất hữu cơ. Hydrocarbon và nguồn nhiên liệu',22,25],['VIII','Ethylic alcohol và acetic acid',26,27],['IX','Lipid. Carbohydrate. Protein. Polymer',28,32],['X','Khai thác tài nguyên từ vỏ Trái Đất',33,35],['XI','Di truyền học Mendel. Cơ sở phân tử của hiện tượng di truyền',36,41],['XII','Di truyền nhiễm sắc thể',42,46],['XIII','Di truyền học với con người và đời sống',47,48],['XIV','Tiến hoá',49,51]]},
  'sinh-12':{hk1:4,ds:[['1','Di truyền phân tử',1,6],['2','Di truyền nhiễm sắc thể',7,14],['3','Mở rộng học thuyết di truyền nhiễm sắc thể',15,17],['4','Di truyền quần thể',18,18],['5','Bằng chứng và các học thuyết tiến hoá',19,22],['6','Môi trường và sinh thái học quần thể',23,25],['7','Sinh thái học quần xã',26,32],['8','Sinh thái học phục hồi, bảo tồn và phát triển bền vững',33,35]]}};
const MON={
  toan:{ten:'Toán',xuong:'Xưởng đề Toán',core:'core.js',lop:[1,2,3,4,5,6,7,8,9,10,11,12],hk1:{1:5,2:7,3:7,4:7,5:6,6:5,7:5,8:5,9:5,10:5,11:5,12:3}},
  ly:{ten:'Vật lí',xuong:'Xưởng đề Vật lí',core:'core-ly.js',lop:[10,11,12],trang:'vat-li.html',ma:'l'},
  hoa:{ten:'Hoá học',xuong:'Xưởng đề Hoá học',core:'core-hoa.js',lop:[10,11,12],trang:'hoa-hoc.html',ma:'h'},
  sinh:{ten:'Sinh học',xuong:'Xưởng đề Sinh học',core:'core-sinh.js',lop:[10,11,12],trang:'sinh-hoc.html',ma:'s',nen:['sinh-bai.js','sinh-nen.js','sinh-hinh.js']},
  khtn:{ten:'Khoa học tự nhiên',xuong:'Xưởng đề Khoa học tự nhiên',core:'core-khtn.js',lop:[6,7,8,9],trang:'khoa-hoc-tu-nhien.html'},
};
const DAU={ly:'l',hoa:'h',sinh:'s'};   /* chữ đầu mã dạng */
const ROM=['','I','II','III','IV','V','VI','VII','VIII','IX','X'],DA={};
function kho(mon){
  if(DA[mon])return DA[mon];
  const M=MON[mon],c={console};vm.createContext(c);
  vm.runInContext(rd(M.core)+';globalThis.__h={T,RNG,fmtAns,LESSON_TITLES,wsLessons,WS_CH_NAMES};',c);
  for(const l of M.lop)vm.runInContext(doc(`hoc/cau-${mon}-${l}.js`),c);
  const {wsLessons,WS_CH_NAMES,...h}=c.__h,CH=l=>CHUONG[`${mon}-${l}`];
  return DA[mon]={...h,...M,
    dsBai:l=>wsLessons(l).filter(b=>b.n<100).map(b=>CH(l)?{...b,ch:CH(l).ds.findIndex(x=>b.n>=x[2]&&b.n<=x[3])+1}:b),
    tenCh:(l,k)=>CH(l)?{so:CH(l).ds[k-1][0],ten:CH(l).ds[k-1][1]}:{so:l<=5&&mon==='toan'?k:ROM[k],ten:WS_CH_NAMES[l][k]||''},
    hk1Lop:l=>CH(l)?CH(l).hk1:M.hk1[l],
    nhomLop:l=>CH(l)&&CH(l).nhom,
    hinh:ma=>vm.runInContext(ma,c)};
}
const LOAI=['nlc','ds','tln'];
/* bài học lớp 1 – 5 (ki-hieu-th.js): mã dạng viết tắt, lời giải mặc định là lời giải của ngân hàng tách từng bước, câu nào chưa ghi đáp số thì thêm */
function chuanTH(B){
  const {T}=kho('toan'),co=id=>LOAI.some(k=>T[k][id]),P=`th${B.lop}-`;
  const mo=s=>{const N=(s.match(/^(\d+)-\*$/)||[])[1];if(N)return[...new Set(LOAI.flatMap(k=>Object.keys(T[k]).filter(x=>new RegExp(`^${P}${N}(?!\\d)`).test(x)&&!T[k][x].ext&&(T[k][x].les||[]).includes(B.bai))))];   /* '10-*': mọi dạng của Bài 10 dùng được ở bài này */
    const id=[P+B.bai+'-'+s,P+B.bai+s,P+s].find(x=>co(x)||co(x+'t'));if(!id)throw new Error(`Toán ${B.lop} Bài ${B.bai}: không có dạng ${s}`);return [id,id+'t'].filter(co)};
  B.dang.forEach(d=>{d.ids=[...new Set(d.ids.flatMap(mo))]});B.bo=B.bo.flatMap(mo);
  const G={};for(const id of B.dang.flatMap(d=>d.ids))if(!T.ds[id])G[id]=['#','=>?'];
  for(const s in B.goiY)for(const id of mo(s))G[id]=[B.goiY[s],...G[id]];B.giai=G;
  const n=k=>B.dang.flatMap(d=>d.ids).filter(id=>T[k][id]).length,ds=n('ds')?1:0,tln=n('tln')?3:0;
  B.tuLuyen=B.tuLuyen||{so:8,nlc:8-ds-tln,ds,tln};
  const ten=B.dang.map(d=>d.t.replace(/<[^>]+>/g,'')).map(t=>/^[A-ZĐ]{2}/.test(t)?t:t[0].toLowerCase()+t.slice(1));B.moTa=B.moTa||`${ten.join(', ')}; câu tự luyện chấm ngay.`;
  B.daChuan=true;return B;
}
/* mọi bài học đang có: file một bài <môn>-<lớp>-bai-<n>.js và file nhiều bài th-<lớp>-<k>.js; loc: đầu tên, vd 'toan-7', 'toan-5' */
function dsHoc(loc=''){
  const D=path.join(SRC,'hoc'),L=[];
  for(const f of fs.readdirSync(D)){if(/-bai-\d+\.js$/.test(f)){if(f.startsWith(loc))L.push([f,()=>require(path.join(D,f))])}
    else if(/^th-\d-\d+\.js$/.test(f)&&'toan'.startsWith(loc.slice(0,4)))for(const B of require(path.join(D,f)))L.push([`toan-${B.lop}-bai-${B.bai}.js`,()=>B])}
  return L.filter(([f])=>f.startsWith(loc)).map(([f,g])=>[f,chuan(g())]);
}
function chuan(B){
  if(B.th&&!B.daChuan)return chuanTH(B);
  if(B.mon==='toan'||B.daChuan)return B;
  const {T}=kho(B.mon),ma=DAU[B.pm||B.mon],P=`${ma}${B.lop}-${B.bai}-`,co=id=>LOAI.some(k=>T[k][id]);
  /* câu lí thuyết (đuôi d, s, ds) và câu cơ bản (kèm đuôi t) có thể trùng mã ngắn, như 'dl' ở Bài 16: lấy cả hai; gợi ý giải chỉ gắn vào câu cơ bản */
  let moHoa=0;const mo=(s0,g)=>{if(moHoa)return moHoa(s0,g);const s=s0.replace('!',''),id=/^[a-z]\d+-/.test(s)?s:P+s,lt=co(id+'d')&&co(id+'ds')?[id+'d',id+'s',id+'ds']:[],bt=co(id)||!lt.length?[id,...(T.nlc[id]&&T.tln[id+'t']&&!T.nlc[id+'t']?[id+'t']:[])]:[];return (g||s!==s0)&&bt.length?bt:[...lt,...bt]};
    /* Hoá học, Sinh học: các dạng cùng gốc (câu lí thuyết d, s, ds; phân loại k, t; bài toán t) đi chung một mã ngắn; gợi ý giải chỉ gắn vào câu không phải lí thuyết */
  if(B.mon!=='ly')moHoa=(s0,g)=>{const s=s0.replace('!',''),id=/^[a-z]\d+-/.test(s)?s:P+s,L=LOAI.flatMap(k=>Object.keys(T[k]).filter(x=>T[k][x].grp===id)),lt=new Set(co(id+'d')&&co(id+'ds')?[id+'d',id+'s',id+'ds']:[]);return L.length?[...new Set(g||s!==s0?L.filter(x=>!lt.has(x)):L)]:[id]};
  B.dang.forEach(d=>{d.ids=d.ids.flatMap(s=>mo(s))});
  const G={};for(const s in B.giai||{}){const g=B.giai[s],v=typeof g!=='string'?g:g.endsWith(' =>')?[g.slice(0,-3),'*','=>']:[g,'**'];   /* chuỗi kết thúc bằng ' =>': thêm bước ghi đáp án (câu đếm, câu đổi ra nghìn) */
    for(const id of mo(s,1))G[id]=v}
  B.giai=G;B.tuLuyen=B.tuLuyen||{so:8,nlc:4,ds:1,tln:3};B.daChuan=true;
  return B;
}
const REG=new Set(['NLC','DS','TLN','TL','reg','lreg','LT','HD','NX','BT','DB','DEM','TA','KP','CH','PL','BG','CTL']);
function lopKho(mon,lop){
  if(mon==='khtn')return khoKhtn(lop);
  const {lop:L,nen=[`${mon}-nen.js`]}=MON[mon],acorn=goi('acorn'),esbuild=goi('esbuild');
  /* lớp khác: bỏ phần đăng kí dạng và các khối riêng của file, chỉ giữ hàm, kí hiệu dùng chung */
  const bo=js=>{let o='',i=0;for(const n of acorn.parse(js,{ecmaVersion:'latest'}).body)if(n.type==='BlockStatement'||(n.type==='ExpressionStatement'&&n.expression.type==='CallExpression'&&REG.has(n.expression.callee.name))){o+=js.slice(i,n.start);i=n.end}return o+js.slice(i)};
  const f=g=>fs.readdirSync(path.join(SRC,mon)).filter(x=>new RegExp(`^${mon}${g}[a-z]\\.js$`).test(x)).sort().map(x=>rd(`${mon}/${x}`));
  const js=[bo(rd('core1.js')),bo(rd('core2.js')),rd('mon-nen.js'),...nen.map(x=>rd(`${mon}/${x}`)),...(mon!=='ly'?L.filter(l=>l<lop):{11:[],12:[11]}[lop]||[11,12]).flatMap(f).map(bo),...f(lop),rd('figtidy.js'),doc(`hoc/cau-${mon}-${lop}.js`),'Object.assign(globalThis,{T,RNG,fmtAns,strip});'].join('\n');
  if(!esbuild)return js;
  return`/*! © 2026 ${MON[mon].xuong} – bảo lưu mọi quyền. */\n`+esbuild.buildSync({stdin:{contents:js,loader:'js'},bundle:true,treeShaking:true,minify:true,write:false,format:'iife',charset:'utf8',target:'es2020',legalComments:'none'}).outputFiles[0].text;
}
/* Khoa học tự nhiên: ba phân môn khai báo trùng tên hàm nên mỗi phân môn một khối riêng, xong gộp các dạng vào một T.
   Phần Lí, Hoá lớp 6 – 9 dùng lại vài kí hiệu của lớp khác: đưa mọi lớp vào (đã bỏ phần đăng kí dạng), esbuild tự bỏ phần không dùng */
function khoKhtn(lop){
  const acorn=goi('acorn'),esbuild=goi('esbuild');
  const bo=js=>{let o='',i=0;for(const n of acorn.parse(js,{ecmaVersion:'latest'}).body)if(n.type!=='FunctionDeclaration'&&n.type!=='VariableDeclaration'){o+=js.slice(i,n.start);i=n.end}return o+js.slice(i)};
  const nenChung=js=>{let o='',i=0;for(const n of acorn.parse(js,{ecmaVersion:'latest'}).body)if(n.type==='BlockStatement'||(n.type==='ExpressionStatement'&&n.expression.type==='CallExpression'&&REG.has(n.expression.callee.name))){o+=js.slice(i,n.start);i=n.end}return o+js.slice(i)};
  const goc=[nenChung(rd('core1.js')),nenChung(rd('core2.js')),rd('mon-nen.js')];
  const ra=['ly','hoa','sinh'].map(pm=>{
    const f=g=>fs.readdirSync(path.join(SRC,pm)).filter(x=>new RegExp(`^${pm}${g}[a-z]\\.js$`).test(x)).sort().map(x=>rd(`${pm}/${x}`)),khac=l=>l.flatMap(f).map(bo);
    const js=[...goc,...(pm==='sinh'?['sinh-bai.js','sinh-nen.js']:[`${pm}-nen.js`]).map(x=>rd(`${pm}/${x}`)),...(pm==='sinh'?khac([9,8,7,6].filter(g=>g>lop)):khac([11,12,10,...[9,8,7,6].filter(g=>g>lop)])),...f(lop),rd('figtidy.js'),
      `{const G=globalThis,K=G.T;if(K)for(const k in T)Object.assign(K[k]=K[k]||{},T[k]);else Object.assign(G,{T,RNG,fmtAns,strip})}`].join('\n');
    if(!esbuild)return`(()=>{${js}})();`;
    return esbuild.buildSync({stdin:{contents:js,loader:'js'},bundle:true,treeShaking:true,minify:true,write:false,format:'iife',charset:'utf8',target:'es2020',legalComments:'none'}).outputFiles[0].text});
  return`/*! © 2026 ${MON.khtn.xuong} – bảo lưu mọi quyền. */\n`+ra.join('')+doc(`hoc/cau-khtn-${lop}.js`);
}
module.exports={kho,chuan,dsHoc,lopKho,MON,CHUONG};
