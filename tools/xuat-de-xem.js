/* Xuất đề hiện sẵn dạng HTML (câu hỏi kèm đáp án, lời giải) cho các trang đề có thể đọc ngay trên điện thoại:
   de-thi-hoc-ki-2-toan-<lớp>.html, de-on-tn.html, de-on-vao-10.html. src/sitegen.py đọc ../src/de-xem/<tên>.json để dựng trang.
   Đề lấy đúng từ bộ đề tải sẵn (mã, độ khó trong ds.json). Trước khi ghi, công cụ in lại đề và đáp án ra PDF rồi so chữ với
   file PDF đang đăng: khác nhau thì thử đề khác trong bộ, không đề nào khớp thì báo lỗi. Nhờ vậy đề đọc trên trang luôn là
   đề tải về, kể cả khi ngân hàng câu hỏi đã đổi sau ngày xuất bộ đề.
   Chạy lại khi xuất lại một bộ đề (sau src/build.sh, cần pdftotext):  node tools/xuat-de-xem.js [ck2-9,tn-12,vao10-9,…]  rồi chạy lại src/build.sh
   Ngân hàng đã đổi nên không đề nào khớp: lấy trang ở đúng bản đã xuất bộ đề (git worktree add /tmp/cu <commit>) rồi chạy với
   TRANG=/tmp/cu/index.html. Bộ học kì II lớp 9, 12 và bộ vào 10 đã xuất bằng cách này (12/2026). */
const path=require('path'),fs=require('fs'),cp=require('child_process'),os=require('os');
const ROOT=path.resolve(__dirname,'..'),OUT=path.join(ROOT,'src','de-xem');
const st=g=>g<6?'':g>=10?'tn':'chuan';
const DS={};
for(let g=1;g<=12;g++)DS['ck2-'+g]={g,term:'ck2',struct:st(g),dir:'de-on-hk2',f:`Toan${g}_HK2_De`,k:g,bo:true};
DS['tn-12']={g:12,term:'tn',struct:'',dir:'de-on-tn',f:'Toan12_TN_De'};
DS['vao10-9']={g:9,term:'tn',struct:'tn37',dir:'de-on-vao-10',f:'Toan9_V10_De'};
const TRANG=path.resolve(process.env.TRANG||path.join(ROOT,'index.html'));/* trang tạo đề dùng để dựng lại đề */
const CHAY=(process.argv[2]||Object.keys(DS).join()).split(',');
/* đề nên hiện: ưu tiên mức Chuẩn, giữa bộ */
const UU=[5,6,7,4,8,3,2,1];
const chu=f=>{const t=cp.execFileSync('pdftotext',['-raw',f,'-']).toString().normalize('NFKC').replace(/\s+/g,'');const i=t.search(/PHẦNI[.:(]|Câu1[.(]|Phần(I|1)\b/);return t.slice(i<0?0:i).replace(/XưởngđềToán·(Mãđề|ĐỀSỐ)\d+|(theo)?(mãđề|đềsố)\d+|Nămhọc20\d\d–20\d\d/gi,'')};
/* số chữ khác nhau tính theo từng loại kí tự: không phụ thuộc thứ tự dòng khi đọc chữ từ PDF */
const lech=(a,b)=>{const d={};for(const c of a)d[c]=(d[c]||0)+1;for(const c of b)d[c]=(d[c]||0)-1;return Object.values(d).reduce((s,x)=>s+Math.abs(x),0)};

async function mot(br,ten){
  const o=DS[ten];if(!o)throw new Error('không có bộ '+ten);
  const pg=await (await br.newContext({viewport:{width:1300,height:1000}})).newPage(),tmp=fs.mkdtempSync(path.join(os.tmpdir(),'dexem-'));
  await pg.route(/goatcounter|gc\.zgo\.at/,r=>r.abort());
  const radio=async(n,v)=>{await pg.evaluate(([n,v])=>{const e=document.querySelector(`input[name=${n}][value="${v}"]`);if(!e.checked){e.checked=true;e.dispatchEvent(new Event('change',{bubbles:true}))}},[n,v]);
    if(n==='grade')await pg.waitForFunction(g=>lopHas(g)&&!document.querySelector('.lopload'),v,{timeout:15000})};
  await pg.goto('file://'+TRANG);await pg.waitForTimeout(400);
  await radio('grade',o.g);await radio('mode','exam');await radio('term',o.term);await radio('nv','1');
  await pg.evaluate(()=>{const s=document.querySelector('#sol');if(!s.checked){s.checked=true;s.dispatchEvent(new Event('change',{bubbles:true}))}});
  let ds=JSON.parse(fs.readFileSync(path.join(ROOT,o.dir,'ds.json'),'utf8'));if(o.k)ds=ds[o.k];
  const seen={},khop={},ghi=[];
  for(const d of ds.filter(d=>d.so<=8)){
    await pg.evaluate(s=>{DE_BO=s},o.bo?{seen,cu:true}:null);
    await radio('diff',d.diff);if(o.struct)await pg.selectOption('#struct',o.struct);await pg.waitForTimeout(100);
    await pg.fill('#code',d.code);await pg.waitForTimeout(250);await pg.evaluate(()=>update());await pg.waitForTimeout(80);
    const r=await pg.evaluate(()=>{
      const sach=e=>{const c=e.cloneNode(true);c.querySelectorAll('.qbug,.noprint').forEach(x=>x.remove());c.querySelectorAll('[data-id]').forEach(x=>x.removeAttribute('data-id'));return c},
        lg={};
      document.querySelectorAll('#keyOut .ksec .lg').forEach(e=>{const c=sach(e),q=c.querySelector('.qs'),n=+/Câu (\d+)/.exec(q.textContent)[1];
        const da=[...q.querySelectorAll('b')].find(b=>/^Đáp án/.test(b.textContent.trim()));let m='';
        if(da){let x=da,t='';while(x){t+=x.outerHTML||x.textContent;x=x.nextSibling}m=`<p class="da">${t.trim()}</p>`}
        q.remove();lg[n]=(lg[n]||'')+m+c.innerHTML.trim()});
      const phan=[];let p=null;
      const de=document.querySelector('#examOut .sheet');
      for(const e of de.children){
        if(e.classList.contains('part')){const c=sach(e),s=c.querySelector('small');p={ten:'',dan:s?s.innerHTML:'',cau:[]};if(s)s.remove();p.ten=c.textContent.trim();phan.push(p)}
        else if(e.classList.contains('q')){if(!p)phan.push(p={ten:'',dan:'',cau:[]});const c=sach(e),n=+/Câu (\d+)/.exec(c.textContent)[1];p.cau.push({n,de:c.innerHTML.trim(),giai:lg[n]||''})}
      }
      return{code:state.code,diff:state.diff,cls:[...de.classList].filter(c=>/^th/.test(c)).join(' '),phut:(/Thời gian làm bài: (\d+)/.exec(de.textContent)||[])[1],phan,
        grp:[...de.querySelectorAll('.q[data-id]')].map(e=>{for(const k in T)if(T[k][e.dataset.id])return T[k][e.dataset.id].grp;return e.dataset.id})}});
    if(r.code!==d.code||r.diff!==d.diff)throw new Error(`${ten} đề ${d.so}: trang chưa nhận mã đề, độ khó`);
    r.grp.forEach(x=>seen[x]=(seen[x]||0)+1);
    const L=[];
    for(const [tab,duoi] of [['#tabExam',''],['#tabKey','_Dap-an']]){
      const f=path.join(tmp,'x.pdf');await pg.click(tab);await pg.waitForTimeout(80);await pg.emulateMedia({media:'print'});await pg.pdf({path:f,format:'A4'});await pg.emulateMedia({media:'screen'});
      L.push(lech(chu(f),chu(path.join(ROOT,o.dir,`${o.f}${d.so}${duoi}.pdf`))))}
    khop[d.so]=L.join('/');ghi[d.so]={d,r,ok:L[0]===0&&L[1]===0};
    const nhat=UU.find(s=>ds.some(x=>x.so===s)&&(!ghi[s]||ghi[s].ok));if(ghi[nhat]&&ghi[nhat].ok)break;
  }
  await pg.context().close();fs.rmSync(tmp,{recursive:true});
  const so=UU.find(s=>ghi[s]&&ghi[s].ok);
  if(!so)return{ten,loi:'không đề nào khớp file PDF đang đăng',khop};
  const {d,r}=ghi[so],cau=r.phan.flatMap(p=>p.cau),s=JSON.stringify(r.phan);
  const thieu=cau.filter(c=>!c.giai.replace(/<[^>]+>/g,'').trim()).map(c=>c.n);
  if(cau.length!==+d.q||thieu.length||/NaN|undefined|Infinity/.test(s))return{ten,loi:`${cau.length}/${d.q} câu, thiếu lời giải câu ${thieu}`,khop};
  fs.writeFileSync(path.join(OUT,ten+'.json'),JSON.stringify({so,diff:d.diff,code:d.code,phut:+r.phut,cls:r.cls,phan:r.phan},null,1)+'\n');
  return{ten,so,khop};
}
(async()=>{
  let pw;try{pw=require('playwright')}catch(e){pw=require(cp.execSync('npm root -g').toString().trim()+'/playwright')}
  fs.mkdirSync(OUT,{recursive:true});const br=await pw.chromium.launch(),viec=[...CHAY];let loi=0;
  await Promise.all([0,1,2,3].map(async()=>{while(viec.length){const t=viec.shift();const r=await mot(br,t).catch(e=>({ten:t,loi:e.message}));if(r.loi)loi++;console.log(r.loi?'LỖI':'  ',JSON.stringify(r))}}));
  await br.close();if(loi)process.exit(1);console.log('xong');
})();
