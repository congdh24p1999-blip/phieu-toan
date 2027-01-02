#!/usr/bin/env python3
"""Sinh các trang phụ dùng chung giao diện với can-cu.html và chèn chân trang thống nhất.

- Tạo: gioi-thieu.html, quyen-rieng-tu.html, 404.html, tang-phieu.html, sitemap.xml (ở thư mục gốc dự án)
- Ngày "Cập nhật" cuối mỗi trang và lastmod trong sitemap: lấy từ src/ngay-cap-nhat.json, chỉ đổi khi nội dung
  phần <main> của trang đổi (sửa thẻ meta, chân trang không làm đổi ngày). Chạy build.sh trước khi commit để file này cập nhật.
- Chèn chân trang chung vào: can-cu.html, huong-dan-thu-diem.html, thu-diem-email.html, thongke.html
  (giữa hai dấu <!--SITEFOOT--> ... <!--/SITEFOOT-->), và CSS chân trang trước </head>.
Chạy lại an toàn nhiều lần (build.sh gọi tự động).
"""
import re, pathlib, datetime, json, hashlib, subprocess

ROOT = pathlib.Path(__file__).resolve().parent.parent
BASE = 'https://congdh24p1999-blip.github.io/phieu-toan/'
FORM = 'https://docs.google.com/forms/d/e/1FAIpQLScG0zNoYADPOzP44gIzj9ZEDqCIFE1xIKhIAtqUeOQQf_vBPw/viewform'
# Thông tin liên hệ công khai: điền vào thì trang Giới thiệu tự hiện, để trống thì ẩn.
# Số Zalo dùng chung cho nút mua phiếu, nhận phiếu tặng và mục Liên hệ (chỉ chữ số, ví dụ '09xxxxxxxx').
BAN_ZALO = '0978686740'
CONTACT = {'email': '', 'fanpage': '', 'zalo': BAN_ZALO}
UPDATED = '20/12/2026'

# ---------- ngày cập nhật từng trang ----------
NGAY_F = ROOT / 'src' / 'ngay-cap-nhat.json'
NGAY = json.loads(NGAY_F.read_text(encoding='utf8')) if NGAY_F.exists() else {}
HOM_NAY = (datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(hours=7)).date().isoformat()  # giờ Việt Nam

def _main(html):
    m = re.search(r'<main.*?</main>', html, re.S)
    if m:
        html = m.group(0)
    else:  # trang viết tay không có <main>: bỏ phần <head> và chân trang chung
        html = re.sub(r'<head>.*?</head>|<!--(SITEFOOT|DAUTRANG)-->.*?<!--/\1-->', '', html, flags=re.S)
    return re.sub(r'<p class="stamp">[^<]*</p>', '', html)

def ngay(fname, html_hay_noi_dung):
    """Trả về ngày (YYYY-MM-DD) nội dung trang đổi lần cuối; nội dung khác lần trước thì lấy hôm nay."""
    h = hashlib.sha1(_main(html_hay_noi_dung).encode('utf8')).hexdigest()[:16]
    e = NGAY.get(fname)
    if not e or e.get('h') != h:
        e = NGAY[fname] = {'h': h, 'd': HOM_NAY}
    return e['d']

def ghi(fname, html):
    """Ghi trang do page() tạo, thay @@NGAY@@ bằng ngày cập nhật dạng dd/mm/yyyy."""
    y, m, d = ngay(fname, html).split('-')
    (ROOT / fname).write_text(html.replace('@@NGAY@@', f'{d}/{m}/{y}'), encoding='utf8')

FOOT_LINKS = [('./', 'Tạo đề'), ('vat-li.html', 'Đề Vật lí 6 – 12'), ('hoa-hoc.html', 'Đề Hoá học 6 – 12'), ('sinh-hoc.html', 'Đề Sinh học 6 – 12'), ('khoa-hoc-tu-nhien.html', 'Đề Khoa học tự nhiên 6 – 9'), ('./?tuluyen=1', 'Học sinh tự luyện'), ('on-thi-vao-10.html', 'Ôn thi vào lớp 10 môn Toán'), ('on-thi-tot-nghiep.html', 'Ôn thi tốt nghiệp môn Toán'), ('on-thi-tot-nghiep-vat-li.html', 'Ôn thi tốt nghiệp môn Vật lí'), ('on-thi-tot-nghiep-hoa-hoc.html', 'Ôn thi tốt nghiệp môn Hoá học'), ('on-thi-tot-nghiep-sinh-hoc.html', 'Ôn thi tốt nghiệp môn Sinh học'), ('danh-gia-nang-luc.html', 'Đề đánh giá năng lực, tư duy'), ('toan-tien-lop-1.html', 'Toán tiền lớp 1 (bé 5 tuổi)'), ('huong-dan.html', 'Hướng dẫn, hỏi đáp'), ('gioi-thieu.html', 'Giới thiệu'),
              ('can-cu.html', 'Căn cứ và phương pháp'), ('de-on-hk1.html', 'Đề ôn thi học kì I'), ('de-on-hk2.html', 'Đề ôn thi học kì II'), ('de-on-tn.html', 'Đề ôn thi tốt nghiệp'), ('de-on-vao-10.html', 'Đề ôn thi vào lớp 10'), ('phieu-khtn-7.html', 'Phiếu học Khoa học tự nhiên 7'), ('ban-phieu.html', 'Phiếu ôn thi có lời giải'), ('tang-phieu.html', 'Nhận phiếu tặng qua Zalo'), ('huong-dan-thu-diem.html', 'Thu điểm về Google Sheet'),
              ('quyen-rieng-tu.html', 'Quyền riêng tư'), ('gioi-thieu.html#lien-he', 'Liên hệ, góp ý'),
              ('can-cu.html#nhat-ky', 'Nhật ký cập nhật')]

def foot_html(prefix=''):
    href = lambda h: (prefix + ('' if h == './' else h)) if prefix else h
    links = '\n'.join(f'    <a href="{href(h)}">{t}</a>' for h, t in FOOT_LINKS)
    return (f'<!--SITEFOOT-->\n<footer class="sitefoot">\n  <nav aria-label="Liên kết cuối trang">\n{links}\n  </nav>\n'
            f'  <p>© 2026 Xưởng đề Toán · Miễn phí, không quảng cáo, không cần tài khoản · Bảo lưu mọi quyền.</p>\n</footer>\n<!--/SITEFOOT-->')

FOOT_CSS = '''<style id="sitefoot-css">
.sitefoot{margin:26px auto 0;max-width:820px;padding:16px 4px 0;border-top:1px solid var(--line);color:var(--muted);font-size:.86rem;text-align:center}
.sitefoot nav{display:flex;flex-wrap:wrap;justify-content:center;gap:6px 16px;margin-bottom:8px}
.sitefoot a{color:var(--accent);font-weight:600;text-decoration:none}
.sitefoot a:hover{text-decoration:underline}
.sitefoot p{margin:0 auto;max-width:none;font-size:.78rem}
@media print{.sitefoot{display:none}}
</style>'''

# ---------- đầu trang chung (logo, menu, nút nền sáng/tối): bản gốc ở src/head.html ----------
_HEAD = (ROOT / 'src' / 'head.html').read_text(encoding='utf8')
DAU_CSS = re.search(r'<style id="dau-trang">.*?</script>', _HEAD, re.S).group(0)
_DAU = re.search(r'<!--DAUTRANG-->.*?<!--/DAUTRANG-->', _HEAD, re.S).group(0).replace(' aria-current="true"', '')

def dau_html(fname='', prefix=''):
    """Thanh đầu trang; prefix '/phieu-toan/' cho trang 404 (đường dẫn tuyệt đối)."""
    s = _DAU
    cur = './?tuluyen=1' if fname.startswith(('on-thi-', 'danh-gia-')) else 'huong-dan.html' if fname.startswith('huong-dan') else '/#on-thi' if fname.startswith(('de-on-', 'de-thi-hoc-ki-')) else None
    if cur:
        s = s.replace(f'href="{cur}"', f'href="{cur}" aria-current="page"')
    if prefix:
        s = re.sub(r'href="(?!/|https?:)(?:\./)?', f'href="{prefix}', s)
    return s

def inject(path, old_pat, keep=''):
    p = ROOT / path
    s = p.read_text(encoding='utf8')
    if '<!--SITEFOOT-->' in s:
        s = re.sub(r'<!--SITEFOOT-->.*?<!--/SITEFOOT-->', foot_html(), s, flags=re.S)
    else:
        s, n = re.subn(old_pat, lambda m: keep + foot_html(), s, count=1, flags=re.S)
        assert n == 1, (path, 'không tìm thấy chân trang cũ')
    if 'id="sitefoot-css"' not in s:
        s = s.replace('</head>', FOOT_CSS + '\n</head>', 1)
    s = re.sub(r'<!--DAUTRANG-->.*?<!--/DAUTRANG-->', lambda m: dau_html(path), s, count=1, flags=re.S)
    if 'id="dau-trang"' in s:
        s = re.sub(r'<style id="dau-trang">.*?</script>', lambda m: DAU_CSS, s, count=1, flags=re.S)
    else:
        s = s.replace('</head>', DAU_CSS + '\n</head>', 1)
    p.write_text(s, encoding='utf8')

# ---------- khung trang dùng chung, lấy CSS của can-cu.html ----------
CANCU = (ROOT / 'can-cu.html').read_text(encoding='utf8')
STYLE = re.search(r'<style>(.*?)</style>', CANCU, re.S).group(1)
EXTRA = '''
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,15rem),1fr));gap:12px;margin:10px 0 6px}
.card{border:1px solid var(--line);border-radius:10px;padding:14px 16px;background:var(--bg)}
.card b{display:block;margin-bottom:4px}
.card p{margin:0;font-size:.95rem}
.facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,9rem),1fr));gap:10px;margin:14px 0 4px}
.fact{border-left:3px solid var(--accent);padding:2px 0 2px 12px}
.fact b{display:block;font-family:var(--font-display);font-size:1.6rem;line-height:1.1}
.fact span{color:var(--muted);font-size:.9rem}
.btnlink{display:inline-block;background:var(--fill);color:var(--on-fill);border:1px solid var(--fill);font-weight:600;text-decoration:none;border-radius:10px;padding:9px 18px;margin:4px 8px 4px 0}
.btnlink.alt{background:transparent;color:var(--accent);border:1px solid var(--accent)}
.stamp{color:var(--muted);font-size:.9rem;margin-top:6px}
.faq{border-top:1px solid var(--line)}
.ctab td,.ctab th{text-align:left;white-space:normal}
.ctab td:not(:first-child){white-space:nowrap}
.ctab th small,.ctab td small{display:block;font-weight:400;color:var(--muted);font-size:.8rem}
.ctab tr.tong td{font-weight:700}
.nw{white-space:nowrap}
.facts.f4{grid-template-columns:repeat(4,1fr)}
@media (max-width:640px){.facts.f4{grid-template-columns:repeat(2,1fr)}}
@media (max-width:400px){.facts.f4 .fact b{font-size:1.3rem}}
.ctab-ds td:last-child{white-space:normal}
.note{color:var(--muted);font-size:.92rem;margin:10px 0 0}
@media (max-width:640px){.ctab td,.ctab th{padding:8px}}
.sec-h3{margin:24px 0 8px;font-size:1.05rem}
.faq details{border-bottom:1px solid var(--line);padding:10px 0}
.faq summary{cursor:pointer;font-weight:600;list-style-position:outside}
.faq summary:focus-visible{outline:2px solid var(--accent);outline-offset:2px;border-radius:3px}
.faq details p{margin:8px 0 2px}
.price{display:flex;flex-wrap:wrap;align-items:center;gap:6px 18px;border:2px solid var(--accent);border-radius:12px;padding:14px 18px;margin:16px 0}
.price b{font-family:var(--font-display);font-size:2rem;line-height:1}
.price .btnlink{margin:0}
.btnlink.off{opacity:.55;pointer-events:none}
.prev{margin:0}
.prev img{display:block;width:100%;height:auto;border:1px solid var(--line);border-radius:8px;background:#fff}
.prev figcaption{color:var(--muted);font-size:.88rem;margin-top:6px}
.mau{border:1px solid var(--line);border-radius:10px;padding:14px 18px;background:var(--bg)}
.mau p{margin:6px 0}
.mau .sai{border-left:3px solid #c0392b;padding-left:10px}
'''

# ---------- đề hiện sẵn dạng HTML (dữ liệu ở src/de-xem/, do tools/xuat-de-xem.js xuất) ----------
def _css_de():
    """Lấy kiểu chữ của tờ đề (phân số, căn, vectơ, bảng, bốn phương án…) trong src/head.html, giới hạn trong khung .dexem."""
    doan = re.search(r'/\* ===== Tờ giấy đề thi.*?/\* ===== Ma trận', _HEAD, re.S).group(0)
    doan = re.sub(r'/\*.*?\*/', '', re.sub(r'@media[^{]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}', '', doan), flags=re.S)
    dung = set(c for f in (ROOT / 'src' / 'de-xem').glob('*.json') for m in re.findall(r'class=\\"([^"\\]*)', f.read_text(encoding='utf8')) for c in m.split()) | {'th1', 'part', 'q'}
    ra = []
    for chon, kieu in re.findall(r'([^{}]+)\{([^{}]*)\}', doan):
        for c in chon.split(','):
            c = c.strip()
            lop = re.findall(r'\.([\w-]+)', c)
            if lop and lop[0] == 'sheet' and len(lop) == 1 and c != '.sheet':
                ra.append(f'.dexem {c[6:].strip()}{{{kieu.strip()}}}')
            elif lop and all(x in dung for x in lop):
                ra.append(f'.dexem {c}{{{kieu.strip()}}}')
    return '\n'.join(ra)
DEXEM_CSS = """
.dexem{background:#fff;color:#000;border:1px solid var(--line);border-radius:10px;padding:18px 22px;margin:14px 0;font-family:"Times New Roman","Liberation Serif","Noto Serif",serif;font-size:1.12rem;line-height:1.45;overflow-wrap:break-word}
""" + _css_de() + """
.dexem .q{margin:14px 0 18px}
.dexem .qs{margin:0}
.dexem table{display:block;width:max-content;min-width:0;max-width:100%;overflow-x:auto}
.dexem .figure{overflow-x:auto}
.dexem .part{font-size:1.02em;margin:22px 0 8px}
.dexem .part:first-child{margin-top:0}
.dexem .giai{margin:6px 0 0}
.dexem .giai>summary{cursor:pointer;display:inline-flex;align-items:center;min-height:44px;font:600 .92rem var(--font-body);color:#8a4b08}
.dexem .giai>summary:focus-visible{outline:2px solid #8a4b08;outline-offset:2px;border-radius:3px}
.dexem .giai>div{border-left:3px solid #e0a94a;background:#fdf7ea;padding:8px 12px;font-size:.96em}
.dexem .giai p.da{margin:0 0 4px}
.dexem .giai .why{padding:0;margin:3px 0;color:#222}
.dexem .chart{max-width:100%;height:auto}
.taibo{margin:18px 0 0}
.taibo+section{margin-top:26px}
.nutde{display:flex;flex-wrap:wrap;gap:4px 0;margin:12px 0}
button.btnlink{font:600 1rem var(--font-body);cursor:pointer}
@media (max-width:640px){.dexem{padding:14px 12px;margin-left:-8px;margin-right:-8px}.dexem .opts.c4{grid-template-columns:repeat(2,minmax(0,1fr))}.dexem .opts.thluoi.c4 div{overflow:hidden}.dexem .dt th,.dexem .dt td{padding:2px 6px}}
"""
DEXEM_JS = """    <script>
    (function(){
      var b=document.getElementById('moHet');if(!b)return;b.hidden=false;
      b.addEventListener('click',function(){
        var mo=b.getAttribute('aria-pressed')!=='true';
        document.querySelectorAll('.giai').forEach(function(x){x.open=mo});
        b.setAttribute('aria-pressed',mo);b.textContent=mo?'Đóng hết lời giải':'Mở hết lời giải';
      });
    })();
    </script>
"""
def de_xem(ten, ten_de, f, lop=''):
    """Phần 'đọc đề ngay trên trang': cả đề, lời giải gập dưới từng câu (vẫn nằm trong HTML nên Google đọc được)."""
    d = json.loads((ROOT / 'src' / 'de-xem' / f'{ten}.json').read_text(encoding='utf8'))
    n = sum(len(p['cau']) for p in d['phan'])
    cau = ''
    for p in d['phan']:
        cau += f'        <h3 class="part">{p["ten"]}{"<small>" + p["dan"] + "</small>" if p["dan"] else ""}</h3>\n'
        for c in p['cau']:
            cau += (f'        <div class="q" id="cau-{c["n"]}">{c["de"]}\n'
                    f'          <details class="giai"><summary>Đáp án, lời giải câu {c["n"]}</summary><div>{c["giai"]}</div></details></div>\n')
    cls = f' class="{d["cls"]}"' if d['cls'] else ''
    pdf = f'{f}{d["so"]}'
    assert (ROOT / f'{pdf}.pdf').exists() and (ROOT / f'{pdf}_Dap-an.pdf').exists(), pdf
    return d, (f'    <section{lop} id="xem-de">\n      <h2>{ten_de.format(so=d["so"])}</h2>\n'
               f'      <p class="muted">Mức {DIFF_VI[d["diff"]]}, {n} câu, làm trong {d["phut"]} phút. Tự làm trước, rồi bấm dưới từng câu để xem đáp án và lời giải.</p>\n'
               f'      <div class="nutde"><button type="button" class="btnlink" id="moHet" aria-pressed="false" hidden>Mở hết lời giải</button>'
               f'<a class="btnlink alt" href="{pdf}.pdf" download>Đề PDF</a><a class="btnlink alt" href="{pdf}_Dap-an.pdf" download>Đáp án PDF</a></div>\n'
               f'      <div class="dexem"><div{cls}>\n{cau}      </div></div>\n    </section>\n' + DEXEM_JS)

def page(fname, title, desc, h1, lead, body, toc=None, noindex=False, abs_links=False, og_img='og.png', og_alt='Xưởng đề Toán: tạo đề kiểm tra Toán lớp 1 – 12', stamp=True, jsonld=None, cuoi='', css=''):
    canon = BASE + ('' if fname == 'index.html' else fname)
    pre = '/phieu-toan/' if abs_links else ''
    toc_html = ''
    if toc:
        toc_html = '<nav class="toc" aria-label="Mục lục">' + ''.join(f'<a href="#{i}">{t}</a>' for i, t in toc) + '</nav>'
    foot = foot_html(pre).replace('href="/phieu-toan/"', 'href="/phieu-toan/"')
    head_extra = '<meta name="robots" content="noindex">\n' if noindex else f'<link rel="canonical" href="{canon}">\n<meta property="og:url" content="{canon}">\n'
    if jsonld:
        head_extra += '<script type="application/ld+json">' + json.dumps(jsonld, ensure_ascii=False) + '</script>\n'
    if not noindex and fname != 'index.html':
        # đường dẫn "Xưởng đề Toán › <trang>" cho kết quả tìm kiếm của Google
        bc = {'@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [
            {'@type': 'ListItem', 'position': 1, 'name': 'Xưởng đề Toán', 'item': BASE},
            {'@type': 'ListItem', 'position': 2, 'name': h1, 'item': canon}]}
        head_extra += '<script type="application/ld+json">' + json.dumps(bc, ensure_ascii=False) + '</script>\n'
    stamp_html = '\n    <p class="stamp">Cập nhật: @@NGAY@@</p>' if stamp else ''
    return f'''<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="description" content="{desc}">
<title>{title}</title>
<link rel="icon" href="{pre}favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="{pre}apple-touch-icon.png">
{head_extra}<meta property="og:type" content="article">
<meta property="og:site_name" content="Xưởng đề Toán">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:image" content="{BASE}{og_img}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{og_alt}">
<meta property="og:locale" content="vi_VN">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#f7f2e8">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,600;1,9..144,600&family=Be+Vietnam+Pro:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap">
<style>{STYLE}{EXTRA}{css}</style>
{FOOT_CSS}
{DAU_CSS}
</head>
<body>
<div class="wrap">
  {dau_html(fname, pre)}
  <main class="sheet">
    <h1>{h1}</h1>
    <p class="lead">{lead}</p>
    {toc_html}
{body}{stamp_html}
  </main>
{foot}
</div>
{cuoi}</body>
</html>
'''

# ---------- Giới thiệu ----------
contact_items = []
if CONTACT['email']:
    contact_items.append(f'<li>Email: <a href="mailto:{CONTACT["email"]}">{CONTACT["email"]}</a></li>')
if CONTACT['fanpage']:
    contact_items.append(f'<li>Fanpage: <a href="{CONTACT["fanpage"]}" rel="noopener" target="_blank">{CONTACT["fanpage"].split("//")[-1]}</a></li>')
if CONTACT['zalo']:
    _zc = ''.join(ch for ch in CONTACT['zalo'] if ch.isdigit())
    contact_items.append(f'<li>Zalo: <a href="https://zalo.me/{_zc}" target="_blank" rel="noopener">{CONTACT["zalo"]}</a></li>')
contact_list = ('<ul class="plain">' + ''.join(contact_items) + '</ul>') if contact_items else ''

ABOUT = f'''
    <section id="la-gi" aria-labelledby="h-la-gi">
      <h2 id="h-la-gi">Xưởng đề Toán là gì</h2>
      <p>Một công cụ miễn phí giúp thầy cô dạy Toán lớp 1 – 12 tạo đề kiểm tra và phiếu bài tập bám chương trình hiện hành: có đáp án, hướng dẫn chấm, ma trận và bản đặc tả theo mẫu của Bộ, in thẳng ra khổ A4 hoặc tải file Word để chỉnh sửa. Học sinh dùng cùng trang để làm bài trực tuyến và tự luyện.</p>
      <div class="facts">
        <div class="fact"><b>1 – 12</b><span>mười hai khối lớp, hai học kì</span></div>
        <div class="fact"><b>230</b><span>bài học được gắn dạng câu</span></div>
        <div class="fact"><b>gần 2.000</b><span>dạng câu, mỗi dạng sinh nhiều đề khác nhau</span></div>
        <div class="fact"><b>0 đồng</b><span>không quảng cáo, không cần tài khoản</span></div>
      </div>
    </section>

    <section id="danh-cho" aria-labelledby="h-danh-cho">
      <h2 id="h-danh-cho">Dành cho ai</h2>
      <div class="cards">
        <div class="card"><b>Thầy cô</b><p>Tạo đề giữa kì, cuối kì, đề ôn thi vào lớp 10 và tốt nghiệp THPT; phiếu bài tập theo bài học; hoán vị mã đề; gửi đường dẫn hoặc mã QR cho học sinh làm bài và nhận điểm về Google Sheet.</p></div>
        <div class="card"><b>Học sinh</b><p>Tự luyện theo bài học hoặc theo đề, biết đúng sai từng câu và xem lời giải; làm bài thầy cô giao trên điện thoại hoặc máy tính.</p></div>
      </div>
      <p><a class="btnlink" href="./">Tạo đề ngay</a><a class="btnlink alt" href="./?tuluyen=1">Học sinh tự luyện</a></p>
    </section>

    <section id="tac-gia" aria-labelledby="h-tac-gia">
      <h2 id="h-tac-gia">Người thực hiện</h2>
      <p>Trang do <b>thầy Công</b> xây dựng và duy trì, với mong muốn thầy cô bớt thời gian soạn đề để dành thời gian cho việc dạy, còn học sinh có thêm nguồn luyện tập sát chương trình. Trang được cập nhật thường xuyên dựa trên góp ý của thầy cô sử dụng.</p>
    </section>

    <section id="chat-luong" aria-labelledby="h-chat-luong">
      <h2 id="h-chat-luong">Giữ chất lượng câu hỏi thế nào</h2>
      <ol class="steps">
        <li><p><b>Bám chương trình.</b> Mỗi dạng câu gắn với một bài học và một mức độ (biết, hiểu, vận dụng); bản đặc tả ghi yêu cầu cần đạt theo Chương trình môn Toán 2018.</p></li>
        <li><p><b>Đối chiếu với sách và đề thật.</b> Dạng bài và bối cảnh thực tế được đối chiếu với bài tập sách giáo khoa, đề kiểm tra của các trường, đề tuyển sinh lớp 10 và đề thi tốt nghiệp chính thức.</p></li>
        <li><p><b>Kiểm tra tự động.</b> Mỗi dạng được sinh thử hàng trăm lần để kiểm tra đáp án, lời giải, phương án nhiễu không trùng nhau và số liệu hợp lí trước khi đưa lên trang.</p></li>
        <li><p><b>Sửa theo góp ý.</b> Thầy cô bấm “Báo lỗi đề này” khi gặp câu chưa đúng; lỗi đã sửa được ghi trong <a href="can-cu.html#nhat-ky">nhật ký cập nhật</a>.</p></li>
      </ol>
      <p class="muted" style="margin-top:14px">Đề do thuật toán sinh ra từ các dạng câu, nên thầy cô vẫn cần đọc lướt trước khi phát cho học sinh. Chi tiết căn cứ và giới hạn xem tại <a href="can-cu.html">Căn cứ và phương pháp</a>.</p>
    </section>

    <section id="lien-he" aria-labelledby="h-lien-he">
      <h2 id="h-lien-he">Liên hệ, góp ý</h2>
      <p>Thầy cô cần hỗ trợ, muốn góp ý hoặc đề xuất dạng bài mới, xin gửi qua phiếu góp ý. Mỗi góp ý đều được đọc và phản hồi bằng cách sửa trên trang.</p>
      {contact_list}
      <p><a class="btnlink" href="{FORM}" target="_blank" rel="noopener">Gửi góp ý</a></p>
      <p class="muted">Gặp câu sai trong một đề cụ thể, nên bấm “Báo lỗi đề này” ngay trên trang tạo đề để thông tin lớp, kì, mã đề được điền sẵn.</p>
    </section>
'''

PRIV = f'''
    <section id="tom-tat" aria-labelledby="h-tom-tat">
      <h2 id="h-tom-tat">Tóm tắt</h2>
      <ul class="plain">
        <li>Không cần tài khoản, không đăng nhập, không quảng cáo.</li>
        <li>Xưởng đề Toán là trang tĩnh, <b>không có máy chủ riêng để lưu dữ liệu</b> của thầy cô hay học sinh.</li>
        <li>Lựa chọn tạo đề, bài làm dở, lịch sử tự luyện chỉ lưu trong trình duyệt trên máy của chính người dùng.</li>
        <li>Khi thầy cô bật thu điểm, bài nộp của học sinh được gửi thẳng vào Google Sheet của chính thầy cô; trang không giữ bản sao.</li>
        <li>Trang đếm lượt truy cập bằng GoatCounter, không dùng cookie, không ghi họ tên hay bài làm.</li>
        <li>Khi bạn nhắn Zalo để mua phiếu hoặc nhận phiếu tặng, cuộc trò chuyện diễn ra trên Zalo giữa bạn và thầy Công; trang web không nhận hay lưu số điện thoại của bạn.</li>
      </ul>
    </section>

    <section id="tren-may" aria-labelledby="h-tren-may">
      <h2 id="h-tren-may">Dữ liệu lưu trên máy của bạn</h2>
      <p>Để lần sau mở trang không phải chọn lại, trình duyệt lưu (bằng bộ nhớ cục bộ của trình duyệt) các thông tin sau trên chính máy đang dùng:</p>
      <ul class="plain">
        <li>Lựa chọn tạo đề: lớp, kì, cấu trúc, độ khó, thông tin đầu đề (tên trường, phòng giáo dục) mà thầy cô tự nhập.</li>
        <li>Lịch sử các mã đề đã tạo (để so sánh mức trùng lặp giữa các đề).</li>
        <li>Đường dẫn thu điểm Google Sheet thầy cô đã dán vào (để không phải dán lại).</li>
        <li>Bài làm đang dở và kết quả các lần tự luyện của học sinh trên máy đó.</li>
      </ul>
      <p>Các thông tin này không được gửi đi đâu. Có thể xoá bằng nút “Xoá lịch sử” trên trang hoặc xoá dữ liệu trang web trong phần cài đặt của trình duyệt.</p>
    </section>

    <section id="lam-bai" aria-labelledby="h-lam-bai">
      <h2 id="h-lam-bai">Khi học sinh làm bài trực tuyến</h2>
      <p><b>Nếu thầy cô không bật thu điểm:</b> bài làm và điểm chỉ hiện trên máy học sinh, không được gửi đi.</p>
      <p><b>Nếu thầy cô bật thu điểm về Google Sheet:</b> khi nộp bài, trình duyệt của học sinh gửi các thông tin sau đến đoạn mã Google Apps Script mà chính thầy cô đã cài trong tài khoản Google của mình, rồi ghi vào bảng tính của thầy cô:</p>
      <ul class="plain">
        <li>Họ và tên, lớp do học sinh tự nhập;</li>
        <li>Điểm, số câu đúng, thời gian làm bài, mã đề, đáp án học sinh đã chọn và đường dẫn xem lại bài làm.</li>
      </ul>
      <p>Xưởng đề Toán không nhận và không lưu bản sao các thông tin này. Bản thu điểm có gửi email tổng hợp dùng chính tài khoản Google của thầy cô để gửi thư. Hướng dẫn cài đặt: <a href="huong-dan-thu-diem.html">Thu điểm về Google Sheet</a>.</p>
    </section>

    <section id="gv" aria-labelledby="h-gv">
      <h2 id="h-gv">Lưu ý cho thầy cô khi thu điểm</h2>
      <p>Họ tên, lớp, điểm của học sinh là dữ liệu cá nhân, và thầy cô là người quản lý bảng tính chứa chúng. Luật Bảo vệ dữ liệu cá nhân (số 91/2025/QH15) có hiệu lực từ ngày 01/01/2026. Để thực hiện đúng, xin thầy cô lưu ý:</p>
      <ul class="plain">
        <li>Cho học sinh (và phụ huynh, khi cần) biết bài làm sẽ được ghi vào bảng điểm của thầy cô và dùng để làm gì.</li>
        <li>Chỉ chia sẻ bảng tính với người cần xem; không để chế độ “ai có đường liên kết cũng xem được”.</li>
        <li>Có thể cho học sinh nhập số thứ tự hoặc mã học sinh thay cho họ tên đầy đủ.</li>
        <li>Xoá các dòng hoặc bảng tính khi không còn cần dùng.</li>
      </ul>
      <p class="muted">Đây là gợi ý thực hành, không phải tư vấn pháp lý. Nhà trường có quy định riêng thì thầy cô làm theo quy định đó.</p>
    </section>

    <section id="dem-luot" aria-labelledby="h-dem-luot">
      <h2 id="h-dem-luot">Đếm lượt truy cập</h2>
      <p>Trang dùng <a href="https://www.goatcounter.com" rel="noopener" target="_blank">GoatCounter</a> để đếm số lượt mở trang và một số thao tác (in đề, tải file Word, bắt đầu hoặc nộp bài làm trực tuyến, tải đề ôn, bấm xem bộ phiếu sau khi tải, chép hoặc mở link chia sẻ đề, bấm nút nhắn Zalo ở trang phiếu ôn thi). GoatCounter không dùng cookie, không lập hồ sơ người dùng; trang không gửi họ tên, lớp hay nội dung bài làm vào số liệu này. Số liệu tổng hợp công khai tại trang <a href="thongke.html">Thống kê</a>.</p>
    </section>

    <section id="gop-y" aria-labelledby="h-gop-y">
      <h2 id="h-gop-y">Báo lỗi và góp ý</h2>
      <p>Phiếu báo lỗi, góp ý dùng Google Forms. Phiếu báo lỗi được điền sẵn lớp, kì, mã đề để biết đề nào cần sửa; các nội dung khác do người gửi tự nhập và không bắt buộc ghi email.</p>
    </section>

    <section id="ben-thu-ba" aria-labelledby="h-ben-thu-ba">
      <h2 id="h-ben-thu-ba">Dịch vụ bên ngoài trang sử dụng</h2>
      <ul class="plain">
        <li>GitHub Pages: nơi lưu và phát trang web.</li>
        <li>Google Fonts: phông chữ hiển thị.</li>
        <li>GoatCounter: đếm lượt truy cập.</li>
        <li>Google Forms: phiếu báo lỗi, góp ý.</li>
        <li>Zalo: chỉ khi bạn bấm nút nhắn Zalo để mua phiếu hoặc nhận phiếu tặng.</li>
        <li>Google Sheets và Google Apps Script trong tài khoản của thầy cô: chỉ khi thầy cô bật thu điểm.</li>
      </ul>
      <p class="muted">Mỗi dịch vụ có chính sách quyền riêng tư riêng của nhà cung cấp.</p>
    </section>

    <section id="lien-he-rieng-tu" aria-labelledby="h-lien-he-rieng-tu">
      <h2 id="h-lien-he-rieng-tu">Liên hệ</h2>
      <p>Có câu hỏi về dữ liệu, xin gửi qua <a href="gioi-thieu.html#lien-he">phiếu góp ý</a>.</p>
      <p class="stamp">Cập nhật lần cuối: {UPDATED}.</p>
    </section>
'''

NOTFOUND = '''
    <p>Có thể đường dẫn bị gõ sai, hoặc trang đã được chuyển sang địa chỉ khác.</p>
    <p><a class="btnlink" href="/phieu-toan/">Về trang tạo đề</a><a class="btnlink alt" href="/phieu-toan/?tuluyen=1">Học sinh tự luyện</a></p>
    <p>Hoặc mở các trang hay dùng:</p>
    <ul class="plain">
      <li><a href="/phieu-toan/de-on-hk1.html">Đề ôn thi học kì I</a> và <a href="/phieu-toan/de-on-hk2.html">học kì II</a>, lớp 1 – 12, có đáp án</li>
      <li><a href="/phieu-toan/on-thi-vao-10.html">Ôn thi vào lớp 10 môn Toán</a>: làm đề thử theo kiểu đề của tỉnh, xem chủ đề cần ôn</li>
      <li><a href="/phieu-toan/on-thi-tot-nghiep.html">Ôn thi tốt nghiệp THPT môn Toán</a>, <a href="/phieu-toan/on-thi-tot-nghiep-vat-li.html">môn Vật lí</a>, <a href="/phieu-toan/on-thi-tot-nghiep-hoa-hoc.html">môn Hoá học</a>, <a href="/phieu-toan/on-thi-tot-nghiep-sinh-hoc.html">môn Sinh học</a>: làm đề thử, xem chủ đề cần ôn</li>
      <li><a href="/phieu-toan/danh-gia-nang-luc.html">Đề đánh giá năng lực, đánh giá tư duy</a>: phần Toán và Khoa học của HSA, V-ACT, TSA</li>
      <li><a href="/phieu-toan/de-on-tn.html">Đề ôn thi tốt nghiệp THPT 2027</a>, có lời giải</li>
      <li><a href="/phieu-toan/de-on-vao-10.html">Đề ôn thi vào lớp 10 năm 2027</a>, có lời giải</li>
      <li><a href="/phieu-toan/ban-phieu.html">Phiếu ôn thi có lời giải</a> Toán 6 đến Toán 12</li>
      <li><a href="/phieu-toan/huong-dan.html">Hướng dẫn và hỏi đáp</a></li>
    </ul>
    <p class="muted">Nếu thầy cô mở từ một đường dẫn bài làm học sinh, hãy kiểm tra đường dẫn đã được chép đầy đủ (đường dẫn bài làm luôn bắt đầu bằng …/phieu-toan/?lam=1).</p>
'''


GUIDE = f'''
    <section id="tao-de" aria-labelledby="h-tao-de">
      <h2 id="h-tao-de">Tạo một đề kiểm tra trong 1 phút</h2>
      <ol class="steps">
        <li><p><b>Chọn đề.</b> Ở khung bên trái, chọn <i>Đề kiểm tra</i>, lớp, kì kiểm tra (giữa kì, cuối kì hoặc ôn thi) và cấu trúc đề.</p></li>
        <li><p><b>Chọn độ khó.</b> Cơ bản, Chuẩn hoặc Nâng cao; dòng nhỏ bên dưới ghi tỉ lệ nhận biết – thông hiểu – vận dụng.</p></li>
        <li><p><b>Ghi thông tin đầu đề.</b> Mở mục <i>Thông tin đầu đề</i> để điền tên trường, phòng giáo dục, năm học, thời gian làm bài. Trang nhớ các thông tin này cho lần sau.</p></li>
        <li><p><b>Xem và đổi đề.</b> Đề hiện ngay bên phải. Chưa ưng thì bấm <i>Đổi đề khác</i>; muốn in lại đúng đề cũ thì nhập lại mã đề.</p></li>
        <li><p><b>In hoặc tải Word.</b> Dùng các nút <i>In</i> hoặc <i>Word</i> ở cuối khung trái cho đề thi, đáp án và ma trận. Khi in, chọn khổ giấy A4 và tắt “đầu trang, chân trang” của trình duyệt.</p></li>
      </ol>
      <p class="muted" style="margin-top:12px">Cần nhiều mã đề để chống chép bài: chọn 2 – 4 ở mục <i>Số mã đề hoán vị</i>. Các mã có cùng nội dung, chỉ đảo thứ tự câu và phương án; đáp án in riêng cho từng mã.</p>
    </section>

    <section id="phieu" aria-labelledby="h-phieu">
      <h2 id="h-phieu">Tạo phiếu bài tập theo bài học</h2>
      <p>Chọn <i>Phiếu bài tập</i>, chọn lớp, bấm ô <i>Bài học</i> cho danh sách xổ ra rồi tích một hay nhiều bài, chọn số câu và loại câu. Phiếu sắp từ dễ đến khó, có đáp án và lời giải ở trang riêng.</p>
    </section>

    <section id="online" aria-labelledby="h-online">
      <h2 id="h-online">Cho học sinh làm bài trên điện thoại</h2>
      <ol class="steps">
        <li><p>Tạo đề như bình thường, rồi bấm <i>Cho học sinh làm online</i> phía trên đề.</p></li>
        <li><p>Chọn cách làm: <i>Kiểm tra</i> (có hẹn giờ, nộp xong mới có điểm) hoặc <i>Luyện tập</i> (làm câu nào biết đúng sai câu đó, xem lời giải).</p></li>
        <li><p>Chọn cách xử lí câu tự luận: đổi thành câu trả lời ngắn để máy chấm, hoặc giữ tự luận để học sinh làm ra giấy.</p></li>
        <li><p>Gửi đường dẫn qua Zalo, Messenger hoặc chiếu mã QR lên màn hình cho học sinh quét.</p></li>
      </ol>
      <p class="muted" style="margin-top:12px">Muốn nhận điểm của cả lớp vào một bảng tính, cài đặt một lần theo <a href="huong-dan-thu-diem.html">hướng dẫn thu điểm về Google Sheet</a> (khoảng 5 phút).</p>
    </section>

    <section id="hoc-sinh" aria-labelledby="h-hoc-sinh">
      <h2 id="h-hoc-sinh">Học sinh tự luyện</h2>
      <p>Vào <a href="./?tuluyen=1">Học sinh tự luyện</a>, chọn lớp. Toán lớp 1 đến 12 có trang học từng bài: lý thuyết trọng tâm, các dạng bài và cách giải, câu tự luyện máy chấm ngay. <a href="hoc/khtn-6/">Khoa học tự nhiên 6</a>, <a href="hoc/khtn-7/">7</a>, <a href="hoc/khtn-8/">8</a> và <a href="hoc/khtn-9/">9</a>, <a href="hoc/ly-10/">Vật lí 10</a>, <a href="hoc/ly-11/">11</a> và <a href="hoc/ly-12/">12</a>, <a href="hoc/hoa-10/">Hoá học 10</a>, <a href="hoc/hoa-11/">11</a> và <a href="hoc/hoa-12/">12</a>, <a href="hoc/sinh-10/">Sinh học 10</a>, <a href="hoc/sinh-11/">11</a> và <a href="hoc/sinh-12/">12</a> cũng có trang học từng bài. Lớp 9 có <a href="on-thi-vao-10.html">trang ôn thi vào lớp 10 môn Toán</a>, chọn được kiểu đề theo tỉnh. Lớp 12 có trang ôn thi tốt nghiệp <a href="on-thi-tot-nghiep.html">môn Toán</a>, <a href="on-thi-tot-nghiep-vat-li.html">môn Vật lí</a>, <a href="on-thi-tot-nghiep-hoa-hoc.html">môn Hoá học</a>, <a href="on-thi-tot-nghiep-sinh-hoc.html">môn Sinh học</a> và <a href="danh-gia-nang-luc.html">đề đánh giá năng lực, đánh giá tư duy</a>. Muốn tự tạo phiếu ôn hoặc làm đề kiểm tra (mọi lớp) thì chọn bài hoặc kì kiểm tra, chọn mức độ rồi bấm <i>Bắt đầu</i>. Mỗi lần bắt đầu là một bộ câu hỏi mới; lịch sử làm bài lưu trên máy của em.</p>
    </section>

    <section id="hoi-dap" aria-labelledby="h-hoi-dap">
      <h2 id="h-hoi-dap">Câu hỏi thường gặp</h2>
      <div class="faq">
        <details><summary>Dùng trang có mất phí không? Có cần tài khoản không?</summary><p>Không. Trang miễn phí, không quảng cáo, không cần đăng kí hay đăng nhập.</p></details>
        <details><summary>Đề có theo cấu trúc mới không?</summary><p>Có. Cấu trúc mặc định gồm câu nhiều lựa chọn, đúng – sai, trả lời ngắn và tự luận; ma trận và bản đặc tả theo mẫu Công văn 7991 (xem <a href="ma-tran-dac-ta-7991.html">cách lập ma trận, bản đặc tả kèm ví dụ Toán 8</a>). Thầy cô đổi được cấu trúc ở mục <i>Cấu trúc đề</i>. Chi tiết căn cứ xem tại <a href="can-cu.html">Căn cứ và phương pháp</a>.</p></details>
        <details><summary>Hai lần tạo đề có bị trùng câu không?</summary><p>Mỗi mã đề là một đề khác: số liệu, phương án và thứ tự đều thay đổi. Dòng dưới ô mã đề cho biết đề hiện tại trùng bao nhiêu câu với các đề thầy cô đã tạo trước đó trên máy này.</p></details>
        <details><summary>Tôi muốn sửa vài câu trong đề thì làm thế nào?</summary><p>Bấm <i>Word</i> để tải file .docx, mở bằng Microsoft Word hoặc Google Docs rồi sửa như văn bản bình thường. Công thức và hình vẽ đi kèm trong file.</p></details>
        <details><summary>Gửi đề đang xem cho đồng nghiệp thế nào?</summary><p>Bấm <i>Chép link đề này</i> phía trên đề rồi dán vào Zalo, Messenger hoặc Facebook. Người nhận mở link là thấy đúng lớp, kì, cấu trúc và mã đề đó, kèm đáp án. Muốn gửi cho học sinh làm bài thì dùng nút <i>Cho học sinh làm online</i>.</p></details>
        <details><summary>Câu “mở rộng” là gì?</summary><p>Là câu vượt phạm vi sách giáo khoa của khối lớp, dùng cho học sinh khá giỏi. Mặc định tắt (trừ mức Nâng cao); khi bật, đáp án ghi rõ câu nào là câu mở rộng.</p></details>
        <details><summary>Thấy câu sai hoặc đáp án sai thì báo ở đâu?</summary><p>Bấm <i>Báo lỗi đề này</i> phía trên đề; lớp, kì, mã đề được điền sẵn. Lỗi đã sửa được ghi trong <a href="can-cu.html#nhat-ky">nhật ký cập nhật</a>.</p></details>
        <details><summary>Học sinh đang làm thì mất mạng có sao không?</summary><p>Không mất bài: bài làm được lưu ngay trên máy học sinh. Khi nộp mà chưa gửi được điểm cho thầy cô, trang báo rõ và có nút <i>Gửi lại kết quả</i> khi có mạng trở lại.</p></details>
        <details><summary>Học sinh làm lại được không?</summary><p>Được. Sau khi nộp, học sinh có thể bấm <i>Làm lại từ đầu</i>. Nếu thầy cô thu điểm, mỗi lần nộp là một dòng trong bảng tính, kèm thời điểm nộp.</p></details>
        <details><summary>Xem bài làm của từng học sinh ở đâu?</summary><p>Trong bảng tính Google Sheet của thầy cô, mỗi dòng có cột <i>Xem bài làm</i>: bấm vào để mở lại toàn bộ bài của học sinh đó, có đáp án và lời giải.</p></details>
        <details><summary>Dữ liệu của học sinh được lưu ở đâu?</summary><p>Trang không có máy chủ lưu dữ liệu. Bài nộp chỉ đi vào Google Sheet của chính thầy cô khi thầy cô bật thu điểm. Xem chi tiết tại <a href="quyen-rieng-tu.html">Quyền riêng tư</a>.</p></details>
      </div>
      <p class="muted" style="margin-top:12px">Chưa thấy câu trả lời thầy cô cần? Gửi câu hỏi qua <a href="gioi-thieu.html#lien-he">phiếu góp ý</a>.</p>
    </section>
'''
ghi('huong-dan.html', page('huong-dan.html', 'Hướng dẫn và hỏi đáp – Xưởng đề Toán',
    'Cách dùng Xưởng đề Toán: tạo đề kiểm tra trong 1 phút, in, tải Word, phiếu bài tập, cho học sinh làm bài trên điện thoại, thu điểm về Google Sheet, hỏi đáp.',
    'Hướng dẫn và hỏi đáp', 'Những việc thầy cô và học sinh hay làm nhất trên trang, kèm câu trả lời cho các thắc mắc thường gặp.',
    GUIDE, toc=[('tao-de', 'Tạo đề'), ('phieu', 'Phiếu bài tập'), ('online', 'Làm bài online'), ('hoc-sinh', 'Học sinh tự luyện'), ('hoi-dap', 'Hỏi đáp')]))
ghi('gioi-thieu.html', page('gioi-thieu.html', 'Giới thiệu – Xưởng đề Toán',
    'Xưởng đề Toán: công cụ miễn phí tạo đề kiểm tra, phiếu bài tập Toán 1 – 12 có đáp án, ma trận, bản đặc tả; ai làm, kiểm tra chất lượng thế nào, liên hệ.',
    'Giới thiệu', 'Công cụ miễn phí tạo đề kiểm tra và phiếu bài tập Toán lớp 1 – 12, có đáp án, hướng dẫn chấm, ma trận và bản đặc tả.',
    ABOUT, toc=[('la-gi', 'Xưởng đề Toán là gì'), ('danh-cho', 'Dành cho ai'), ('tac-gia', 'Người thực hiện'), ('chat-luong', 'Chất lượng câu hỏi'), ('lien-he', 'Liên hệ, góp ý')]))
ghi('quyen-rieng-tu.html', page('quyen-rieng-tu.html', 'Quyền riêng tư – Xưởng đề Toán',
    'Xưởng đề Toán thu những dữ liệu nào, lưu ở đâu: không cần tài khoản, không có máy chủ lưu dữ liệu, điểm học sinh chỉ về Google Sheet của thầy cô.',
    'Quyền riêng tư', 'Trang thu những dữ liệu nào, lưu ở đâu và thầy cô cần lưu ý gì khi nhận điểm của học sinh.',
    PRIV, toc=[('tom-tat', 'Tóm tắt'), ('tren-may', 'Dữ liệu trên máy'), ('lam-bai', 'Làm bài trực tuyến'), ('gv', 'Lưu ý cho thầy cô'), ('dem-luot', 'Đếm lượt truy cập'), ('ben-thu-ba', 'Dịch vụ bên ngoài')], stamp=False))
ghi('404.html', page('404.html', 'Không tìm thấy trang – Xưởng đề Toán',
    'Không tìm thấy trang bạn cần trên Xưởng đề Toán.', 'Không tìm thấy trang', 'Trang bạn mở không tồn tại hoặc đã đổi địa chỉ.',
    NOTFOUND, noindex=True, abs_links=True, stamp=False))

# ---------- đề ôn thi cuối học kì I (thư mục de-on-hk1/) ----------
# Lớp 1 – 5: đề kiểm tra định kì tiểu học (thêm 23/12/2026). Đề số 1, 2 lớp 6 – 9: soạn tay (PR #17). Các đề còn lại do tools/xuat-de-on.js xuất từ bộ sinh đề của trang,
# danh sách ở de-on-hk1/ds.json; mỗi lớp có file nén Toan<lớp>_HK1_tron-bo.zip chứa đủ đề, đáp án bản PDF và Word.
import json
HK1_CH = {
    1: 'Các số từ 0 đến 10; Làm quen với một số hình phẳng; Phép cộng, phép trừ trong phạm vi 10; Làm quen với một số hình khối; Ôn tập học kì 1',
    2: 'Ôn tập và bổ sung; Phép cộng, phép trừ trong phạm vi 20; Làm quen với khối lượng, dung tích; Phép cộng, phép trừ (có nhớ) trong phạm vi 100; Làm quen với hình phẳng; Ngày – giờ, giờ – phút, ngày – tháng',
    3: 'Ôn tập và bổ sung; Bảng nhân, bảng chia; Làm quen với hình phẳng, hình khối; Phép nhân, phép chia trong phạm vi 100; Một số đơn vị đo độ dài, khối lượng, dung tích, nhiệt độ; Phép nhân, phép chia trong phạm vi 1000',
    4: 'Ôn tập và bổ sung; Góc và đơn vị đo góc; Số có nhiều chữ số; Một số đơn vị đo đại lượng; Phép cộng và phép trừ; Đường thẳng vuông góc, đường thẳng song song',
    5: 'Ôn tập và bổ sung; Số thập phân; Một số đơn vị đo diện tích; Các phép tính với số thập phân; Một số hình phẳng, chu vi và diện tích',
    6: 'Tập hợp các số tự nhiên; Tính chia hết; Số nguyên; Hình phẳng trong thực tiễn; Tính đối xứng của hình phẳng',
    7: 'Số hữu tỉ; Số thực; Góc và đường thẳng song song; Tam giác bằng nhau; Thu thập và biểu diễn dữ liệu',
    8: 'Đa thức; Hằng đẳng thức đáng nhớ và ứng dụng; Tứ giác; Định lí Thalès trong tam giác; Dữ liệu và biểu đồ',
    9: 'Phương trình và hệ hai phương trình bậc nhất hai ẩn; Phương trình và bất phương trình bậc nhất một ẩn; Căn bậc hai và căn bậc ba; Hệ thức lượng trong tam giác vuông; Đường tròn',
    10: 'Mệnh đề và tập hợp; Bất phương trình và hệ bất phương trình bậc nhất hai ẩn; Hệ thức lượng trong tam giác; Vectơ; Các số đặc trưng của mẫu số liệu không ghép nhóm',
    11: 'Hàm số lượng giác và phương trình lượng giác; Dãy số, cấp số cộng và cấp số nhân; Các số đặc trưng của mẫu số liệu ghép nhóm; Quan hệ song song trong không gian; Giới hạn, hàm số liên tục',
    12: 'Ứng dụng đạo hàm để khảo sát và vẽ đồ thị hàm số; Vectơ và hệ trục toạ độ trong không gian; Các số đặc trưng đo mức độ phân tán của mẫu số liệu ghép nhóm',
}
HK1_DS = json.loads((ROOT / 'de-on-hk1' / 'ds.json').read_text(encoding='utf8'))
HK1_G = sorted(int(g) for g in HK1_DS)
DIFF_VI = {'co_ban': 'Cơ bản', 'chuan': 'Chuẩn', 'nang_cao': 'Nâng cao'}
MX_VI = {'ql1': 'Ma trận THPT Quỳnh Lưu 1'}
def _kb(f):
    return f'{(ROOT / f).stat().st_size / 1048576:.1f}'.replace('.', ',') + ' MB'
# lời mời xem bộ phiếu có lời giải, đặt cuối phần từng lớp 6 – 12 ở trang đề ôn học kì
_MOI_PHIEU = {g: f'      <p class="note">{d}: <a href="ban-phieu.html#toan-{g}">bộ 6 phiếu Toán {g} {m}, có lời giải từng câu</a>.</p>\n' for g, d, m in [
    *((g, 'Ôn học kỳ II', 'theo chủ đề, đủ các chương học kỳ II') for g in (6, 7, 8, 10, 11)),
    (9, 'Ôn thi vào 10', 'theo chủ đề hay ra thi'), (12, 'Ôn thi tốt nghiệp', 'theo chủ đề của đề thi')]}
# Hai trang đề ôn học kì: ô chọn lớp, chọn lớp nào chỉ hiện đề lớp đó (#lop-9 mở thẳng lớp 9, #cau-truc mở phần cấu trúc đề).
# Mọi lớp vẫn nằm sẵn trong HTML: máy tìm kiếm đọc được, tắt JavaScript thì hiện đủ 12 lớp kèm mục lục.
LOP_CSS = '''
.chonlop{display:none;margin:20px 0 0}
.js .chonlop{display:block}
.chonlop label{display:block;font-weight:600;margin-bottom:6px}
.chonlop span{display:block;position:relative;max-width:22rem}
.chonlop span::after{content:"";position:absolute;right:18px;top:50%;width:8px;height:8px;border:solid var(--accent);border-width:0 2px 2px 0;transform:translateY(-70%) rotate(45deg);pointer-events:none}
.chonlop select{-webkit-appearance:none;appearance:none;width:100%;min-height:50px;padding:10px 44px 10px 16px;font:600 1.05rem var(--font-body);color:var(--ink);background:var(--bg);border:1px solid var(--accent);border-radius:10px;cursor:pointer}
.chonlop select:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.js .lop{display:none;margin-top:24px;scroll-margin-top:130px}
.js .lop.mo{display:block}
.dsde{list-style:none;margin:14px 0 0;padding:0;border-top:1px solid var(--line)}
.dsde li{display:flex;align-items:center;justify-content:space-between;gap:6px 12px;margin:0;padding:8px 0;border-bottom:1px solid var(--line)}
.dsde b{display:block;line-height:1.35}
.dsde small{display:block;color:var(--muted);font-size:.84rem;line-height:1.4}
.dsde .tai{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:6px;flex:none}
.dsde .tai a{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 14px;border:1px solid var(--accent);border-radius:10px;font-weight:600;font-size:.94rem;text-decoration:none;white-space:nowrap}
.dsde .tai a:hover{background:var(--accent-soft)}
@media (max-width:640px){.dsde .tai.w{display:grid;grid-template-columns:auto auto}.dsde .rong{display:none}.dsde .tai a{padding:0 11px}}
.ctde{margin-top:28px;border-top:1px solid var(--line);scroll-margin-top:16px}
.ctde>summary{cursor:pointer;font-weight:600;padding:14px 0}
.ctde>summary:focus-visible{outline:2px solid var(--accent);outline-offset:2px;border-radius:3px}
'''
def chon_lop(gs):
    muc = ''.join(f'<a href="#lop-{g}">Lớp {g}</a>' for g in gs)
    opt = ''.join(f'<option value="{g}">Lớp {g}</option>' for g in gs)
    return (f"    <script>document.documentElement.classList.add('js')</script>\n"
            f'    <noscript><nav class="toc" aria-label="Mục lục">{muc}<a href="#cau-truc">Cấu trúc đề</a></nav></noscript>\n'
            f'    <div class="chonlop"><label for="chonLop">Chọn lớp để xem đề</label>'
            f'<span><select id="chonLop" autocomplete="off"><option value="" disabled selected hidden>Bấm để chọn lớp</option>{opt}</select></span></div>\n')
# đặt ngay sau các phần lớp để lớp trong đường dẫn hiện ra trước khi trình duyệt cuộn tới
LOP_JS = """    <script>
    (function(){
      var o=document.getElementById('chonLop');
      function mo(g){
        document.querySelectorAll('.lop').forEach(function(x){x.classList.toggle('mo',x.id==='lop-'+g)});
        o.value=g;
      }
      function theoLink(){
        var m=/^#lop-(\\d+)$/.exec(location.hash);
        if(m&&document.getElementById('lop-'+m[1]))mo(m[1]);
        else if(location.hash==='#cau-truc'){var c=document.getElementById('cau-truc');if(c)c.open=true}
      }
      o.addEventListener('change',function(){mo(o.value);history.replaceState(null,'','#lop-'+o.value)});
      addEventListener('hashchange',theoLink);
      addEventListener('DOMContentLoaded',theoLink);
      theoLink();
    })();
    </script>
"""
def _hang(ten, mota, links):
    a = ''.join(f'<a href="{h}" download aria-label="{t}, {ten}">{t}</a>' for t, h in links)
    return f'        <li><div><b>{ten}</b><small>{mota}</small></div><div class="tai{" w" if len(links) > 2 else ""}">{a}</div></li>\n'
def _hang_ma(d, f):
    return _hang(f'Đề {d["so"]} · {MX_VI[d["mx"]] if d.get("mx") else DIFF_VI[d["diff"]]}',
                 f'Mã {d["code"]}, {d["trang"]} trang<span class="rong">, đáp án và lời giải {d["trangDA"]} trang</span>',
                 [('Đề', f'{f}.pdf'), ('Đáp án', f'{f}_Dap-an.pdf')])
def _lop_sec(g, pham_vi, n, z, hang, them=''):
    return (f'    <section class="lop" id="lop-{g}">\n      <h2>Toán {g}: {n} đề</h2>\n      <p class="muted">{pham_vi}.</p>\n'
            f'      <p><a class="btnlink" href="{z}" download>Tải trọn bộ {n} đề (PDF và Word, {_kb(z)})</a>{them}</p>\n'
            f'      <ul class="dsde">\n{hang}      </ul>\n' + _MOI_PHIEU.get(g, '') + '    </section>\n')
def _hk1_sec(g):
    ds = HK1_DS[str(g)]
    hang = ''
    for d in ds:
        f = f'de-on-hk1/Toan{g}_De{d["so"]}'
        if d.get('tay'):
            hang += _hang(f'Đề {d["so"]} · Soạn riêng', '2 trang<span class="rong">, đáp án và lời giải có biểu điểm</span>',
                          [('Đề', f'{f}.pdf'), ('Đáp án', f'{f}_Dap-an.pdf'), ('Đề Word', f'{f}.docx'), ('Đáp án Word', f'{f}_Dap-an.docx')])
        else:
            hang += _hang_ma(d, f)
    return _lop_sec(g, f'{"Chủ đề" if g < 6 else "Chương I – " + ("V" if g != 12 else "III")}: {HK1_CH[g]}', len(ds),
                    f'de-on-hk1/Toan{g}_HK1_tron-bo.zip', hang)
N_DE = sum(len(v) for v in HK1_DS.values())
# số câu từng phần theo kiểu đề; kiểm tra khớp với số câu ghi trong ds.json để bảng không lệch đề thật
HK1_CT = {'th1': (6, 0, 0, 6), 'th': (6, 0, 0, 5), 'tl': (12, 2, 4, 3), 'tn': (12, 4, 6, 0)}
def _kieu(g): return 'th1' if g == 1 else 'th' if g <= 5 else 'tl' if g <= 9 else 'tn'
for g in HK1_G:
    for d in HK1_DS[str(g)]:
        assert d.get('tay') or int(d['q']) == sum(HK1_CT[_kieu(g)]), (g, d['so'], d['q'])
def _dai(gs):  # [6,7,8,9] -> '6 – 9'
    return f'<span class="nw">{gs[0]} – {gs[-1]}</span>' if len(gs) > 1 else str(gs[0])
def _gom(g):
    ds = HK1_DS[str(g)]
    tay = [d for d in ds if d.get('tay')]
    mx = [d for d in ds if d.get('mx')]
    sinh = [d for d in ds if not d.get('tay') and not d.get('mx')]
    cnt = [f'{sum(1 for d in sinh if d["diff"] == k)} {v}' for k, v in DIFF_VI.items()]
    parts = []
    if tay: parts.append(f'{len(tay)} soạn riêng')
    parts.append(', '.join(cnt))
    for k in sorted({d['mx'] for d in mx}):
        m = [d for d in mx if d['mx'] == k]
        parts.append(f'{len(m)} theo {MX_VI[k].replace("Ma trận", "ma trận")}')
    return len(ds), '; '.join(parts)
# gộp các lớp liền nhau có cùng thành phần đề thành một hàng
_rows = []
for g in HK1_G:
    if _rows and _rows[-1][1] == _gom(g) and _kieu(_rows[-1][0][-1]) == _kieu(g):
        _rows[-1][0].append(g)
    else:
        _rows.append(([g], _gom(g)))
HK1_ROWS = ''.join(
    f'          <tr><td>{_dai(gs)}</td><td>{n} đề</td><td>{gom}</td></tr>\n'
    for gs, (n, gom) in _rows)
_tl, _tn = HK1_CT['tl'], HK1_CT['tn']
_gtl = [g for g in HK1_G if _kieu(g) == 'tl']; _gtn = [g for g in HK1_G if _kieu(g) == 'tn']
def _o(n, dv, d): return f'{n} {dv}<small>{d} điểm</small>' if n else '<span class="muted">không có</span>'
# phần cấu trúc đề dùng chung cho hai trang đề ôn học kì (dữ liệu: ds.json, thời gian và điểm theo TH_DE, thKhung trong core01de.js)
CT_FACTS = f'''      <div class="facts f4">
        <div class="fact"><b>Lớp 1 – 5</b><span>35 – 40 phút, {sum(HK1_CT['th'])} – {sum(HK1_CT['th1'])} câu</span></div>
        <div class="fact"><b>Lớp 6 – 12</b><span>90 phút, {min(sum(_tl), sum(_tn))} – {max(sum(_tl), sum(_tn))} câu</span></div>
        <div class="fact"><b>3 mức độ</b><span>xếp dễ đến khó</span></div>
        <div class="fact"><b>Có Word</b><span>để sửa đề</span></div>
      </div>
'''
CT_TH = f'''      <h3 class="sec-h3">Số câu và điểm, lớp 1 – 5</h3>
      <div class="tblwrap"><table class="ctab">
        <thead><tr><th>Phần</th><th>Lớp 1<small>35 phút</small></th><th>Lớp <span class="nw">2 – 5</span><small>40 phút</small></th></tr></thead>
        <tbody>
          <tr><td>I. Trắc nghiệm<small>0,5 đ mỗi câu</small></td><td>{_o(HK1_CT['th1'][0], 'câu', 3)}</td><td>{_o(HK1_CT['th'][0], 'câu', 3)}</td></tr>
          <tr><td>II. Tự luận<small>1 – 2 đ mỗi câu</small></td><td>{_o(HK1_CT['th1'][3], 'câu', 7)}</td><td>{_o(HK1_CT['th'][3], 'câu', 7)}</td></tr>
          <tr class="tong"><td>Cả đề</td><td>{sum(HK1_CT['th1'])} câu<small>10 điểm</small></td><td>{sum(HK1_CT['th'])} câu<small>10 điểm</small></td></tr>
        </tbody>
      </table></div>
      <p class="note">Thông tư 27/2020 quy định ba mức và thang điểm 10 cho tiểu học, không ấn định số câu hay tỉ lệ điểm từng phần. Khung trên do Xưởng đề chọn, trường có ma trận riêng thì sửa trên bản Word.</p>
'''
HK1 = chon_lop(HK1_G) + ''.join(_hk1_sec(g) for g in HK1_G) + LOP_JS + f"""    <details class="ctde" id="cau-truc">
      <summary>Cấu trúc đề và số đề từng lớp</summary>
{CT_FACTS}      <h3 class="sec-h3">Số câu và điểm, lớp 6 – 12</h3>
      <div class="tblwrap"><table class="ctab">
        <thead><tr><th>Phần</th><th>Lớp {_dai(_gtl)}<small>có tự luận</small></th><th>Lớp {_dai(_gtn)}<small>kiểu đề tốt nghiệp</small></th></tr></thead>
        <tbody>
          <tr><td>I. Nhiều lựa chọn<small>0,25 đ mỗi câu</small></td><td>{_o(_tl[0], 'câu', 3)}</td><td>{_o(_tn[0], 'câu', 3)}</td></tr>
          <tr><td>II. Đúng sai<small>1 đ mỗi câu, 4 ý</small></td><td>{_o(_tl[1], 'câu', _tl[1])}</td><td>{_o(_tn[1], 'câu', _tn[1])}</td></tr>
          <tr><td>III. Trả lời ngắn<small>0,5 đ mỗi câu</small></td><td>{_o(_tl[2], 'câu', _tl[2] // 2)}</td><td>{_o(_tn[2], 'câu', _tn[2] // 2)}</td></tr>
          <tr><td>IV. Tự luận</td><td>{_o(_tl[3], 'bài', 3)}</td><td>{_o(_tn[3], 'bài', 3)}</td></tr>
          <tr class="tong"><td>Cả đề</td><td>{sum(_tl)} câu<small>10 điểm</small></td><td>{sum(_tn)} câu<small>10 điểm</small></td></tr>
        </tbody>
      </table></div>
{CT_TH}      <h3 class="sec-h3">Số đề từng lớp</h3>
      <div class="tblwrap"><table class="ctab ctab-ds">
        <thead><tr><th>Lớp</th><th>Số đề</th><th>Gồm</th></tr></thead>
        <tbody>
{HK1_ROWS}        </tbody>
      </table></div>
      <p class="note">Các đề cùng lớp được chọn để ít trùng dạng câu. Đề Nâng cao có câu mở rộng ngoài sách, đáp án có ghi chú. Cần thêm đề cùng cấu trúc: mở <a href="./">trang tạo đề</a>, chọn lớp, Cuối kì I rồi đổi mã đề.</p>
    </details>
"""
# Lời mời xem bộ phiếu hiện sau khi bấm tải đề (bản cho trang tạo đề ở src/site.js, chung kiểu .moibar trong src/head.html)
MOI_BO = {6: 'học kì II', 7: 'học kì II', 8: 'học kì II', 9: 'ôn thi vào 10', 10: 'học kì II', 11: 'học kì II', 12: 'ôn thi tốt nghiệp'}
MOI_CSS = '\n' + re.search(r'/\*MOIBAR\*/(.*?)/\*/MOIBAR\*/', _HEAD, re.S).group(1).strip() + '\n'
# Đếm lượt mở các trang đề ôn và lượt tải theo loại file, lớp, kì (không cookie, không gửi thông tin cá nhân):
# tai-pdf/9-ck1, tai-word/6-ck1, tai-zip/12-tn … cùng kiểu đường dẫn sự kiện với trang tạo đề để trang Thống kê đọc được.
GC_ON = """<script>
(function(){
  window.goatcounter={path:function(p){return p.split('?')[0]}};
  var s=document.createElement('script');s.async=true;s.src='https://gc.zgo.at/count.js';
  s.dataset.goatcounter='https://xuongdetoan1.goatcounter.com/count';document.head.appendChild(s);
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[download]');if(!a)return;
    var h=a.getAttribute('href'),m=/^de-on-(hk1|hk2|tn|vao-10)\\/(?:Toan(\\d+)_)?.*\\.(pdf|docx|zip)$/.exec(h);if(!m)return;
    var loai={pdf:'tai-pdf',docx:'tai-word',zip:'tai-zip'}[m[3]],ki={hk1:'ck1',hk2:'ck2',tn:'tn','vao-10':'tn'}[m[1]];
    try{if(window.goatcounter&&window.goatcounter.count)window.goatcounter.count({path:loai+'/'+(m[2]||(m[1]==='vao-10'?9:12))+'-'+ki,title:loai,event:true})}catch(_){}
    moi(m[2]||(m[1]==='vao-10'?9:12),ki);
  });
  var BO=@@MOI@@,da=false;
  function moi(lop,ki){
    if(da||!BO[lop])return;da=true;
    var d=document.createElement('div');d.className='moibar';d.setAttribute('role','status');
    d.innerHTML='<p>Đang tải đề về máy. Muốn luyện chắc từng chủ đề? <a href="ban-phieu.html#toan-'+lop+'">Xem bộ phiếu Toán '+lop+' '+BO[lop]+', có lời giải từng bước</a></p><button type="button" aria-label="Đóng lời mời">×</button>';
    d.querySelector('button').onclick=function(){d.remove()};
    d.querySelector('a').onclick=function(){try{window.goatcounter.count({path:'moi-phieu/'+lop+'-'+ki,title:'moi-phieu',event:true})}catch(_){}};
    document.body.appendChild(d);
  }
})();
</script>
""".replace('@@MOI@@', json.dumps({str(k): v for k, v in MOI_BO.items()}, ensure_ascii=False))
for _g in MOI_BO:
    assert _g in _MOI_PHIEU, _g
ghi('de-on-hk1.html', page('de-on-hk1.html', f'Đề ôn thi học kì I Toán 1 – 12 có đáp án – Xưởng đề Toán',
    f'Tải {N_DE} đề ôn thi cuối học kì I môn Toán lớp 1 đến lớp 12 sách Kết nối tri thức, có đáp án và lời giải chi tiết, bản PDF và Word, tải trọn bộ theo lớp.',
    'Đề ôn thi học kì I', f'{N_DE} đề ôn thi cuối học kì I môn Toán từ lớp {HK1_G[0]} đến lớp {HK1_G[-1]} theo sách Kết nối tri thức, kèm đáp án và lời giải chi tiết. Tải từng đề (PDF) hoặc trọn bộ một lớp (PDF và Word).',
    HK1, css=LOP_CSS + MOI_CSS,
    og_img='og-de-on-hk1.png', og_alt='Trang 1 của đề ôn thi học kì I Toán 3, 9, 12', cuoi=GC_ON))

# ---------- hai trang bộ 15 đề (tốt nghiệp THPT, vào lớp 10): dùng chung khung ----------
# Đầu trang có nút tải cả bộ; ô chọn mở từng mức đề hoặc phần đọc đề trên trang, chọn phần nào chỉ hiện phần đó
# (#muc-chuan, #xem-de, #cau-5 mở thẳng đúng phần; #cau-truc mở phần cấu trúc đề). Tắt JavaScript thì hiện đủ mọi phần.
BO_CSS = '''
#tai-ve{margin:18px 0 0;max-width:none}
.lop+.note,script+.note{margin-top:22px}
'''
BO_JS = """    <script>
    (function(){
      var o=document.getElementById('chonPhan');
      function mo(id){
        document.querySelectorAll('.lop').forEach(function(x){x.classList.toggle('mo',x.id===id)});
        o.value=id;
      }
      function theoLink(){
        var e=location.hash&&document.getElementById(location.hash.slice(1)),b=e&&e.closest('.lop');
        if(b){var an=!b.classList.contains('mo');mo(b.id);if(an)e.scrollIntoView()}
        else if(e&&e.id==='cau-truc')e.open=true;
      }
      o.addEventListener('change',function(){mo(o.value);history.replaceState(null,'','#'+o.value)});
      addEventListener('hashchange',theoLink);
      addEventListener('DOMContentLoaded',theoLink);
      theoLink();
    })();
    </script>
"""
def trang_bo(ds, muc, f, sach, trang_sach, z, xem, ten_xem, moi, ct):
    """Thân trang bộ đề: nút tải, ô chọn, các mức đề, đọc đề trên trang, lời mời xem phiếu, cấu trúc đề (gập)."""
    n, mb = len(ds), lambda t: _kb(t).replace(' ', '&nbsp;')
    phan, opt = '', []
    for k, ten, mota in muc:
        d_k = [d for d in ds if d['diff'] == k]
        i, nhan = f'muc-{k.replace("_", "-")}', f'{ten}: đề số {d_k[0]["so"]} – {d_k[-1]["so"]}'
        hang = ''.join(_hang(f'Đề số {d["so"]}', f'{d["trang"]} trang<span class="rong">, đáp án và lời giải {d["trangDA"]} trang</span>',
                             [('Đề', f'{f}{d["so"]}.pdf'), ('Đáp án', f'{f}{d["so"]}_Dap-an.pdf')]) for d in d_k)
        phan += f'    <section class="lop" id="{i}">\n      <h2>{nhan}</h2>\n      <p class="muted">{mota}</p>\n      <ul class="dsde">\n{hang}      </ul>\n    </section>\n'
        opt.append((i, nhan))
    d, xem_html = de_xem(xem, ten_xem, f, ' class="lop"')
    opt.append(('xem-de', f'Đọc đề số {d["so"]} ngay trên trang'))
    return (f"    <script>document.documentElement.classList.add('js')</script>\n"
            f'    <p id="tai-ve"><a class="btnlink" href="{sach}" download>Tải sách {n} đề (PDF, {trang_sach} trang, {mb(sach)})</a>'
            f'<a class="btnlink alt" href="{z}" download>Tải trọn bộ PDF và Word ({mb(z)})</a></p>\n'
            f'    <noscript><nav class="toc" aria-label="Mục lục">{"".join(f"""<a href="#{i}">{t}</a>""" for i, t in opt)}<a href="#cau-truc">Cấu trúc đề</a></nav></noscript>\n'
            f'    <div class="chonlop"><label for="chonPhan">Tải từng đề, hoặc đọc một đề ngay trên trang</label>'
            f'<span><select id="chonPhan" autocomplete="off"><option value="" disabled selected hidden>Bấm để chọn</option>'
            + ''.join(f'<option value="{i}">{t}</option>' for i, t in opt) + '</select></span></div>\n'
            + phan + xem_html + BO_JS + f'    <p class="note">{moi}</p>\n'
            f'    <details class="ctde" id="cau-truc">\n      <summary>Cấu trúc đề, sách và file nén gồm gì</summary>\n{ct}    </details>\n')

# ---------- bộ 15 đề ôn thi tốt nghiệp THPT (thư mục de-on-tn/) ----------
# Xuất từ bộ sinh đề (đề 12tn) bằng Playwright, sửa đầu đề thành "BỘ 15 ĐỀ ÔN THI / TỐT NGHIỆP THPT 2027", "ĐỀ SỐ n".
# Danh sách ở de-on-tn/ds.json; sách ghép (bìa, mục lục, 15 đề, lời giải, bảng đáp án nhanh) và file nén PDF + Word.
TN_DS = json.loads((ROOT / 'de-on-tn' / 'ds.json').read_text(encoding='utf8'))
for d in TN_DS:
    assert int(d['q']) == sum(HK1_CT['tn']), (d['so'], d['q'])
TN_BOOK, TN_ZIP = 'de-on-tn/Bo-15-de-on-thi-TN-THPT-2027.pdf', 'de-on-tn/Toan12_TN_tron-bo.zip'
TN_TRANG_SACH = 114   # số trang của sách ghép; đổi khi ghép lại sách
TN_MUC = [('co_ban', 'Cơ bản', 'Làm quen cấu trúc và cách tính điểm, chắc các câu nhận biết, thông hiểu.'),
          ('chuan', 'Chuẩn', 'Độ khó gần đề thi chính thức, có câu thực tế ở Phần II, III.'),
          ('nang_cao', 'Nâng cao', 'Thêm câu vận dụng: xác suất có điều kiện, tối ưu, hình học không gian.')]
_n = len(TN_DS)
_CT = f"""      <div class="facts f4">
        <div class="fact"><b>{_n} đề</b><span>xếp từ dễ đến khó</span></div>
        <div class="fact"><b>90 phút</b><span>thang điểm 10</span></div>
        <div class="fact"><b>{_n * 22} câu</b><span>đều có lời giải</span></div>
        <div class="fact"><b>Có Word</b><span>để sửa, trộn đề</span></div>
      </div>
      <p>Theo cấu trúc đề thi tốt nghiệp THPT môn Toán từ năm 2025 (năm 2026 giữ nguyên). Nếu Bộ Giáo dục và Đào tạo công bố thay đổi cho năm 2027, bộ đề sẽ được cập nhật.</p>
      <div class="tblwrap"><table class="ctab">
        <thead><tr><th>Phần</th><th>Số câu</th><th>Điểm</th></tr></thead>
        <tbody>
          <tr><td>I. Nhiều lựa chọn<small>0,25 đ mỗi câu</small></td><td>12 câu</td><td>3 điểm</td></tr>
          <tr><td>II. Đúng sai<small>mỗi câu 4 ý: đúng 1 ý 0,1 đ; 2 ý 0,25 đ; 3 ý 0,5 đ; 4 ý 1 đ</small></td><td>4 câu</td><td>4 điểm</td></tr>
          <tr><td>III. Trả lời ngắn<small>0,5 đ mỗi câu, đáp số không quá 4 kí tự</small></td><td>6 câu</td><td>3 điểm</td></tr>
          <tr class="tong"><td>Cả đề</td><td>22 câu</td><td>10 điểm</td></tr>
        </tbody>
      </table></div>
      <p class="note">{_n} đề được chọn để ít trùng dạng câu nhất (228 dạng khác nhau, không câu nào lặp lại nguyên văn), phủ các chủ đề của đề thi: ứng dụng đạo hàm, nguyên hàm – tích phân, toạ độ và hình học không gian, thống kê, tổ hợp – xác suất, lượng giác, dãy số, mũ – lôgarit. Cần thêm đề cùng cấu trúc: mở <a href="./">trang tạo đề</a>, chọn lớp 12, Ôn thi TN THPT rồi đổi mã đề.</p>
      <p class="note">Sách gồm bìa, cách dùng, mục lục, {_n} đề, đáp án và lời giải chi tiết, bảng đáp án nhanh {_n} đề và bảng theo dõi điểm. File nén có đề và đáp án của từng đề, bản PDF và Word (thầy cô sửa, trộn, in cho lớp).</p>
"""
TN = trang_bo(TN_DS, TN_MUC, 'de-on-tn/Toan12_TN_De', TN_BOOK, TN_TRANG_SACH, TN_ZIP, 'tn-12', 'Đọc ngay: đề ôn thi tốt nghiệp THPT số {so}',
    'Học sinh muốn làm đề ngay trên máy, có điểm từng chủ đề và bài cần học lại: <a href="on-thi-tot-nghiep.html">trang ôn thi tốt nghiệp môn Toán</a>. Muốn luyện chắc từng chủ đề? Xem <a href="ban-phieu.html#toan-12">bộ 6 phiếu Toán 12 theo chủ đề của đề thi, có lời giải từng câu</a>.', _CT)
ghi('de-on-tn.html', page('de-on-tn.html', f'{_n} đề ôn thi tốt nghiệp THPT 2027 môn Toán có lời giải',
    f'Tải miễn phí {_n} đề ôn thi tốt nghiệp THPT 2027 môn Toán, cấu trúc mới 12 + 4 + 6 câu, từ Cơ bản đến Nâng cao, có lời giải chi tiết, bản PDF và Word.',
    'Đề ôn thi tốt nghiệp THPT', f'{_n} đề ôn thi tốt nghiệp THPT 2027 môn Toán, xếp từ dễ đến khó, câu nào cũng có lời giải chi tiết. Miễn phí: tải cả sách, trọn bộ có bản Word để sửa, hoặc từng đề.',
    TN, css=LOP_CSS + DEXEM_CSS + BO_CSS + MOI_CSS,
    og_img='og-de-on-tn.png', og_alt='Trang 1 của đề ôn thi tốt nghiệp THPT 2027 môn Toán', cuoi=GC_ON))

# ---------- đề ôn thi cuối học kì II (thư mục de-on-hk2/) ----------
# Do tools/xuat-de-on-hk2.js xuất từ bộ sinh đề của trang (kì "Cuối kì II"), danh sách ở de-on-hk2/ds.json; mỗi lớp có file nén
# Toan<lớp>_HK2_tron-bo.zip chứa đủ đề, đáp án bản PDF và Word. Cấu trúc đề như học kì I (HK1_CT, _kieu).
HK2_CH = {
    1: ('', 'Các số trong phạm vi 100; Độ dài và đo độ dài; Phép cộng, phép trừ (không nhớ) trong phạm vi 100; Thời gian, giờ và lịch; Ôn tập cuối năm'),
    2: ('', 'Phép nhân, phép chia; Làm quen với hình khối; Các số trong phạm vi 1000; Độ dài và đơn vị đo độ dài, tiền Việt Nam; Phép cộng, phép trừ trong phạm vi 1000; Làm quen với yếu tố thống kê, xác suất'),
    3: ('', 'Các số đến 10 000; Chu vi, diện tích một số hình phẳng; Cộng, trừ, nhân, chia trong phạm vi 10 000; Các số đến 100 000; Cộng, trừ, nhân, chia trong phạm vi 100 000; Xem đồng hồ, tháng – năm, tiền Việt Nam; Làm quen với yếu tố thống kê, xác suất'),
    4: ('', 'Phép nhân và phép chia; Làm quen với yếu tố thống kê, xác suất; Phân số; Phép cộng, phép trừ phân số; Phép nhân, phép chia phân số'),
    5: ('', 'Tỉ số và các bài toán liên quan; Thể tích, đơn vị đo thể tích; Diện tích và thể tích của một số hình khối; Số đo thời gian, vận tốc, các bài toán liên quan đến chuyển động đều; Một số yếu tố thống kê và xác suất'),
    6: ('VI – IX', 'Phân số; Số thập phân; Những hình hình học cơ bản; Dữ liệu và xác suất thực nghiệm'),
    7: ('VI – X', 'Tỉ lệ thức và đại lượng tỉ lệ; Biểu thức đại số và đa thức một biến; Làm quen với biến cố và xác suất của biến cố; Quan hệ giữa các yếu tố trong một tam giác; Một số hình khối trong thực tiễn'),
    8: ('VI – X', 'Phân thức đại số; Phương trình bậc nhất và hàm số bậc nhất; Mở đầu về tính xác suất của biến cố; Tam giác đồng dạng; Một số hình khối trong thực tiễn'),
    9: ('VI – X', 'Hàm số y = ax² (a ≠ 0), phương trình bậc hai một ẩn; Tần số và tần số tương đối; Xác suất của biến cố trong một số mô hình xác suất đơn giản; Đường tròn ngoại tiếp và đường tròn nội tiếp; Một số hình khối trong thực tiễn'),
    10: ('VI – IX', 'Hàm số, đồ thị và ứng dụng; Phương pháp toạ độ trong mặt phẳng; Đại số tổ hợp; Tính xác suất theo định nghĩa cổ điển'),
    11: ('VI – IX', 'Hàm số mũ và hàm số lôgarit; Quan hệ vuông góc trong không gian; Các quy tắc tính xác suất; Đạo hàm'),
    12: ('IV – VI', 'Nguyên hàm và tích phân; Phương pháp toạ độ trong không gian; Xác suất có điều kiện'),
}
HK2_DS = json.loads((ROOT / 'de-on-hk2' / 'ds.json').read_text(encoding='utf8'))
HK2_G = sorted(int(g) for g in HK2_DS)
for g in HK2_G:
    for d in HK2_DS[str(g)]:
        assert int(d['q']) == sum(HK1_CT[_kieu(g)]), (g, d['so'], d['q'])
def hk2_trang(g): return f'de-thi-hoc-ki-2-toan-{g}.html'
def _hk2_sec(g):
    ds = HK2_DS[str(g)]
    hang = ''.join(_hang_ma(d, f'de-on-hk2/Toan{g}_HK2_De{d["so"]}') for d in ds)
    return _lop_sec(g, f'{"Chương " + HK2_CH[g][0] if HK2_CH[g][0] else "Chủ đề"}: {HK2_CH[g][1]}', len(ds),
                    f'de-on-hk2/Toan{g}_HK2_tron-bo.zip', hang, f'<a class="btnlink alt" href="{hk2_trang(g)}">Đọc một đề có lời giải, không cần tải</a>')
N_DE2 = sum(len(v) for v in HK2_DS.values())
_g2tl = [g for g in HK2_G if _kieu(g) == 'tl']; _g2tn = [g for g in HK2_G if _kieu(g) == 'tn']
def _gom2(g):
    ds = HK2_DS[str(g)]
    return len(ds), ', '.join(f'{sum(1 for d in ds if d["diff"] == k)} {v}' for k, v in DIFF_VI.items())
_rows2 = []
for g in HK2_G:
    if _rows2 and _rows2[-1][1] == _gom2(g):
        _rows2[-1][0].append(g)
    else:
        _rows2.append(([g], _gom2(g)))
HK2_ROWS = ''.join(f'          <tr><td>{_dai(gs)}</td><td>{n} đề</td><td>{gom}</td></tr>\n' for gs, (n, gom) in _rows2)
HK2 = chon_lop(HK2_G) + ''.join(_hk2_sec(g) for g in HK2_G) + LOP_JS + f"""    <details class="ctde" id="cau-truc">
      <summary>Cấu trúc đề và số đề từng lớp</summary>
{CT_FACTS}      <p>Phạm vi: các chương (tiểu học: chủ đề) học trong học kì II (sách tập hai) theo sách Kết nối tri thức, ghi ở đầu danh sách đề từng lớp.</p>
      <h3 class="sec-h3">Số câu và điểm, lớp 6 – 12</h3>
      <div class="tblwrap"><table class="ctab">
        <thead><tr><th>Phần</th><th>Lớp {_dai(_g2tl)}<small>có tự luận</small></th><th>Lớp {_dai(_g2tn)}<small>kiểu đề tốt nghiệp</small></th></tr></thead>
        <tbody>
          <tr><td>I. Nhiều lựa chọn<small>0,25 đ mỗi câu</small></td><td>{_o(_tl[0], 'câu', 3)}</td><td>{_o(_tn[0], 'câu', 3)}</td></tr>
          <tr><td>II. Đúng sai<small>1 đ mỗi câu, 4 ý</small></td><td>{_o(_tl[1], 'câu', _tl[1])}</td><td>{_o(_tn[1], 'câu', _tn[1])}</td></tr>
          <tr><td>III. Trả lời ngắn<small>0,5 đ mỗi câu</small></td><td>{_o(_tl[2], 'câu', _tl[2] // 2)}</td><td>{_o(_tn[2], 'câu', _tn[2] // 2)}</td></tr>
          <tr><td>IV. Tự luận</td><td>{_o(_tl[3], 'bài', 3)}</td><td>{_o(_tn[3], 'bài', 3)}</td></tr>
          <tr class="tong"><td>Cả đề</td><td>{sum(_tl)} câu<small>10 điểm</small></td><td>{sum(_tn)} câu<small>10 điểm</small></td></tr>
        </tbody>
      </table></div>
{CT_TH}      <h3 class="sec-h3">Số đề từng lớp</h3>
      <div class="tblwrap"><table class="ctab ctab-ds">
        <thead><tr><th>Lớp</th><th>Số đề</th><th>Gồm</th></tr></thead>
        <tbody>
{HK2_ROWS}        </tbody>
      </table></div>
      <p class="note">Các đề cùng lớp được chọn để ít trùng dạng câu. Đề Nâng cao có câu mở rộng ngoài sách, đáp án có ghi chú. Cần thêm đề cùng cấu trúc: mở <a href="./">trang tạo đề</a>, chọn lớp, Cuối kì II (lớp 1 – 5: Cuối năm) rồi đổi mã đề. Đề học kì I ở trang <a href="de-on-hk1.html">Đề ôn thi học kì I</a>.</p>
    </details>
"""
ghi('de-on-hk2.html', page('de-on-hk2.html', f'Đề ôn thi học kì II Toán 1 – 12 có đáp án – Xưởng đề Toán',
    f'Tải {N_DE2} đề ôn thi cuối học kì II môn Toán lớp 1 đến lớp 12 sách Kết nối tri thức, có đáp án và lời giải chi tiết, bản PDF và Word, tải trọn bộ theo lớp.',
    'Đề ôn thi học kì II', f'{N_DE2} đề ôn thi cuối học kì II (cuối năm) môn Toán từ lớp {HK2_G[0]} đến lớp {HK2_G[-1]} theo sách Kết nối tri thức, kèm đáp án và lời giải chi tiết. Tải từng đề (PDF) hoặc trọn bộ một lớp (PDF và Word).',
    HK2, css=LOP_CSS + MOI_CSS,
    og_img='og-de-on-hk2.png', og_alt='Trang 1 của đề ôn thi học kì II Toán 4, 9, 11', cuoi=GC_ON))

# ---------- trang đề thi học kì II của từng lớp: một đề đọc ngay trên trang, danh sách tải 10 đề ----------
def _hk2_lop(g):
    ds, f, z = HK2_DS[str(g)], f'de-on-hk2/Toan{g}_HK2_De', f'de-on-hk2/Toan{g}_HK2_tron-bo.zip'
    ten, n = (f'Toán lớp {g}' if g < 6 else f'Toán {g}'), len(ds)
    c = HK1_CT[_kieu(g)]
    cau = (f'{c[0]} câu trắc nghiệm và {c[3]} câu tự luận' if g < 6 else
           f'{c[0]} câu nhiều lựa chọn, {c[1]} câu đúng sai, {c[2]} câu trả lời ngắn' + (f', {c[3]} câu tự luận' if c[3] else ', không có tự luận (như đề tốt nghiệp THPT)'))
    d, xem = de_xem(f'ck2-{g}', f'Đề thi học kì II {ten}, đề số {{so}}', f)
    khac = ''.join(f'<a href="{hk2_trang(k)}">Lớp {k}</a>' for k in HK2_G if k != g)
    on = {9: '<li><a href="de-on-vao-10.html">15 đề ôn thi vào lớp 10 môn Toán</a></li>', 12: '<li><a href="de-on-tn.html">15 đề ôn thi tốt nghiệp THPT môn Toán</a></li>'}.get(g, '')
    body = f"""    <p class="taibo"><a class="btnlink alt" href="{z}" download>Tải trọn bộ {n} đề (PDF và Word, {_kb(z)})</a></p>
{xem}    <section id="pham-vi">
      <h2>Đề ra những gì</h2>
      <ul>
        <li>{"Chương " + HK2_CH[g][0] + " sách" if HK2_CH[g][0] else "Các chủ đề của sách"} Kết nối tri thức tập hai: {HK2_CH[g][1]}.</li>
        <li>Mỗi đề {sum(c)} câu, thang điểm 10: {cau}. Thời gian {d["phut"]} phút.</li>
        <li>Trường mình ra đề theo cấu trúc khác? <a href="./?lop={g}&amp;ki=ck2">Tạo đề {ten} riêng</a>, đổi được cấu trúc, độ khó và mã đề.</li>
      </ul>
    </section>
    <section id="tai-ve">
      <h2>Tải {n} đề thi học kì II {ten}</h2>
      <ul class="dsde">
{"".join(_hang_ma(x, f'{f}{x["so"]}') for x in ds)}      </ul>
{_MOI_PHIEU.get(g, "")}    </section>
    <section id="xem-them">
      <h2>Xem thêm</h2>
      <ul>
        {on}<li><a href="de-on-hk1.html#lop-{g}">Đề ôn thi học kì I {ten}</a></li>
        <li><a href="./?tuluyen=1">Học sinh tự luyện {ten} trên điện thoại, chấm ngay từng câu</a></li>
      </ul>
      <p class="muted">Đề thi học kì II Toán lớp khác:</p>
      <nav class="toc" aria-label="Đề học kì II lớp khác">{khac}</nav>
    </section>
"""
    fn = hk2_trang(g)
    ghi(fn, page(fn, f'Đề thi học kì 2 {ten} có đáp án, lời giải ({n} đề)',
        f'{n} đề thi học kì 2 {ten} sách Kết nối tri thức có đáp án và lời giải chi tiết. Đọc một đề đầy đủ ngay trên trang, tải miễn phí cả bộ PDF và Word.',
        f'Đề thi học kì II {ten} có đáp án', f'{n} đề thi cuối học kì II {ten} theo sách Kết nối tri thức, câu nào cũng có lời giải. Đề số {d["so"]} đọc được ngay bên dưới, các đề khác tải về miễn phí.',
        body, css=LOP_CSS + DEXEM_CSS + MOI_CSS, toc=[('xem-de', f'Đề số {d["so"]}'), ('tai-ve', 'Tải các đề khác'), ('xem-them', 'Lớp khác')],
        og_img='og-de-on-hk2.png', og_alt='Trang 1 của đề ôn thi học kì II Toán 4, 9, 11', cuoi=GC_ON))
for g in HK2_G:
    _hk2_lop(g)

# ---------- trang bán phiếu có lời giải: bảy bộ Toán 6 – 12, mỗi bộ 6 phiếu và 2 đề thi thử (thư mục ban-phieu/) ----------
# Sản phẩm trả phí: KHÔNG đưa file phiếu đầy đủ hay đáp án vào kho (kho công khai). Chỉ có ảnh trang 1 mỗi phiếu
# (ban-phieu/toan<lớp>-phieu<số>-trang1.webp, toan<lớp>-dethithu1-trang1.webp, đóng dấu "Bản xem trước") và một câu lời giải mẫu viết sẵn dưới đây.
# SỐ ZALO: sửa BAN_ZALO ở đầu file rồi chạy lại build.sh. Để trống thì nút mua bị mờ.
BAN_GIA = '50.000 đ'
_zl = ''.join(ch for ch in BAN_ZALO if ch.isdigit())
BAN_NUT = (f'<a class="btnlink" href="https://zalo.me/{_zl}" target="_blank" rel="noopener">Nhắn Zalo để mua</a>' if _zl
           else '<a class="btnlink off" aria-disabled="true">Nhắn Zalo để mua (chưa gắn số Zalo)</a>')
# Mã QR mở Zalo cho người xem trên máy tính: ở máy tính, link zalo.me bắt đăng nhập nên bấm nút không tới được khung chat. Dựng bằng src/qr.js.
def _qr_zalo():
    ma = "const fs=require('fs');console.log(eval(fs.readFileSync('qr.js','utf8')+';QR')" + f".svg('https://zalo.me/{_zl}',148))"
    svg = subprocess.run(['node', '-e', ma], cwd=ROOT / 'src', capture_output=True, text=True, encoding='utf8', check=True).stdout.strip()
    return re.sub(r'aria-label="[^"]*"', 'aria-label="Mã QR mở Zalo thầy Công"', svg)
ZALO_QR = f'<div class="zqr">{_qr_zalo()}<p>Đang dùng máy tính? Mở Zalo trên điện thoại, quét mã này hoặc tìm số <b class="nw">{BAN_ZALO}</b>.</p></div>' if _zl else ''
ZQR_CSS = '''
.zqr{display:none;align-items:center;gap:16px;margin:16px 0 0}
.zqr svg{flex:none;width:148px;height:148px;background:#fff;border:1px solid var(--line);border-radius:8px}
.zqr p{margin:0;max-width:22rem}
@media(min-width:760px){.zqr{display:flex}}
'''
# Mỗi bộ 6 phiếu (câu chính và 6 bài tự luyện) kèm 2 đề thi thử, phủ cả học kỳ II (lớp 9: ôn vào 10, lớp 12: ôn tốt nghiệp). File bán soạn ngoài kho này; khi file bán đổi
# thì đổi theo ở đây: tên phiếu, số câu, số trang, câu mẫu phải chép đúng từ file bán, ảnh trang 1 lấy thẳng từ PDF bán.
BAN_KIEU = {
    'tu_luan': ('mỗi phiếu 15 câu tự luận theo 3 mức độ', '15 câu tự luận chia 3 mức: 6 câu nhận biết, thông hiểu; 6 câu vận dụng; 3 câu vận dụng cao'),
    'bon_phan': ('mỗi phiếu 15 câu chia 4 phần', '6 câu nhiều lựa chọn, 2 câu đúng sai (mỗi câu 4 ý), 4 câu trả lời ngắn, 3 câu tự luận'),
    'ba_phan': ('mỗi phiếu 14 câu chia 3 phần như đề thi', '8 câu nhiều lựa chọn, 2 câu đúng sai (mỗi câu 4 ý), 4 câu trả lời ngắn'),
}
# kiểu đề thi thử của từng bộ: tên, mô tả ở danh sách phiếu
BAN_DE = {
    'hk': ('Đề thi thử học kỳ II số 1 và số 2', 'Mỗi đề 21 câu, 90 phút, phủ các chương học kỳ II: 12 câu nhiều lựa chọn, 2 câu đúng sai, 4 câu trả lời ngắn, 3 câu tự luận. Đáp án tự luận có điểm từng bước.'),
    'v10': ('Đề thi thử vào lớp 10 số 1 và số 2', 'Mỗi đề 18 câu, 120 phút: 12 câu trắc nghiệm 3 điểm, 6 bài tự luận 7 điểm, đáp án có điểm từng bước. Tỉnh chỉ thi tự luận thì dùng riêng phần tự luận.'),
    'tn12': ('Đề thi thử tốt nghiệp THPT số 1 và số 2', 'Mỗi đề 22 câu, 90 phút, đúng cấu trúc đề thi: 12 câu nhiều lựa chọn, 4 câu đúng sai, 6 câu trả lời ngắn.'),
}
_HK2 = lambda g, ch: {'de': 'hk', 'ten': f'Bộ 6 phiếu Toán {g} cả học kỳ II', 'muc': f'Toán {g} học kỳ II', 'loi': f'Mua bộ phiếu Toán {g} học kỳ II',
                      'pham': f'<b>Phạm vi:</b> đủ các chương học kỳ II, chương {ch} sách Toán {g} Kết nối tri thức.'}
# lớp -> bộ phiếu; phần giới thiệu từng bộ dựng ở _bo_sec
BAN_BO = {
    6: {**_HK2(6, 'VI – IX'), 'kieu': 'tu_luan', 'cau_so': 90, 'phut': '75 – 90', 'trang': (13, 18),
        'phieu': [('Phân số và so sánh phân số', 'Rút gọn, quy đồng, sắp thứ tự, so sánh không cần quy đồng, tìm n để phân số là số nguyên.'),
                  ('Phép tính với phân số, hai bài toán về phân số', 'Bốn phép tính, tính hợp lí, tìm x, bài vòi nước, bài bán trứng, tổng dãy phân số.'),
                  ('Số thập phân và tỉ số phần trăm', 'Tính toán, làm tròn, ước lượng, tỉ lệ bản đồ, giảm giá hai lần, tiền nước theo bậc, bài phơi thóc.'),
                  ('Điểm, đường thẳng, đoạn thẳng', 'Tia, trung điểm, tính độ dài, bài trồng cây, số trận đấu, bài phải xét hai trường hợp.'),
                  ('Góc và số đo góc', 'Đọc thước đo góc có hình vẽ, loại góc, tính số đo góc, góc giữa hai kim đồng hồ, đếm góc.'),
                  ('Dữ liệu và xác suất thực nghiệm', 'Bảng số liệu, biểu đồ tranh, biểu đồ cột, dữ liệu không hợp lí, xác suất thực nghiệm khi gieo xúc xắc, tung đồng xu.')],
        'cau': 'Câu 14, Phiếu 3 (mức vận dụng cao)',
        'mau': """<p><b>Đề.</b> Thóc mới gặt chứa 20% nước. Đem phơi 172 kg thóc đó thì được thóc khô chứa 14% nước. Hỏi thu được bao nhiêu ki-lô-gam thóc khô?</p>
        <p><b>Lời giải.</b> Khi phơi, lượng nước giảm nhưng phần chất khô không đổi.</p>
        <p>Thóc mới gặt có 100% − 20% = 80% chất khô: 172 · 80% = 137,6 (kg).</p>
        <p>Trong thóc khô, chất khô chiếm 100% − 14% = 86%. Khối lượng thóc khô: 137,6 : 86% = <b>160 (kg)</b>.</p>
        <p class="sai"><b>Lỗi hay sai:</b> lấy 20% − 14% = 6% rồi tính 172 − 172 · 6%. Hai tỉ số phần trăm này tính trên hai khối lượng khác nhau.</p>"""},
    7: {**_HK2(7, 'VI – X'), 'kieu': 'tu_luan', 'cau_so': 90, 'phut': '75 – 90', 'trang': (12, 17),
        'phieu': [('Tỉ lệ thức và dãy tỉ số bằng nhau', 'Lập tỉ lệ thức, tìm x, y, z, bài đồng thau, bài ba góc tam giác, chứng minh tỉ lệ thức.'),
                  ('Đại lượng tỉ lệ thuận, đại lượng tỉ lệ nghịch', 'Nhận biết từ bảng số liệu, bánh răng, máy bơm, năng suất, chia theo tỉ lệ, vận tốc tăng 20%.'),
                  ('Biểu thức đại số và đa thức một biến', 'Giá trị biểu thức, cộng trừ nhân chia đa thức, tìm nghiệm, phép chia có dư, tìm hệ số.'),
                  ('Làm quen với biến cố và xác suất của biến cố', 'Biến cố chắc chắn, không thể, ngẫu nhiên; gieo xúc xắc, rút thẻ, vòng quay, so sánh khả năng.'),
                  ('Quan hệ giữa các yếu tố trong một tam giác', 'Góc và cạnh đối diện, bất đẳng thức tam giác, trọng tâm, đường phân giác, trung trực, bài chứng minh.'),
                  ('Hình hộp chữ nhật, hình lập phương, hình lăng trụ đứng', 'Diện tích, thể tích, bể cá, lều trại, sơn phòng, bể bơi đáy dốc, gấp hộp từ tấm bìa.')],
        'cau': 'Câu 14, Phiếu 2 (mức vận dụng cao)',
        'mau': """<p><b>Đề.</b> Một ô tô dự định đi từ A đến B với vận tốc không đổi. Nếu vận tốc tăng thêm 20% thì ô tô đến B sớm hơn dự định 30 phút. Tính thời gian ô tô dự định đi từ A đến B.</p>
        <p><b>Lời giải.</b> Gọi thời gian dự định là <i>t</i><sub>1</sub> (giờ), thời gian đi với vận tốc mới là <i>t</i><sub>2</sub> (giờ). Đổi 30 phút = 0,5 giờ.</p>
        <p>Vận tốc mới bằng 120% = 6/5 vận tốc dự định. Trên cùng quãng đường, vận tốc và thời gian tỉ lệ nghịch nên <i>t</i><sub>1</sub>/<i>t</i><sub>2</sub> = 6/5, tức là <i>t</i><sub>1</sub>/6 = <i>t</i><sub>2</sub>/5.</p>
        <p><i>t</i><sub>1</sub>/6 = <i>t</i><sub>2</sub>/5 = (<i>t</i><sub>1</sub> − <i>t</i><sub>2</sub>)/(6 − 5) = 0,5. Suy ra <i>t</i><sub>1</sub> = 6 · 0,5 = 3. Thời gian dự định là <b>3 giờ</b>.</p>
        <p class="sai"><b>Lỗi hay sai:</b> cho rằng thời gian giảm 20% và tính 0,5 : 20% = 2,5 giờ.</p>"""},
    8: {**_HK2(8, 'VI – X'), 'kieu': 'tu_luan', 'cau_so': 90, 'phut': '75 – 90', 'trang': (13, 19),
        'phieu': [('Phân thức đại số', 'Điều kiện xác định, rút gọn, bốn phép tính, tìm x nguyên để phân thức nguyên, bài vòi nước.'),
                  ('Phương trình bậc nhất một ẩn và giải bài toán bằng cách lập phương trình', 'Phương trình có mẫu số, tham số m, bài tuổi, chuyển động, giảm giá hai lần, nồng độ muối, năng suất.'),
                  ('Hàm số bậc nhất và đồ thị', 'Vẽ đồ thị, hệ số góc, hai đường thẳng song song và cắt nhau, điểm cố định, bài chọn hãng taxi.'),
                  ('Mở đầu về tính xác suất của biến cố', 'Kết quả thuận lợi, xác suất thực nghiệm, hai xúc xắc, tìm số bi, ước lượng số cá trong hồ.'),
                  ('Tam giác đồng dạng và định lí Pythagore', 'Ba trường hợp đồng dạng, đường cao tam giác vuông, bóng cột cờ, đo khoảng cách qua sông, bài chứng minh.'),
                  ('Hình chóp tam giác đều, hình chóp tứ giác đều', 'Trung đoạn, diện tích xung quanh, thể tích, kim tự tháp Louvre, lều trại, chậu cây.')],
        'cau': 'Câu 13, Phiếu 2 (mức vận dụng cao)',
        'mau': """<p><b>Đề.</b> Có 200 g dung dịch nước muối nồng độ 10%. Cần pha thêm bao nhiêu gam muối để được dung dịch nồng độ 20%?</p>
        <p><b>Lời giải.</b> Lượng muối ban đầu: 200 · 10% = 20 (g). Gọi lượng muối pha thêm là <i>x</i> (g, <i>x</i> &gt; 0). Khi đó dung dịch nặng 200 + <i>x</i> (g) và chứa 20 + <i>x</i> (g) muối.</p>
        <p>Nồng độ 20% nên 20 + <i>x</i> = 0,2(200 + <i>x</i>), tức là 20 + <i>x</i> = 40 + 0,2<i>x</i>, 0,8<i>x</i> = 20, <i>x</i> = 25 (thỏa mãn).</p>
        <p>Cần pha thêm <b>25 g muối</b>. Thử lại: 45 g muối trong 225 g dung dịch, 45 : 225 = 20%.</p>
        <p class="sai"><b>Lỗi hay sai:</b> nghĩ “tăng gấp đôi nồng độ thì thêm gấp đôi muối” và trả lời 20 g. Khi thêm muối, khối lượng dung dịch cũng tăng.</p>"""},
    9: {'ten': 'Bộ 6 phiếu Toán 9 ôn thi vào lớp 10', 'muc': 'Toán 9 ôn thi vào lớp 10', 'loi': 'Mua bộ phiếu Toán 9 ôn vào 10',
        'pham': '<b>Chưa có trong bộ:</b> bất đẳng thức và bài phân loại học sinh giỏi. Phần rút gọn biểu thức chứa căn nằm ở phiếu tặng cuối trang, gửi kèm khi mua bộ này.',
        'kieu': 'tu_luan', 'de': 'v10', 'cau_so': 90, 'phut': '75 – 120', 'trang': (13, 17),
        'them': 'Chọn 6 chủ đề hay gặp trong đề tuyển sinh. Mỗi tỉnh có cấu trúc đề riêng, nên đối chiếu với đề của tỉnh mình trước khi chọn.',
        'phieu': [('Giải bài toán bằng cách lập phương trình, hệ phương trình', 'Chuyển động, ca nô, vòi nước, năng suất, phần trăm tăng giảm, lối đi quanh vườn, bài doanh thu.'),
                  ('Phương trình bậc hai và hệ thức Viète', 'Công thức nghiệm, nhẩm nghiệm, biểu thức đối xứng, tìm tham số m, phương trình trùng phương.'),
                  ('Đường tròn: góc, tứ giác nội tiếp, tiếp tuyến', 'Độ dài cung, hình quạt, tứ giác nội tiếp, hai tiếp tuyến cắt nhau, chuỗi câu chứng minh như đề thi.'),
                  ('Hàm số y = ax² và tương giao với đường thẳng', 'Vẽ parabol, tọa độ giao điểm, tìm m để cắt tại hai điểm, diện tích tam giác, bài cổng parabol.'),
                  ('Hệ thức lượng trong tam giác vuông, hình trụ, hình nón, hình cầu', 'Tỉ số lượng giác, đo chiều cao, thang an toàn, lon nước, nón lá, bồn nước, thả bi vào cốc.'),
                  ('Thống kê và xác suất', 'Bảng tần số, tần số tương đối, ghép nhóm, hai xúc xắc, lấy bi, rút thẻ, xếp hàng.')],
        'cau': 'Câu 11, Phiếu 2 (mức vận dụng)',
        'mau': """<p><b>Đề.</b> Cho phương trình <i>x</i><sup>2</sup> − 2(<i>m</i> + 1)<i>x</i> + <i>m</i><sup>2</sup> + 3 = 0 (<i>m</i> là tham số). Tìm <i>m</i> để phương trình có hai nghiệm <i>x</i><sub>1</sub>, <i>x</i><sub>2</sub> thỏa mãn <i>x</i><sub>1</sub><sup>2</sup> + <i>x</i><sub>2</sub><sup>2</sup> = 22.</p>
        <p><b>Lời giải.</b> Phương trình có hai nghiệm khi Δ′ ≥ 0, tức là <i>m</i> ≥ 1. Theo hệ thức Viète: <i>S</i> = 2(<i>m</i> + 1), <i>P</i> = <i>m</i><sup>2</sup> + 3.</p>
        <p><i>x</i><sub>1</sub><sup>2</sup> + <i>x</i><sub>2</sub><sup>2</sup> = <i>S</i><sup>2</sup> − 2<i>P</i> = 4(<i>m</i> + 1)<sup>2</sup> − 2(<i>m</i><sup>2</sup> + 3) = 2<i>m</i><sup>2</sup> + 8<i>m</i> − 2.</p>
        <p>2<i>m</i><sup>2</sup> + 8<i>m</i> − 2 = 22, tức là <i>m</i><sup>2</sup> + 4<i>m</i> − 12 = 0, <i>m</i> = 2 hoặc <i>m</i> = −6. Đối chiếu <i>m</i> ≥ 1: chỉ nhận <b><i>m</i> = 2</b>.</p>
        <p>Thử lại: <i>x</i><sup>2</sup> − 6<i>x</i> + 7 = 0 có <i>S</i> = 6, <i>P</i> = 7, 36 − 14 = 22.</p>
        <p class="sai"><b>Lỗi hay sai:</b> giữ cả <i>m</i> = −6. Khi <i>m</i> = −6 thì Δ′ = −14 &lt; 0, phương trình vô nghiệm.</p>"""},
    10: {**_HK2(10, 'VI – IX'), 'kieu': 'bon_phan', 'cau_so': 90, 'phut': '75', 'trang': (12, 17),
         'phieu': [('Hàm số và hàm số bậc hai', 'Tập xác định, đỉnh, chiều biến thiên, nhận dạng và vẽ parabol, bài phí giao hàng, bài quán trà sữa.'),
                   ('Dấu của tam thức bậc hai, phương trình quy về phương trình bậc hai', 'Bất phương trình bậc hai, tham số m, phương trình chứa căn và bước thử lại, bài đường ống từ giàn khai thác.'),
                   ('Đường thẳng trong mặt phẳng tọa độ', 'Phương trình tổng quát, tham số, góc, khoảng cách, hình chiếu, đường cao, bài tàu và đèn biển.'),
                   ('Đường tròn và ba đường conic', 'Phương trình đường tròn, tiếp tuyến, elip, hypebol, parabol, bài ăng-ten chảo, bài cổng vòm.'),
                   ('Đại số tổ hợp', 'Quy tắc cộng, quy tắc nhân, hoán vị, chỉnh hợp, tổ hợp, nhị thức Newton, bài lập số và chọn người.'),
                   ('Xác suất theo định nghĩa cổ điển', 'Không gian mẫu, biến cố đối, xúc xắc, lấy bi, chọn người, kiểm tra phế phẩm, bài xổ số.')],
         'cau': 'Câu 15, Phiếu 1 (tự luận)',
         'mau': """<p><b>Đề.</b> Một quán trà sữa bán mỗi ngày 200 ly với giá 30 nghìn đồng/ly, chi phí cho mỗi ly là 10 nghìn đồng. Cứ tăng giá thêm 1 nghìn đồng/ly thì mỗi ngày bán ít đi 5 ly. Quán nên bán giá bao nhiêu một ly để lợi nhuận mỗi ngày lớn nhất?</p>
        <p><b>Lời giải.</b> Gọi <i>x</i> (nghìn đồng) là số tiền tăng thêm cho mỗi ly, 0 ≤ <i>x</i> ≤ 40. Lãi mỗi ly là 30 + <i>x</i> − 10 = 20 + <i>x</i>, số ly bán được là 200 − 5<i>x</i>.</p>
        <p><i>L</i>(<i>x</i>) = (20 + <i>x</i>)(200 − 5<i>x</i>) = −5<i>x</i><sup>2</sup> + 100<i>x</i> + 4 000, đạt giá trị lớn nhất tại <i>x</i> = 100/10 = 10.</p>
        <p><i>L</i>(10) = 30 · 150 = 4 500 (nghìn đồng). Quán nên bán <b>40 nghìn đồng một ly</b>, lợi nhuận mỗi ngày là 4,5 triệu đồng.</p>
        <p class="sai"><b>Lỗi hay sai:</b> trả lời giá bán 10 nghìn đồng. Số 10 chỉ là phần tăng thêm.</p>"""},
    11: {**_HK2(11, 'VI – IX'), 'kieu': 'bon_phan', 'cau_so': 90, 'phut': '75', 'trang': (14, 15),
         'phieu': [('Lũy thừa, lôgarit, hàm số mũ và hàm số lôgarit', 'Tính chất lũy thừa và lôgarit, tập xác định, chiều biến thiên, đồ thị, độ pH, bài gửi tiết kiệm lãi kép.'),
                   ('Phương trình, bất phương trình mũ và lôgarit', 'Đưa về cùng cơ số, đặt ẩn phụ, đối chiếu điều kiện, đổi chiều bất phương trình, bài chất phóng xạ, bài cường độ âm.'),
                   ('Đường thẳng vuông góc với mặt phẳng, góc trong không gian', 'Góc giữa hai đường thẳng, góc giữa đường thẳng và mặt phẳng, bài chứng minh vuông góc, bài dây căng cột cờ.'),
                   ('Hai mặt phẳng vuông góc, khoảng cách và thể tích', 'Góc nhị diện, khoảng cách từ điểm đến mặt phẳng, thể tích chóp, lăng trụ, chóp cụt, bài mái nhà kho.'),
                   ('Các quy tắc tính xác suất', 'Biến cố hợp, giao, xung khắc, độc lập, công thức cộng, công thức nhân, bài xạ thủ, máy bơm, trận chung kết.'),
                   ('Đạo hàm', 'Quy tắc tính đạo hàm, hàm hợp, tiếp tuyến tại điểm và qua điểm, vận tốc, gia tốc, tốc độ nguội của nước.')],
         'cau': 'Câu 15, Phiếu 1 (tự luận)',
         'mau': """<p><b>Đề.</b> Bác Hoa gửi 200 triệu đồng vào ngân hàng với lãi suất 5% một năm, theo hình thức lãi kép (lãi hằng năm nhập vào vốn), lãi suất không đổi. a) Viết công thức tính số tiền cả vốn lẫn lãi sau <i>n</i> năm. b) Sau 5 năm bác Hoa có bao nhiêu triệu đồng (làm tròn đến hàng đơn vị)? c) Sau ít nhất bao nhiêu năm số tiền vượt 300 triệu đồng?</p>
        <p><b>Lời giải.</b> a) <i>T<sub>n</sub></i> = 200 · 1,05<sup><i>n</i></sup> (triệu đồng).</p>
        <p>b) <i>T</i><sub>5</sub> = 200 · 1,05<sup>5</sup> ≈ <b>255</b> (triệu đồng).</p>
        <p>c) 200 · 1,05<sup><i>n</i></sup> &gt; 300 khi 1,05<sup><i>n</i></sup> &gt; 1,5, tức là <i>n</i> &gt; log<sub>1,05</sub>1,5 ≈ 8,31. Vậy cần ít nhất <b>9 năm</b>.</p>
        <p class="sai"><b>Lỗi hay sai:</b> ở ý c làm tròn 8,31 thành 8. Sau 8 năm mới có khoảng 295,5 triệu đồng.</p>"""},
    12: {'ten': 'Bộ 6 phiếu Toán 12 ôn thi tốt nghiệp THPT 2027', 'muc': 'Toán 12 ôn thi tốt nghiệp', 'loi': 'Mua bộ phiếu Toán 12 ôn thi tốt nghiệp',
         'pham': '<b>Lưu ý phạm vi:</b> phần lớp 11 gom trong một phiếu, đủ để ôn lại các dạng chính, chưa phải bộ ôn riêng cho lớp 11. Cần thêm đề để luyện, dùng <a href="de-on-tn.html">15 đề miễn phí</a>.',
         'kieu': 'ba_phan', 'de': 'tn12', 'cau_so': 84, 'phut': '60', 'trang': (15, 13),
         'them': 'Đủ ba dạng câu của đề thi tốt nghiệp từ năm 2025. Đề thi thật có 12 – 4 – 6 câu, mỗi phiếu rút còn 8 – 2 – 4 câu cho một chủ đề.',
         'phieu': [('Ứng dụng đạo hàm để khảo sát hàm số', 'Đơn điệu, cực trị, giá trị lớn nhất và nhỏ nhất, tiệm cận, nhận dạng đồ thị, bài hộp tôn, lon hình trụ, cho thuê căn hộ.'),
                   ('Nguyên hàm, tích phân và ứng dụng', 'Bảng nguyên hàm, diện tích hình phẳng, thể tích khối tròn xoay, bài ô tô phanh, bơm nước, cổng parabol.'),
                   ('Xác suất có điều kiện, công thức Bayes', 'Công thức nhân, xác suất toàn phần, Bayes, bài xét nghiệm, dây chuyền phế phẩm, lọc thư rác.'),
                   ('Vectơ và hệ trục tọa độ trong không gian', 'Tọa độ vectơ, tích vô hướng, góc, bài flycam, ba lực cân bằng, đèn treo, tổng khoảng cách nhỏ nhất.'),
                   ('Phương trình mặt phẳng, đường thẳng, mặt cầu', 'Lập phương trình, khoảng cách, góc, vị trí tương đối, bài vùng phủ sóng, bài mái nhà.'),
                   ('Kiến thức lớp 11 trong đề thi và mẫu số liệu ghép nhóm', 'Cấp số, lượng giác, lôgarit, quan hệ vuông góc, giới hạn, khoảng tứ phân vị, phương sai, độ lệch chuẩn.')],
         'cau': 'Câu 12, Phiếu 3 (trả lời ngắn)',
         'mau': """<p><b>Đề.</b> Hộp I có 4 bi đỏ, 1 bi xanh; hộp II có 2 bi đỏ, 3 bi xanh. Gieo một con xúc xắc cân đối: nếu số chấm lớn hơn 4 thì lấy ngẫu nhiên 1 viên bi từ hộp I, ngược lại thì lấy từ hộp II. Biết đã lấy được bi đỏ, tính xác suất để viên bi đó lấy từ hộp I.</p>
        <p><b>Lời giải.</b> Gọi <i>B</i>: “Lấy từ hộp I”, <i>A</i>: “Lấy được bi đỏ”. <i>P</i>(<i>B</i>) = 2/6 = 1/3, <i>P</i>(<i>A</i> | <i>B</i>) = 4/5, <i>P</i>(<i>A</i> | <span style="text-decoration:overline"><i>B</i></span>) = 2/5.</p>
        <p><i>P</i>(<i>A</i>) = 1/3 · 4/5 + 2/3 · 2/5 = 8/15. <i>P</i>(<i>B</i> | <i>A</i>) = 4/15 : 8/15 = <b>0,5</b>.</p>
        <p class="sai"><b>Lỗi hay sai:</b> coi hai hộp được chọn với xác suất bằng nhau.</p>"""},
}
for g, b in BAN_BO.items():
    ngan, dai = BAN_KIEU[b['kieu']]
    assert len(b['phieu']) == 6
    b['anh'] = [f'ban-phieu/toan{g}-phieu{i}-trang1.webp' for i in range(1, 7)]
    b['anh_de'] = f'ban-phieu/toan{g}-dethithu1-trang1.webp'
    b['so'] = f'{b["cau_so"]} câu chính ({ngan}), 36 bài tự luyện về nhà và 2 đề thi thử, tất cả đều có lời giải.'
    b['y'] = [f'Mỗi phiếu 2 – 3 trang A4: tóm tắt kiến thức, rồi {dai}. Thời gian gợi ý {b["phut"]} phút.',
              'Cuối mỗi phiếu có thêm 6 bài tự luyện để giao về nhà, khoảng 30 – 40 phút, cũng có lời giải.',
              f'File lời giải tách riêng: bảng đáp án nhanh, lời giải từng câu, mục “Lỗi hay sai” ở những câu học sinh dễ nhầm. Sáu phiếu {b["trang"][0]} trang, lời giải {b["trang"][1]} trang; hai đề thi thử 4 trang, lời giải 4 trang.',
              *([b['them']] if 'them' in b else []),
              '16 file PDF để in ngay và 16 file Word để sửa số liệu, ghép vào đề của lớp. Công thức trong Word bấm vào là sửa được.',
              'Khác với đề ôn miễn phí trên trang: phiếu xếp theo từng chủ đề, để học sinh luyện chắc từng dạng rồi mới làm đề thi thử.']
# gói nhiều lớp cho người dạy nhiều khối
BAN_GOI = [{'ten': 'Gói lớp 6 – 9', 'lop': (6, 7, 8, 9), 'gia': '150.000 đ', 'loi': 'Mua gói Toán 6 – 9'},
           {'ten': 'Gói lớp 10 – 12', 'lop': (10, 11, 12), 'gia': '120.000 đ', 'loi': 'Mua gói Toán 10 – 12'}]
_so = lambda s: int(''.join(ch for ch in s if ch.isdigit()))
_tien = lambda n: f'{n:,}'.replace(',', '.') + ' đ'
for x in BAN_GOI:
    x['le'] = _tien(len(x['lop']) * _so(BAN_GIA))
    x['bot'] = _tien(len(x['lop']) * _so(BAN_GIA) - _so(x['gia']))
# ---------- quà tặng thu khách: nhận 1 phiếu miễn phí qua Zalo (trang tang-phieu.html, ô ở trang bán phiếu) ----------
# Không dùng phiếu đang bán làm quà. Đổi quà: sửa QUA (ảnh xem trước đặt trong ban-phieu/), chạy lại build.sh;
# ảnh chia sẻ og-tang-phieu.png làm lại bằng tools/og-anh.py.
QUA = {
    'ten': 'Phiếu tặng Toán 9: Căn bậc hai và rút gọn biểu thức chứa căn',
    'ngan': 'phiếu Căn bậc hai và rút gọn biểu thức chứa căn',
    'mota': '12 câu chia 3 mức, từ tính căn, trục căn thức đến bài rút gọn biểu thức và tìm x để biểu thức nhận giá trị nguyên, dạng thường gặp ở câu đầu đề thi vào lớp 10.',
    'kem': 'lời giải chi tiết 2 trang và mục “Lỗi hay sai”',
    'anh': 'ban-phieu/qua-phieu-tang-can-bac-hai.webp',
    'loi_nhan': 'Nhận phiếu tặng Toán 9',
}
QUA_NUT = (f'<a class="btnlink" href="https://zalo.me/{_zl}" target="_blank" rel="noopener">Nhắn Zalo nhận phiếu tặng</a>' if _zl
           else '<a class="btnlink off" aria-disabled="true">Nhắn Zalo nhận phiếu tặng (chưa gắn số Zalo)</a>')
QUA_BOX = f"""    <section id="tang-phieu">
      <h2>Chưa chắc? Nhận trước 1 phiếu tặng</h2>
      <p>Nhắn Zalo “{QUA['loi_nhan']}” để nhận miễn phí {QUA['ngan']}, kèm {QUA['kem']}, bản PDF và Word.</p>
      <p>{QUA_NUT}<a class="btnlink alt" href="tang-phieu.html">Xem phiếu tặng</a></p>
    </section>
"""
# Trang bán phiếu: ô chọn bộ như hai trang đề ôn học kì, chọn bộ nào chỉ hiện bộ đó (#toan-9 mở thẳng bộ Toán 9),
# rồi đến Cách mua và phiếu tặng. Mọi bộ vẫn nằm sẵn trong HTML; tắt JavaScript thì hiện đủ các bộ kèm mục lục.
BAN_G = sorted(BAN_BO)
BAN_CSS = '''
.phieu{list-style:none;margin:0 0 14px;padding:0;border-top:1px solid var(--line)}
.phieu li{display:grid;grid-template-columns:84px minmax(0,1fr);gap:14px;align-items:start;margin:0;padding:12px 0;border-bottom:1px solid var(--line)}
.phieu img{display:block;width:84px;height:auto;border:1px solid var(--line);border-radius:6px;background:#fff}
.phieu b{display:block;line-height:1.4}
.phieu p{margin:4px 0 0;font-size:.93rem;line-height:1.55;color:var(--muted)}
.lop .price{margin:12px 0 14px}
.lop .ctde{margin-top:0}
.lop .ctde+.ctde{border-bottom:1px solid var(--line)}
.lop .ctde>:not(summary):last-child{margin-bottom:18px}
#cach-mua .btnlink{margin-top:14px}
.lop .goi{margin:-4px 0 14px}
#cach-mua .gia{width:100%;min-width:0;max-width:34rem;border-collapse:collapse;margin:4px 0 18px}
#cach-mua .gia td{white-space:normal;padding:9px 8px 9px 0;border-bottom:1px solid var(--line);vertical-align:top}
#cach-mua .gia span b{font-weight:400}
#cach-mua .gia td:last-child{text-align:right;white-space:nowrap;padding-right:0}
.gia span{display:block;color:var(--muted);font-size:.93rem}
'''
def _bo_sec(g):
    b = BAN_BO[g]
    hang = ''.join(
        f'        <li><a href="{anh}" target="_blank" rel="noopener"><img src="{anh}" width="910" height="1287" loading="lazy" alt="Trang 1 của Phiếu {i} Toán {g}: {ten}"></a>'
        f'<div><b>Phiếu {i}. {ten}</b><p>{mota}</p></div></li>\n'
        for i, (anh, (ten, mota)) in enumerate(zip(b['anh'], b['phieu']), 1))
    de, de_mota = BAN_DE[b['de']]
    hang += (f'        <li><a href="{b["anh_de"]}" target="_blank" rel="noopener"><img src="{b["anh_de"]}" width="910" height="1287" loading="lazy" alt="Trang 1 của đề thi thử số 1 Toán {g}"></a>'
             f'<div><b>{de}</b><p>{de_mota}</p></div></li>\n')
    goi = next(x for x in BAN_GOI if g in x['lop'])
    y = ''.join(f'          <li>{x}</li>\n' for x in b['y'])
    return f"""    <section class="lop" id="toan-{g}" data-loi="{b['loi']}">
      <h2>{b['ten']}</h2>
      <p class="muted">{b['so']}</p>
      <p class="muted">{b['pham']}</p>
      <div class="price"><b>{BAN_GIA}</b><span>cả bộ 6 phiếu, 2 đề thi thử, kèm lời giải, bản PDF và Word</span>{BAN_NUT}</div>
      <p class="muted goi">Dạy nhiều lớp? {goi['ten']} (cả {len(goi['lop'])} bộ) giá {goi['gia']}, rẻ hơn mua lẻ {goi['bot']}.</p>
      <ul class="phieu">
{hang}      </ul>
      <p class="note">Ảnh chụp trang 1 của chính file gửi cho người mua, chỉ thêm dấu “Bản xem trước”. Bấm vào ảnh để xem cỡ lớn.</p>
      <details class="ctde" style="margin-top:14px"><summary>Trong bộ có gì</summary>
        <ul class="plain">
{y}        </ul>
      </details>
      <details class="ctde"><summary>Xem một câu lời giải mẫu</summary>
        <p class="muted">{b['cau']}, chép nguyên từ file lời giải. Các câu khác trình bày cùng cách này.</p>
        <div class="mau">
        {b['mau']}
        </div>
      </details>
    </section>
"""
BAN_CHON = (f"    <script>document.documentElement.classList.add('js')</script>\n"
    '    <noscript><nav class="toc" aria-label="Mục lục">' + ''.join(f'<a href="#toan-{g}">{BAN_BO[g]["muc"]}</a>' for g in BAN_G)
    + '<a href="#cach-mua">Cách mua</a><a href="#tang-phieu">Nhận phiếu tặng</a></nav></noscript>\n'
    '    <div class="chonlop"><label for="chonBo">Chọn bộ phiếu để xem</label>'
    '<span><select id="chonBo" autocomplete="off"><option value="" disabled selected hidden>Bấm để chọn bộ phiếu</option>'
    + ''.join(f'<option value="toan-{g}">{BAN_BO[g]["muc"]}</option>' for g in BAN_G) + '</select></span></div>\n')
_GIA_GOI = ''.join(f"""        <tr><td><b>{x['ten']}</b><span>{len(x['lop'])} bộ, {len(x['lop']) * 6} phiếu, {len(x['lop']) * 2} đề thi thử; mua lẻ <b class="nw">{x['le']}</b></span></td><td><b>{x['gia']}</b></td></tr>\n""" for x in BAN_GOI)
CACH_MUA = f"""    <section id="cach-mua">
      <h2>Giá và cách mua</h2>
      <table class="gia"><tbody>
        <tr><td><b>Một bộ, lớp nào cũng vậy</b><span>6 phiếu, 2 đề thi thử, kèm lời giải, PDF và Word</span></td><td><b>{BAN_GIA}</b></td></tr>
{_GIA_GOI}      </tbody></table>
      <ol class="steps">
        <li><p>Nhắn Zalo <b class="nw">{BAN_ZALO}</b> (thầy Công) tên bộ hoặc gói cần mua, ví dụ <b id="loiNhan">“{BAN_BO[9]['loi']}”</b>.</p></li>
        <li><p>Nhận số tài khoản qua Zalo, chuyển khoản đúng giá của bộ hoặc gói đã chọn.</p></li>
        <li><p>Nhận file PDF và Word của phiếu, đề thi thử và lời giải qua Zalo.</p></li>
      </ol>
      <p>{BAN_NUT}</p>
      {ZALO_QR}
      <p class="note">Mua cho cả tổ chuyên môn hoặc cần chủ đề khác, nhắn qua Zalo để trao đổi. Công cụ tạo đề trên trang vẫn miễn phí như cũ.</p>
    </section>
"""
# Câu hỏi trước khi mua. Mục nhận file, câu sai, hoàn tiền là cam kết của người bán: đổi cách bán thì sửa ở đây.
HOI_MUA = """    <section id="hoi-truoc-khi-mua">
      <h2>Hỏi trước khi mua</h2>
      <div class="faq">
        <details><summary>Khác gì phiếu và đề miễn phí trên trang?</summary><p>Công cụ miễn phí tạo câu theo dạng, đổi số được, hợp khi cần nhiều bài luyện. Bộ này là câu chọn sẵn theo từng chủ đề, xếp từ dễ đến khó, có tóm tắt kiến thức ở đầu phiếu, mục “Lỗi hay sai” trong lời giải và 2 đề thi thử để kiểm tra lại. Nếu chỉ cần thêm bài tập, dùng <a href="./">công cụ miễn phí</a> là đủ.</p></details>
        <details><summary>Một phiếu dạy trong mấy buổi?</summary><p>Phần chính vừa một buổi 75 – 120 phút (lớp 12 khoảng 60 phút), 6 bài tự luyện giao về nhà. Cả bộ đủ cho 6 buổi ôn theo chủ đề và 2 buổi làm đề thi thử.</p></details>
        <details><summary>File Word sửa được công thức không?</summary><p>Được. Công thức là công thức của Word, bấm vào là sửa được số và chữ, không phải ảnh chụp. Hình vẽ là ảnh.</p></details>
        <details><summary>Chuyển khoản xong bao lâu có file?</summary><p>Trong ngày. Chuyển khoản buổi tối muộn thì nhận vào sáng hôm sau.</p></details>
        <details><summary>Phiếu có câu sai thì sao?</summary><p>Chụp câu đó gửi qua Zalo. Thầy Công sửa và gửi lại bản đúng, không thu thêm tiền.</p></details>
        <details><summary>Có được hoàn tiền không?</summary><p>Có, trong 7 ngày từ lúc nhận file, nếu file không mở được hoặc không đúng như mô tả trên trang này. Nên xem ảnh trang 1, câu lời giải mẫu hoặc nhận phiếu tặng trước khi mua.</p></details>
        <details><summary>Dùng cho mấy lớp? In và sửa được không?</summary><p>In và sửa cho mọi lớp mình dạy, hoặc cho con học ở nhà. Không đăng file lên mạng và không bán lại.</p></details>
      </div>
    </section>
"""
# đặt trước phần Cách mua để bộ trong đường dẫn hiện ra trước khi trình duyệt cuộn tới; #gia là link cũ của bộ Toán 9
BAN_JS = """    <script>
    (function(){
      var o=document.getElementById('chonBo');
      function mo(id){
        document.querySelectorAll('.lop').forEach(function(x){x.classList.toggle('mo',x.id===id)});
        o.value=id;loi();
      }
      function loi(){
        var b=o.value&&document.getElementById(o.value),l=document.getElementById('loiNhan');
        if(b&&l)l.textContent='“'+b.dataset.loi+'”';
      }
      function theoLink(){
        var id=location.hash.slice(1);
        if(id==='gia')id='toan-9';
        var b=id&&document.getElementById(id);
        if(b&&b.classList.contains('lop')){mo(id);if(location.hash==='#gia')b.scrollIntoView()}
      }
      o.addEventListener('change',function(){mo(o.value);history.replaceState(null,'','#'+o.value)});
      addEventListener('hashchange',theoLink);
      addEventListener('DOMContentLoaded',theoLink);
      theoLink();
    })();
    </script>
"""
BAN = BAN_CHON + ''.join(_bo_sec(g) for g in BAN_G) + BAN_JS + CACH_MUA + HOI_MUA + QUA_BOX

# Đếm lượt xem và lượt bấm nút Zalo bằng GoatCounter (không cookie, không gửi thông tin cá nhân), như PR #27.
GC = """<script>
/* Đếm lượt xem trang và lượt bấm nút nhắn Zalo bằng GoatCounter (không cookie, không gửi thông tin cá nhân). */
(function(){
  window.goatcounter={path:function(p){return p.split('?')[0]}};
  var s=document.createElement('script');s.async=true;s.src='https://gc.zgo.at/count.js';
  s.dataset.goatcounter='https://xuongdetoan1.goatcounter.com/count';document.head.appendChild(s);
  document.querySelectorAll('a[href^="https://zalo.me/"]').forEach(function(a){
    a.addEventListener('click',function(){
      var sec=a.closest('section'),id=sec?sec.id:'khac';
      var bo=/^toan-\\d+$/.test(id)?id:(id==='tang-phieu'||id==='nhan-de')?'tang-phieu':'cach-mua';
      var t=bo==='tang-phieu'?'Nhắn Zalo nhận phiếu tặng':'Nhắn Zalo để mua';
      try{if(window.goatcounter&&window.goatcounter.count)window.goatcounter.count({path:'nhan-zalo/'+bo,title:t,event:true})}catch(e){}
    });
  });
})();
</script>
"""

_gia_so = ''.join(ch for ch in BAN_GIA if ch.isdigit())
def _sp(ten, mota, anh, neo):
    return {'@type': 'Product', 'name': ten, 'description': mota, 'image': [BASE + k for k in anh],
            'brand': {'@type': 'Brand', 'name': 'Xưởng đề Toán'},
            'offers': {'@type': 'Offer', 'price': _gia_so, 'priceCurrency': 'VND', 'availability': 'https://schema.org/InStock', 'url': BASE + 'ban-phieu.html#' + neo}}
BAN_LD = {'@context': 'https://schema.org', '@graph': [
    _sp(b['ten'], 'Sáu phiếu theo chủ đề: ' + '; '.join(t for t, _ in b['phieu']) + '. Kèm 36 bài tự luyện và 2 đề thi thử. Lời giải từng câu, bản PDF và Word.', b['anh'], f'toan-{g}')
    for g, b in BAN_BO.items()]}

_ban = page('ban-phieu.html', 'Phiếu ôn Toán 6 – 12 có lời giải, PDF và Word',
    f'Bộ 6 phiếu Toán theo chủ đề và 2 đề thi thử: học kỳ II lớp 6, 7, 8, 10, 11, ôn vào 10, ôn tốt nghiệp. Có lời giải từng câu, PDF và Word, {BAN_GIA}/bộ.',
    'Phiếu ôn thi có lời giải chi tiết', f'Bảy bộ phiếu Toán lớp 6 – 12 soạn riêng theo chủ đề. Mỗi bộ 6 phiếu và 2 đề thi thử, câu nào cũng có lời giải, bản PDF để in và bản Word để sửa. Giá {BAN_GIA} mỗi bộ, nhận file qua Zalo.',
    BAN, css=LOP_CSS + BAN_CSS + ZQR_CSS,
    og_img='og-ban-phieu.png', og_alt='Trang 1 của ba phiếu Toán 12, Toán 9 và Toán 8, giá 50.000 đồng mỗi bộ', jsonld=BAN_LD, cuoi=GC)
_ban = _ban.replace('<p>© 2026 Xưởng đề Toán · Miễn phí, không quảng cáo, không cần tài khoản · Bảo lưu mọi quyền.</p>',
    '<p>© 2026 Xưởng đề Toán · Công cụ tạo đề miễn phí, không quảng cáo. Bộ phiếu trên trang này là sản phẩm trả phí riêng · Bảo lưu mọi quyền.</p>', 1)
assert 'sản phẩm trả phí riêng' in _ban
ghi('ban-phieu.html', _ban)

TANG = f"""    <section id="de-tang">
      <h2>Phiếu tặng</h2>
      <div class="cards">
        <figure class="prev"><a href="{QUA['anh']}" target="_blank" rel="noopener"><img src="{QUA['anh']}" width="910" height="1287" loading="lazy" alt="Ảnh xem trước {QUA['ten']}"></a>
          <figcaption>Phiếu 1 trang A4. Bản gửi qua Zalo không có dấu “Bản xem trước” và kèm lời giải.</figcaption></figure>
        <div class="card"><b>{QUA['ten']}</b><p>{QUA['mota']}</p><p style="margin-top:8px">Kèm {QUA['kem']}. Bản PDF để in ngay, bản Word để thầy cô sửa số liệu.</p></div>
      </div>
    </section>
    <section id="nhan-de">
      <h2>Cách nhận</h2>
      <ol class="steps">
        <li><p>Bấm <b>Nhắn Zalo nhận phiếu tặng</b>.</p></li>
        <li><p>Gửi lời nhắn: “{QUA['loi_nhan']}”.</p></li>
        <li><p>Nhận file PDF và Word của phiếu và lời giải qua Zalo.</p></li>
      </ol>
      <p>{QUA_NUT}</p>
      {ZALO_QR}
      <p class="note">Khi bạn nhắn, thầy Công thấy tên Zalo của bạn để gửi file và báo khi có phiếu, đề mới. Không muốn nhận tin nữa, nhắn “Dừng”.</p>
      <p class="note">Phiếu tặng chỉ gửi qua Zalo, không có trên trang. Muốn luyện chắc từng chủ đề thi vào 10, xem <a href="ban-phieu.html">bộ phiếu ôn thi có lời giải chi tiết</a>.</p>
    </section>
"""
ghi('tang-phieu.html', page('tang-phieu.html', 'Nhận miễn phí phiếu Toán 9 có lời giải qua Zalo – Xưởng đề Toán',
    f'Nhắn Zalo nhận miễn phí {QUA["ngan"]} (Toán 9 ôn vào 10), kèm lời giải chi tiết, bản PDF và Word.',
    'Nhận 1 phiếu Toán 9 miễn phí qua Zalo', f'Nhắn Zalo cho thầy Công để nhận {QUA["ngan"]} kèm {QUA["kem"]}, bản PDF để in và bản Word để sửa.',
    TANG, css=ZQR_CSS, toc=[('de-tang', 'Phiếu tặng'), ('nhan-de', 'Cách nhận')],
    og_img='og-tang-phieu.png', og_alt=f'Ảnh xem trước {QUA["ten"]}', cuoi=GC))

# ---------- bài viết: ma trận và bản đặc tả theo Công văn 7991 (nội dung ở bai_7991.py) ----------
import on_thi_tn as OT
import on_thi_v10 as OV
ghi(OT.FNAME, page(OT.FNAME, OT.TITLE, OT.DESC, OT.H1, OT.LEAD, OT.body((ROOT / 'src' / 'core9les.js').read_text(encoding='utf8')), css=OT.CSS,
    og_img='og-de-on-tn.png', og_alt='Trang 1 của đề ôn thi tốt nghiệp THPT 2027 môn Toán', cuoi=GC_ON + OT.JS))
ghi(OT.LY_FNAME, page(OT.LY_FNAME, OT.LY_TITLE, OT.LY_DESC, OT.LY_H1, OT.LEAD, OT.body_ly((ROOT / 'src' / 'ly' / 'ly-nen.js').read_text(encoding='utf8')), css=OT.CSS,
    og_img='og-vat-li.png', og_alt='Đề Vật lí của Xưởng đề Vật lí', cuoi=GC_ON + OT.LY_JS))
ghi(OT.HOA_FNAME, page(OT.HOA_FNAME, OT.HOA_TITLE, OT.HOA_DESC, OT.HOA_H1, OT.LEAD, OT.body_hoa((ROOT / 'src' / 'hoa' / 'hoa-nen.js').read_text(encoding='utf8')), css=OT.CSS,
    og_img='og-hoa-hoc.png', og_alt='Đề Hoá học của Xưởng đề Hoá học', cuoi=GC_ON + OT.HOA_JS))
ghi(OT.SINH_FNAME, page(OT.SINH_FNAME, OT.SINH_TITLE, OT.SINH_DESC, OT.SINH_H1, OT.LEAD, OT.body_sinh((ROOT / 'src' / 'sinh' / 'sinh-bai.js').read_text(encoding='utf8')), css=OT.CSS,
    og_img='og-sinh-hoc.png', og_alt='Đề Sinh học của Xưởng đề Sinh học', cuoi=GC_ON + OT.SINH_JS))
_CC = (ROOT / 'can-cu.html').read_text(encoding='utf8')
ghi(OV.FNAME, page(OV.FNAME, OV.TITLE, OV.DESC, OV.H1, OV.LEAD, OV.body((ROOT / 'src' / 'core9les.js').read_text(encoding='utf8'), _CC), css=OV.CSS,
    og_img='og-de-on-vao-10.png', og_alt='Trang 1 của đề ôn thi vào lớp 10 năm 2027 môn Toán', cuoi=GC_ON + OV.js(_CC)))
import dgnl_trang as DG
ghi(DG.FNAME, page(DG.FNAME, DG.TITLE, DG.DESC, DG.H1, DG.LEAD, DG.body(), css=DG.css(), cuoi=GC_ON + DG.js()))

import bai_7991 as B7
_b7 = page(B7.FNAME, B7.TITLE, B7.DESC, B7.H1, B7.LEAD, B7.body(), toc=B7.TOC, jsonld=B7.jsonld(BASE), css=B7.CSS)
ghi(B7.FNAME, _b7.replace('@@NGAYISO@@', ngay(B7.FNAME, _b7)))

# ---------- trang viết tay: bổ sung thẻ chia sẻ còn thiếu (og:url, kích thước ảnh, twitter:card) ----------
def bo_sung_og(fname):
    p = ROOT / fname
    s = p.read_text(encoding='utf8')
    head = s[:s.find('</head>')]
    them = ''
    if 'property="og:url"' not in head and 'rel="canonical"' in head:
        them += f'<meta property="og:url" content="{BASE + ("" if fname == "index.html" else fname)}">\n'
    if 'og:image:width' not in head:
        them += '<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n'
    if 'twitter:card' not in head:
        them += '<meta name="twitter:card" content="summary_large_image">\n'
    if them:
        s = s.replace('</head>', them + '</head>', 1)
        p.write_text(s, encoding='utf8')
for f in ('can-cu.html', 'huong-dan-thu-diem.html', 'thu-diem-email.html'):
    bo_sung_og(f)

# ---------- bộ 15 đề ôn thi vào lớp 10 (thư mục de-on-vao-10/) ----------
# Xuất từ bộ sinh đề (đề 9tn, cấu trúc tn37: 12 câu nhiều lựa chọn + tự luận 7 điểm) bằng Playwright, đầu đề "BỘ 15 ĐỀ ÔN THI / VÀO LỚP 10 NĂM 2027", "ĐỀ SỐ n".
# Danh sách ở de-on-vao-10/ds.json; sách ghép và file nén PDF + Word như bộ tốt nghiệp.
V10_DS = json.loads((ROOT / 'de-on-vao-10' / 'ds.json').read_text(encoding='utf8'))
for d in V10_DS:
    assert int(d['q']) == 18, (d['so'], d['q'])
V10_BOOK, V10_ZIP = 'de-on-vao-10/Bo-15-de-on-thi-vao-10-2027.pdf', 'de-on-vao-10/Toan9_V10_tron-bo.zip'
V10_TRANG_SACH = 121   # số trang của sách ghép; đổi khi ghép lại sách
V10_MUC = [('co_ban', 'Cơ bản', 'Làm quen cấu trúc đề, chắc các câu trắc nghiệm và các bài tự luận cơ bản: rút gọn căn thức, vẽ parabol, giải phương trình.'),
           ('chuan', 'Chuẩn', 'Độ khó gần đề tuyển sinh: bài toán thực tế, hình khối, chứng minh tứ giác nội tiếp và hệ thức trong đường tròn.'),
           ('nang_cao', 'Nâng cao', 'Thêm câu vận dụng: giá trị lớn nhất, nhỏ nhất, định lí Viète, ý c bài hình cần thêm một bước suy luận.')]
_n = len(V10_DS)
_CT = f"""      <div class="facts f4">
        <div class="fact"><b>{_n} đề</b><span>xếp từ dễ đến khó</span></div>
        <div class="fact"><b>120 phút</b><span>thang điểm 10</span></div>
        <div class="fact"><b>{_n * 18} câu</b><span>đều có lời giải</span></div>
        <div class="fact"><b>Có Word</b><span>để sửa, trộn đề</span></div>
      </div>
      <p>Kiểu đề trắc nghiệm kết hợp tự luận, cả chương trình Toán 9. Cùng kiểu với đề tuyển sinh vào lớp 10 năm 2026 của một số tỉnh (như Sơn La, Quảng Ninh, Phú Thọ). Mỗi tỉnh ra đề theo cấu trúc riêng; thầy cô, các em nên xem thêm cấu trúc đề do Sở Giáo dục và Đào tạo tỉnh mình công bố. Tỉnh thi toàn tự luận vẫn dùng được phần tự luận của bộ đề.</p>
      <div class="tblwrap"><table class="ctab">
        <thead><tr><th>Phần</th><th>Số câu</th><th>Điểm</th></tr></thead>
        <tbody>
          <tr><td>I. Trắc nghiệm nhiều lựa chọn<small>0,25 đ mỗi câu</small></td><td>12 câu</td><td>3 điểm</td></tr>
          <tr><td>II. Tự luận, câu 13 – 17<small>mỗi câu 1 đ: biểu thức chứa căn; hàm số y = ax², phương trình bậc hai; giải bài toán bằng cách lập phương trình, hệ phương trình; xác suất; hình khối trong thực tiễn</small></td><td>5 câu</td><td>5 điểm</td></tr>
          <tr><td>II. Tự luận, câu 18<small>hình học phẳng (đường tròn), ba ý a, b, c</small></td><td>1 câu</td><td>2 điểm</td></tr>
          <tr class="tong"><td>Cả đề</td><td>18 câu</td><td>10 điểm</td></tr>
        </tbody>
      </table></div>
      <p class="note">{_n} đề được chọn để ít trùng dạng câu nhất (113 dạng khác nhau, không câu nào lặp lại nguyên văn). Cần thêm đề cùng cấu trúc: mở <a href="./">trang tạo đề</a>, chọn lớp 9, Ôn thi vào 10, cấu trúc “Trắc nghiệm 3 đ + tự luận 7 đ” rồi đổi mã đề.</p>
      <p class="note">Sách gồm bìa, cách dùng, mục lục, {_n} đề, đáp án, lời giải và thang điểm chi tiết, bảng đáp án nhanh phần trắc nghiệm và bảng theo dõi điểm. File nén có đề và đáp án của từng đề, bản PDF và Word (thầy cô sửa, trộn, in cho lớp).</p>
"""
V10 = trang_bo(V10_DS, V10_MUC, 'de-on-vao-10/Toan9_V10_De', V10_BOOK, V10_TRANG_SACH, V10_ZIP, 'vao10-9', 'Đọc ngay: đề ôn thi vào lớp 10 số {so}',
    'Học sinh muốn làm đề ngay trên máy, có điểm từng chủ đề và bài cần học lại: <a href="on-thi-vao-10.html">trang ôn thi vào lớp 10 môn Toán</a>. Muốn luyện chắc từng chủ đề? Xem <a href="ban-phieu.html#toan-9">bộ 6 phiếu Toán 9 theo chủ đề hay ra thi, có lời giải từng câu</a>.', _CT)
ghi('de-on-vao-10.html', page('de-on-vao-10.html', f'{_n} đề ôn thi vào lớp 10 năm 2027 môn Toán có lời giải',
    f'Tải miễn phí {_n} đề ôn thi vào lớp 10 năm 2027 môn Toán, 12 câu trắc nghiệm và tự luận 7 điểm, từ Cơ bản đến Nâng cao, có lời giải, bản PDF và Word.',
    'Đề ôn thi vào lớp 10', f'{_n} đề ôn thi vào lớp 10 năm 2027 môn Toán, xếp từ dễ đến khó, câu nào cũng có lời giải và thang điểm. Miễn phí: tải cả sách, trọn bộ có bản Word để sửa, hoặc từng đề.',
    V10, css=LOP_CSS + DEXEM_CSS + BO_CSS + MOI_CSS,
    og_img='og-de-on-vao-10.png', og_alt='Trang 1 của đề ôn thi vào lớp 10 năm 2027 môn Toán', cuoi=GC_ON))

# ---------- phiếu học Khoa học tự nhiên 7 (thư mục phieu-khtn-7/) ----------
# Chỉ có phiếu học sinh. KHÔNG đưa bản dạy có đáp án vào kho (kho công khai).
KHTN7_CHUA_SO = 'Phiếu chưa so với sách giáo khoa.'
KHTN7 = [  # (id, tên bài, phân môn, file, số trang, nội dung)
    ('bai-5', 'Bài 5. Phân tử – Đơn chất – Hợp chất', 'phần Hoá học', 'Hoa7_Bai5_Phan-tu_Don-chat_Hop-chat_Phieu-HS.pdf', 4,
     'Phân biệt đơn chất, hợp chất; nhận biết chất qua mô hình hạt; tính khối lượng phân tử; tìm số nguyên tử, tìm nguyên tố.'),
    ('bai-16', 'Bài 16. Sự phản xạ ánh sáng', 'phần Vật lí', 'Ly7_Bai16_Phan-xa-anh-sang_Phieu-HS.pdf', 4,
     'Định luật phản xạ ánh sáng; tính góc tới, góc phản xạ; vẽ tia sáng, tìm vị trí gương; phản xạ gương và phản xạ khuếch tán.')]
KHTN7_BODY = f"""    <section id="tai-ve">
      <h2>Tải phiếu</h2>
      <p class="luu-y"><b>{KHTN7_CHUA_SO}</b> Định nghĩa, kí hiệu và cách gọi tên chất có thể khác sách. Thầy cô, phụ huynh so lại với sách trước khi cho học sinh dùng.</p>
      <div class="cards">
""" + ''.join(
    f'        <div class="card" id="{i}"><b>{ten}</b><p>Khoa học tự nhiên 7, {pm}. {nd}</p>\n'
    f'          <p><a class="btnlink" href="phieu-khtn-7/{f}" download>Tải phiếu PDF ({tr} trang, {_kb("phieu-khtn-7/" + f)})</a></p></div>\n'
    for i, ten, pm, f, tr, nd in KHTN7) + """      </div>
    </section>
    <section id="trong-phieu">
      <h2>Trong mỗi phiếu có gì</h2>
      <ul>
        <li>Mục tiêu và kiến thức trong bài, có hình vẽ, phần giải thích chỗ khó và chỗ dễ nhầm.</li>
        <li>Hai ví dụ và bốn dạng bài tập, mỗi dạng có cách làm và một bài mẫu có lời giải.</li>
        <li>Phần Tự luyện và Bài tập về nhà để học sinh tự làm, không kèm đáp án.</li>
      </ul>
      <p class="note">Tên bài theo bộ sách Kết nối tri thức với cuộc sống. Cần đề kiểm tra lớp 7: mở <a href="khoa-hoc-tu-nhien.html?lop=7">trang tạo đề Khoa học tự nhiên</a>.</p>
    </section>
"""
ghi('phieu-khtn-7.html', page('phieu-khtn-7.html', 'Phiếu học Khoa học tự nhiên 7: Bài 5 và Bài 16 – Xưởng đề Toán',
    'Tải miễn phí hai phiếu học sinh Khoa học tự nhiên 7 bản PDF: Bài 5 Phân tử – Đơn chất – Hợp chất và Bài 16 Sự phản xạ ánh sáng. Phiếu chưa so với sách giáo khoa.',
    'Phiếu học Khoa học tự nhiên 7', 'Hai phiếu học sinh bản PDF khổ A4, tải về in được ngay: một bài phần Hoá học, một bài phần Vật lí. Miễn phí.',
    KHTN7_BODY, og_img='og-phieu-khtn-7.png', og_alt='Trang 1 của hai phiếu học Khoa học tự nhiên 7', cuoi=GC_ON,
    css='.luu-y{border:1px solid var(--line);border-left:4px solid #c0392b;border-radius:8px;padding:10px 14px;margin:12px 0}\n'))

# ---------- sitemap (gửi qua Google Search Console) ----------
# Không ghi trang tự luyện: tu-luyen.html chuyển hướng sang ./?tuluyen=1, mà trang đó có canonical là trang chính,
# nên Search Console sẽ báo "trang chuyển hướng" hoặc "trang trùng". Trang chính đã đại diện cho cả hai.
for f in ('can-cu.html', 'huong-dan-thu-diem.html', 'thu-diem-email.html', 'tu-luyen.html'):
    ngay(f, (ROOT / f).read_text(encoding='utf8'))
_src = ''.join((ROOT / 'src' / f).read_text(encoding='utf8') for f in sorted(['head.html'] + [q.name for q in (ROOT / 'src').glob('*.js') if q.name not in ('core.js', 'page.js', 'core-chung.js', 'lop-nap.js', 'core_prev.js', 'core-ly.js', 'core-hoa.js', 'core-sinh.js', 'core-khtn.js')]))
ngay('index.html', _src)
ngay('vat-li.html', ''.join(q.read_text(encoding='utf8') for q in sorted((ROOT / 'src' / 'ly').glob('*.js'))))
ngay('hoa-hoc.html', ''.join(q.read_text(encoding='utf8') for q in sorted((ROOT / 'src' / 'hoa').glob('*.js'))))
ngay('sinh-hoc.html', ''.join(q.read_text(encoding='utf8') for q in sorted((ROOT / 'src' / 'sinh').glob('*.js'))))
ngay('khoa-hoc-tu-nhien.html', ''.join(q.read_text(encoding='utf8') for d in ('khtn', 'sinh') for q in sorted((ROOT / 'src' / d).glob('*.js'))))
# trang bài học: hoc/<môn>-<lớp>/bai-<n>.html do tools/ghep-hoc.js dựng sau; ngày lấy theo file nguồn trong src/hoc/
HOC = []
for q in sorted((ROOT / 'src' / 'hoc').glob('*-bai-*.js')):
    k, n = q.stem.rsplit('-bai-', 1)
    ngay(f'hoc/{k}/bai-{n}.html', q.read_text(encoding='utf8'))
    HOC.append((k, int(n)))
for q in sorted((ROOT / 'src' / 'hoc').glob('th-*-*.js')):   # tiểu học: một file nhiều bài
    k = 'toan-' + q.stem.split('-')[1]
    for n, t in re.findall(r'(?ms)^\{n:(\d+),(.*?)(?=^\{n:|^\]\);)', q.read_text(encoding='utf8')):
        ngay(f'hoc/{k}/bai-{n}.html', t)
        HOC.append((k, int(n)))
# trang Toán tiền lớp 1 do tools/ghep-be5.js dựng (chạy sau file này): tính ngày theo nội dung nguồn
ngay('toan-tien-lop-1.html', ''.join((ROOT / 'src/be5' / f).read_text(encoding='utf8') for f in ('bai.js', 'cau.js', 'phieu.js', 'trang.js')))
for k in sorted({k for k, _ in HOC}):
    ngay(f'hoc/{k}/', ' '.join(str(n) for kk, n in HOC if kk == k))
urls = [('', 'index.html'), ('vat-li.html', 'vat-li.html'), ('hoa-hoc.html', 'hoa-hoc.html'), ('sinh-hoc.html', 'sinh-hoc.html'), ('khoa-hoc-tu-nhien.html', 'khoa-hoc-tu-nhien.html'), ('huong-dan.html', 'huong-dan.html'), ('gioi-thieu.html', 'gioi-thieu.html'), ('toan-tien-lop-1.html', 'toan-tien-lop-1.html'),
        ('can-cu.html', 'can-cu.html'), ('de-on-hk1.html', 'de-on-hk1.html'), ('de-on-hk2.html', 'de-on-hk2.html'), ('de-on-tn.html', 'de-on-tn.html'), (OT.FNAME, OT.FNAME), (OT.LY_FNAME, OT.LY_FNAME), (OV.FNAME, OV.FNAME), (DG.FNAME, DG.FNAME), ('de-on-vao-10.html', 'de-on-vao-10.html'),
        ('phieu-khtn-7.html', 'phieu-khtn-7.html'), ('ban-phieu.html', 'ban-phieu.html'), ('tang-phieu.html', 'tang-phieu.html'), ('huong-dan-thu-diem.html', 'huong-dan-thu-diem.html'),
        ('thu-diem-email.html', 'thu-diem-email.html'), (B7.FNAME, B7.FNAME), ('quyen-rieng-tu.html', 'quyen-rieng-tu.html')] + [(hk2_trang(g), hk2_trang(g)) for g in HK2_G] + [(f, f) for k in sorted({k for k, _ in HOC}) for f in [f'hoc/{k}/'] + [f'hoc/{k}/bai-{n}.html' for kk, n in sorted(HOC) if kk == k]]
(ROOT / 'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    ''.join(f'  <url><loc>{BASE}{u}</loc><lastmod>{NGAY[f]["d"]}</lastmod></url>\n' for u, f in urls) + '</urlset>\n', encoding='utf8')
NGAY_F.write_text(json.dumps(dict(sorted(NGAY.items())), ensure_ascii=False, indent=1) + '\n', encoding='utf8')

# ---------- chân trang chung cho các trang phụ có sẵn ----------
inject('can-cu.html', r'<p class="foot">.*?</p>')
inject('huong-dan-thu-diem.html', r'<p class="foot">.*?</p>')
inject('thu-diem-email.html', r'<p class="foot">.*?</p>')
inject('thongke.html', r'<p style="font-size:\.72rem;margin-top:10px">© 2026 Xưởng đề Toán · Bảo lưu mọi quyền\.</p>\s*</footer>', keep='</footer>\n')
tk = ROOT / 'thongke.html'
ts = tk.read_text(encoding='utf8')
if 'name="description"' not in ts:
    d = 'Số lượt dùng Xưởng đề Toán: lượt xem theo ngày, số đề được in, tải Word, số bài làm trực tuyến. Số liệu từ GoatCounter, không dùng cookie.'
    ts = ts.replace('</title>', f'</title>\n<meta name="description" content="{d}">\n<meta property="og:title" content="Thống kê – Xưởng đề Toán">\n<meta property="og:description" content="{d}">\n<meta property="og:image" content="{BASE}og.png">', 1)
    tk.write_text(ts, encoding='utf8')

# trang chuyển hướng cũ: không cho lập chỉ mục
for f in ('de-thi.html', 'phieu-lop-1.html'):
    p = ROOT / f
    s = p.read_text(encoding='utf8')
    if 'name="robots"' not in s:
        s = s.replace('<meta http-equiv="refresh"', '<meta name="robots" content="noindex">\n<meta http-equiv="refresh"', 1)
        p.write_text(s, encoding='utf8')
print('sitegen ok')
