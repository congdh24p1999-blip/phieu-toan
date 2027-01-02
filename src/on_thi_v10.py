"""Trang Ôn thi vào lớp 10 môn Toán cho học sinh (on-thi-vao-10.html), sitegen.py dựng.

Cùng vòng ôn với trang ôn thi tốt nghiệp (on_thi_tn.py, dùng chung CSS và phần tính “Nên ôn trước”), thêm phần chọn tỉnh:
mỗi tỉnh ứng với một kiểu đề đã có ở trang tạo đề (STRUCTS trong core3.js, V10LAYOUT trong v10.js). Kết quả từng đề online.js ghi vào localStorage xdt-v10.
Đổi kiểu đề mặc định: sửa MAC_DINH (và TINH_MAC_DINH nếu muốn chọn sẵn một tỉnh). Thêm tỉnh: thêm tên vào bảng “Hình thức đề năm 2026” ở can-cu.html.
tools/kiem-tra-vao-10.js so số câu và điểm từng chủ đề ở KIEU với đề sinh ra, lệch là báo lỗi.
"""
import html as _h
import json
import re
import unicodedata

from on_thi_tn import CSS as _CSS, _JS, _bai, _dat, so

FNAME = 'on-thi-vao-10.html'
TITLE = 'Ôn thi vào lớp 10 năm 2027 môn Toán: làm đề thử theo tỉnh, biết chủ đề cần ôn'
DESC = 'Làm đề thi thử vào lớp 10 môn Toán theo kiểu đề của từng tỉnh, chấm điểm ngay, xem điểm từng chủ đề, biết nên ôn chủ đề nào trước và mở đúng bài Toán 9 cần học.'
H1 = 'Ôn thi vào lớp 10 môn Toán'
LEAD = 'Làm một đề thử theo kiểu đề của tỉnh em, xem em mất điểm ở chủ đề nào, rồi mở đúng bài cần học lại. Miễn phí, không cần tài khoản.'

# mã chủ đề (chương Toán 9; chương 8 gộp vào 7, chương 9 gộp vào 5 như QZ_ONV10 trong online.js): (tên, hay hỏi gì, các bài Toán 9)
CHU_DE = {
    1: ('Hệ hai phương trình bậc nhất hai ẩn', 'Giải hệ, lập hệ phương trình cho bài toán thực tế', [1, 2, 3]),
    2: ('Phương trình, bất phương trình bậc nhất', 'Phương trình tích, phương trình chứa ẩn ở mẫu, bất phương trình', [4, 5, 6]),
    3: ('Căn bậc hai, rút gọn biểu thức', 'Điều kiện xác định, rút gọn, tính giá trị, tìm x', [7, 8, 9, 10]),
    4: ('Hệ thức lượng trong tam giác vuông', 'Tỉ số lượng giác, đo chiều cao, khoảng cách', [11, 12]),
    5: ('Đường tròn, tứ giác nội tiếp', 'Bài hình nhiều ý, tiếp tuyến, góc nội tiếp, quạt tròn', [13, 14, 15, 16, 17, 27, 28, 29, 30]),
    6: ('Hàm số y = ax², phương trình bậc hai, Viète', 'Vẽ parabol, giải phương trình, tìm m, lập phương trình', [18, 19, 20, 21]),
    7: ('Thống kê và xác suất', 'Bảng tần số, biểu đồ, tính xác suất', [22, 23, 24, 25, 26]),
    10: ('Hình trụ, hình nón, hình cầu', 'Diện tích, thể tích đồ vật thật', [31, 32]),
}
# kiểu đề: (tên trong ô chọn, [số câu nhiều lựa chọn, đúng sai, trả lời ngắn, tự luận], câu tả, số phút, {chủ đề: điểm trung bình một đề})
KIEU = {
    'tn37': ('Trắc nghiệm 3, tự luận 7', [12, 0, 0, 6], '12 câu nhiều lựa chọn (3 điểm) và 6 bài tự luận (7 điểm)', 120,
             {1: .75, 2: .5, 3: 1.75, 4: .25, 5: 2.5, 6: 1.75, 7: 1, 10: 1.5}),
    'ls8': ('Trắc nghiệm 2, tự luận 8', [8, 0, 0, 7], '8 câu nhiều lựa chọn (2 điểm) và 7 bài tự luận (8 điểm)', 120,
            {1: 1, 2: .25, 3: 1.25, 4: 1.25, 5: 2, 6: 1.75, 7: 1.25, 10: 1.25}),
    'tn46': ('Trắc nghiệm 4, tự luận 6', [16, 0, 0, 5], '16 câu nhiều lựa chọn (4 điểm) và 5 bài tự luận (6 điểm)', 120,
             {1: 1, 2: .5, 3: 1.75, 4: .5, 5: 2.5, 6: 1.25, 7: 1.5, 10: 1}),
    'ct': ('Trắc nghiệm 6, tự luận 4', [20, 2, 0, 3], '20 câu nhiều lựa chọn (4 điểm), 2 câu đúng sai (2 điểm) và 3 bài tự luận (4 điểm)', 120,
           {1: 1, 2: .5, 3: 1.25, 4: .5, 5: 2.5, 6: 1.5, 7: 2.75, 10: .25}),
    'chuan': ('Trắc nghiệm 7, tự luận 3', [12, 2, 4, 3], '12 câu nhiều lựa chọn (3 điểm), 2 câu đúng sai (2 điểm), 4 câu trả lời ngắn (2 điểm) và 3 bài tự luận (3 điểm)', 120,
              {1: 1.25, 2: .5, 3: .75, 4: .25, 5: 2.25, 6: 2.5, 7: 2, 10: .5}),
    'tn': ('Trắc nghiệm nhiều dạng', [12, 4, 6, 0], '12 câu nhiều lựa chọn (3 điểm), 4 câu đúng sai (4 điểm) và 6 câu trả lời ngắn (3 điểm)', 120,
           {1: .5, 2: 1.25, 3: 1.75, 4: .25, 5: 2, 6: 1.75, 7: 1.75, 10: .75}),
    'mc40': ('40 câu nhiều lựa chọn', [40, 0, 0, 0], '40 câu nhiều lựa chọn', 90,
             {1: 1, 2: 1, 3: 1.75, 4: .75, 5: 1.5, 6: 1.75, 7: 1.5, 10: .75}),
    'tl100': ('Tự luận, 5 bài lớn', [0, 0, 0, 9], '5 bài tự luận lớn, chia thành 9 câu', 120,
              {1: .75, 2: .75, 3: 2, 4: .25, 5: 2, 6: 2.25, 7: 1, 10: 1}),
    'tlhcm': ('Tự luận, 8 bài ngắn', [0, 0, 0, 9], '8 bài tự luận, chia thành 9 câu, nhiều bài toán thực tế', 120,
              {1: 1, 2: .25, 3: 0, 4: .5, 5: 2, 6: 3.25, 7: 2, 10: 1}),
}
MAC_DINH, TINH_MAC_DINH = 'tn37', ''
# dòng “Hình thức đề năm 2026” ở can-cu.html ứng với kiểu đề nào
_DONG = {
    '100% tự luận, 5 bài (kiểu Hà Nội)': 'tl100', '100% tự luận, nhiều bài ngắn (kiểu TP.HCM)': 'tlhcm',
    '12 nhiều lựa chọn + 2 Đúng – Sai + 4 trả lời ngắn + tự luận 3 đ': 'chuan', '12 nhiều lựa chọn + 4 Đúng – Sai + 6 trả lời ngắn': 'tn',
    '12 nhiều lựa chọn (3 đ) + tự luận 7 đ': 'tn37', '8 nhiều lựa chọn (2 đ) + tự luận 8 đ': 'ls8', '16 nhiều lựa chọn (4 đ) + tự luận 6 đ': 'tn46',
    '20 nhiều lựa chọn (4 đ) + 2 Đúng – Sai + tự luận 4 đ': 'ct', 'Toàn trắc nghiệm nhiều lựa chọn': 'mc40'}
# điều cần biết thêm khi chọn tỉnh đó
LUU_Y = {
    'TP.HCM': 'Năm 2027 TP.HCM giữ 7 bài, còn <a href="https://tuoitre.vn/tphcm-cong-bo-cau-truc-de-thi-lop-10-nam-hoc-2027-2028-100261228111737782.htm" rel="noopener">14 câu hỏi</a>. Đề thử dựng theo đề năm 2026 nên điểm từng bài có thể lệch.',
    'Huế': 'Huế đã công bố <a href="https://baolaocai.vn/4-tinh-thanh-cong-bo-xet-hoc-ba-vao-lop-10-nam-2027-post913599.html" rel="noopener">xét học bạ vào lớp 10 năm 2027</a>. Em hỏi thầy cô xem trường em chọn có thi không.',
    'Bắc Ninh': 'Đề Bắc Ninh cũng toàn câu nhiều lựa chọn nhưng số câu có thể khác đề thử.',
    'Đồng Tháp': 'Đề Đồng Tháp cũng toàn câu nhiều lựa chọn nhưng số câu có thể khác đề thử.',
}
_LINK = './?lam=1&amp;tu=1&amp;g=9&amp;k=tn&amp;s={s}&amp;d=chuan&amp;c=101&amp;{t}&amp;sol=1'
_LUYEN = './?lam=1&amp;tu=1&amp;tn=1&amp;m=ws&amp;g=9&amp;les={les}&amp;n={n}&amp;wk={wk}&amp;d=chuan&amp;c=101&amp;luyen=1&amp;sol=1'

CSS = _CSS + '''
.ott .chon{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:12px 0 0}
.ott .chon label{display:block;font-weight:600}
.ott .chon select{display:block;width:100%;min-height:46px;margin-top:6px;padding:8px 10px;border:1px solid var(--line);border-radius:10px;background:var(--paper);color:inherit;font:inherit;font-weight:400}
.ott .chon select:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.ott .muc[hidden]{display:none}
.ott .muc.tlm{max-width:30rem}
.ott .muc.tlm span{padding:4px 8px;text-align:center;line-height:1.25}
.cd .trong .btnlink{margin:14px 8px 0 0}
@media (max-width:560px){.ott .chon{grid-template-columns:1fr}.cd .trong .btnlink{display:flex;min-height:46px;align-items:center;justify-content:center;margin:10px 0 0;text-align:center}}
'''

_khong_dau = lambda s: ''.join(c for c in unicodedata.normalize('NFD', s.replace('Đ', 'Dz').replace('đ', 'dz')) if not unicodedata.combining(c)).lower()

def tinh(can_cu):
    """{tỉnh: kiểu đề} đọc từ bảng “Hình thức đề năm 2026” của can-cu.html, để hai trang luôn khớp nhau."""
    bang = re.search(r'Hình thức đề năm 2026.*?</table>', can_cu, re.S).group(0)
    dong = re.findall(r'<tr><td>(.*?)</td><td>(.*?)</td></tr>', bang)
    assert {d for d, _ in dong} == set(_DONG), 'bảng hình thức đề ở can-cu.html đã đổi: sửa _DONG trong on_thi_v10.py'
    T = {t.strip(): _DONG[d] for d, ds in dong for t in re.sub(r' \(.*?\)', '', ds).split(',')}
    assert set(LUU_Y) <= set(T)
    return dict(sorted(T.items(), key=lambda x: _khong_dau(x[0])))

def _diem(d):
    return 'không có' if not d else f'{so(d)} điểm'

def body(js, can_cu):
    ten, T, K = _bai(js, 9), tinh(can_cu), KIEU[MAC_DINH]
    for k, (_, _, _, _, D) in KIEU.items():
        assert set(D) == set(CHU_DE), k
    cd = ''
    for c, (t, hoi, bai) in CHU_DE.items():
        les = '.'.join(map(str, bai))
        cd += (f'      <details class="cd" id="cd-{c}" data-cd="{c}" data-d="{K[4][c]:g}"><summary><span><b>{t}</b><small>{hoi}</small></span><span class="kq">{_diem(K[4][c])}</span></summary>\n'
               f'        <div class="trong"><h3>Toán 9</h3><ul>' + ''.join(f'<li><a href="hoc/toan-9/bai-{n}.html" data-bai="toan-9-{n}"><span>Bài {n}. {ten[n]}</span><small></small></a></li>' for n in bai) +
               f'</ul><a class="btnlink" data-ma href="{_LUYEN.format(les=les, n=10, wk="mix")}">Luyện 10 câu, máy chấm</a><a class="btnlink alt" data-ma data-tl href="{_LUYEN.format(les=les, n=5, wk="tl")}&amp;tl=g">Luyện 5 bài tự luận ra giấy</a></div></details>\n')
    op_t = f'<option value="">Chọn tỉnh, thành phố</option>' + ''.join(f'<option{" selected" if t == TINH_MAC_DINH else ""}>{t}</option>' for t in T) + '<option value="khac">Tỉnh khác</option>'
    op_k = ''.join(f'<option value="{k}"{" selected" if k == MAC_DINH else ""}>{_h.escape(v[0])}</option>' for k, v in KIEU.items())
    return f'''
    <section class="ott" aria-labelledby="h-de-thu">
      <h2 id="h-de-thu">Làm đề thử</h2>
      <p>Nộp xong có điểm, lời giải từng câu và điểm từng chủ đề. Mỗi lần bấm là một đề mới.</p>
      <div class="chon"><label>Em thi ở<select id="tinh">{op_t}</select></label><label>Kiểu đề<select id="kieu">{op_k}</select></label></div>
      <p id="kieuTa" aria-live="polite">{K[2]}, {K[3]} phút.</p>
      <p id="tinhTa" class="muted" hidden></p>
      <fieldset class="muc"><legend>Mức độ</legend>
        <label><input type="radio" name="muc" value="co_ban"><span>Cơ bản</span></label><label><input type="radio" name="muc" value="chuan" checked><span>Chuẩn</span></label><label><input type="radio" name="muc" value="nang_cao"><span>Nâng cao</span></label>
      </fieldset>
      <fieldset class="muc tlm" id="tlm"><legend>Bài tự luận</legend>
        <label><input type="radio" name="tl" value="" checked><span>Gõ đáp số, máy chấm</span></label><label><input type="radio" name="tl" value="g"><span>Làm ra giấy, tự chấm</span></label>
      </fieldset>
      <p class="muted" id="tlTa">Mỗi bài tự luận đổi thành câu hỏi đáp số cùng chủ đề, cùng số điểm.</p>
      <div class="nut"><a class="btnlink" id="lamDe" data-ma data-muc href="{_LINK.format(s=MAC_DINH, t=f"t={K[3]}")}">Bắt đầu làm đề thử</a><a class="btnlink alt" id="tungCau" data-ma data-muc href="{_LINK.format(s=MAC_DINH, t="luyen=1")}">Làm từng câu, xem giải ngay</a></div>
      <p id="doDang" hidden></p>
    </section>
    <section class="ott" id="ket-qua" aria-labelledby="h-ket-qua" hidden></section>
    <section id="chu-de" aria-labelledby="h-chu-de">
      <h2 id="h-chu-de">Tám chủ đề của đề thi</h2>
      <p class="muted" id="cdDan">Số bên phải là điểm trung bình của chủ đề trong kiểu đề em chọn. Bấm vào chủ đề để mở bài cần học.</p>
{cd}    </section>
    <section class="phan" id="cach-lam" aria-labelledby="h-cach-lam">
      <h2 id="h-cach-lam">Trình bày để không mất điểm</h2>
      <p class="muted">Bài tự luận chấm theo từng bước, nên thiếu điều kiện hay thiếu kết luận là mất điểm dù đáp số đúng.</p>
      <details><summary>Câu trắc nghiệm</summary><ul>
        <li>Làm sai không bị trừ điểm nên đừng bỏ trống câu nào. Câu nào quá 2 phút chưa ra thì đánh dấu rồi quay lại sau.</li>
        <li>Câu hỏi nghiệm của phương trình, hệ phương trình: thay từng phương án vào để thử lại.</li></ul></details>
      <details><summary>Rút gọn biểu thức chứa căn</summary><ul>
        <li>Ghi điều kiện xác định trước, rồi phân tích các mẫu thành nhân tử để tìm mẫu chung.</li>
        <li>Tìm được x thì so lại với điều kiện. Giá trị không thoả mãn phải ghi là loại.</li></ul></details>
      <details><summary>Phương trình bậc hai, định lí Viète</summary><ul>
        <li>Chỉ dùng định lí Viète khi phương trình có nghiệm: tính Δ, tìm điều kiện của m trước, rồi mới viết tổng và tích hai nghiệm.</li>
        <li>Tìm được m thì đối chiếu với điều kiện vừa tìm rồi kết luận.</li></ul></details>
      <details><summary>Giải bài toán bằng cách lập phương trình, hệ phương trình</summary><ul>
        <li>Gọi ẩn kèm đơn vị và điều kiện. Mỗi đại lượng biểu diễn theo ẩn viết thành một dòng, có lời.</li>
        <li>Giải xong thì đối chiếu điều kiện và trả lời đúng câu đề hỏi, có đơn vị.</li></ul></details>
      <details><summary>Xác suất</summary><ul>
        <li>Nêu số kết quả có thể và nói rõ các kết quả đó đồng khả năng. Sau đó liệt kê các kết quả thuận lợi rồi mới chia.</li></ul></details>
      <details><summary>Hình trụ, hình nón, hình cầu</summary><ul>
        <li>Xem đề cho bán kính hay đường kính, đổi về cùng đơn vị rồi viết công thức trước khi thay số.</li>
        <li>Chỉ làm tròn ở bước cuối, đúng đến hàng mà đề yêu cầu.</li></ul></details>
      <details><summary>Bài hình có đường tròn</summary><ul>
        <li>Vẽ hình to, đủ kí hiệu góc vuông. Bài không có hình vẽ thường không được chấm.</li>
        <li>Ý đầu hay hỏi bốn điểm cùng thuộc một đường tròn. Cách thường dùng: chỉ ra hai tam giác vuông có chung cạnh huyền, bốn đỉnh nằm trên đường tròn đường kính là cạnh huyền đó.</li>
        <li>Chưa làm được ý a thì vẫn thử dùng kết quả của ý a để làm ý b.</li></ul></details>
      <p>Để lại ít nhất 10 phút cuối soát điều kiện, đơn vị và kết luận.</p>
    </section>
    <p class="note">Kiểu đề từng tỉnh lấy theo <a href="can-cu.html">đề thi năm 2026</a>, chưa phải đề minh hoạ năm 2027, và điểm từng bài có thể lệch so với đề thật. Em xem thêm thông báo của Sở Giáo dục và Đào tạo tỉnh mình: cấu trúc đề, giờ làm bài có thể đổi, và <a href="https://baolaocai.vn/4-tinh-thanh-cong-bo-xet-hoc-ba-vao-lop-10-nam-2027-post913599.html" rel="noopener">vài tỉnh đã chuyển sang xét học bạ</a>. Cần đề in ra giấy: <a href="de-on-vao-10.html">15 đề ôn thi vào lớp 10 có lời giải</a>. Kết quả của em chỉ lưu trên máy này.</p>
'''

# chạy trước phần “Nên ôn trước”: đặt kiểu đề theo tỉnh, sửa đường dẫn đề thử và số điểm từng chủ đề
_JS_KIEU = r"""<script>
(function(){
  var T=@@T@@,K=@@K@@,Y=@@Y@@,M='xdt-v10-kieu',$=function(i){return document.getElementById(i)},t=$('tinh'),k=$('kieu'),so=function(x){return String(x).replace('.',',')};
  var tl=function(){return document.querySelector('input[name=tl]:checked').value};
  function ve(){
    var v=K[k.value],giay=v.tl&&tl()==='g';
    $('kieuTa').textContent=v.ta+', '+v.t+' phút.';
    $('tinhTa').innerHTML=Y[t.value]||(t.value==='khac'?'Chưa có đề năm 2026 của tỉnh em ở đây. Em chọn kiểu đề giống đề các năm trước của tỉnh ở ô Kiểu đề.':'');$('tinhTa').hidden=!$('tinhTa').innerHTML;
    $('tlm').hidden=$('tlTa').hidden=!v.tl;
    $('tlTa').textContent=giay?'Em làm bài tự luận ra giấy như thi thật. Nộp xong, em so với hướng dẫn chấm và đánh dấu từng bước làm đúng để tính điểm.':'Mỗi bài tự luận đổi thành câu hỏi đáp số cùng chủ đề, cùng số điểm.';
    ['lamDe','tungCau'].forEach(function(i){var P=new URLSearchParams($(i).getAttribute('href').split('?')[1]);P.set('s',k.value);if(i==='lamDe')P.set('t',v.t);if(giay)P.set('tl','g');else P.delete('tl');$(i).setAttribute('href','./?'+P)});
    document.querySelectorAll('.cd').forEach(function(e){var d=v.d[e.dataset.cd],q=e.querySelector('.kq');e.dataset.d=d;if(!/yeu|chac|vua/.test(q.className))q.textContent=d?so(d)+' điểm':'không có'});
  }
  function luu(){try{localStorage.setItem(M,JSON.stringify({t:t.value,k:k.value,tl:tl()}))}catch(_){}}
  try{var S=JSON.parse(localStorage.getItem(M)||'null');if(S){if(S.t==='khac'||S.t in T)t.value=S.t;if(S.k in K)k.value=S.k;if(S.tl==='g')document.querySelector('input[name=tl][value=g]').checked=true}}catch(_){}
  t.addEventListener('change',function(){if(T[t.value])k.value=T[t.value];ve();luu();try{window.goatcounter.count({path:'on-thi-v10/tinh-'+(t.value||'chua-chon'),title:'on-thi-v10',event:true})}catch(_){}});
  k.addEventListener('change',function(){if(T[t.value]&&T[t.value]!==k.value)t.value='khac';ve();luu()});
  document.querySelectorAll('input[name=tl]').forEach(function(e){e.addEventListener('change',function(){ve();luu()})});
  if(!S&&T[t.value])k.value=T[t.value];
  ve();
})();
</script>
"""

def js(can_cu):
    d = lambda x: json.dumps(x, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    K = {k: dict(ta=v[2], t=v[3], tl=int(v[1][3] > 0), d=v[4]) for k, v in KIEU.items()}
    return (_JS_KIEU.replace('@@T@@', d(tinh(can_cu))).replace('@@K@@', d(K)).replace('@@Y@@', d(LUU_Y)) +
            _dat('', './', 'tám', '120', luu='xdt-v10', lop='9', sk='on-thi-v10'))
