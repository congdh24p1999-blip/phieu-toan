/* Xuất bộ đề ôn thi cuối học kì II (lớp 6 – 12) từ chính bộ sinh đề của trang, đóng gói theo lớp (cùng cách với
   tools/xuat-de-on.js của học kì I).
   Mỗi đề: Đề PDF, Đề Word, Đáp án PDF, Đáp án Word (đáp án kèm lời giải, biểu điểm).
   Mỗi lớp: một file nén ../de-on-hk2/Toan<lớp>_HK2_tron-bo.zip gồm đủ bốn file của mọi đề trong lớp. Ngoài file nén,
   thư mục chỉ giữ file PDF từng đề (Word có hình nặng 100 – 200 KB nên chỉ nằm trong file nén). Tên file có "HK2"
   (Toan<lớp>_HK2_De<n>.pdf) để không trùng tên với đề học kì I khi tải về cùng một máy.
   Danh sách đề ghi ở ../de-on-hk2/ds.json, src/sitegen.py đọc file này để dựng trang de-on-hk2.html.
   Cấu trúc: lớp 6 – 9 cấu trúc chuẩn của trang (12 nhiều lựa chọn + 2 đúng/sai + 4 trả lời ngắn + 3 tự luận);
   lớp 10 – 12 kiểu đề tốt nghiệp THPT (12 + 4 đúng/sai + 6 trả lời ngắn, không có tự luận).
   Mã đề cố định (MA) nên chạy lại cho ra đúng các đề cũ (trừ khi dạng câu thay đổi).

   Chọn mã đề:  node tools/xuat-de-on-hk2.js --chon [lớp,...]
     Sinh thẳng đề bằng src/core.js (không mở trình duyệt) cho mọi mã 101 – 999 ở cả ba mức, rồi chọn lần lượt từng đề
     theo thứ tự độ khó DF: lấy mã làm tăng ít nhất tổng bình phương số lần mỗi dạng câu đã có trong các đề trước
     (hoà thì lấy mã nhỏ hơn); mỗi câu trùng nguyên văn với đề trước bị phạt nặng (chỉ nhận khi không còn cách). In bảng MA để chép vào dưới đây.
   Xuất đề (sau src/build.sh):  node tools/xuat-de-on-hk2.js [lớp,...]   ví dụ node tools/xuat-de-on-hk2.js 10,11
   Mỗi lần xuất lại thêm khoảng 30 MB vào lịch sử git: chỉ chạy khi thật sự cần làm mới bộ đề. */
const path=require('path'),fs=require('fs'),cp=require('child_process');
const ROOT=path.resolve(__dirname,'..'),OUT=path.join(ROOT,'de-on-hk2'),PAGE='file://'+path.join(ROOT,'index.html');
/* Độ khó theo thứ tự đề: 3 Cơ bản, 5 Chuẩn, 2 Nâng cao */
const DF=['co_ban','co_ban','co_ban','chuan','chuan','chuan','chuan','chuan','nang_cao','nang_cao'];
/* Mã đề từng lớp, chọn bằng --chon (12/2026): mỗi lớp 70 – 125 dạng khác nhau trên 10 đề, một dạng xuất hiện tối đa
   5 – 9 lần (số liệu khác nhau). Lặp nhiều ở chỗ một chương chỉ có ít dạng hợp mức độ (ví dụ lớp 12 chương VI có 3 câu
   nhiều lựa chọn mỗi đề nhưng chỉ khoảng 10 dạng). */
const MA={6:'101,916,786,361,127,273,303,148,106,684',7:'101,277,267,821,610,710,624,880,735,211',8:'101,201,336,169,171,285,237,301,247,116',
  9:'101,167,151,881,974,629,102,178,218,854',10:'101,180,153,610,281,244,737,453,693,580',11:'101,658,602,425,291,156,727,859,991,681',
  12:'101,596,438,103,239,364,195,416,427,211'};
const TERM=g=>g===8?'ck2':g+'ck2',ST=g=>g>=10?'tn':'chuan';
const args=process.argv.slice(2),CHON=args.includes('--chon');
const GRADES=(args.find(a=>/^\d/.test(a))||'6,7,8,9,10,11,12').split(',').map(Number);

/* ---------- chọn mã đề ---------- */
function chon(){
  const vm=require('vm');
  vm.runInThisContext(fs.readFileSync(path.join(ROOT,'src','core.js'),'utf8')+
    ';globalThis.__api={buildExam,STRUCTS,setDiff:d=>{CUR_DIFF=d;ALLOW_EXT=false}};');
  const {buildExam,STRUCTS,setDiff}=globalThis.__api;
  const LO=101,HI=999,res={};
  for(const g of GRADES){
    const cache={};
    for(const d of new Set(DF)){setDiff(d);cache[d]={};
      for(let c=LO;c<=HI;c++){const ex=buildExam(TERM(g),String(c),d,STRUCTS[ST(g)]),qs=[...ex.nlc,...ex.ds,...ex.tln,...ex.tl];
        cache[d][c]={ids:qs.map(q=>q.id),txt:qs.map(q=>[q.stem||q.title||'',...(q.items||[]).map(i=>i.text),...(q.parts||[]).map(p=>p.html)].join('|'))}}}
    const cnt={},seen=new Set(),pick=[];
    for(const d of DF){let best=null,bc=Infinity;
      for(let c=LO;c<=HI;c++){if(pick.includes(c))continue;const e=cache[d][c];
        const cost=e.ids.reduce((s,id)=>s+2*(cnt[id]||0)+1,0)+100*e.txt.filter(t=>seen.has(t)).length;
        if(cost<bc){bc=cost;best=c}}
      pick.push(best);const e=cache[d][best];e.ids.forEach(id=>cnt[id]=(cnt[id]||0)+1);e.txt.forEach(t=>seen.add(t))}
    const v=Object.values(cnt);
    const dup=DF.reduce((s,d,i)=>s+cache[d][pick[i]].txt.filter((t,k,a)=>DF.slice(0,i).some((d2,j)=>cache[d2][pick[j]].txt.includes(t))).length,0);
    console.log(`lớp ${g}: ${pick.join(',')} | ${v.reduce((a,b)=>a+b,0)} câu, ${v.length} dạng, lặp nhiều nhất ${Math.max(...v)} lần, ${dup} câu trùng nguyên văn`);
    res[g]=pick.join(',');
  }
  console.log('const MA='+JSON.stringify(res).replace(/"(\d+)":/g,'$1:').replace(/"/g,"'")+';');
}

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
    if(!MA[g])throw new Error(`lớp ${g}: chưa có mã đề, chạy --chon trước`);
    await setRadio(pg,'grade',g);await setRadio(pg,'mode','exam');await setRadio(pg,'term','ck2');await setRadio(pg,'nv','1');
    await pg.selectOption('#struct',ST(g));
    await pg.evaluate(()=>{const s=document.querySelector('#sol');if(!s.checked){s.checked=true;s.dispatchEvent(new Event('change',{bubbles:true}))}});
    const list=[],dangAll=[];
    for(let i=0;i<DF.length;i++){const diff=DF[i],code=MA[g].split(',')[i],so=i+1,f=`Toan${g}_HK2_De${so}`;
      await setRadio(pg,'diff',diff);await pg.selectOption('#struct',ST(g));await pg.waitForTimeout(150);
      await pg.fill('#code',code);await pg.waitForTimeout(250);
      const info=await pg.evaluate(()=>{const sh=document.querySelector('#examOut .sheet'),t=sh.innerText;
        return{code:state.code,diff:state.diff,st:state.struct,term:state.term,head:t.slice(0,400),q:sh.querySelectorAll('.q').length,ids:[...sh.querySelectorAll('.q[data-id]')].map(e=>e.dataset.id),
          bad:(t.match(/NaN|undefined|Infinity|\[object|null\b/g)||[]).length+((document.querySelector('#keyOut').innerText.match(/NaN|undefined|Infinity|\[object/g)||[]).length)}});
      if(info.code!==code||info.diff!==diff||info.st!==ST(g)||info.term!==TERM(g)||!/HỌC KÌ II/.test(info.head))
        throw new Error(`lớp ${g} đề ${so}: trang chưa nhận mã đề/độ khó/kì ${JSON.stringify({...info,ids:undefined})}`);
      if(info.bad)bad.push(`${f}: ${info.bad} chỗ NaN/undefined`);
      dangAll.push(info.ids);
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
if(CHON)chon();else xuat();
