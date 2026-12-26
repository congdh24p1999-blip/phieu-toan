/* Xuất bộ đề ôn thi cuối học kì I (lớp 1 – 12) từ chính bộ sinh đề của trang, đóng gói theo lớp.
   Mỗi đề: Đề PDF, Đề Word, Đáp án PDF, Đáp án Word (đáp án kèm lời giải, biểu điểm).
   Mỗi lớp: một file nén ../de-on-hk1/Toan<lớp>_HK1_tron-bo.zip gồm đủ bốn file của mọi đề trong lớp (kể cả đề soạn tay
   số 1, 2 của lớp 6 – 9). Ngoài file nén, thư mục chỉ giữ riêng file PDF của từng đề để xem nhanh (file Word có hình
   nặng 100 – 200 KB nên chỉ nằm trong file nén, tránh làm kho mã phình to). Mỗi lần chạy lại thêm khoảng 30 MB vào
   lịch sử git: chỉ chạy khi thật sự cần làm mới bộ đề.
   Danh sách đề ghi ở ../de-on-hk1/ds.json, src/sitegen.py đọc file này để dựng trang de-on-hk1.html.
   Cấu trúc: lớp 1 – 5 theo đề kiểm tra định kì tiểu học của trang (lớp 1: 6 trắc nghiệm + 6 tự luận; lớp 2 – 5: 6 trắc nghiệm +
   5 tự luận); lớp 6 – 9 dùng cấu trúc chuẩn của trang (12 nhiều lựa chọn + 2 đúng/sai + 4 trả lời ngắn + 3 tự luận);
   lớp 10 – 12 dùng cấu trúc kiểu thi tốt nghiệp THPT (12 + 4 đúng/sai + 6 trả lời ngắn).
   Lớp 12 thêm 3 đề theo ma trận cuối kì I của Trường THPT Quỳnh Lưu 1 (EXTRA).
   Độ khó và mã đề cố định (DF, MA bên dưới) nên chạy lại cho ra đúng các đề cũ (trừ khi dạng câu thay đổi).
   Từ 12/2026 mười đề mỗi lớp ra theo chế độ "bộ đề" của bộ sinh đề (DE_BO trong core3.js): đề sau ưu tiên dạng chưa dùng
   hoặc ít dùng ở các đề trước, mức nhận thức đổi chỗ trong từng phần (số câu mỗi mức giữ nguyên). Vì vậy đề 2 trở đi
   không trùng với đề cùng mã trên trang tạo đề; muốn có lại đúng đề thì chạy lại công cụ này.
   Chạy (sau src/build.sh):  node tools/xuat-de-on.js [lớp,...]   ví dụ node tools/xuat-de-on.js 10,11 */
const path=require('path'),fs=require('fs'),cp=require('child_process');
let pw;try{pw=require('playwright')}catch(e){pw=require(cp.execSync('npm root -g').toString().trim()+'/playwright')}
const ROOT=path.resolve(__dirname,'..'),OUT=path.join(ROOT,'de-on-hk1'),PAGE='file://'+path.join(ROOT,'index.html');
/* Độ khó theo thứ tự đề: 3 Cơ bản, 5 Chuẩn, 2 Nâng cao. Mã đề giữ như lần xuất đầu (chọn trong 101 – 400 cho ít trùng dạng).
   Với chế độ bộ đề, mỗi lớp có 103 – 142 dạng khác nhau trên 10 đề, một dạng xuất hiện tối đa 3 – 4 lần (số liệu khác nhau);
   thử lại mã 100 – 999 không giảm thêm vì phần còn lặp là do ngân hàng chỉ có chừng ấy dạng đúng mức ở chương đó. */
const DF=['co_ban','co_ban','co_ban','chuan','chuan','chuan','chuan','chuan','nang_cao','nang_cao'];
const TH_MA='101,102,103,104,105,106,107,108,109,110';/* lớp 1 – 5: bộ đề tự tránh dạng đã dùng nên không cần chọn mã */
const MA={1:TH_MA,2:TH_MA,3:TH_MA,4:TH_MA,5:TH_MA,6:'101,249,144,134,125,184,346,229,124,278',7:'101,337,102,160,378,201,240,273,112,108',8:'101,386,137,298,296,205,340,254,149,367',
  9:'101,264,138,143,158,267,174,223,399,128',10:'101,296,222,156,200,300,120,315,105,268',11:'101,249,148,130,308,103,311,251,117,347',
  12:'101,161,345,266,254,328,332,245,257,156'};
/* Đề thêm theo ma trận của trường (SCHOOL_MX trong core3.js), đánh số sau 10 đề trên: [mã ma trận, mã đề...] */
const EXTRA={12:['ql1','101,117,258']};
const HAND={6:2,7:2,8:2,9:2};/* số đề soạn tay đã có (Toan<g>_De1, _De2) */
const GRADES=(process.argv[2]||'1,2,3,4,5,6,7,8,9,10,11,12').split(',').map(Number);
const setRadio=async(pg,name,v)=>{await pg.evaluate(([n,v])=>{const e=document.querySelector(`input[name=${n}][value="${v}"]`);if(!e.checked){e.checked=true;e.dispatchEvent(new Event('change',{bubbles:true}))}},[name,v]);
  if(name==='grade')await pg.waitForFunction(g=>typeof lopHas!=='function'||lopHas(g)&&!document.querySelector('.lopload'),v,{timeout:15000})};
const pages=f=>(fs.readFileSync(f).toString('latin1').match(/\/Type\s*\/Page[^s]/g)||[]).length;
/* file Word của trang lưu không nén: nén lại cho nhẹ (nội dung giữ nguyên) */
const repack=(src,dst)=>cp.execFileSync('python3',['-c',`import zipfile,sys
a=zipfile.ZipFile(sys.argv[1]);b=zipfile.ZipFile(sys.argv[2],'w',zipfile.ZIP_DEFLATED)
for i in a.infolist():b.writestr(i,a.read(i.filename),compress_type=zipfile.ZIP_DEFLATED)
b.close()`,src,dst]);
(async()=>{
  const old=fs.existsSync(path.join(OUT,'ds.json'))?JSON.parse(fs.readFileSync(path.join(OUT,'ds.json'),'utf8')):{};
  const br=await pw.chromium.launch(),ctx=await br.newContext({viewport:{width:1300,height:1000},acceptDownloads:true}),pg=await ctx.newPage();
  const errs=[];pg.on('pageerror',e=>errs.push(e.message));
  await pg.route(/goatcounter|gc\.zgo\.at/,r=>r.abort());/* không gửi thống kê */
  await pg.goto(PAGE);await pg.evaluate(()=>localStorage.clear());await pg.reload();await pg.waitForTimeout(500);
  const tmp=fs.mkdtempSync('/tmp/deon-');const bad=[];
  for(const g of GRADES){
    await setRadio(pg,'grade',g);await setRadio(pg,'mode','exam');await setRadio(pg,'term','ck1');await setRadio(pg,'nv','1');
    if(g>5)await pg.selectOption('#struct',g>=10?'tn':'chuan');
    await pg.evaluate(()=>{const s=document.querySelector('#sol');if(!s.checked){s.checked=true;s.dispatchEvent(new Event('change',{bubbles:true}))}});
    const list=[];
    for(let k=1;k<=(HAND[g]||0);k++)list.push({so:k,tay:true,diff:'chuan'});
    const dangAll=[],seen={};
    const plan=DF.map((diff,i)=>({diff,code:MA[g].split(',')[i],st:g<6?'':g>=10?'tn':'chuan'}));
    if(EXTRA[g])EXTRA[g][1].split(',').forEach(code=>plan.push({diff:'chuan',code,st:EXTRA[g][0],mx:EXTRA[g][0]}));
    for(let i=0;i<plan.length;i++){const {diff,code,st,mx}=plan[i],so=(HAND[g]||0)+i+1,f=`Toan${g}_De${so}`;
      await pg.evaluate(s=>{DE_BO=s?{seen:s,cu:true}:null},mx?null:seen);/* đề theo ma trận trường ra như trên trang */
      await setRadio(pg,'diff',diff);if(st)await pg.selectOption('#struct',st);await pg.waitForTimeout(150);
      await pg.fill('#code',code);await pg.waitForTimeout(250);await pg.evaluate(()=>update());await pg.waitForTimeout(100);
      const info=await pg.evaluate(()=>{const sh=document.querySelector('#examOut .sheet'),t=sh.innerText;
        return{code:state.code,diff:state.diff,st:state.struct,q:sh.querySelectorAll('.q').length,ids:[...sh.querySelectorAll('.q[data-id]')].map(e=>e.dataset.id),
          bad:(t.match(/NaN|undefined|Infinity|\[object|null\b/g)||[]).length+((document.querySelector('#keyOut').innerText.match(/NaN|undefined|Infinity|\[object/g)||[]).length)}});
      if(info.code!==code||info.diff!==diff||st&&info.st!==st)throw new Error(`lớp ${g} đề ${so}: trang chưa nhận mã đề/độ khó ${JSON.stringify(info)}`);
      if(info.bad)bad.push(`${f}: ${info.bad} chỗ NaN/undefined`);
      if(!mx){dangAll.push(info.ids);
        for(const gr of await pg.evaluate(ids=>ids.map(id=>{for(const k in T)if(T[k][id])return T[k][id].grp;return id}),info.ids))seen[gr]=(seen[gr]||0)+1}
      await pg.click('#tabExam');await pg.emulateMedia({media:'print'});await pg.pdf({path:path.join(OUT,f+'.pdf'),format:'A4'});
      await pg.emulateMedia({media:'screen'});await pg.click('#tabKey');await pg.waitForTimeout(150);
      await pg.emulateMedia({media:'print'});await pg.pdf({path:path.join(OUT,f+'_Dap-an.pdf'),format:'A4'});
      await pg.emulateMedia({media:'screen'});await pg.click('#tabExam');
      for(const [id,dst] of [['wordExam',f+'.docx'],['wordKey',f+'_Dap-an.docx']]){
        const [d]=await Promise.all([pg.waitForEvent('download',{timeout:60000}),pg.click('#'+id)]);const t=path.join(tmp,'x.docx');await d.saveAs(t);repack(t,path.join(tmp,dst))}
      list.push({so,diff,code,...(mx?{mx}:{}),q:info.q,trang:pages(path.join(OUT,f+'.pdf')),trangDA:pages(path.join(OUT,f+'_Dap-an.pdf'))});
      console.log(`  lớp ${g} đề ${so} (${diff}, mã ${code}): ${info.q} câu, đề ${list.at(-1).trang} trang, đáp án ${list.at(-1).trangDA} trang`);
    }
    /* độ trùng dạng giữa các đề của cùng lớp (chỉ 10 đề theo cấu trúc chung) */
    const cnt={};dangAll.flat().forEach(id=>cnt[id]=(cnt[id]||0)+1);const tot=dangAll.flat().length,uniq=Object.keys(cnt).length;
    console.log(`  lớp ${g}: ${tot} câu, ${uniq} dạng khác nhau, dạng lặp nhiều nhất ${Math.max(...Object.values(cnt))} lần`);
    await pg.evaluate(()=>{DE_BO=null});
    old[g]=list;
    const zip=path.join(OUT,`Toan${g}_HK1_tron-bo.zip`);if(fs.existsSync(zip))fs.unlinkSync(zip);
    const files=list.flatMap(d=>['','_Dap-an'].flatMap(s=>['.pdf','.docx'].map(x=>`Toan${g}_De${d.so}${s}${x}`)));
    cp.execFileSync('zip',['-q','-j','-9',zip,...files.map(f=>fs.existsSync(path.join(OUT,f))?path.join(OUT,f):path.join(tmp,f))]);
  }
  fs.writeFileSync(path.join(OUT,'ds.json'),JSON.stringify(old,null,1)+'\n');
  await br.close();fs.rmSync(tmp,{recursive:true});
  if(errs.length||bad.length){console.log('LỖI',errs,bad);process.exit(1)}
  console.log('xong');
})();
