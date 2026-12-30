/* Lời giải từng bước cho dạng chưa có `giai` trong ngân hàng: bài học khai trong mục giai {mã dạng: các bước}.
   Một bước là câu chữ nói cách làm; '*' là chỗ chèn lời giải của ngân hàng (sol), tách mỗi câu một bước.
   '=>' là bước cuối ghi lại phương án đúng, cho dạng mà sol mới nêu công thức hay quy tắc.
   Dạng có nhiều kiểu hỏi: [[mẫu tìm trong đề hoặc sol, các bước], …], lấy mẫu đầu tiên khớp. Dùng chung cho hoc.js và tools/kiem-tra-hoc.js */
function buocGiai(q,G){
  if(q.giai||!G)return q.giai;
  if(Array.isArray(G[0])){const s=(q.stem+' '+q.sol).replace(/<[^>]+>/g,'');G=(G.find(g=>new RegExp(g[0]).test(s))||G[G.length-1])[1]}
  return G.flatMap(b=>b==='=>'?`Đáp án: ${q.opts[q.ans]}.`.replace(/\.\.$/,'.'):b==='*'?String(q.sol).split(/(?<=\.) (?=[\p{Lu}∠<√•])/u).map(s=>s.replace(/^• /,'').replace(/·([−-]\d+(?:,\d+)?)/g,'·($1)').replace(/ = ([−-]?\d+(?:,\d+)?) = \1(?=[.;]|, |$)/g,' = $1').replace(/(\d)\.(?=\d{3}(?!\d))/g,'$1\u00a0')):b);
}
