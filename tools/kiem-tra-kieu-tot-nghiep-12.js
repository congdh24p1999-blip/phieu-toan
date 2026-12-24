/* Kiểm tra đề Toán 12 theo cấu trúc đề tốt nghiệp (12 + 4 đúng/sai + 6 trả lời ngắn): giữa kì, cuối kì, ma trận trường kiểu này
   và đề ôn thi tốt nghiệp. Thêm 12/2026 sau khi đề cuối kì I ra đáp số 32,06 (5 kí tự) và ma trận 50 – 40 – 10 lệch gợi ý trên trang.
   1. Đáp số Phần III ghi vừa 4 ô của phiếu trả lời (kể cả dấu − và dấu phẩy).
   2. Tỉ lệ điểm theo mức độ của mỗi đề nằm trong khoảng ghi ở gợi ý độ khó (DIFF_HINT12TN trong ui.js).
   3. Trong một đề không có hai câu Phần III trùng nguyên văn.
   4. Phần III không có số liệu vô lí đã gặp: chiều dài nhỏ hơn chiều rộng, tàu xe máy bay ở cao độ âm, một câu hỏi hai ý.
   Chạy: node tools/kiem-tra-kieu-tot-nghiep-12.js [N]   (sau src/build.sh; mặc định 60 mã mỗi loại). Thoát mã 1 nếu có lỗi. */
const fs=require('fs'),vm=require('vm'),path=require('path'),SRC=path.join(__dirname,'../src');
vm.runInThisContext(fs.readFileSync(path.join(SRC,'core.js'),'utf8')+';globalThis.__a={buildExam,STRUCTS,fmtAns,lvPts};');
const {buildExam,STRUCTS,fmtAns,lvPts}=globalThis.__a,N=+process.argv[2]||60;
const m=fs.readFileSync(path.join(SRC,'ui.js'),'utf8').match(/^const DIFF_HINT12TN=(\{.*\});$/m);
if(!m)throw new Error('không thấy DIFF_HINT12TN trong ui.js');
const HINT=vm.runInNewContext('('+m[1]+')');
/* "NB 13–23%" → [13, 23]; mức không nêu trong gợi ý phải bằng 0 */
const khoang=(txt,l)=>{const x=txt.match(new RegExp(`(?:^|[\\s·:])${l}\\s(\\d+)(?:–(\\d+))?%`));return x?[+x[1],+(x[2]||x[1])]:[0,0]};
const VO_LI=[
  ['chiều dài không lớn hơn chiều rộng',t=>{const x=t.match(/dài (\d+(?:,\d+)?) m\b[^.]{0,20}?rộng (\d+(?:,\d+)?) m\b/);return !!x&&+x[1].replace(',','.')<=+x[2].replace(',','.')}],
  ['cao độ âm so với mặt đất, mặt biển',t=>/mặt (?:đất|biển)/.test(t)&&/\([^()]*; [^()]*; −[\d,]+\)/.test(t)],
  ['hỏi hai ý trong một câu trả lời ngắn',t=>/Từ đó cho biết/.test(t)]];
const chu=h=>String(h).replace(/<svg[\s\S]*?<\/svg>/g,'').replace(/<[^>]*>/g,'').replace(/&nbsp;|\s+/g,' ');
let dem=0,loi=0;const bao=s=>{if(++loi<=30)console.log('LỖI',s)};
for(const [term,sid] of [['12gk1','tn'],['12ck1','tn'],['12gk2','tn'],['12ck2','tn'],['12ck1','ql1'],['12tn','tn']])for(const diff of ['co_ban','chuan','nang_cao'])for(let i=0;i<N;i++){
  const code=String(101+i),ten=`${term} ${sid} ${diff} mã ${code}`,ex=buildExam(term,code,diff,STRUCTS[sid]);dem++;
  ex.tln.forEach((q,j)=>{const a=fmtAns(q.ans);if(a.length>4)bao(`${ten}, câu ${ex.nlc.length+ex.ds.length+j+1} (${q.id}): đáp số ${a} dài quá 4 ô`);
    for(const [k,f] of VO_LI)if(f(chu(q.stem)))bao(`${ten}, câu ${ex.nlc.length+ex.ds.length+j+1} (${q.id}): ${k}`)});
  if(new Set(ex.tln.map(q=>q.stem)).size!==ex.tln.length)bao(`${ten}: hai câu trả lời ngắn trùng nhau`);
  if(sid==='tn'&&term!=='12tn'){const p=lvPts(ex);for(const l of ['NB','TH','VD','VDC']){const [a,b]=khoang(HINT[diff],l),v=p[l]*10;
    if(v<a-.51||v>b+.51)bao(`${ten}: ${l} ${v}% ngoài khoảng gợi ý ${a}–${b}%`)}}
}
console.log(`Đã kiểm tra ${dem} đề Toán 12 kiểu tốt nghiệp: ${loi} lỗi.`);process.exit(loi?1:0);
