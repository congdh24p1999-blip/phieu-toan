/* Kiểm tra riêng cho trang Hoá học:
   1. Mọi phương trình viết bằng "->" hoặc "<->" trong đề, phương án đúng, lời giải phải cân bằng nguyên tố và điện tích (hàm canBang, hoa-nen.js).
      Phương trình có chất viết tắt (R, X, công thức chung…) thì bỏ qua và được đếm riêng; sơ đồ cố ý chưa cân bằng viết bằng "-->".
   2. Không còn kí hiệu thô ("->", "^2-", "_{") lọt ra đề sau khi đổi sang HTML; chữ số đứng ngay sau kí hiệu nguyên tố phải là chỉ số dưới.
   3. Mỗi bài có đủ dạng: ít nhất 15 dạng; mỗi nhóm bài có đủ nhiều lựa chọn, đúng/sai, trả lời ngắn, tự luận.
   Chạy: node tools/kiem-tra-hoa.js [N] [đầu mã dạng, vd h12-]   (sau src/build.sh). Thoát mã 1 nếu có lỗi. */
const fs=require('fs'),vm=require('vm'),path=require('path');
vm.runInThisContext(fs.readFileSync(path.join(__dirname,'../src/core-hoa.js'),'utf8')+';globalThis.__a={T,RNG,canBang,docPT,phanTich,LESSON_TITLES,log:()=>{CX_LOG=[]},lay:()=>CX_LOG};');
const {T,RNG,canBang,docPT,phanTich,LESSON_TITLES,log,lay}=globalThis.__a,N=+process.argv[2]||40,DAU=process.argv[3]||'';
const errs=new Map(),bad=(id,k,ex)=>{const key=id+' | '+k;if(!errs.has(key))errs.set(key,ex)};
/* tách các phương trình trong một chuỗi: đoạn chữ gồm công thức, dấu +, mũi tên */
const CT=String.raw`(?:\d+ ?)?(?:e|[(\[]?[A-Z][A-Za-z0-9()\[\]–=≡·^]*(?:\^\d*[+\-−]|[+\-−](?=\s|[.,;:)]|$))?(?:\((?:s|l|g|aq|graphite)\))?)`;
const RE=new RegExp(`${CT}(?: \\+ ${CT})* *(?:<->|->\\{[^}]*\\}|->) *${CT}(?: \\+ ${CT})*`,'g');
let cnt=0,pt=new Set(),bo=new Set();
for(const kind of ['nlc','ds','tln','tl'])for(const id in T[kind]){if(!id.startsWith(DAU))continue;cnt++;
  for(let s=1;s<=N;s++){log();let q;try{q=T[kind][id].gen(new RNG('hoa'+s))}catch(e){bad(id,'lỗi khi sinh: '+e.message,'');break}
    for(const x of lay()){const sai=kind==='nlc'&&q.opts.some((o,i)=>i!==q.ans&&x===o);const t=x.replace(/<svg[\s\S]*?<\/svg>/g,' ').replace(/<[^>]*>/g,' ');const M=t.match(RE)||[];if((t.match(/->|<->/g)||[]).length>(t.match(/-->/g)||[]).length&&!M.length)bo.add(id+': '+t.slice(0,90));
      for(let m of M){m=m.replace(/[.,;:]+$/,'').trim();if(docPT(m).flat().some(([,c])=>!phanTich(c))){bo.add(id+': '+m);continue}pt.add(m);if(!canBang(m))T[kind][id].saiOk||bad(id,'phương trình không cân bằng: '+m,'')}}
    if(q.parts&&q.parts.length>1&&(q.parts.length>4||q.parts.some(p=>/(^|<br>)[a-d]\) /.test(p.html))))bad(id,'tự luận: nhãn a), b) do trang tự thêm, tối đa 4 phần',q.parts[0].html.slice(0,80));
    const h=JSON.stringify([q.stem,q.opts,(q.items||[]).map(i=>[i.text,i.why]),q.sol,q.parts]).replace(/<svg[\s\S]*?<\/svg>/g,' ');
    if(/(?:^|[^\d])s<sup>2<\/sup>2s/.test(h))bad(id,'cấu hình electron mất số 1 của 1s',h.match(/.{0,20}[^\d]s<sup>2<\/sup>2s/)[0]);
    const t=h.replace(/<\/?(?:sub|sup|b|i|br|ul|li|span|table|tr|td|th|div|p)\b[^>]*>/g,'¤');
    const m=t.match(/.{0,20}(?:->|<-|\^[\d{+\-−]|_\{|\b(?:H|O|N|C|S|Cl|Na|Fe|Cu|Al|K|P|Br|Mg|Ca)\d).{0,20}/);if(m)bad(id,'kí hiệu thô',m[0]);
  }}
if(!DAU)for(const g of [6,7,8,9,10,11,12]){const L={},C={};for(const k in T)for(const id in T[k]){const t=T[k][id];if(t.g!==g)continue;t.les.forEach(l=>L[l]=(L[l]||0)+1);const c=C[t.ch]=C[t.ch]||{nlc:0,ds:0,tln:0,tl:0};c[k]++}
  for(const l in LESSON_TITLES[g])if((L[l]||0)<15)bad('lớp '+g,`Bài ${l} chỉ có ${L[l]||0} dạng`,'');
  for(const c in C)if(C[c].nlc<12||C[c].ds<3||C[c].tln<6||C[c].tl<2)bad('lớp '+g,`nhóm ${c} thiếu dạng`,JSON.stringify(C[c]));
  console.log(`Lớp ${g}: số dạng theo bài ${JSON.stringify(L)}`)}
for(const [k,v] of errs)console.log('LỖI',k,v?'— '+v:'');
if(process.env.XEM)console.log([...bo].join('\n'));
console.log(`Hoá học: ${cnt} dạng × ${N} lần, ${pt.size} phương trình đã xét cân bằng, ${bo.size} đoạn có chất viết tắt không xét, ${errs.size} lỗi`);process.exit(errs.size?1:0);
