/* Chạy một nhóm kiểm tra, nhiều lệnh cùng lúc. GitHub chạy mỗi nhóm trên một máy riêng (.github/workflows/kiem-tra.yml).
   Chạy: node tools/kiem-tra-tat-ca.js <nhóm>            (sau src/build.sh; không ghi nhóm thì liệt kê các nhóm)
         node tools/kiem-tra-tat-ca.js <nhóm> --lenh     chỉ in các lệnh của nhóm
   Mỗi lệnh in kết quả gọn một khối kèm số giây; cuối cùng liệt kê các lệnh có lỗi. Thoát mã 1 nếu có lệnh lỗi.
   Thêm bài kiểm tra: thêm lệnh vào nhóm hợp lí ở dưới. Thêm nhóm: ghi tên nhóm vào cả dòng "nhom:" trong kiem-tra.yml (thiếu là báo lỗi). */
const {spawn}=require('child_process'),fs=require('fs'),os=require('os'),path=require('path');
const GOC=path.resolve(__dirname,'..'),MUC=['co_ban','chuan','nang_cao'];
/* chia một lệnh thành n phần chạy song song (biến PHAN), đủ mọi phần nên không sót dạng nào */
const chia=(n,l)=>Array.from({length:n},(_,i)=>`PHAN=${i+1}/${n} ${l}`);
/* đề bốn kì của từng lớp × ba mức độ × các cấu trúc; lớp 8 không ghi số lớp trước tên kì (gk1, ck1…) */
const de=(cacLop,ct=['chuan','tn'])=>MUC.flatMap(m=>cacLop.flatMap(ki=>ct.map(c=>`node src/test.js 200 ${m} ${ki} ${c}`)));
const bonKi=g=>['gk1','ck1','gk2','ck2'].map(k=>(g===8?'':g)+k).join(','),kiMot=g=>`${g}gk1,${g}ck1`;
const mon=(core,l)=>l.map(x=>`CORE=${core} ${x}`);
/* việc lâu xếp trước để các lệnh kết thúc gần nhau */
const NHOM={
  'toan-dang-cau':[...chia(4,'node tools/kiem-tra-mau.js 500'),...chia(2,'node tools/kiem-tra-dap-an.js 150'),'node tools/kiem-tra-hop-ly.js 40',...[6,7,8,9,10,11,12].map(g=>`node tools/kiem-tra-hoc.js 400 toan-${g}-`),...[1,2,3,4,5].map(g=>`node tools/kiem-tra-hoc.js 200 toan-${g}-`)],
  'toan-de':[...chia(3,'node src/exttest.js'),...chia(2,'node tools/kiem-tra-lam-tron.js 60'),'node tools/kiem-tra-de-tieu-hoc.js 200','node tools/kiem-tra-tach.js','node tools/kiem-tra-chuong-ma-tran.js 5','node tools/kiem-tra-vao-10.js','node tools/kiem-tra-dgnl.js 200',
    'node tools/kiem-tra-kieu-tot-nghiep.js 60','node tools/kiem-tra-de-lop-1.js 300','node tools/kiem-tra-ma-tran-truong.js 150',
    ...MUC.map(m=>`node src/test.js 300 ${m}`),'node src/test.js 200 chuan 9ck1 pbnt','node src/test.js 200 chuan 12ck1 ql1'],
  'vat-li':mon('core-ly.js',['node tools/kiem-tra-pham-vi.js 1',...chia(3,'node tools/kiem-tra-mau.js 500'),'node tools/kiem-tra-dap-an.js 150','node tools/kiem-tra-hop-ly.js 40','node tools/kiem-tra-hoc.js 400 ly',
    'node tools/kiem-tra-tot-nghiep-mon.js 150',...de([6,7,8,9,10,11,12].map(bonKi))]),
  'hoa-hoc':mon('core-hoa.js',['node tools/kiem-tra-pham-vi.js 1',...chia(3,'node tools/kiem-tra-mau.js 500'),'node tools/kiem-tra-dap-an.js 150','node tools/kiem-tra-hoa.js 40','node tools/kiem-tra-hop-ly.js 40',...[10,11,12].map(g=>`node tools/kiem-tra-hoc.js 400 hoa-${g}`),
    'node tools/kiem-tra-tot-nghiep-mon.js 150',...de([[6,7].map(kiMot).join(','),...[8,9,10,11,12].map(bonKi)])]),
  'sinh-hoc':mon('core-sinh.js',['node tools/kiem-tra-pham-vi.js 1',...chia(2,'node tools/kiem-tra-mau.js 500'),'node tools/kiem-tra-dap-an.js 150','node tools/kiem-tra-hop-ly.js 40',...[10,11,12].map(g=>`node tools/kiem-tra-hoc.js 400 sinh-${g}`),
    'node tools/kiem-tra-tot-nghiep-mon.js 150',...de([6,7,8,9,10,11,12].map(bonKi))]),
  'khtn':mon('core-khtn.js',[...chia(3,'node tools/kiem-tra-mau.js 300'),'node tools/kiem-tra-dap-an.js 100',...[6,7,8,9].map(g=>`node tools/kiem-tra-hoc.js 400 khtn-${g}`),...[6,7,8,9].map(g=>`node tools/kiem-tra-khtn.js 1 ${g}`),'node tools/kiem-tra-hop-ly.js 30',
    ...['chuan','ds3'].map(c=>`node src/test.js 100 chuan ${[6,7,8,9].map(bonKi).join(',')} ${c}`)]),
  /* mở trang bằng trình duyệt thật: để riêng một nhóm, mỗi lúc hai trình duyệt, vì các bài thử chờ theo thời gian nên máy bận quá dễ báo lỗi nhầm */
  'giao-dien':['node tools/thu-giao-dien.js','node tools/thu-de-doc.js','node tools/thu-vat-li.js','node tools/thu-hoa-hoc.js',...['6,7','8,9','10,11','12'].map(l=>`node tools/thu-sinh-hoc.js ${l}`),'node tools/thu-chon-mon.js','node tools/thu-tu-luyen.js','node tools/thu-be.js','node tools/thu-be5.js','node tools/thu-ve.js','node tools/thu-on-thi.js','node tools/thu-on-thi-v10.js','node tools/thu-dgnl.js','node tools/thu-khtn.js'],
};
/* trang bài học: mấy trăm trang mở bằng trình duyệt, chia đều mười hai máy (thêm máy: tăng số này và thêm tên nhóm vào kiem-tra.yml) */
chia(12,'node tools/thu-hoc.js').forEach((l,i)=>NHOM[`trang-hoc-${i+1}`]=[l]);
const CUNG_LUC={'giao-dien':2};

const ten=process.argv[2],lenh=NHOM[ten];
if(!lenh){console.log((ten?`Không có nhóm "${ten}". `:'')+'Các nhóm: '+Object.keys(NHOM).join(', '));process.exit(ten?1:0)}
if(process.argv[3]==='--lenh'){console.log(lenh.join('\n'));process.exit(0)}
/* nhóm có ở đây mà kiem-tra.yml không chạy (hoặc ngược lại) thì báo lỗi ngay, tránh bỏ sót kiểm tra */
const yml=(fs.readFileSync(path.join(GOC,'.github/workflows/kiem-tra.yml'),'utf8').match(/^\s*nhom: \[(.*)\]/m)||[,''])[1].split(',').map(x=>x.trim()).filter(Boolean);
if(yml.sort().join()!==Object.keys(NHOM).sort().join()){console.log(`LỖI: dòng "nhom:" trong kiem-tra.yml (${yml.join(', ')}) khác các nhóm ở kiem-tra-tat-ca.js (${Object.keys(NHOM).join(', ')})`);process.exit(1)}

const loi=[],t0=Date.now(),giay=t=>((Date.now()-t)/1000).toFixed(0)+' giây',GH=!!process.env.GITHUB_ACTIONS;let i=0;
const chay=()=>new Promise(xong=>{
  if(i>=lenh.length)return xong(false);
  const l=lenh[i++],t=Date.now(),p=spawn('sh',['-c',l],{cwd:GOC}),ra=[];
  p.stdout.on('data',d=>ra.push(d));p.stderr.on('data',d=>ra.push(d));
  p.on('close',(ma,th)=>{const ok=ma===0,dau=`${ok?'Đạt':'LỖI'} · ${giay(t)} · ${l}`,chu=Buffer.concat(ra).toString().trimEnd();
    if(!ok)loi.push(l+(th?` (dừng vì ${th})`:''));
    /* lệnh đạt thì gấp gọn trên GitHub, lệnh lỗi để mở sẵn */
    console.log(GH&&ok?`::group::${dau}\n${chu}\n::endgroup::`:`== ${dau}\n${chu}`);xong(true)});
});
const tho=async()=>{while(await chay());};
Promise.all(Array.from({length:CUNG_LUC[ten]||os.availableParallelism()},tho)).then(()=>{
  console.log(`\nNhóm ${ten}: ${lenh.length} lệnh, ${loi.length} lệnh lỗi, ${giay(t0)}`);loi.forEach(l=>console.log((GH?'::error::':'  LỖI ')+l));process.exit(loi.length?1:0)});
