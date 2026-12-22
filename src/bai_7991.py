"""Bài viết "Ma trận và bản đặc tả đề kiểm tra Toán theo Công văn 7991" (ma-tran-dac-ta-7991.html), sitegen.py gọi khi dựng trang.

Ví dụ Toán 8 giữa học kì I khai báo một lần ở CAU; ma trận, bản đặc tả, bảng điểm trong bài đều tính từ đó,
nên sửa một câu là các bảng tự khớp. kiem_tra() dừng việc dựng trang nếu tổng điểm hoặc tỉ lệ lệch khung.
"""
import re

FNAME = 'ma-tran-dac-ta-7991.html'
TITLE = 'Ma trận, bản đặc tả đề kiểm tra Toán theo Công văn 7991'
H1 = 'Ma trận và bản đặc tả đề kiểm tra Toán theo Công văn 7991'
DESC = ('Cách lập ma trận, bản đặc tả đề kiểm tra Toán theo Công văn 7991: tỉ lệ 40 – 30 – 30, bốn dạng câu, '
        'ví dụ đề giữa kì I Toán 8 đủ đề và đáp án.')
LEAD = ('Công văn quy định gì, phần nào để nhà trường tự quyết, và một ví dụ Toán 8 làm từng bước, '
        'có đủ ma trận, bản đặc tả, đề và đáp án.')
DANG = '2026-12-22'

# ---------- dữ liệu ví dụ ----------
DANGCAU = [('nlc', 'Nhiều lựa chọn'), ('ds', 'Đúng – Sai'), ('tln', 'Trả lời ngắn'), ('tl', 'Tự luận')]
MUC = ['Biết', 'Hiểu', 'Vận dụng']
CHUONG = [('Chương I. Đa thức nhiều biến', ['r1', 'r2']),
          ('Chương II. Hằng đẳng thức đáng nhớ', ['r3', 'r4']),
          ('Chương III. Tứ giác', ['r5', 'r6'])]
NOIDUNG = {'r1': 'Đơn thức, đa thức (Bài 1, 2)', 'r2': 'Cộng, trừ, nhân, chia đa thức (Bài 3 – 5)',
           'r3': 'Bảy hằng đẳng thức (Bài 6 – 8)', 'r4': 'Phân tích đa thức thành nhân tử (Bài 9)',
           'r5': 'Tứ giác, hình thang cân (Bài 10, 11)', 'r6': 'Hình bình hành, chữ nhật, thoi, vuông (Bài 12 – 14)'}
# yêu cầu cần đạt theo (nội dung, mức): câu chữ dựa trên Chương trình môn Toán 2018, tách theo mức do người soạn
YCCD = {('r1', 0): 'Nhận biết được đơn thức, đa thức nhiều biến; hệ số và bậc.',
        ('r2', 1): 'Thực hiện được phép cộng, trừ đa thức, nhân đơn thức với đa thức trong trường hợp đơn giản.',
        ('r2', 2): 'Vận dụng được phép nhân đa thức để rút gọn biểu thức, biểu thị một diện tích trong thực tiễn.',
        ('r3', 0): 'Nhận biết được các hằng đẳng thức đáng nhớ.',
        ('r3', 2): 'Vận dụng được hằng đẳng thức để tìm giá trị nhỏ nhất của biểu thức.',
        ('r4', 1): 'Phân tích được đa thức thành nhân tử bằng cách đặt nhân tử chung, dùng trực tiếp hằng đẳng thức.',
        ('r5', 0): 'Nhận biết được định lí tổng các góc của tứ giác lồi, tính chất đường chéo của hình thang cân.',
        ('r5', 1): 'Tính được số đo góc nhờ định lí tổng các góc của tứ giác lồi.',
        ('r6', 0): 'Nhận biết được dấu hiệu của hình bình hành, hình thoi, hình vuông.',
        ('r6', 1): 'Giải thích được tính chất hai đường chéo của hình chữ nhật.',
        ('r6', 2): 'Vận dụng được tính chất, dấu hiệu nhận biết để chứng minh.'}
NANGLUC = {0: 'TD', 1: 'TD', 2: 'GQVĐ'}
# (nhãn câu, dạng, nội dung, mức, điểm[, năng lực])
CAU = ([(str(n), 'nlc', r, l, 0.25) for n, r, l in
        [(1, 'r1', 0), (2, 'r1', 0), (3, 'r1', 0), (4, 'r2', 1), (5, 'r3', 0), (6, 'r3', 0), (7, 'r3', 0), (8, 'r4', 1),
         (9, 'r5', 0), (10, 'r5', 0), (11, 'r6', 0), (12, 'r6', 0)]]
       + [('13a', 'ds', 'r1', 0, .25), ('13b', 'ds', 'r1', 0, .25), ('13c', 'ds', 'r2', 1, .25), ('13d', 'ds', 'r2', 1, .25),
          ('14a', 'ds', 'r6', 0, .25), ('14b', 'ds', 'r6', 0, .25), ('14c', 'ds', 'r6', 1, .25), ('14d', 'ds', 'r6', 1, .25)]
       + [('15', 'tln', 'r3', 0, .5), ('16', 'tln', 'r5', 1, .5), ('17', 'tln', 'r3', 2, .5), ('18', 'tln', 'r2', 2, .5)]
       + [('19', 'tl', 'r4', 1, 1.0), ('20', 'tl', 'r2', 2, 1.0, 'MH'), ('21', 'tl', 'r6', 2, 1.0)])

tong = lambda **k: sum(c[4] for c in CAU if all(c[{'dang': 1, 'nd': 2, 'muc': 3}[a]] == v for a, v in k.items()))
so = lambda **k: sum(1 for c in CAU if all(c[{'dang': 1, 'nd': 2, 'muc': 3}[a]] == v for a, v in k.items()))
vn = lambda x: f'{round(x, 2):g}'.replace('.', ',')

def kiem_tra():
    assert tong() == 10, tong()
    assert [tong(dang=k) for k, _ in DANGCAU] == [3, 2, 2, 3]
    assert [tong(muc=i) for i in range(3)] == [4, 3, 3]
    assert len({re.sub(r'\D', '', c[0]) for c in CAU}) == 21
    assert {(c[2], c[3]) for c in CAU} == set(YCCD)          # mỗi ô có câu đều có yêu cầu cần đạt và ngược lại
    assert len(set(c[0] for c in CAU)) == len(CAU)
    # số câu, điểm nhắc trong lời văn phải khớp bảng
    assert [so(dang='nlc', muc=i) for i in range(3)] == [10, 2, 0] and [so(dang='ds', muc=i) for i in range(3)] == [4, 4, 0]

def _nhan(cs, ngat=''):
    """['1','2','3'] -> 'C1, 2, 3'; ['13a','13b'] -> 'C13a, b' (các ý trong một ô luôn cùng câu). ngat: chèn giữa số câu và ý."""
    if cs[0][-1].isalpha():
        assert len({c[:-1] for c in cs}) == 1, cs
        return f'C{cs[0][:-1]}{ngat}' + ', '.join(c[-1] for c in cs)
    return 'C' + ', '.join(cs)

def bang_ma_tran():
    h = ('<div class="tblwrap mt" tabindex="0" role="region" aria-label="Ma trận đề, vuốt ngang để xem hết"><table>\n<thead>'
         '<tr><th rowspan="3" scope="col">Nội dung</th><th colspan="9" scope="colgroup">Trắc nghiệm khách quan</th><th colspan="3" rowspan="2" scope="colgroup">Tự luận</th><th colspan="3" rowspan="2" scope="colgroup">Tổng</th><th rowspan="3" scope="col">Tỉ lệ % điểm</th></tr>'
         '<tr>' + ''.join(f'<th colspan="3" scope="colgroup">{t}</th>' for _, t in DANGCAU[:3]) + '</tr>'
         '<tr>' + ''.join('<th scope="col" class="g">Biết</th><th scope="col">Hiểu</th><th scope="col">VD</th>' for _ in range(5)) + '</tr></thead>\n<tbody>\n')
    for ten, rs in CHUONG:
        h += f'<tr class="ch"><th colspan="16" scope="rowgroup"><span>{ten}</span></th><td>{vn(sum(tong(nd=r) for r in rs) * 10)}</td></tr>\n'
        for r in rs:
            h += f'<tr><th scope="row">{NOIDUNG[r]}</th>'
            for k, _ in DANGCAU:
                for l in range(3):
                    cs = [c[0] for c in CAU if c[1:4] == (k, r, l)]
                    g = ' class="g"' if l == 0 else ''
                    h += f'<td{g}><b>{len(cs)}</b><small>{_nhan(cs, '<br>')}</small></td>' if cs else f'<td{g}></td>'
            h += ''.join(f'<td{" class=g" if l == 0 else ""}>{so(nd=r, muc=l) or ""}</td>' for l in range(3))
            h += f'<td>{vn(tong(nd=r) * 10)}</td></tr>\n'
    h += '</tbody>\n<tfoot><tr><th scope="row">Tổng số câu (ý)</th>'
    h += ''.join(f'<td{" class=g" if l == 0 else ""}>{so(dang=k, muc=l) or ""}</td>' for k, _ in DANGCAU for l in range(3))
    h += ''.join(f'<td{" class=g" if l == 0 else ""}>{so(muc=l)}</td>' for l in range(3)) + '<td></td></tr>'
    for ten, he in (('Tổng số điểm', 1), ('Tỉ lệ %', 10)):
        h += f'<tr><th scope="row">{ten}</th>' + ''.join(f'<td colspan="3" class="g">{vn(tong(dang=k) * he)}</td>' for k, _ in DANGCAU)
        h += ''.join(f'<td{" class=g" if l == 0 else ""}>{vn(tong(muc=l) * he)}</td>' for l in range(3)) + f'<td>{vn(tong() * he)}</td></tr>'
    return h + '</tfoot></table></div>'

def bang_dac_ta():
    h = ('<div class="tblwrap dt" tabindex="0" role="region" aria-label="Bản đặc tả, vuốt ngang để xem hết"><table>\n<thead><tr><th scope="col">Yêu cầu cần đạt theo mức</th>'
         + ''.join(f'<th scope="col">{t}</th>' for _, t in DANGCAU) + '</tr></thead>\n<tbody>\n')
    for ten, rs in CHUONG:
        h += f'<tr class="ch"><th colspan="5" scope="rowgroup"><span>{ten}</span></th></tr>\n'
        for r in rs:
            h += f'<tr class="nd"><th colspan="5" scope="rowgroup"><span>{NOIDUNG[r]}</span></th></tr>\n'
            for l in range(3):
                if (r, l) not in YCCD: continue
                h += f'<tr><th scope="row"><b>{MUC[l]}.</b> {YCCD[r, l]}</th>'
                for k, _ in DANGCAU:
                    cs = [c for c in CAU if c[1:4] == (k, r, l)]
                    nl = ', '.join(dict.fromkeys(c[5] if len(c) > 5 else NANGLUC[l] for c in cs))
                    h += f'<td><b>{len(cs)}</b><small>{_nhan([c[0] for c in cs])}<br>{nl}</small></td>' if cs else '<td></td>'
                h += '</tr>\n'
    for ten, f in (('Tổng số câu (ý)', lambda k: so(dang=k)), ('Tổng số điểm', lambda k: vn(tong(dang=k))), ('Tỉ lệ %', lambda k: vn(tong(dang=k) * 10))):
        h += ('</tbody>\n<tfoot>' if ten.startswith('Tổng số câu') else '') + f'<tr><th scope="row">{ten}</th>' + ''.join(f'<td>{f(k)}</td>' for k, _ in DANGCAU) + '</tr>'
    return h + '</tfoot></table></div>'

def t(s):
    """In nghiêng chữ cái biến, tên điểm trong đoạn đánh dấu [[...]]: [[3x²y]] -> 3<i>x</i>²<i>y</i>."""
    return re.sub(r'\[\[(.*?)\]\]', lambda m: '<span class="nw">' + re.sub(r'([A-Za-z]+)', r'<i>\1</i>', m.group(1)) + '</span>', s)

NLC = [  # (đề, 4 phương án, đáp án)
    ('Biểu thức nào dưới đây là đơn thức?', ['[[2x + y]]', '[[−3x²y]]', '[[x − 1]]', '[[x² + y²]]'], 'B'),
    ('Bậc của đơn thức [[−4x²y³]] là', ['2', '3', '5', '6'], 'C'),
    ('Bậc của đa thức [[x³y + 2xy − 7]] là', ['1', '2', '3', '4'], 'D'),
    ('Tích [[2x(3x − y)]] bằng', ['[[6x² − 2xy]]', '[[6x² − y]]', '[[5x² − 2xy]]', '[[6x − 2xy]]'], 'A'),
    ('Biểu thức [[x² − y²]] bằng', ['[[(x − y)²]]', '[[(x − y)(x + y)]]', '[[(x + y)²]]', '[[x² − 2xy + y²]]'], 'B'),
    ('Khai triển [[(a + b)³]] ta được', ['[[a³ + b³]]', '[[a³ + a²b + ab² + b³]]', '[[a³ + 3a²b + 3ab² + b³]]', '[[a³ + 3ab + b³]]'], 'C'),
    ('Biểu thức [[x³ + 8]] bằng', ['[[(x + 2)(x² − 2x + 4)]]', '[[(x + 2)(x² + 2x + 4)]]', '[[(x + 2)³]]', '[[(x − 2)(x² + 2x + 4)]]'], 'A'),
    ('Phân tích đa thức [[3x² − 6x]] thành nhân tử, ta được', ['[[3x(x − 6)]]', '[[3(x² − 6x)]]', '[[x(3x − 2)]]', '[[3x(x − 2)]]'], 'D'),
    ('Tổng số đo các góc của một tứ giác lồi bằng', ['180°', '270°', '360°', '540°'], 'C'),
    ('Hình thang cân luôn có', ['hai đường chéo vuông góc', 'hai đường chéo bằng nhau', 'hai cạnh bên song song', 'bốn góc bằng nhau'], 'B'),
    ('Tứ giác có hai đường chéo cắt nhau tại trung điểm của mỗi đường là', ['hình bình hành', 'hình thang cân', 'hình thoi', 'hình chữ nhật'], 'A'),
    ('Hình chữ nhật có thêm điều kiện nào dưới đây thì là hình vuông?', ['Hai đường chéo bằng nhau', 'Hai cạnh đối bằng nhau', 'Có một góc vuông', 'Hai cạnh kề bằng nhau'], 'D')]
DS = [('Cho hai đa thức [[P = 3x²y − 2xy + 5]] và [[Q = x²y + 2xy − 1]].',
       [('Đa thức [[P]] có bậc bằng 3.', True, ''), ('Trong đa thức [[P]], hạng tử [[−2xy]] có hệ số bằng 2.', False, 'hệ số là −2'),
        ('[[P + Q = 4x²y + 4]].', True, ''), ('[[P − Q = 2x²y + 4]].', False, '[[P − Q = 2x²y − 4xy + 6]]')]),
      ('Cho tam giác [[ABC]] vuông tại [[A]] có [[AB]] = 6 cm, [[AC]] = 8 cm, [[BC]] = 10 cm. Gọi [[M]] là trung điểm của [[BC]]. Trên tia đối của tia [[MA]] lấy điểm [[D]] sao cho [[MD = MA]].',
       [('Tứ giác [[ABDC]] là hình bình hành.', True, ''), ('Tứ giác [[ABDC]] là hình thoi.', False, '[[AB ≠ AC]]'),
        ('[[AD = BC]].', True, ''), ('[[AM]] = 10 cm.', False, '[[AM = AD : 2 = BC : 2]] = 5 cm')])]
TLN = [('Biết [[x² + 10x + 25 = (x + a)²]] với mọi [[x]]. Tìm số [[a]].', '5', '[[x² + 2 · x · 5 + 5² = (x + 5)²]]'),
       ('Tứ giác lồi [[ABCD]] có góc [[A]] bằng 75°, góc [[B]] bằng 110°, góc [[C]] bằng 95°. Số đo góc [[D]] bằng bao nhiêu độ?', '80', '360 − (75 + 110 + 95) = 80'),
       ('Tìm giá trị nhỏ nhất của biểu thức [[x² − 8x + 21]].', '5', '[[x² − 8x + 21 = (x − 4)² + 5 ≥ 5]], dấu bằng khi [[x]] = 4'),
       ('Biểu thức [[(x + 3)(2x − 1) − 2x(x + 1) − 3x]] có giá trị không đổi với mọi [[x]]. Tìm giá trị đó.', '−3', '[[2x² + 5x − 3 − 2x² − 2x − 3x]] = −3')]

def _cot(o):
    """Xếp phương án 4 cột nếu rất ngắn, 2 cột nếu vừa, 1 cột trên điện thoại nếu dài."""
    n = max(len(x.replace('[[', '').replace(']]', '')) for x in o)
    return ' p4' if n <= 5 else '' if n <= 13 else ' p1'

def _de():
    h = '<h4>Phần I. Nhiều lựa chọn (3 điểm, mỗi câu 0,25 điểm)</h4>\n'
    for i, (q, o, _) in enumerate(NLC, 1):
        h += f'<p><b>Câu {i}.</b> {t(q)}</p><p class="pa{_cot(o)}">' + ' '.join(f'<span><b>{"ABCD"[j]}.</b> {t(x)}</span>' for j, x in enumerate(o)) + '</p>\n'
    h += '<h4>Phần II. Đúng – Sai (2 điểm, mỗi ý 0,25 điểm)</h4>\n'
    for i, (q, ys) in enumerate(DS, 13):
        h += f'<p><b>Câu {i}.</b> {t(q)}</p><ul class="y">' + ''.join(f'<li>{"abcd"[j]}) {t(y[0])}</li>' for j, y in enumerate(ys)) + '</ul>\n'
    h += '<h4>Phần III. Trả lời ngắn (2 điểm, mỗi câu 0,5 điểm)</h4>\n'
    for i, (q, _, _) in enumerate(TLN, 15):
        h += f'<p><b>Câu {i}.</b> {t(q)}</p>\n'
    h += t('''<h4>Phần IV. Tự luận (3 điểm)</h4>
<p><b>Câu 19 (1 điểm).</b> Phân tích các đa thức sau thành nhân tử:</p><ul class="y"><li>a) [[5x²y − 10xy²]];</li><li>b) [[4x² − 25]].</li></ul>
<p><b>Câu 20 (1 điểm).</b> Một tấm bìa hình chữ nhật dài 40 cm, rộng 30 cm. Người ta cắt ở bốn góc bốn hình vuông cạnh [[x]] cm (0 &lt; [[x]] &lt; 15) rồi gấp thành chiếc hộp không nắp.</p><ul class="y"><li>a) Viết đa thức thu gọn biểu thị diện tích đáy hộp theo [[x]].</li><li>b) Tính diện tích đáy hộp khi [[x]] = 5.</li></ul>
<p><b>Câu 21 (1 điểm).</b> Cho hình bình hành [[ABCD]] có [[AB = 2AD]]. Gọi [[E]], [[F]] lần lượt là trung điểm của [[AB]] và [[CD]].</p><ul class="y"><li>a) Chứng minh tứ giác [[AEFD]] là hình thoi.</li><li>b) Gọi [[M]] là giao điểm của [[AF]] và [[DE]], [[N]] là giao điểm của [[BF]] và [[CE]]. Chứng minh tứ giác [[EMFN]] là hình chữ nhật.</li></ul>''')
    return h

HINH = '''<svg class="hinh" viewBox="0 0 330 150" role="img" aria-label="Hình bình hành ABCD, E là trung điểm AB, F là trung điểm CD, AF cắt DE tại M, BF cắt CE tại N"><g fill="none" stroke="currentColor" stroke-width="1.6"><path d="M75 24H275L225 118H25Z"/><path d="M175 24L125 118"/><path d="M75 24L125 118M175 24L25 118M275 24L125 118M175 24L225 118" stroke-width="1.2"/></g><g fill="currentColor" font-size="15" font-style="italic" text-anchor="middle"><text x="70" y="17">A</text><text x="175" y="17">E</text><text x="280" y="17">B</text><text x="18" y="134">D</text><text x="125" y="136">F</text><text x="230" y="134">C</text><text x="83" y="72">M</text><text x="218" y="85">N</text></g></svg>'''

def _dap_an():
    h = ('<p><b>Phần I.</b> ' + ', '.join(f'{i}{x[2]}' for i, x in enumerate(NLC, 1)) + '.</p>\n')
    for i, (_, ys) in enumerate(DS, 13):
        h += f'<p><b>Câu {i}.</b> ' + '; '.join(f'{"abcd"[j]}) {"Đúng" if d else "Sai"}' + (f' ({t(g)})' if g else '') for j, (_, d, g) in enumerate(ys)) + '.</p>\n'
    for i, (_, d, g) in enumerate(TLN, 15):
        h += f'<p><b>Câu {i}.</b> Đáp số <b>{d}</b>. {t(g)}.</p>\n'
    return h + t(f'''<p><b>Câu 19.</b> a) [[5x²y − 10xy² = 5xy(x − 2y)]] (0,5 điểm).<br>b) [[4x² − 25 = (2x)² − 5² = (2x − 5)(2x + 5)]] (0,5 điểm).</p>
<p><b>Câu 20.</b> a) Đáy hộp dài [[40 − 2x]] (cm), rộng [[30 − 2x]] (cm). Diện tích đáy là [[(40 − 2x)(30 − 2x) = 4x² − 140x + 1200]] (cm²) (0,75 điểm).<br>b) Khi [[x]] = 5: 4 · 25 − 140 · 5 + 1200 = 600 (cm²). Thử lại: 30 · 20 = 600 (0,25 điểm).</p>
{HINH}
<p><b>Câu 21.</b> a) [[ABCD]] là hình bình hành nên [[AB ∥ CD]] và [[AB = CD]], suy ra [[AE ∥ DF]] và [[AE = DF]]. Do đó [[AEFD]] là hình bình hành. Mặt khác [[AE = AB : 2 = AD]] nên [[AEFD]] là hình thoi (0,5 điểm).</p>
<p>b) Ta có [[EB ∥ DF]] và [[EB = DF]] nên [[EBFD]] là hình bình hành, suy ra [[DE ∥ BF]]. Tương tự, [[AECF]] là hình bình hành nên [[AF ∥ CE]]. Vậy [[EM ∥ FN]] và [[MF ∥ EN]], tức là [[EMFN]] là hình bình hành (0,25 điểm). Hai đường chéo của hình thoi [[AEFD]] vuông góc nên góc [[EMF]] bằng 90°. Hình bình hành có một góc vuông là hình chữ nhật (0,25 điểm).</p>''')

CSS = '''
.mt table,.dt table{font-size:.84rem}
.mt th,.mt td,.dt th,.dt td{text-align:center;vertical-align:middle;white-space:normal;padding:6px 5px}
.mt td small,.dt td small{display:block;color:var(--muted);font-size:.76rem;line-height:1.3}
.mt table{min-width:45rem;table-layout:fixed}
.mt td,.mt thead th{padding:6px 2px}
.mt thead tr:first-child th:last-child{width:3.2rem}
.mt .g{border-left:1px solid var(--line)}
.mt thead th[colspan]{border-left:1px solid var(--line)}
.mt tbody th,.mt tfoot th,.mt thead tr:first-child th:first-child{position:sticky;left:0;background:var(--paper);text-align:left;font-weight:500;width:9.6rem;padding-left:6px;z-index:1}
.mt thead tr:first-child th:first-child{background:var(--bg)}
.mt tr.ch th,.mt tr.ch td,.dt tr.ch th{background:var(--accent-soft);font-weight:700;text-align:left}
.mt tr.ch th span,.dt tr.ch th span,.dt tr.nd th span{position:sticky;left:5px}
.mt tr.ch td{text-align:center}
.mt tfoot td,.mt tfoot th,.dt tfoot td,.dt tfoot th{font-weight:700;border-top:1px solid var(--line)}
.dt table{min-width:34rem}
.dt tbody th,.dt tfoot th,.dt thead th:first-child{text-align:left}
.dt tbody th{font-weight:400}
.dt tr.nd th{font-weight:600}
.dt td{width:5.4rem}
.sosanh th,.sosanh td{white-space:normal;text-align:left;vertical-align:top}
.sosanh table{min-width:30rem}
.sosanh td:first-child{white-space:nowrap;font-weight:600}
ul.plain + p{margin-top:12px}
.facts + ul.plain{margin-top:16px}
.vuot{display:none;color:var(--muted);font-size:.88rem;margin:0 0 4px}
@media (max-width:820px){.vuot{display:block}}
.de h4{margin:16px 0 8px;font-size:1rem}
.de p{margin:0 0 6px}
.de .pa{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:2px 14px;margin:0 0 10px;max-width:none}
.de .pa.p4{grid-template-columns:repeat(4,minmax(0,1fr))}
@media (max-width:560px){.de .pa.p1{grid-template-columns:minmax(0,1fr)}}
.de ul.y{list-style:none;margin:0 0 10px;padding-left:1rem;display:grid;gap:3px}
.xem{border:1px solid var(--line);border-radius:10px;background:var(--bg);padding:12px 16px;margin:12px 0}
.xem>summary{cursor:pointer;font-weight:700;color:var(--accent)}
.xem>summary:focus-visible{outline:2px solid var(--accent);outline-offset:2px;border-radius:3px}
.hinh{display:block;width:100%;max-width:21rem;height:auto;margin:6px 0 8px}
.src7991{display:grid;gap:8px;margin:0;padding-left:1.3em}
@media print{.xem{border:0;padding:0}.mt table{min-width:0;font-size:.6rem}}
'''

def body():
    kiem_tra()
    v = lambda **k: vn(tong(**k))
    dc = [vn(sum(tong(nd=r) for r in rs)) for _, rs in CHUONG]
    o = lambda k, l: f'<td>{v(dang=k, muc=l)} đ</td>' if so(dang=k, muc=l) else '<td></td>'
    hang = ''.join(f'          <tr><td>{ten}</td>{"".join(o(k, l) for l in range(3))}</tr>\n' for k, ten in DANGCAU)
    chuyen = 0.25 + 1.0    # câu 8 và câu 19 nếu tổ chuyên môn xếp sang Vận dụng
    h2, v2 = vn((tong(muc=1) - chuyen) * 10), vn((tong(muc=2) + chuyen) * 10)
    return f'''
    <section id="tom-tat">
      <h2>Tóm tắt</h2>
      <div class="facts f4">
        <div class="fact"><b>3 mức</b><span>Biết, Hiểu, Vận dụng</span></div>
        <div class="fact"><b>4 – 3 – 3</b><span>điểm theo ba mức</span></div>
        <div class="fact"><b>4 dạng câu</b><span>3 dạng trắc nghiệm và tự luận</span></div>
        <div class="fact"><b>3 – 2 – 2 – 3</b><span>điểm theo bốn dạng</span></div>
      </div>
      <ul class="plain">
        <li>Công văn 7991/BGDĐT-GDTrH do Bộ GDĐT ban hành ngày 17/12/2024, kèm mẫu ma trận và mẫu bản đặc tả.</li>
        <li>Ghi chú của mẫu dùng chữ “khoảng” khi nói về điểm từng dạng câu, và để trống số câu. Tổ chuyên môn tự quyết định số câu và điểm mỗi câu.</li>
        <li>Lớp 9, lớp 12 làm đề cuối kì chung của Sở thì theo ma trận Sở công bố, không theo ma trận của trường.</li>
      </ul>
    </section>

    <section id="quy-dinh">
      <h2>Công văn 7991 quy định gì</h2>
      <h3 class="sec-h3">Trường nào phải làm</h3>
      <p>Việc đề phải có ma trận và bản đặc tả nằm ở Thông tư 22/2021, áp dụng cho cả THCS và THPT. Công văn 7991 đưa ra mẫu để làm việc đó.</p>
      <p>Có một chi tiết hay bị bỏ qua. Tiêu đề công văn ghi “cấp THCS, THPT”, nhưng đoạn giao việc xây dựng ma trận, bản đặc tả chỉ nêu các cơ sở giáo dục <b>cấp THPT</b>, thực hiện từ học kì 2 năm học 2024 – 2025. Với THCS, căn cứ trực tiếp là hướng dẫn của Sở hoặc Phòng. Tháng 12/2026, Sở GDĐT TP.HCM và Sở GDĐT An Giang đều hướng dẫn cấp trung học tham khảo mẫu này. Thầy cô dạy THCS nên xem văn bản của địa phương mình trước.</p>
      <h3 class="sec-h3">Đổi gì so với trước</h3>
      <div class="tblwrap sosanh"><table>
        <thead><tr><th scope="col"></th><th scope="col">Công văn 8773 (30/12/2010)</th><th scope="col">Công văn 7991 (17/12/2024)</th></tr></thead>
        <tbody>
          <tr><td>Mức độ</td><td>Nhận biết, thông hiểu, vận dụng cấp độ thấp, vận dụng cấp độ cao</td><td>Biết, Hiểu, Vận dụng. Không còn cột vận dụng cao</td></tr>
          <tr><td>Dạng câu</td><td>Trắc nghiệm khách quan, tự luận</td><td>Tách trắc nghiệm thành ba dạng: nhiều lựa chọn, Đúng – Sai, trả lời ngắn; cộng với tự luận</td></tr>
          <tr><td>Tỉ lệ điểm</td><td>Người ra đề tự phân bổ theo chủ đề</td><td>Mẫu ghi sẵn <span class="nw">40 – 30 – 30</span> theo mức và khoảng <span class="nw">30 – 20 – 20 – 30</span> theo dạng câu</td></tr>
        </tbody>
      </table></div>
      <h3 class="sec-h3">Đến tháng 12/2026 còn dùng không</h3>
      <p>Còn. Thông tư 89/2026 (hiệu lực từ 01/12/2026) bổ sung đề kiểm tra chung và kiểm tra trên máy tính, không có quy định mới về ma trận, bản đặc tả. Tra cứu đến ngày 22/12/2026, người viết chưa tìm thấy văn bản nào của Bộ thay thế hoặc bãi bỏ Công văn 7991.</p>
      <p>Riêng đề cuối kì chung của lớp 9 và lớp 12, Công văn 8677 (02/12/2026) yêu cầu ma trận thống nhất toàn tỉnh và được công bố trước. Mốc công bố chậm nhất là 4 tuần trước kì kiểm tra; học kì I năm học 2026 – 2027 là 2 tuần.</p>
    </section>

    <section id="khac-nhau">
      <h2>Ma trận khác bản đặc tả thế nào</h2>
      <p>Ma trận trả lời câu hỏi “đề có bao nhiêu câu, ở đâu, mức nào”. Bản đặc tả trả lời “mỗi câu đo điều gì”.</p>
      <div class="tblwrap sosanh"><table>
        <thead><tr><th scope="col"></th><th scope="col">Ma trận</th><th scope="col">Bản đặc tả</th></tr></thead>
        <tbody>
          <tr><td>Hàng</td><td>Chủ đề, nội dung kiến thức</td><td>Như ma trận, tách thêm theo từng mức</td></tr>
          <tr><td>Cột riêng</td><td>Tổng số câu theo mức, tỉ lệ % điểm</td><td>Yêu cầu cần đạt</td></tr>
          <tr><td>Trong ô</td><td>Số câu hoặc số thứ tự câu</td><td>Số câu, có thể ghi tắt tên năng lực</td></tr>
          <tr><td>Dùng để</td><td>Cân điểm giữa các chương và các mức</td><td>Viết câu hỏi, đổi câu tương đương, phản biện đề</td></tr>
        </tbody>
      </table></div>
      <p>Cách kiểm tra nhanh: đưa bản đặc tả cho một đồng nghiệp chưa xem đề. Nếu người đó viết được câu hỏi thay thế cùng nội dung, cùng mức thì bản đặc tả đủ rõ.</p>
    </section>

    <section id="ti-le">
      <h2>Tỉ lệ mức độ và dạng câu hỏi</h2>
      <h3 class="sec-h3">Phần có trong mẫu của Bộ</h3>
      <div class="tblwrap"><table class="ctab">
        <thead><tr><th scope="col">Dạng câu</th><th scope="col">Điểm</th><th scope="col">Tỉ lệ</th></tr></thead>
        <tbody>
          <tr><td>Nhiều lựa chọn</td><td>3</td><td>khoảng 30%</td></tr>
          <tr><td>Đúng – Sai<small>mỗi câu 4 ý</small></td><td>2</td><td>khoảng 20%</td></tr>
          <tr><td>Trả lời ngắn</td><td>2</td><td>khoảng 20%</td></tr>
          <tr><td>Tự luận</td><td>3</td><td>khoảng 30%</td></tr>
        </tbody>
      </table></div>
      <p>Theo mức độ, mẫu ghi Biết 4 điểm, Hiểu 3 điểm, Vận dụng 3 điểm. Môn không dùng dạng trả lời ngắn thì chuyển hết điểm của dạng này sang Đúng – Sai, tức là 4 điểm.</p>
      <h3 class="sec-h3">Phần nhà trường tự quyết</h3>
      <ul class="plain">
        <li><b>Số câu và điểm mỗi câu.</b> Cách chia 12 + 2 + 4 + 3 trong ví dụ bên dưới là lựa chọn của người soạn.</li>
        <li><b>Cách chấm câu Đúng – Sai.</b> Công văn không nêu. Đề thi tốt nghiệp THPT chấm theo bậc: đúng 1, 2, 3, 4 ý được 0,1; 0,25; 0,5; 1 điểm (Quyết định 764/QĐ-BGDĐT). Ví dụ bên dưới chấm đều 0,25 điểm mỗi ý cho dễ rải mức độ. Dùng cách nào thì ghi rõ trong hướng dẫn chấm và báo trước cho học sinh.</li>
        <li><b>Câu khó.</b> Mẫu không có cột vận dụng cao. Theo người viết, đề vẫn có thể có một câu khó để phân loại, miễn là tính vào cột Vận dụng.</li>
      </ul>
      <p>Thời gian làm bài theo Thông tư 22/2021: môn có trên 70 tiết mỗi năm, trong đó có Toán, làm từ 60 đến 90 phút.</p>
    </section>

    <section id="vi-du">
      <h2>Ví dụ: đề giữa học kì I Toán 8</h2>
      <p>Phạm vi là Chương I, II, III (Bài 1 – 14) sách Kết nối tri thức, 90 phút, thang điểm 10. Trường dạy chậm hơn thì bỏ bớt bài cuối và chia lại điểm.</p>
      <h3 class="sec-h3">Bước 1. Chia điểm cho từng chương</h3>
      <p>Ba chương có 5, 4 và 5 bài, thời lượng gần nhau nên điểm cũng gần nhau: Chương I {dc[0]} điểm, Chương II {dc[1]} điểm, Chương III {dc[2]} điểm.</p>
      <h3 class="sec-h3">Bước 2. Chọn số câu mỗi dạng</h3>
      <p>12 câu nhiều lựa chọn × 0,25 = 3 điểm. 2 câu Đúng – Sai, mỗi câu 4 ý × 0,25 = 2 điểm. 4 câu trả lời ngắn × 0,5 = 2 điểm. 3 câu tự luận × 1 = 3 điểm.</p>
      <h3 class="sec-h3">Bước 3. Rải mức độ vào từng dạng</h3>
      <div class="tblwrap"><table class="ctab">
        <thead><tr><th scope="col">Dạng câu</th><th scope="col">Biết</th><th scope="col">Hiểu</th><th scope="col">Vận dụng</th></tr></thead>
        <tbody>
{hang}          <tr class="tong"><td>Cộng</td>{''.join(f'<td>{v(muc=l)} đ</td>' for l in range(3))}</tr>
        </tbody>
      </table></div>
      <p>Câu nhiều lựa chọn gánh phần lớn mức Biết. Tự luận dành cho Hiểu và Vận dụng, vì ở đó mới cần chấm cách trình bày.</p>
      <h3 class="sec-h3">Bước 4. Lập ma trận</h3>
      <p>Số đậm là số câu, riêng Đúng – Sai đếm theo ý. Dòng nhỏ là số thứ tự câu trong đề. VD là Vận dụng.</p>
      <p class="vuot">Vuốt ngang để xem hết bảng.</p>
      {bang_ma_tran()}
      <p class="note">Mẫu của Bộ có cột TT và cột Chủ đề/Chương riêng. Ở đây tên chương viết thành một dòng để bảng gọn hơn trên điện thoại.</p>
      <h3 class="sec-h3">Bước 5. Viết bản đặc tả</h3>
      <p>Mỗi ô có câu trong ma trận cần một yêu cầu cần đạt. Câu chữ dựa trên Chương trình môn Toán 2018; việc tách theo mức là của người soạn.</p>
      <p class="vuot">Vuốt ngang để xem hết bảng.</p>
      {bang_dac_ta()}
      <p class="note">TD: tư duy và lập luận toán học. GQVĐ: giải quyết vấn đề toán học. MH: mô hình hoá toán học. Mẫu của Bộ chia mỗi dạng câu thành ba cột mức độ; ở đây mỗi dòng đã là một mức nên chỉ cần một cột cho mỗi dạng.</p>
      <h3 class="sec-h3">Đề và đáp án</h3>
      <details class="xem"><summary>Xem đề 21 câu</summary><div class="de">
{_de()}</div></details>
      <details class="xem"><summary>Xem đáp án và thang điểm</summary><div class="de">
{_dap_an()}</div></details>
      <h3 class="sec-h3">Chỗ dễ tranh luận: xếp mức độ</h3>
      <p>Câu 8 và câu 19 ở trên được xếp mức Hiểu, vì chỉ đặt nhân tử chung hoặc dùng thẳng một hằng đẳng thức. Chương trình lại dùng động từ “vận dụng” cho yêu cầu này. Nếu tổ chuyên môn xếp hai câu đó vào Vận dụng, tỉ lệ thành {vn(tong(muc=0) * 10)} – {h2} – {v2}, lệch xa mức 40 – 30 – 30. Tổ nên thống nhất cách xếp mức trước khi viết câu.</p>
    </section>

    <section id="tao-nhanh">
      <h2>Tạo nhanh ma trận trên Xưởng đề Toán</h2>
      <ol class="steps">
        <li><p>Mở <a href="./">trang tạo đề</a>, chọn <i>Đề kiểm tra</i>, lớp và kì kiểm tra.</p></li>
        <li><p>Giữ cấu trúc <i>Trắc nghiệm 7 đ + tự luận 3 đ</i> và độ khó <i>Chuẩn</i>.</p></li>
        <li><p>Bấm thẻ <i>Ma trận</i> phía trên đề. Ma trận và bản đặc tả lập từ chính đề đang xem, theo từng bài trong sách Kết nối tri thức.</p></li>
        <li><p>Chưa ưng thì bấm <i>Đổi đề khác</i>. Xong thì in hoặc tải Word cả ba phần: đề thi, đáp án, ma trận.</p></li>
      </ol>
      <p style="margin-top:14px">Kết quả thử ngày 22/12/2026 trên 30 mã đề cho mỗi kì của lớp 6 – 12 với cấu trúc và độ khó này: điểm theo dạng câu luôn là <span class="nw">3 – 2 – 2 – 3</span>. Điểm theo mức độ là <span class="nw">4 – 3 – 3</span>, trừ đề cuối kì II lớp 12 là <span class="nw">3 – 4 – 3</span>.</p>
      <p>Trước khi nộp tổ chuyên môn, thầy cô nên kiểm lại ba chỗ:</p>
      <ul class="plain">
        <li><b>Mức độ câu Đúng – Sai.</b> Công cụ xếp cả bốn ý vào cùng một mức. Muốn hai ý Biết, hai ý Hiểu như ví dụ trên thì sửa trong bản Word.</li>
        <li><b>Phạm vi.</b> Phạm vi mỗi kì được đặt sẵn. Đề giữa kì I lớp 8 của công cụ gồm cả Chương IV, rộng hơn ví dụ trong bài.</li>
        <li><b>Tên chương, tên bài.</b> Đối chiếu với kế hoạch dạy học của trường, nhất là khi trường dùng bộ sách khác.</li>
      </ul>
      <p><a class="btnlink" href="./">Tạo đề và ma trận</a><a class="btnlink alt" href="de-on-hk1.html">Đề ôn học kì I</a><a class="btnlink alt" href="ban-phieu.html">Phiếu ôn có lời giải</a></p>
    </section>

    <section id="hoi-dap">
      <h2>Câu hỏi thường gặp</h2>
      <div class="faq">
        <details><summary>Đề có bắt buộc 7 điểm trắc nghiệm, 3 điểm tự luận không?</summary><p>Mẫu ghi 7 – 3 và dùng chữ “khoảng”. Sở hoặc Phòng có hướng dẫn khác thì theo hướng dẫn đó.</p></details>
        <details><summary>Trường THCS có phải dùng bốn dạng câu không?</summary><p>Xem hướng dẫn của Sở hoặc Phòng. Đoạn giao việc trong Công văn 7991 nêu cấp THPT, còn nhiều địa phương hướng dẫn cả THCS tham khảo mẫu này.</p></details>
        <details><summary>Trong ma trận, câu Đúng – Sai đếm theo câu hay theo ý?</summary><p>Mẫu cho ghi số câu hoặc số thứ tự câu, không nói cách đếm ý. Đếm theo ý tiện hơn khi bốn ý ở các mức khác nhau. Nên ghi chú cách đếm ngay dưới bảng.</p></details>
        <details><summary>Có cần công bố bản đặc tả cho học sinh không?</summary><p>Công văn 7991 không nhắc tới việc này. Với đề cuối kì chung của Sở, Công văn 8677 quy định công khai ma trận, định dạng đề, còn bản đặc tả chi tiết của từng đề thì không công bố.</p></details>
      </div>
    </section>

    <section id="nguon">
      <h2>Nguồn</h2>
      <p>Tra cứu ngày 22/12/2026. Nội dung Công văn 7991 lấy từ bản đăng lại trên các trang tra cứu văn bản. Khi cần trích dẫn chính thức, thầy cô đối chiếu bản có dấu do Sở gửi.</p>
      <ol class="src7991">
        <li><a href="https://thuvienphapluat.vn/cong-van/Giao-duc/Cong-van-7991-BGDDT-GDTrH-2024-thuc-hien-kiem-tra-danh-gia-doi-voi-cap-trung-hoc-co-so-636462.aspx" rel="noopener">Công văn 7991/BGDĐT-GDTrH</a> ngày 17/12/2024 và phụ lục.</li>
        <li><a href="https://luatvietnam.vn/giao-duc/thong-tu-22-2021-tt-bgddt-207846-d1.html" rel="noopener">Thông tư 22/2021/TT-BGDĐT</a>, Điều 7: ma trận, bản đặc tả, thời gian làm bài.</li>
        <li><a href="https://luatvietnam.vn/giao-duc/thong-tu-89-2026-tt-bgddt-sua-doi-quy-dinh-danh-gia-hoc-sinh-tieu-hoc-va-trung-hoc-451705-d1.html" rel="noopener">Thông tư 89/2026/TT-BGDĐT</a> ngày 16/10/2026.</li>
        <li><a href="https://luatvietnam.vn/giao-duc/cong-van-8677-bgddt-gdpt-2026-trien-khai-kiem-tra-dinh-ky-cuoi-ky-theo-de-chung-458834-d6.html" rel="noopener">Công văn 8677/BGDĐT-GDPT</a> ngày 02/12/2026: đề kiểm tra chung.</li>
        <li><a href="https://luatvietnam.vn/giao-duc/cong-van-8773-bgddt-gdtrh-244486-d6.html" rel="noopener">Công văn 8773/BGDĐT-GDTrH</a> ngày 30/12/2010: hướng dẫn biên soạn đề kiểm tra.</li>
        <li><a href="https://luatvietnam.vn/giao-duc/quyet-dinh-764-qd-bgddt-2024-cau-truc-de-thi-ky-thi-tot-nghiep-thpt-tu-2025-302643-d1.html" rel="noopener">Quyết định 764/QĐ-BGDĐT</a> ngày 08/3/2024: cách chấm câu Đúng – Sai của đề thi tốt nghiệp.</li>
        <li><a href="https://luatvietnam.vn/giao-duc/cong-van-13086-sgddt-gdpt-tp-hcm-2026-huong-dan-kiem-tra-danh-gia-hoc-sinh-pho-thong-459477-d2.html" rel="noopener">Công văn 13086/SGDĐT-GDPT</a> ngày 03/12/2026 của Sở GDĐT TP.HCM.</li>
        <li><a href="https://giaoduc.net.vn/so-gddt-an-giang-huong-dan-kiem-tra-dinh-ky-nam-hoc-2026-2027-post264562.gd" rel="noopener">Kế hoạch 9373/KH-SGDĐT</a> ngày 07/12/2026 của Sở GDĐT An Giang, theo Tạp chí Giáo dục Việt Nam.</li>
      </ol>
    </section>
'''

TOC = [('quy-dinh', 'Công văn quy định gì'), ('khac-nhau', 'Ma trận và đặc tả'), ('ti-le', 'Tỉ lệ'), ('vi-du', 'Ví dụ Toán 8'),
       ('tao-nhanh', 'Tạo nhanh'), ('hoi-dap', 'Hỏi đáp'), ('nguon', 'Nguồn')]

def jsonld(base):
    return {'@context': 'https://schema.org', '@type': 'Article', 'headline': H1, 'description': DESC, 'inLanguage': 'vi',
            'datePublished': DANG, 'dateModified': '@@NGAYISO@@', 'mainEntityOfPage': base + FNAME, 'image': base + 'og.png',
            'isAccessibleForFree': True, 'author': {'@type': 'Person', 'name': 'Thầy Công', 'url': base + 'gioi-thieu.html'},
            'publisher': {'@type': 'Organization', 'name': 'Xưởng đề Toán', 'url': base}}
