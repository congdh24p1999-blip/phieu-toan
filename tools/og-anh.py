#!/usr/bin/env python3
"""Ảnh chia sẻ (Open Graph, 1200 x 630) cho các trang có sản phẩm: dùng ảnh chụp thật trang 1 của đề/phiếu.

Chạy tay khi đổi đề hoặc phiếu (không chạy trong build.sh vì cần pdftoppm và Pillow):
    python3 tools/og-anh.py
    python3 tools/og-anh.py mon <thư mục>    chỉ làm ảnh ba môn Vật lí, Hoá học, Khoa học tự nhiên
<thư mục> chứa đề mẫu PDF tải từ trang (tên file xem MON_PDF); ghi ra og-vat-li.png, og-hoa-hoc.png, og-sinh-hoc.png, og-khoa-hoc-tu-nhien.png.
Không có đối số thì ghi ra og-ban-phieu.png, og-tang-phieu.png, og-de-on-hk1.png, og-de-on-hk2.png, og-de-on-tn.png, og-de-on-vao-10.png, og-phieu-khtn-7.png ở thư mục gốc.
"""
import pathlib, subprocess, sys, tempfile
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = pathlib.Path(__file__).resolve().parent.parent
FB = '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf'
GREEN, RED, INK, BG, CARD, CHIP = (31, 111, 92), (200, 50, 50), (24, 32, 40), (232, 236, 240), (248, 250, 252), (220, 240, 234)


def pdf_trang1(pdf, tmp):
    out = pathlib.Path(tmp) / pdf.stem
    subprocess.run(['pdftoppm', '-r', '90', '-f', '1', '-l', '1', '-png', str(pdf), str(out)], check=True)
    return Image.open(sorted(pathlib.Path(tmp).glob(pdf.stem + '*.png'))[0]).convert('RGB')


def wrap(d, text, font, width):
    lines, cur = [], ''
    for w in text.split():
        t = (cur + ' ' + w).strip()
        if d.textlength(t, font=font) <= width:
            cur = t
        else:
            lines.append(cur); cur = w
    return lines + [cur]


def ve(out, tieu_de, phu, chips, trang, nhan_gia=None, mon='Toán'):
    im = Image.new('RGB', (1200, 630), BG)
    d = ImageDraw.Draw(im)
    d.rounded_rectangle((40, 40, 1160, 590), 28, fill=CARD)
    # ảnh trang thật bên phải, xếp chồng hơi lệch
    x0 = 1135
    for i, pg in enumerate(reversed(trang)):
        h = 440
        w = round(pg.width * h / pg.height)
        p = pg.resize((w, h), Image.LANCZOS)
        ang = (-4, 3, -1)[i % 3] if len(trang) > 1 else -3
        layer = Image.new('RGBA', (w + 40, h + 40), (0, 0, 0, 0))
        sh = Image.new('RGBA', (w, h), (0, 0, 0, 60))
        layer.paste(sh, (24, 26))
        layer = layer.filter(ImageFilter.GaussianBlur(8))
        layer.paste(p.convert('RGBA'), (20, 20))
        ImageDraw.Draw(layer).rectangle((20, 20, 20 + w - 1, 20 + h - 1), outline=(200, 206, 212), width=2)
        layer = layer.rotate(ang, expand=True, resample=Image.BICUBIC)
        off = (len(trang) - 1 - i) * 60
        im.paste(layer, (x0 - layer.width - off, 70 + (i % 2) * 10), layer)
    d = ImageDraw.Draw(im)
    # chữ bên trái
    f1, f2, f3, f4 = (ImageFont.truetype(FB, s) for s in (34, 48, 25, 24))
    d.text((80, 78), 'Xưởng ', font=f1, fill=GREEN)
    x = 80 + d.textlength('Xưởng ', font=f1)
    d.text((x, 78), 'đề ', font=f1, fill=RED)
    x += d.textlength('đề ', font=f1)
    d.text((x, 78), mon, font=f1, fill=GREEN)
    y = 140
    for ln in wrap(d, tieu_de, f2, 500):
        d.text((80, y), ln, font=f2, fill=INK); y += 58
    y += 10
    for ln in wrap(d, phu, f3, 500):
        d.text((80, y), ln, font=f3, fill=(70, 80, 90)); y += 34
    if nhan_gia:
        y += 14
        tw = d.textlength(nhan_gia, font=f2)
        d.rounded_rectangle((80, y, 80 + tw + 40, y + 74), 16, outline=GREEN, width=4)
        d.text((100, y + 8), nhan_gia, font=f2, fill=GREEN)
    cx, cy = 80, 516
    for c in chips:
        tw = d.textlength(c, font=f4)
        if cx + tw + 36 > 600:
            break
        d.rounded_rectangle((cx, cy, cx + tw + 36, cy + 46), 23, fill=CHIP)
        d.text((cx + 18, cy + 9), c, font=f4, fill=GREEN)
        cx += tw + 50
    im.save(ROOT / out, optimize=True)
    print(out, (ROOT / out).stat().st_size)


MON_PDF = [
    ('og-vat-li.png', 'Vật lí', 'Tạo đề kiểm tra Vật lí lớp 6 – 12', ['Giữa kì, cuối kì', 'Ôn tốt nghiệp'], 'vat-li-{}/De-cuoi-ki-1-ma-101.pdf', (11, 12)),
    ('og-hoa-hoc.png', 'Hoá học', 'Tạo đề kiểm tra Hoá học lớp 6 – 12', ['Giữa kì, cuối kì', 'Ôn tốt nghiệp'], 'hoa-{}/De-cuoi-ki-1-ma-101.pdf', (10, 11, 12)),
    ('og-sinh-hoc.png', 'Sinh học', 'Tạo đề kiểm tra Sinh học lớp 6 – 12', ['Giữa kì, cuối kì', 'Ôn tốt nghiệp'], 'sinh-{}/De-cuoi-ki-1-ma-101.pdf', (10, 11, 12)),
    ('og-khoa-hoc-tu-nhien.png', 'Khoa học tự nhiên', 'Tạo đề Khoa học tự nhiên lớp 6 – 9', ['Giữa kì, cuối kì', 'Lí, Hoá, Sinh'], 'khtn-{0}/De-cuoi-ki-1-lop-{0}.pdf', (7, 8, 9)),
]


def ve_mon(goc):
    with tempfile.TemporaryDirectory() as tmp:
        for out, mon, tieu_de, chips, mau, lop in MON_PDF:
            trang = []
            for g in lop:
                con = pathlib.Path(tmp) / f'{out}-{g}'
                con.mkdir()
                trang.append(pdf_trang1(goc / mau.format(g), con))
            ve(out, tieu_de, 'Sách Kết nối tri thức, có đáp án, ma trận, xuất Word', chips, trang, mon=mon)


if __name__ == '__main__':
    if sys.argv[1:2] == ['mon']:
        ve_mon(pathlib.Path(sys.argv[2]))
        sys.exit()
    if sys.argv[1:2] == ['be5']:
        with tempfile.TemporaryDirectory() as tmp:
            ve('og-toan-tien-lop-1.png', 'Toán tiền lớp 1 cho bé 5 tuổi', 'Bé chạm tay đếm, tô, nối; máy đọc to câu hỏi', ['30 bài', '60 trang phiếu in', 'Miễn phí'],
               [pdf_trang1(ROOT / 'phieu-tien-lop-1' / f, tmp) for f in ('bai-05.pdf', 'bai-18.pdf')])
        sys.exit()
    wp = lambda n: Image.open(ROOT / 'ban-phieu' / f'{n}-trang1.webp').convert('RGB')
    with tempfile.TemporaryDirectory() as tmp:
        ve('og-ban-phieu.png', 'Phiếu ôn thi Toán có lời giải chi tiết',
           'Toán 6 – 12 theo chủ đề · ôn thi vào lớp 10 · ôn tốt nghiệp', ['6 phiếu, 2 đề thi thử', 'PDF và Word', 'Lời giải từng câu'],
           [wp('toan12-phieu2'), wp('toan9-phieu2'), wp('toan8-phieu5')], nhan_gia='50.000 đ / bộ')
        ve('og-tang-phieu.png', 'Nhận 1 phiếu Toán 9 miễn phí qua Zalo',
           'Căn bậc hai và rút gọn biểu thức chứa căn, kèm lời giải chi tiết, bản PDF và Word', ['Miễn phí', 'Gửi qua Zalo'],
           [Image.open(ROOT / 'ban-phieu' / 'qua-phieu-tang-can-bac-hai.webp').convert('RGB')])
        ve('og-de-on-hk1.png', 'Đề ôn thi học kì I Toán 1 – 12',
           'Sách Kết nối tri thức, có đáp án và lời giải chi tiết', ['Tải miễn phí', 'PDF và Word'],
           [pdf_trang1(ROOT / 'de-on-hk1' / f'Toan{g}_De1.pdf', tmp) for g in (3, 9, 12)])
        ve('og-de-on-hk2.png', 'Đề ôn thi học kì II Toán 1 – 12',
           'Sách Kết nối tri thức, có đáp án và lời giải chi tiết', ['Tải miễn phí', 'PDF và Word'],
           [pdf_trang1(ROOT / 'de-on-hk2' / f'Toan{g}_HK2_De1.pdf', tmp) for g in (4, 9, 11)])
        ve('og-de-on-tn.png', '15 đề ôn thi tốt nghiệp THPT 2027 môn Toán',
           'Cấu trúc đề từ năm 2025, có lời giải chi tiết', ['Tải miễn phí', 'Cơ bản đến Nâng cao'],
           [pdf_trang1(ROOT / 'de-on-tn' / f'Toan12_TN_De{n}.pdf', tmp) for n in (1, 6, 13)])
        ve('og-de-on-vao-10.png', '15 đề ôn thi vào lớp 10 năm 2027 môn Toán',
           'Trắc nghiệm và tự luận, có lời giải chi tiết', ['Tải miễn phí', 'Cơ bản đến Nâng cao'],
           [pdf_trang1(ROOT / 'de-on-vao-10' / f'Toan9_V10_De{n}.pdf', tmp) for n in (1, 7, 13)])
        ve('og-phieu-khtn-7.png', 'Phiếu học Khoa học tự nhiên 7',
           'Bài 5 Phân tử, đơn chất, hợp chất · Bài 16 Sự phản xạ ánh sáng', ['Tải miễn phí', 'PDF khổ A4'],
           [pdf_trang1(p, tmp) for p in sorted((ROOT / 'phieu-khtn-7').glob('*.pdf'))])
