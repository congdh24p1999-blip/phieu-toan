"""Trang Ôn thi tốt nghiệp THPT cho học sinh, môn Toán (on-thi-tot-nghiep.html) và môn Vật lí (on-thi-tot-nghiep-vat-li.html), sitegen.py dựng.

Vòng ôn: làm đề thử (online.js) → điểm từng chủ đề (online.js ghi vào localStorage xdt-tn, Vật lí là xdt-tn-ly) → chủ đề nên ôn trước
→ bài học của chủ đề đó (hoc/toan-<lớp>/) → luyện câu của chủ đề → làm đề khác.
Chủ đề và số câu theo BLUEPRINT['12tn'] trong core3.js, Vật lí ở cuối src/ly/ly-khung.js: tools/thu-on-thi.js so hai bên, lệch là báo lỗi.
"""
import re

FNAME = 'on-thi-tot-nghiep.html'
TITLE = 'Ôn thi tốt nghiệp THPT 2027 môn Toán: làm đề thử, biết chủ đề cần ôn'
DESC = 'Làm đề thử tốt nghiệp THPT môn Toán chấm điểm ngay, xem điểm từng chủ đề, biết nên ôn chủ đề nào trước và mở đúng bài cần học lớp 10, 11, 12.'
H1 = 'Ôn thi tốt nghiệp THPT môn Toán'
LEAD = 'Làm một đề thử, xem em mất điểm ở chủ đề nào, rồi mở đúng bài cần học lại. Miễn phí, không cần tài khoản.'

# mã chủ đề: (tên, số câu trắc nghiệm, đúng sai, trả lời ngắn, {lớp: [bài]})
CHU_DE = {
    101: ('Ứng dụng đạo hàm, khảo sát hàm số', 1, 1, 1, {12: [1, 2, 3, 4, 5], 11: [31, 32, 33]}),
    102: ('Nguyên hàm, tích phân và ứng dụng', 2, 1, 1, {12: [11, 12, 13]}),
    103: ('Vectơ và toạ độ trong không gian', 3, 1, 0, {12: [6, 7, 8, 14, 15, 16, 17]}),
    104: ('Hình học không gian', 2, 0, 1, {11: [10, 11, 12, 13, 14, 22, 23, 24, 25, 26, 27]}),
    105: ('Thống kê với mẫu số liệu ghép nhóm', 1, 0, 0, {12: [9, 10], 11: [8, 9]}),
    106: ('Tổ hợp và xác suất', 0, 1, 2, {12: [18, 19], 11: [28, 29, 30], 10: [23, 24, 25, 26, 27]}),
    107: ('Hàm số và phương trình lượng giác', 1, 0, 0, {11: [1, 2, 3, 4]}),
    108: ('Dãy số, cấp số cộng, cấp số nhân', 1, 0, 0, {11: [5, 6, 7]}),
    109: ('Hàm số mũ và hàm số lôgarit', 1, 0, 0, {11: [18, 19, 20, 21]}),
    110: ('Hệ bất phương trình bậc nhất, hàm số bậc hai, conic', 0, 0, 1, {10: [3, 4, 15, 16, 17, 18, 22]}),
}
diem = lambda c: CHU_DE[c][1] * .25 + CHU_DE[c][2] + CHU_DE[c][3] * .5
so = lambda x: f'{x:g}'.replace('.', ',')
_LINK = './?lam=1&amp;tu=1&amp;g=12&amp;k=tn&amp;s=chuan&amp;d=chuan&amp;c=101&amp;t=90&amp;sol=1'
_LUYEN = './?lam=1&amp;tu=1&amp;m=ws&amp;g=12&amp;les={c}&amp;n=10&amp;wk=mix&amp;d=chuan&amp;c=101&amp;luyen=1&amp;sol=1'

CSS = '''
.ott{border:1px solid var(--line);border-radius:12px;background:var(--bg);padding:16px 18px;margin:18px 0 0}
.ott h2{margin:0 0 4px}
.ott p{margin:6px 0}
.ott .muc{display:flex;gap:6px;margin:12px 0;padding:0;border:0;max-width:25rem}
.ott .muc legend{font-weight:600;padding:0;margin-bottom:6px}
.ott .muc label{flex:1;position:relative;cursor:pointer}
.ott .muc input{position:absolute;opacity:0;inset:0}
.ott .muc span{display:flex;align-items:center;justify-content:center;min-height:44px;border:1px solid var(--line);border-radius:10px;background:var(--paper);font-weight:600;font-size:.94rem}
.ott .muc input:checked+span{border-color:var(--accent);background:var(--accent-soft);color:var(--accent)}
.ott .muc input:focus-visible+span{outline:2px solid var(--accent);outline-offset:2px}
.ott .nut{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 4px}
.ott .nut .btnlink{margin:0;min-height:46px;display:inline-flex;align-items:center}
.truoc{list-style:none;margin:10px 0 0;padding:0}
.truoc li{border-top:1px solid var(--line);margin:0}
.truoc a{display:flex;justify-content:space-between;align-items:center;gap:12px;min-height:48px;padding:8px 0;font-weight:600;text-decoration:none;line-height:1.35}
.truoc a:hover span{text-decoration:underline}
.truoc small{flex:none;font-weight:400;color:var(--muted);font-size:.86rem}
.cd{border:1px solid var(--line);border-radius:12px;background:var(--bg);margin-top:8px;scroll-margin-top:12px}
.cd>summary{display:flex;justify-content:space-between;align-items:center;gap:12px;min-height:58px;padding:9px 14px;cursor:pointer;list-style:none;line-height:1.35}
.cd>summary::-webkit-details-marker{display:none}
.cd>summary b,.cd>summary small{display:block}
.cd>summary small{color:var(--muted);font-size:.84rem}
.cd .kq{flex:none;text-align:right;font-variant-numeric:tabular-nums;font-size:.94rem;white-space:nowrap}
.cd .kq::after{content:"";display:inline-block;width:7px;height:7px;margin:0 2px 3px 10px;border:solid var(--muted);border-width:0 2px 2px 0;transform:rotate(45deg)}
.cd[open] .kq::after{transform:rotate(-135deg);margin-bottom:-1px}
.cd .kq.yeu{color:var(--warn-ink);font-weight:700}
.cd .kq.chac{color:var(--ok);font-weight:700}
.cd>summary:focus-visible{outline:2px solid var(--accent);outline-offset:2px;border-radius:12px}
.cd .trong{border-top:1px solid var(--line);padding:4px 14px 14px}
.cd h3{font-size:.9rem;color:var(--muted);margin:12px 0 0}
.cd ul,.gan{list-style:none;margin:0;padding:0}
.cd li{margin:0;border-bottom:1px solid var(--line)}
.cd li a{display:flex;justify-content:space-between;align-items:center;gap:12px;min-height:44px;padding:6px 0;text-decoration:none;line-height:1.35}
.cd li a:hover span{text-decoration:underline}
.cd li small{flex:none;color:var(--muted);font-size:.82rem}
.cd .btnlink{margin:14px 0 0}
.gan li{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:0;border-top:1px solid var(--line)}
.gan a{display:flex;flex-wrap:wrap;align-items:center;gap:0 8px;min-height:44px;padding:4px 0;text-decoration:none;font-weight:600}
.gan small{color:var(--muted);font-weight:400;font-size:.84rem}
.gan b,.gan a span{white-space:nowrap}
.gd{margin-top:6px}
.gd>summary{cursor:pointer;font-weight:600;min-height:44px;padding:10px 0}
.gd>summary:focus-visible{outline:2px solid var(--accent);outline-offset:2px;border-radius:3px}
.cd+p{margin-top:16px}
.phan details{border-top:1px solid var(--line)}
.phan details:last-child{border-bottom:1px solid var(--line)}
.phan summary{cursor:pointer;font-weight:600;min-height:46px;padding:11px 0}
.phan summary:focus-visible{outline:2px solid var(--accent);outline-offset:2px;border-radius:3px}
.phan ul{margin:0 0 12px;padding-left:20px}
@media (max-width:480px){.ott{padding:14px}.ott .nut .btnlink{width:100%;justify-content:center;text-align:center}.cd>summary{padding:9px 12px}.cd .trong{padding:4px 12px 14px}}
'''

def _bai(js, g):
    """Tên các bài của lớp g, đọc từ LESSON_TITLES trong core9les.js."""
    m = re.search(rf'LESSON_TITLES\[{g}\]=\{{(.*?)\}};', js, re.S) or re.search(rf'\b{g}:\{{(.*?)\}}', js, re.S)
    return {int(n): t for n, t in re.findall(r"(\d+):'((?:[^'\\]|\\.)*)'", m.group(1))}

def body(js):
    return _toan(js)

# ---------- môn Vật lí ----------
LY_FNAME = 'on-thi-tot-nghiep-vat-li.html'
LY_TITLE = 'Ôn thi tốt nghiệp THPT 2027 môn Vật lí: làm đề thử, biết chủ đề cần ôn'
LY_DESC = 'Làm đề thử tốt nghiệp THPT môn Vật lí 50 phút chấm điểm ngay, xem điểm từng chủ đề, biết nên ôn chủ đề nào trước và mở đúng bài cần học.'
LY_H1 = 'Ôn thi tốt nghiệp THPT môn Vật lí'
# mã chủ đề: (tên, số câu trắc nghiệm, đúng sai, trả lời ngắn ít nhất, nhiều nhất, lớp, các bài). 103 và 104 thay nhau một câu trả lời ngắn.
LY_CHU_DE = {
    101: ('Vật lí nhiệt', 4, 1, 1, 1, 12, range(1, 8)),
    102: ('Khí lí tưởng', 5, 1, 2, 2, 12, range(8, 14)),
    103: ('Từ trường', 4, 1, 1, 2, 12, range(14, 21)),
    104: ('Vật lí hạt nhân', 3, 1, 1, 2, 12, range(21, 26)),
    105: ('Vật lí 11: dao động, sóng, điện trường, dòng điện', 1, 0, 0, 0, 11, range(1, 27)),
    106: ('Vật lí 10: động học, động lực học, năng lượng', 1, 0, 0, 0, 10, [*range(4, 21), *range(23, 33)]),
}
_ly_d = lambda x, n: x[1] * .25 + x[2] + n * .25
_LY_LINK = 'vat-li.html?lam=1&amp;tu=1&amp;g=12&amp;k=tn&amp;s=chuan&amp;d=chuan&amp;c=101&amp;t=50&amp;sol=1'
_LY_LUYEN = 'vat-li.html?lam=1&amp;tu=1&amp;tn=1&amp;m=ws&amp;g={g}&amp;les={les}&amp;n=10&amp;wk=mix&amp;d=chuan&amp;c=101&amp;luyen=1&amp;sol=1'

def body_ly(js):
    cd = ''
    for c, x in LY_CHU_DE.items():
        t, a, b, d1, d2, g, bai = x
        ten = _bai(js, g)
        cau = ' · '.join(y for y, n in ((f'{a} trắc nghiệm', a), (f'{b} đúng sai', b), (f'{d1} trả lời ngắn' if d1 == d2 else f'{d1} hoặc {d2} trả lời ngắn', d1)) if n)
        t1, t2 = _ly_d(x, d1), _ly_d(x, d2)
        if g == 12:
            hoc = f'<h3>Vật lí {g}</h3><ul>' + ''.join(f'<li><a href="hoc/ly-{g}/bai-{n}.html" data-bai="ly-{g}-{n}"><span>Bài {n}. {ten[n]}</span><small></small></a></li>' for n in bai) + '</ul>'
        else:
            hoc = f'<p>Cả phần này chỉ có 1 câu trắc nghiệm, nên ôn sau cùng. Mở từng bài, đọc mục <b>Nhớ nhanh trước khi kiểm tra</b> là đủ.</p><ul><li><a href="hoc/ly-{g}/"><span>Mục lục Vật lí {g}</span><small>{len(ten)} bài</small></a></li></ul>'
        cd += (f'      <details class="cd" id="cd-{c}" data-cd="{c}" data-d="{t1:g}"><summary><span><b>{t}</b><small>{cau}</small></span><span class="kq">{so(t1) if t1 == t2 else so(t1) + " – " + so(t2)} điểm</span></summary>\n'
               f'        <div class="trong">{hoc}<a class="btnlink" data-ma href="{_LY_LUYEN.format(g=g, les=".".join(map(str, bai)))}">Luyện 10 câu chủ đề này</a></div></details>\n')
    assert sum(_ly_d(x, x[3]) for x in LY_CHU_DE.values()) + .25 == 10
    return f'''
    <section class="ott" aria-labelledby="h-de-thu">
      <h2 id="h-de-thu">Làm đề thử</h2>
      <p>28 câu, 50 phút, đúng cấu trúc đề thi. Nộp xong có điểm, lời giải từng câu và điểm từng chủ đề. Mỗi lần bấm là một đề mới.</p>
      <fieldset class="muc"><legend>Mức độ</legend>
        <label><input type="radio" name="muc" value="co_ban"><span>Cơ bản</span></label><label><input type="radio" name="muc" value="chuan" checked><span>Chuẩn</span></label><label><input type="radio" name="muc" value="nang_cao"><span>Nâng cao</span></label>
      </fieldset>
      <div class="nut"><a class="btnlink" id="lamDe" data-ma data-muc href="{_LY_LINK}">Bắt đầu làm đề thử</a><a class="btnlink alt" id="tungCau" data-ma data-muc href="{_LY_LINK.replace('&amp;t=50', '&amp;luyen=1')}">Làm từng câu, xem giải ngay</a></div>
      <p id="doDang" hidden></p>
    </section>
    <section class="ott" id="ket-qua" aria-labelledby="h-ket-qua" hidden></section>
    <section id="chu-de" aria-labelledby="h-chu-de">
      <h2 id="h-chu-de">Các chủ đề của đề thi</h2>
      <p class="muted" id="cdDan">Bốn chương của lớp 12 chiếm 9,5/10 điểm. Bấm vào chủ đề để mở bài cần học.</p>
{cd}    </section>
    <section class="phan" id="cach-lam" aria-labelledby="h-cach-lam">
      <h2 id="h-cach-lam">Cách làm từng phần</h2>
      <p class="muted">Làm sai không bị trừ điểm nên đừng bỏ trống câu nào. Thời gian dưới đây là gợi ý, em chỉnh theo sức mình.</p>
      <details><summary>Phần I: 18 câu chọn một đáp án, 4,5 điểm, khoảng 15 phút</summary><ul>
        <li>Mỗi câu 0,25 điểm, phần lớn là nhận biết, thông hiểu. Câu lí thuyết làm dưới nửa phút để dành giờ cho câu tính.</li>
        <li>Đọc kĩ chữ “không”, “sai” trong câu hỏi. Câu tính thì đổi đơn vị trước: độ C ra kelvin, lít ra mét khối, xăngtimét vuông ra mét vuông.</li></ul></details>
      <details><summary>Phần II: 4 câu đúng sai, 4 điểm, khoảng 18 phút</summary><ul>
        <li>Trong mỗi câu, đúng 1 ý được 0,1 điểm, 2 ý 0,25, 3 ý 0,5, cả 4 ý 1 điểm. Sai một ý là mất nửa số điểm của câu.</li>
        <li>Bốn ý dùng chung một tình huống, thường là thí nghiệm hoặc đồ thị. Đọc hình và số liệu một lần cho chắc rồi mới xét từng ý.</li>
        <li>Ý sau có thể dùng kết quả của ý trước, nên ghi lại số đã tính, đừng làm tròn sớm.</li></ul></details>
      <details><summary>Phần III: 6 câu trả lời ngắn, 1,5 điểm, khoảng 12 phút</summary><ul>
        <li>Mỗi câu 0,25 điểm, bằng một câu Phần I nhưng lâu hơn. Câu nào quá 3 phút chưa ra thì để lại.</li>
        <li>Đáp số không quá 4 kí tự, tính cả dấu trừ và dấu phẩy. Chỉ làm tròn ở bước cuối, đúng đến hàng mà đề yêu cầu.</li>
        <li>Xem đề hỏi theo đơn vị nào, hoặc hỏi x trong dạng x·10ⁿ, trước khi ghi.</li></ul></details>
      <p>Còn 5 phút cuối: soát các câu đã đánh dấu, điền kín phiếu trả lời.</p>
    </section>
    <p class="note">Đề thử và số câu mỗi chủ đề dựng theo đề thi chính thức năm 2026. Nếu Bộ Giáo dục và Đào tạo đổi cấu trúc cho năm 2027, trang sẽ cập nhật. Cần đề in ra giấy: <a href="vat-li.html?lop=12&amp;ki=tn">tạo đề ôn thi tốt nghiệp môn Vật lí</a>. Ôn môn Toán: <a href="{FNAME}">trang ôn thi môn Toán</a>. Kết quả của em chỉ lưu trên máy này.</p>
'''

def _toan(js):
    ten = {g: _bai(js, g) for g in (10, 11, 12)}
    cd = ''
    for c, (t, a, b, d, L) in CHU_DE.items():
        cau = ' · '.join(x for x, n in ((f'{a} trắc nghiệm', a), (f'{b} đúng sai', b), (f'{d} trả lời ngắn', d)) if n)
        hoc = ''.join(f'<h3>Toán {g}</h3><ul>' + ''.join(
            f'<li><a href="hoc/toan-{g}/bai-{n}.html" data-bai="toan-{g}-{n}"><span>Bài {n}. {ten[g][n]}</span><small></small></a></li>' for n in L[g]) + '</ul>' for g in L)
        cd += (f'      <details class="cd" id="cd-{c}" data-cd="{c}" data-d="{diem(c):g}"><summary><span><b>{t}</b><small>{cau}</small></span><span class="kq">{so(diem(c))} điểm</span></summary>\n'
               f'        <div class="trong">{hoc}<a class="btnlink" data-ma href="{_LUYEN.format(c=c)}">Luyện 10 câu chủ đề này</a></div></details>\n')
    assert sum(map(diem, CHU_DE)) == 10
    lon = [c for c in CHU_DE if diem(c) >= 1.75]
    assert lon == [101, 102, 103, 106], lon   # câu “Bốn chủ đề…” ở dưới
    return f'''
    <section class="ott" aria-labelledby="h-de-thu">
      <h2 id="h-de-thu">Làm đề thử</h2>
      <p>22 câu, 90 phút, đúng cấu trúc đề thi. Nộp xong có điểm, lời giải từng câu và điểm từng chủ đề. Mỗi lần bấm là một đề mới.</p>
      <fieldset class="muc"><legend>Mức độ</legend>
        <label><input type="radio" name="muc" value="co_ban"><span>Cơ bản</span></label><label><input type="radio" name="muc" value="chuan" checked><span>Chuẩn</span></label><label><input type="radio" name="muc" value="nang_cao"><span>Nâng cao</span></label>
      </fieldset>
      <div class="nut"><a class="btnlink" id="lamDe" data-ma data-muc href="{_LINK}">Bắt đầu làm đề thử</a><a class="btnlink alt" id="tungCau" data-ma data-muc href="{_LINK.replace('&amp;t=90', '&amp;luyen=1')}">Làm từng câu, xem giải ngay</a></div>
      <p id="doDang" hidden></p>
    </section>
    <section class="ott" id="ket-qua" aria-labelledby="h-ket-qua" hidden></section>
    <section id="chu-de" aria-labelledby="h-chu-de">
      <h2 id="h-chu-de">Mười chủ đề của đề thi</h2>
      <p class="muted" id="cdDan">Bốn chủ đề đạo hàm, tích phân, toạ độ không gian, xác suất chiếm {so(sum(map(diem, lon)))}/10 điểm. Bấm vào chủ đề để mở bài cần học.</p>
{cd}      <p>Muốn khó hơn: <a data-ma href="{_LUYEN.format(c=111)}">10 câu theo dạng của đề chính thức</a>, <a data-ma href="{_LUYEN.format(c=112)}">10 câu xác suất vận dụng cao</a>.</p>
    </section>
    <section class="phan" id="cach-lam" aria-labelledby="h-cach-lam">
      <h2 id="h-cach-lam">Cách làm từng phần</h2>
      <p class="muted">Làm sai không bị trừ điểm nên đừng bỏ trống câu nào. Thời gian dưới đây là gợi ý, em chỉnh theo sức mình.</p>
      <details><summary>Phần I: 12 câu chọn một đáp án, 3 điểm, khoảng 20 phút</summary><ul>
        <li>Mỗi câu 0,25 điểm, phần lớn là nhận biết, thông hiểu. Làm nhanh nhưng đọc kĩ câu hỏi: hỏi giá trị cực đại hay điểm cực đại, toạ độ vectơ hay toạ độ điểm.</li>
        <li>Chưa ra ngay thì loại phương án sai bằng cách thay số, rồi đánh dấu để quay lại. Không dừng quá 2 phút ở một câu.</li></ul></details>
      <details><summary>Phần II: 4 câu đúng sai, 4 điểm, khoảng 30 phút</summary><ul>
        <li>Trong mỗi câu, đúng 1 ý được 0,1 điểm, 2 ý 0,25, 3 ý 0,5, cả 4 ý 1 điểm. Sai một ý là mất nửa số điểm của câu.</li>
        <li>Ý đầu thường dễ, ý cuối thường khó. Lấy chắc ba ý đầu ở cả bốn câu rồi mới quay lại ý cuối.</li>
        <li>Xét từng ý, tính ra kết quả rồi mới so với phát biểu. Đừng chọn theo cảm giác “phải có ý đúng ý sai”.</li></ul></details>
      <details><summary>Phần III: 6 câu trả lời ngắn, 3 điểm, khoảng 35 phút</summary><ul>
        <li>Mỗi câu 0,5 điểm, không có phương án để đoán. Chọn câu quen làm trước, thường là hình học không gian hoặc bài toán tối ưu.</li>
        <li>Đáp số không quá 4 kí tự, tính cả dấu trừ và dấu phẩy. Chỉ làm tròn ở bước cuối, đúng đến hàng mà đề yêu cầu.</li>
        <li>Đọc lại đơn vị đề hỏi (triệu đồng, mét, phần trăm) trước khi ghi.</li></ul></details>
      <p>Còn 5 phút cuối: soát các câu đã đánh dấu, điền kín phiếu trả lời.</p>
    </section>
    <p class="note">Đề thử và số câu mỗi chủ đề dựng theo đề thi chính thức năm 2025, 2026. Nếu Bộ Giáo dục và Đào tạo đổi cấu trúc cho năm 2027, trang sẽ cập nhật. Cần đề in ra giấy: <a href="de-on-tn.html">15 đề ôn thi tốt nghiệp có lời giải</a>. Thi thêm Vật lí: <a href="{LY_FNAME}">trang ôn thi môn Vật lí</a>. Kết quả của em chỉ lưu trên máy này.</p>
'''

_JS = r"""<script>
(function(){
  var doc=function(k,m){try{return JSON.parse(localStorage.getItem(k)||'')||m}catch(e){return m}},L=doc('xdt-tn@@LS@@',[]),H=doc('xdt-hoc',{}),G=doc('xdt-hist@@LS@@',[]);
  if(!Array.isArray(L))L=[];if(!Array.isArray(G))G=[];
  var $=function(i){return document.getElementById(i)},so=function(x){return String(Math.round(x*100)/100).replace('.',',')},cds=[].slice.call(document.querySelectorAll('.cd'));
  var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
  var diem=function(x){var g=0,t=0;for(var c in x.ch){g+=x.ch[c][0];t+=x.ch[c][1]}return so(g)+'/'+so(t)+' đ'},ngay=function(t){var d=new Date(t);return d.getDate()+'/'+(d.getMonth()+1)};
  /* mỗi lần bấm là một mã đề mới, theo mức độ đang chọn */
  document.querySelectorAll('[data-ma]').forEach(function(a){a.addEventListener('click',function(){
    var P=new URLSearchParams(a.getAttribute('href').split('?')[1]);P.set('c',String(100+Math.floor(Math.random()*900)));
    if(a.hasAttribute('data-muc'))P.set('d',document.querySelector('input[name=muc]:checked').value);
    a.setAttribute('href','@@TRANG@@?'+P.toString());
    try{window.goatcounter.count({path:'on-thi-tn@@LS@@/'+(a.id==='lamDe'?'de-thu':a.id==='tungCau'?'tung-cau':'chu-de-'+(a.closest('[data-cd]')?a.closest('[data-cd]').dataset.cd:P.get('les'))),title:'on-thi-tn',event:true})}catch(_){}
  })});
  /* tiến độ bài học */
  document.querySelectorAll('[data-bai]').forEach(function(a){var T=H[a.dataset.bai];if(T)a.querySelector('small').textContent=T.best!=null?'Điểm cao nhất '+so(T.best):'Đang học'});
  /* đề đang làm dở */
  var dd=G.filter(function(x){return x&&!x.done&&/[?&]k=tn(&|$)/.test(x.q)&&/[?&]g=12(&|$)/.test(x.q)})[0];
  if(dd){$('doDang').innerHTML='Em đang làm dở đề mã '+esc(dd.c)+'. <a href="@@TRANG@@'+esc(dd.q)+'">Làm tiếp</a>';$('doDang').hidden=false}
  /* cộng ba đề gần nhất: mỗi đề chỉ có 1 đến 4 câu một chủ đề nên một đề chưa đủ để kết luận; lượt làm dở quá nửa đề thì không tính */
  var N=L.filter(function(x){return x.nd*2>=x.nt}).slice(0,3),K=$('ket-qua');
  if(L.length){
    var hut=[];
    cds.forEach(function(e){var c=e.dataset.cd,g=0,t=0;N.forEach(function(x){var v=(x.ch||{})[c];if(v){g+=v[0];t+=v[1]}});if(!t)return;
      var r=g/t,du=N.filter(function(x){return x.nd===x.nt&&(x.ch||{})[c]})[0],d=du?du.ch[c][1]:+e.dataset.d,k=e.querySelector('.kq');k.textContent=so(r*d)+'/'+so(d);k.classList.add(r<.5?'yeu':r>=.8?'chac':'vua');
      if(r<.8)hut.push({c:c,mat:(1-r)*d,ten:e.querySelector('b').textContent})});
    hut.sort(function(a,b){return b.mat-a.mat});var T=hut.slice(0,3);
    K.innerHTML='<h2 id="h-ket-qua">Nên ôn trước</h2><p>'+(!N.length?'Em mới làm dưới nửa đề nên chưa đủ để biết chủ đề nào yếu. Làm hết một đề rồi xem lại ở đây.':T.length?'Tính theo '+(N.length>1?N.length+' đề gần nhất':'đề em vừa làm')+', đây là '+(T.length>1?'các chủ đề':'chủ đề')+' em mất nhiều điểm nhất.'+(N.length<2?' Làm thêm một, hai đề nữa thì kết luận chắc hơn.':''):'Em đang nắm chắc cả @@SO@@ chủ đề. Thử tăng mức độ của đề, hoặc làm đủ @@PHUT@@ phút như thi thật.')+'</p>'
      +(T.length?'<ol class="truoc">'+T.map(function(x){return'<li><a href="#cd-'+x.c+'"><span>'+x.ten+'</span><small>mất '+so(x.mat)+' điểm</small></a></li>'}).join('')+'</ol>':'')
      +'<details class="gd"'+(N.length>1?' open':'')+'><summary>Các đề đã làm</summary><ul class="gan">'+L.slice(0,5).map(function(x){return'<li><a href="@@TRANG@@'+esc(x.q)+'"><span>Đề mã '+esc(x.c)+'</span><small>'+ngay(x.at)+(x.p?' · làm từng câu '+x.nd+'/'+x.nt:'')+'</small></a><b>'+(x.nd<x.nt?diem(x):so(x.sc)+'/10')+'</b></li>'}).join('')+'</ul></details>';
    K.hidden=false;
    if(N.length)$('cdDan').textContent='Số bên phải là điểm em được trên số điểm của chủ đề trong một đề, tính theo '+(N.length>1?N.length+' đề gần nhất':'đề em vừa làm')+'. Bấm vào chủ đề để mở bài cần học.';
  }
  function mo(){var m=/^#cd-\d+$/.exec(location.hash),e=m&&$(location.hash.slice(1));if(e){cds.forEach(function(x){x.open=x===e});e.scrollIntoView()}}
  addEventListener('hashchange',mo);document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('.truoc a');if(a&&a.getAttribute('href')===location.hash){e.preventDefault();mo()}});
  mo();
})();
</script>
"""
_dat = lambda ls, trang, so_cd, phut: _JS.replace('@@LS@@', ls).replace('@@TRANG@@', trang).replace('@@SO@@', so_cd).replace('@@PHUT@@', phut)
JS = _dat('', './', 'mười', '90')
LY_JS = _dat('-ly', 'vat-li.html', 'sáu', '50')
