/* Dạng câu và lời giải từng bước chỉ dùng cho trang bài học Toán 7 (không vào ngân hàng đề) */
{
const themGiai=(kind,id,f)=>{const t=T[kind][id],g=t.gen;t.themGiai=true;t.gen=r=>{const q=g(r);q.giai=f(q);return q}};
/* câu “Khẳng định nào đúng / sai”: nói rõ từng phương án đúng hay sai và vì sao. Khoá là khẳng định trong ngân hàng, dấu − ở đầu lí do: khẳng định sai */
const LI={
  'Qua một điểm ở ngoài một đường thẳng chỉ có một đường thẳng song song với đường thẳng đó':'đây là tiên đề Euclid.',
  'Nếu một đường thẳng cắt hai đường thẳng song song thì hai góc so le trong bằng nhau':'tính chất hai đường thẳng song song.',
  'Hai đường thẳng phân biệt cùng vuông góc với một đường thẳng thứ ba thì chúng song song với nhau':'hai góc đồng vị cùng bằng 90°.',
  'Nếu một đường thẳng vuông góc với một trong hai đường thẳng song song thì nó vuông góc với đường thẳng kia':'hai góc đồng vị bằng nhau nên cùng bằng 90°.',
  'Hai góc đối đỉnh thì bằng nhau':'tính chất hai góc đối đỉnh.',
  'Hai đường thẳng phân biệt cùng song song với đường thẳng thứ ba thì song song với nhau':'nếu chúng cắt nhau thì qua giao điểm có hai đường thẳng song song với đường thứ ba, trái tiên đề Euclid.',
  'Qua một điểm ở ngoài một đường thẳng có vô số đường thẳng song song với đường thẳng đó':'−trái tiên đề Euclid, chỉ có một đường.',
  'Hai góc bằng nhau thì đối đỉnh':'−hai góc so le trong bằng nhau nhưng không đối đỉnh.',
  'Nếu một đường thẳng cắt hai đường thẳng song song thì hai góc trong cùng phía bằng nhau':'−hai góc trong cùng phía bù nhau.',
  'Hai đường thẳng phân biệt cùng vuông góc với một đường thẳng thứ ba thì vuông góc với nhau':'−chúng song song với nhau.',
  'Hai góc kề nhau thì có tổng số đo bằng 180°':'−chỉ đúng khi hai góc kề bù.',
  'Nếu một đường thẳng cắt hai đường thẳng song song thì hai góc đồng vị bù nhau':'−hai góc đồng vị bằng nhau.',
  'Tam giác đều có ba góc bằng nhau và mỗi góc bằng 60°':'180° : 3 = 60°.',
  'Tam giác cân có hai góc ở đáy bằng nhau':'tính chất tam giác cân.',
  'Điểm nằm trên đường trung trực của một đoạn thẳng thì cách đều hai mút của đoạn thẳng đó':'tính chất đường trung trực.',
  'Trong tam giác vuông, hai góc nhọn phụ nhau':'180° − 90° = 90°.',
  'Tam giác cân có một góc bằng 60° là tam giác đều':'tính ra hai góc còn lại cũng bằng 60°.',
  'Tam giác cân có ba góc bằng nhau':'−chỉ chắc chắn hai góc ở đáy bằng nhau.',
  'Trong tam giác vuông, hai góc nhọn bù nhau':'−tổng hai góc nhọn là 90°, tức là phụ nhau.',
  'Tam giác có hai góc bằng 45° là tam giác đều':'−góc còn lại bằng 90°, đó là tam giác vuông cân.',
  'Góc ngoài của tam giác bằng góc trong kề với nó':'−góc ngoài kề bù với góc trong, và bằng tổng hai góc trong không kề với nó.',
  'Đường trung trực của đoạn thẳng là đường thẳng đi qua trung điểm của đoạn thẳng đó':'−thiếu điều kiện vuông góc với đoạn thẳng.',
  'Nếu a/b = c/d (b, d khác 0) thì a·d = b·c':'nhân chéo hai tỉ số bằng nhau.',
  'Nếu a·d = b·c (a, b, c, d khác 0) thì a/b = c/d':'chia hai vế cho b·d.',
  'Nếu a/b = c/d = e/f thì a/b = (a + c + e)/(b + d + f) (các mẫu khác 0)':'tính chất dãy tỉ số bằng nhau.',
  'Nếu y = kx (k khác 0) thì tỉ số y/x luôn không đổi (x khác 0)':'y/x = k.',
  'Nếu y tỉ lệ nghịch với x thì tích x·y luôn không đổi':'x·y = a, a là hệ số tỉ lệ.',
  'Nếu y tỉ lệ thuận với x theo hệ số k (k khác 0) thì x tỉ lệ thuận với y theo hệ số 1/k':'từ y = kx suy ra x = (1/k)·y.',
  'Nếu a/b = c/d thì a·b = c·d':'−phải nhân chéo: a·d = b·c.',
  'Nếu a/b = c/d thì a + b = c + d':'−ví dụ 1/2 = 2/4 nhưng 1 + 2 khác 2 + 4.',
  'Nếu y tỉ lệ nghịch với x thì tỉ số y/x luôn không đổi':'−không đổi là tích x·y.',
  'Nếu y tỉ lệ thuận với x thì tích x·y luôn không đổi':'−không đổi là tỉ số y/x.',
  'Hai đại lượng tỉ lệ nghịch thì khi đại lượng này tăng, đại lượng kia cũng tăng':'−ví dụ x·y = 12: x từ 2 lên 3 thì y từ 6 xuống 4.',
  'Nếu y tỉ lệ thuận với x thì khi x tăng 2 lần, y giảm 2 lần':'−y cũng tăng 2 lần.',
  'Xác suất của biến cố chắc chắn bằng 1':'biến cố chắc chắn luôn xảy ra.',
  'Xác suất của biến cố không thể bằng 0':'biến cố không thể không bao giờ xảy ra.',
  'Xác suất của một biến cố bất kì luôn lớn hơn hoặc bằng 0 và nhỏ hơn hoặc bằng 1':'xác suất nằm từ 0 đến 1.',
  'Khi các kết quả có thể là đồng khả năng, xác suất của biến cố A bằng số kết quả thuận lợi cho A chia cho tổng số kết quả có thể':'đây là công thức tính xác suất.',
  'Xác suất của biến cố ngẫu nhiên có thể bằng 2':'−xác suất không lớn hơn 1.',
  'Xác suất của biến cố chắc chắn bằng 0':'−phải bằng 1.',
  'Xác suất của biến cố không thể bằng 1':'−phải bằng 0.',
  'Xác suất của một biến cố có thể là số âm':'−xác suất nhỏ nhất là 0.',
  'Ba đường trung tuyến của một tam giác cùng đi qua một điểm, gọi là trọng tâm của tam giác':'định lí về ba đường trung tuyến.',
  'Giao điểm ba đường phân giác của một tam giác cách đều ba cạnh của tam giác':'định lí về ba đường phân giác.',
  'Giao điểm ba đường trung trực của một tam giác cách đều ba đỉnh của tam giác':'định lí về ba đường trung trực.',
  'Ba đường cao của một tam giác cùng đi qua một điểm, gọi là trực tâm của tam giác':'định lí về ba đường cao.',
  'Trọng tâm của tam giác cách mỗi đỉnh một khoảng bằng hai phần ba độ dài đường trung tuyến đi qua đỉnh đó':'tính chất trọng tâm.',
  'Giao điểm ba đường phân giác của một tam giác cách đều ba đỉnh của tam giác':'−điểm này cách đều ba cạnh.',
  'Giao điểm ba đường trung trực của một tam giác cách đều ba cạnh của tam giác':'−điểm này cách đều ba đỉnh.',
  'Trọng tâm của tam giác cách mỗi đỉnh một khoảng bằng một phần ba độ dài đường trung tuyến đi qua đỉnh đó':'−phải là hai phần ba.',
  'Ba đường trung tuyến của một tam giác không đồng quy':'−chúng đồng quy tại trọng tâm.',
  'Trực tâm của một tam giác luôn nằm bên trong tam giác':'−tam giác tù có trực tâm nằm ngoài.',
  'Đường trung tuyến của tam giác là đoạn thẳng nối một đỉnh với trung điểm của cạnh đối diện':'theo định nghĩa.',
  'Đường cao của tam giác là đoạn vuông góc kẻ từ một đỉnh đến đường thẳng chứa cạnh đối diện':'theo định nghĩa.',
  'Đường trung trực của một đoạn thẳng là đường thẳng vuông góc với đoạn thẳng tại trung điểm của nó':'theo định nghĩa.',
  'Đường phân giác xuất phát từ một đỉnh của tam giác chia góc tại đỉnh đó thành hai góc bằng nhau':'theo định nghĩa.',
  'Đường trung tuyến của tam giác là đoạn thẳng kẻ từ một đỉnh vuông góc với cạnh đối diện':'−đó là đường cao.',
  'Đường cao của tam giác là đoạn thẳng nối một đỉnh với trung điểm của cạnh đối diện':'−đó là đường trung tuyến.',
  'Đường trung trực của một đoạn thẳng là đường thẳng đi qua một đầu mút và vuông góc với đoạn thẳng':'−phải đi qua trung điểm.',
  'Mỗi tam giác chỉ có đúng một đường trung tuyến':'−có ba đường, mỗi đỉnh một đường.',
  'Hình hộp chữ nhật có 6 mặt, 8 đỉnh, 12 cạnh':'đếm trên hình.',
  'Hình lập phương có 6 mặt là các hình vuông bằng nhau':'theo định nghĩa hình lập phương.',
  'Hình lăng trụ đứng tam giác có hai mặt đáy là hai tam giác bằng nhau và các mặt bên là các hình chữ nhật':'đặc điểm của lăng trụ đứng.',
  'Hình lăng trụ đứng tứ giác có 6 mặt':'2 mặt đáy và 4 mặt bên.',
  'Thể tích hình hộp chữ nhật bằng tích ba kích thước của nó':'dài nhân rộng nhân cao.',
  'Thể tích hình lăng trụ đứng bằng diện tích đáy nhân với chiều cao':'công thức thể tích.',
  'Hình lập phương có 8 mặt':'−có 6 mặt, 8 là số đỉnh.',
  'Hình lăng trụ đứng tam giác có 6 mặt':'−có 5 mặt: 2 đáy và 3 mặt bên.',
  'Diện tích xung quanh của hình lăng trụ đứng bằng diện tích đáy nhân với chiều cao':'−đó là thể tích; diện tích xung quanh bằng chu vi đáy nhân chiều cao.',
  'Thể tích hình lăng trụ đứng bằng chu vi đáy nhân với chiều cao':'−đó là diện tích xung quanh.',
  'Hình hộp chữ nhật có 10 cạnh':'−có 12 cạnh.'};
const xet=q=>q.opts.map((o,i)=>{const l=LI[o.replace(/<[^>]+>/g,'').replace(/\.$/,'')];if(!l)throw Error('cau-toan-7: chưa có lí do cho “'+o+'”');
  const sai=l[0]==='−',hoiSai=/<b>sai<\/b>/.test(q.stem);if((i===q.ans)!==(sai===hoiSai))throw Error('cau-toan-7: lí do ngược với đáp án: '+o);return`${'ABCD'[i]} ${sai?'sai: '+l.slice(1):'đúng: '+l}`}).concat(`Vậy chọn ${'ABCD'[q.ans]}: ${q.opts[q.ans]}`);
for(const id of ['m7-3-theory','m7-4-equil','m7-6-theory','m7-8-probdef','m7-9-concur','m7-9-def','m7-10-def'])themGiai('nlc',id,xet);
/* giá trị của đa thức bậc ba: viết đủ bước thay số */
themGiai('tln','t7-7-eval',q=>{
  const s=q.stem.replace(/<sup>(\d)<\/sup>/g,'^$1').replace(/<[^>]+>/g,''),m=s.match(/= (.*) tại x = (−?\d+)/),x=+m[2].replace('−','-'),X=x<0?`(${m[2]})`:m[2],am=v=>v<0?'−'+-v:''+v;
  const h=[...('+ '+m[1]).replace(/^\+ −/,'− ').matchAll(/([+−]) (\d*)(x(?:\^(\d))?)?/g)].map(z=>({d:z[1]==='−'?-1:1,a:z[2]===''?1:+z[2],so:z[2],n:z[3]?+(z[4]||1):0}));
  const tong=h.reduce((t,k)=>t+k.d*k.a*x**k.n,0);if(tong!==q.ans)throw Error('cau-toan-7: đọc sai đa thức '+m[1]);
  const viet=f=>h.map((k,i)=>{const [d,t]=f(k);return(i?(d<0?' − ':' + '):(d<0?'−':''))+t}).join('');
  return[`Thay x = ${m[2]}: P(${m[2]}) = ${viet(k=>[k.d,k.n?(k.so?k.so+'·':'')+X+(k.n>1?`<sup>${k.n}</sup>`:''):''+k.a])}.`,
    `= ${viet(k=>{const v=k.d*k.a*x**k.n;return[v,''+Math.abs(v)]})} = ${am(q.ans)}.`]});
/* bỏ số hạng bằng 0 còn sót khi hệ số ngẫu nhiên bằng 0 */
const sua=(kind,id,k,re,b)=>{const t=T[kind][id],g=t.gen;t.gen=r=>{const q=g(r);q[k]=q[k].replace(re,b);return q}};
sua('tln','t7-2-abs','stem',/ \+ 0 = /,' = ');sua('nlc','m7i-24-val','sol',/ [+−] 0 = /,' = ');sua('nlc','m7-7-root','sol',/ [+−] 0·(\([^)]*\)|\d+)/,'');
themGiai('tln','t7x-29-count',q=>[...q.sol.replace(/ – có \d+ biến cố/,'').split(/(?<=\.) /),`Có ${q.ans} biến cố.`]);
}
