/* Lời giải từng bước cho dạng chưa có `giai` trong ngân hàng: bài học khai trong mục giai {mã dạng: các bước}.
   Một bước là câu chữ nói cách làm; '*' là chỗ chèn lời giải của ngân hàng (sol), tách mỗi câu một bước.
   '**' cũng là lời giải của ngân hàng nhưng tách thêm ở dấu chấm phẩy, cho dạng mà sol viết nhiều phép tính trên một câu (Vật lí).
   Kết quả của sol chưa làm tròn mà đề yêu cầu làm tròn thì '**' tự thêm bước làm tròn.
   '=>' là bước cuối ghi lại phương án đúng, cho dạng mà sol mới nêu công thức hay quy tắc.
   '#' (lớp 1 – 5): lời giải của ngân hàng, mỗi câu một bước, hai phép tính nối bằng dấu chấm phẩy cũng tách; '=>?' chỉ thêm đáp án khi các bước trước chưa ghi.
   Dạng có nhiều kiểu hỏi: [[mẫu tìm trong đề hoặc sol, các bước], …], lấy mẫu đầu tiên khớp. Dùng chung cho hoc.js và tools/kiem-tra-hoc.js */
function buocGiai(q,G){
  if(q.giai||!G)return q.giai;
  if(Array.isArray(G[0])){const s=(q.stem+' '+q.sol).replace(/<[^>]+>/g,'');G=(G.find(g=>new RegExp(g[0]).test(s))||G[G.length-1])[1]}
  const LT=()=>{const a=q.opts?String(q.opts[q.ans]).replace(/<[^>]+>/g,''):String(+(+q.ans).toFixed(4)).replace('.',',').replace('-','−'),so=x=>+x.replace(/\s|&nbsp;/g,'').replace(/[.](?=\d{3})/g,'').replace(',','.').replace('−','-'),m=a.match(/^−?\d[\d,]*/),n=(String(q.sol).replace(/<[^>]+>/g,'').match(/−?\d[\d,]*/g)||[]).map(so);
    return m&&!/≈/.test(q.sol)&&!n.includes(so(m[0]))&&n.some(x=>x!==so(m[0])&&Math.abs(x-so(m[0]))<=.51*10**-((m[0].split(',')[1]||'').length))?[`Làm tròn: ≈ ${(q.opts?String(q.opts[q.ans]):a).replace(/\.$/,'')}.`]:[]};
  if(G.includes('#')){const tran=s=>String(s).replace(/<[^>]+>/g,' ').replace(/&nbsp;|[\s\u00a0.]/g,'').toLowerCase(),R=G.filter(b=>b!=='=>?').flatMap(b=>b!=='#'?b:String(q.sol).split(/(?<=\.) (?=[\p{Lu}<√•\d])/u).flatMap(s=>{const P=s.split(/; (?=\S)/);return P.length>1&&P.every(x=>/ = /.test(x))?P.map((x,i)=>x+(i<P.length-1?'.':'')):s}).filter(s=>!/^Đáp số:/.test(s))),a=q.opts?q.opts[q.ans]:String(q.ans).replace('.',',')+(q.unit?' '+q.unit:'');
    const so=(tran(a).match(/^[\d,]+(?=[a-zà-ỹ²³%\/]*$)/)||[])[0],cuoi=tran(R[R.length-1]||'');if(so&&cuoi.includes('='+so+'('))return R;   /* bước cuối đã ra '… = 47 (cây)' */
    return G.includes('=>?')&&!/<svg/.test(a)&&!tran(R.join(' ')).includes(tran(q.opts?a:String(q.ans).replace('.',',')))?[...R,`Đáp án: ${a}.`.replace(/\.\.$/,'.')]:R}
  return G.flatMap(b=>b==='=>'?`Đáp án: ${q.opts?q.opts[q.ans]:String(q.ans).replace('.',',')}.`.replace(/\.\.$/,'.'):b==='*'||b==='**'?String(q.sol).split(/(?<=\.) (?=[\p{Lu}∠<√•])/u).flatMap(s=>b==='**'?s.split(/(?<!&[a-z]+); (?=\S)/).map((x,i,L)=>(i?x.replace(/^[a-zà-ỹđ](?=[a-zà-ỹđ]+[ :])/,c=>c.toUpperCase()):x)+(i<L.length-1?'.':'')):s).map(s=>s.replace(/^• /,'').replace(/·([−-]\d+(?:,\d+)?)/g,'·($1)').replace(/ = ([−-]?\d+(?:,\d+)?) = \1(?=[.;]|, |$)/g,' = $1').replace(/(\d)\.(?=\d{3}(?!\d))/g,'$1\u00a0')).concat(b==='**'?LT():[]):b);
}
