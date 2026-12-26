/* Xuất bộ đề ôn thi cuối học kì II (lớp 1 – 12) từ chính bộ sinh đề của trang, đóng gói theo lớp (cùng cách với
   tools/xuat-de-on.js của học kì I).
   Mỗi đề: Đề PDF, Đề Word, Đáp án PDF, Đáp án Word (đáp án kèm lời giải, biểu điểm).
   Mỗi lớp: một file nén ../de-on-hk2/Toan<lớp>_HK2_tron-bo.zip gồm đủ bốn file của mọi đề trong lớp. Ngoài file nén,
   thư mục chỉ giữ file PDF từng đề (Word có hình nặng 100 – 200 KB nên chỉ nằm trong file nén). Tên file có "HK2"
   (Toan<lớp>_HK2_De<n>.pdf) để không trùng tên với đề học kì I khi tải về cùng một máy.
   Danh sách đề ghi ở ../de-on-hk2/ds.json, src/sitegen.py đọc file này để dựng trang de-on-hk2.html.
   Cấu trúc: lớp 1 – 5 theo đề kiểm tra định kì tiểu học của trang (lớp 1: 6 trắc nghiệm + 6 tự luận; lớp 2 – 5: 6 + 5);
   lớp 6 – 9 cấu trúc chuẩn của trang (12 nhiều lựa chọn + 2 đúng/sai + 4 trả lời ngắn + 3 tự luận);
   lớp 10 – 12 kiểu đề tốt nghiệp THPT (12 + 4 đúng/sai + 6 trả lời ngắn, không có tự luận).
   Mười đề mỗi lớp ra theo chế độ "bộ đề" của bộ sinh đề (DE_BO trong core3.js, như tools/xuat-de-on.js): đề sau ưu tiên
   dạng chưa dùng hoặc ít dùng ở các đề trước, mức nhận thức đổi chỗ trong từng phần (số câu mỗi mức giữ nguyên). Vì vậy đề 2
   trở đi không trùng với đề cùng mã trên trang tạo đề; mã đề (MA) và độ khó cố định nên chạy lại cho ra đúng bộ đề cũ
   (trừ khi dạng câu thay đổi).
   Chạy (sau src/build.sh):  node tools/xuat-de-on-hk2.js [lớp,...]   ví dụ node tools/xuat-de-on-hk2.js 10,11
   Mỗi lần xuất lại thêm khoảng 30 MB vào lịch sử git: chỉ chạy khi thật sự cần làm mới bộ đề. */
const path=require('path'),fs=require('fs'),cp=require('child_process');
const ROOT=path.resolve(__dirname,'..'),OUT=path.join(ROOT,'de-on-hk2'),PAGE='file://'+path.join(ROOT,'index.html');
/* Độ khó theo thứ tự đề: 3 Cơ bản, 5 Chuẩn, 2 Nâng cao */
const DF=['co_ban','co_ban','co_ban','chuan','chuan','chuan','chuan','chuan','nang_cao','nang_cao'];
/* Mã đề từng lớp (12/2026): chọn trong 101 – 999 cho ít trùng dạng trước khi có chế độ bộ đề; nay đổi mã gần như không
   giảm lặp thêm, phần còn lặp là do ngân hàng chỉ có chừng ấy dạng đúng mức ở chương đó. */
const TH_MA='201,202,203,204,205,206,207,208,209,210';/* lớp 1 – 5: bộ đề tự tránh dạng đã dùng nên không cần chọn mã */
const MA={1:TH_MA,2:TH_MA,3:TH_MA,4:TH_MA,5:TH_MA,6:'101,916,786,361,127,273,303,148,106,684',7:'101,277,267,821,610,710,624,880,735,211',8:'101,201,336,169,171,285,237,301,247,116',
  9:'101,167,151,881,974,629,102,178,218,854',10:'101,180,153,610,281,244,737,453,693,580',11:'101,658,602,425,291,156,727,859,991,681',
  12:'101,596,438,103,239,364,195,416,427,211'};
const TERM=g=>g===8?'ck2':g+'ck2',ST=g=>g<6?'':g>=10?'tn':'chuan';
const GRADES=(process.argv[2]||'1,2,3,4,5,6,7,8,9,10,11,12').split(',').map(Number);


/* ---------- xuất đề ---------- */
async function xuat(){
  let pw;try{pw=require('playwright')}catch(e){pw=require(cp.execSync('npm root -g').toString().trim()+'/playwright')}
  const setRadio=async(pg,name,v)=>{await pg.evaluate(([n,v])=>{const e=document.querySelector(`input[name=${n}][value="${v}"]`);if(!e.checked){e.checked=true;e.dispatchEvent(new Event('change',{bubbles:true}))}},[name,v]);
    if(name==='grade')await pg.waitForFunction(g=>typeof lopHas!=='function'||lopHas(g)&&!document.querySelector('.lopload'),v,{timeout:15000})};
  const pages=f=>(fs.readFileSync(f).toString('latin1').match(/\/Type\s*\/Page[^s]/g)||[]).length;
  /* file Word của trang lưu không nén: nén lại cho nhẹ (nội dung giữ nguyên) */
  const repack=(src,dst)=>cp.execFileSync('python3',['-c',`import zipfile,sys
a=zipfile.ZipFile(sys.argv[1]);b=zipfile.ZipFile(sys.argv[2],'w',zipfile.ZIP_DEFLATED)
for i in a.infolist():b.writestr(i,a.read(i.filename),compress_type=zipfile.ZIP_DEFLATED)
b.close()`,src,dst]);
  fs.mkdirSync(OUT,{recursive:true});
  const old=fs.existsSync(path.join(OUT,'ds.json'))?JSON.parse(fs.readFileSync(path.join(OUT,'ds.json'),'utf8')):{};
  const br=await pw.chromium.launch(),ctx=await br.newContext({viewport:{width:1300,height:1000},acceptDownloads:true}),pg=await ctx.newPage();
  const errs=[];pg.on('pageerror',e=>errs.push(e.message));
  await pg.route(/goatcounter|gc\.zgo\.at/,r=>r.abort());/* không gửi thống kê */
  await pg.goto(PAGE);await pg.evaluate(()=>localStorage.clear());await pg.reload();await pg.waitForTimeout(500);
  const tmp=fs.mkdtempSync('/tmp/deon2-');const bad=[];
  for(const g of GRADES){
    if(!MA[g])throw new Error(`lớp ${g}: chưa có mã đề trong MA`);
    await setRadio(pg,'grade',g);await setRadio(pg,'mode','exam');await setRadio(pg,'term','ck2');await setRadio(pg,'nv','1');
    if(ST(g))await pg.selectOption('#struct',ST(g));
    await pg.evaluate(()=>{const s=document.querySelector('#sol');if(!s.checked){s.checked=true;s.dispatchEvent(new Event('change',{bubbles:true}))}});
    const list=[],dangAll=[],seen={};
    for(let i=0;i<DF.length;i++){const diff=DF[i],code=MA[g].split(',')[i],so=i+1,f=`Toan${g}_HK2_De${so}`;
      await pg.evaluate(s=>{DE_BO={seen:s,cu:true}},seen);
      await setRadio(pg,'diff',diff);if(ST(g))await pg.selectOption('#struct',ST(g));await pg.waitForTimeout(150);
      await pg.fill('#code',code);await pg.waitForTimeout(250);await pg.evaluate(()=>update());await pg.waitForTimeout(100);
      const info=await pg.evaluate(()=>{const sh=document.querySelector('#examOut .sheet'),t=sh.innerText;
        return{code:state.code,diff:state.diff,st:state.struct,term:state.term,head:t.slice(0,400),q:sh.querySelectorAll('.q').length,ids:[...sh.querySelectorAll('.q[data-id]')].map(e=>e.dataset.id),
          bad:(t.match(/NaN|undefined|Infinity|\[object|null\b/g)||[]).length+((document.querySelector('#keyOut').innerText.match(/NaN|undefined|Infinity|\[object/g)||[]).length)}});
      if(info.code!==code||info.diff!==diff||ST(g)&&info.st!==ST(g)||info.term!==TERM(g)||!/HỌC KÌ II|CUỐI NĂM/i.test(info.head))
        throw new Error(`lớp ${g} đề ${so}: trang chưa nhận mã đề/độ khó/kì ${JSON.stringify({...info,ids:undefined})}`);
      if(info.bad)bad.push(`${f}: ${info.bad} chỗ NaN/undefined`);
      dangAll.push(info.ids);
      for(const gr of await pg.evaluate(ids=>ids.map(id=>{for(const k in T)if(T[k][id])return T[k][id].grp;return id}),info.ids))seen[gr]=(seen[gr]||0)+1;
      await pg.click('#tabExam');await pg.emulateMedia({media:'print'});await pg.pdf({path:path.join(OUT,f+'.pdf'),format:'A4'});
      await pg.emulateMedia({media:'screen'});await pg.click('#tabKey');await pg.waitForTimeout(150);
      await pg.emulateMedia({media:'print'});await pg.pdf({path:path.join(OUT,f+'_Dap-an.pdf'),format:'A4'});
      await pg.emulateMedia({media:'screen'});await pg.click('#tabExam');
      for(const [id,dst] of [['wordExam',f+'.docx'],['wordKey',f+'_Dap-an.docx']]){
        const [d]=await Promise.all([pg.waitForEvent('download',{timeout:60000}),pg.click('#'+id)]);const t=path.join(tmp,'x.docx');await d.saveAs(t);repack(t,path.join(tmp,dst))}
      list.push({so,diff,code,q:info.q,trang:pages(path.join(OUT,f+'.pdf')),trangDA:pages(path.join(OUT,f+'_Dap-an.pdf'))});
      console.log(`  lớp ${g} đề ${so} (${diff}, mã ${code}): ${info.q} câu, đề ${list.at(-1).trang} trang, đáp án ${list.at(-1).trangDA} trang`);
    }
    const cnt={};dangAll.flat().forEach(id=>cnt[id]=(cnt[id]||0)+1);const tot=dangAll.flat().length,uniq=Object.keys(cnt).length;
    console.log(`  lớp ${g}: ${tot} câu, ${uniq} dạng khác nhau, dạng lặp nhiều nhất ${Math.max(...Object.values(cnt))} lần`);
    await pg.evaluate(()=>{DE_BO=null});
    old[g]=list;
    const zip=path.join(OUT,`Toan${g}_HK2_tron-bo.zip`);if(fs.existsSync(zip))fs.unlinkSync(zip);
    const files=list.flatMap(d=>['','_Dap-an'].flatMap(s=>['.pdf','.docx'].map(x=>`Toan${g}_HK2_De${d.so}${s}${x}`)));
    cp.execFileSync('zip',['-q','-j','-9',zip,...files.map(f=>fs.existsSync(path.join(OUT,f))?path.join(OUT,f):path.join(tmp,f))]);
  }
  fs.writeFileSync(path.join(OUT,'ds.json'),JSON.stringify(old,null,1)+'\n');
  await br.close();fs.rmSync(tmp,{recursive:true});
  if(errs.length||bad.length){console.log('LỖI',errs,bad);process.exit(1)}
  console.log('xong');
}
xuat();
