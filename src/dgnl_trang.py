"""Trang Đề đánh giá năng lực, đánh giá tư duy (danh-gia-nang-luc.html), sitegen.py dựng.

Ba kì thi: HSA (ĐHQG Hà Nội), V-ACT (ĐHQG TP.HCM), TSA (Đại học Bách khoa Hà Nội). Đề đóng sẵn ở dgnl/<kì>-<số>.json do tools/xuat-dgnl.js xuất;
phần làm bài, chấm, in đề là src/dgnl/lam-bai.js, mở bằng ?de=hsa-1&phan=toan ngay trong trang này.
Cấu trúc, lịch thi năm khác thì sửa KY ở đây (chữ trên trang) và src/dgnl/khung.js (số câu từng chủ đề). Kiểm tra: tools/kiem-tra-dgnl.js, tools/thu-dgnl.js.
"""
import hashlib, json, re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FNAME = 'danh-gia-nang-luc.html'
TITLE = 'Đề luyện thi đánh giá năng lực HSA, V-ACT, đánh giá tư duy TSA 2027'
DESC = 'Làm thử phần Toán và Khoa học của kì thi đánh giá năng lực ĐHQG Hà Nội, ĐHQG TP.HCM, đánh giá tư duy Bách khoa: bấm giờ, chấm ngay, có lời giải từng câu.'
H1 = 'Đề đánh giá năng lực, đánh giá tư duy'
LEAD = 'Mỗi kì thi có 5 đề phần Toán và phần Khoa học, bấm giờ, chấm ngay, có lời giải từng câu. Miễn phí, không cần tài khoản.'
SO_DE = 5

# ten, dòng nhỏ, số liệu đầu trang, bảng cấu trúc (phần, số câu, trang này có gì), điều còn thiếu, phần làm được (mã, tên, số câu, phút), cách chấm và mẹo, lịch, nguồn
KY = {
    'hsa': dict(
        ngan='HSA', ten='Đánh giá năng lực ĐHQG Hà Nội', nho='ĐHQG Hà Nội',
        thieu='Đây chưa phải đề đủ: trang chưa có phần Văn học và ngôn ngữ, Tiếng Anh, Lịch sử, Địa lí.',
        ta='150 câu, 195 phút, thi trên máy tính. Mỗi câu đúng 1 điểm, sai không bị trừ.',
        bang=[('Toán học và xử lí số liệu', '50 câu, 75 phút', 1, 'Có đủ 50 câu: 35 câu chọn một phương án, 15 câu điền đáp số'),
              ('Văn học và ngôn ngữ', '50 câu, 60 phút', 0, 'Chưa có'),
              ('Khoa học: chọn 3 trong 5 môn Vật lí, Hoá học, Sinh học, Lịch sử, Địa lí', '50 câu, 60 phút', 1, 'Có Vật lí, Hoá học, Sinh học. Chưa có Lịch sử, Địa lí'),
              ('Hoặc Tiếng Anh, thay cho phần Khoa học', '50 câu, 60 phút', 0, 'Chưa có')],
        phan=[('toan', 'Toán học và xử lí số liệu', 50, 75), ('khoahoc', 'Khoa học: Vật lí, Hoá học, Sinh học', 50, 60)], rieng=[('ly', 'Vật lí', 17), ('hoa', 'Hoá học', 17), ('sinh', 'Sinh học', 16)],
        meo=['Phần Toán có 1,5 phút cho một câu. Câu nào quá 2 phút chưa ra thì đánh dấu, làm câu khác trước.',
             'Câu điền đáp số không có phương án để dò, nên đọc kĩ yêu cầu làm tròn và đơn vị.',
             'Phần Khoa học có câu hỏi theo chùm: đọc câu hỏi trước rồi mới tìm số liệu trong bảng.'],
        lich='13 – 14/3, 27 – 28/3, 10 – 11/4, 24 – 25/4 và 8 – 9/5/2027',
        can_cu='Số câu từng chủ đề Toán ước theo <a href="https://cdnportal.vnu.edu.vn/data/upload/2024/08/35425/2024-08-09%20De%20thi%20tham%20khao%20HSA%20nam%202025.pdf" rel="noopener">đề tham khảo HSA năm 2025</a>; khoảng 60% lớp 12, 30% lớp 11, 10% lớp 10.',
        nguon=('https://www.hsa.edu.vn/huong-dan/dang-thuc-bai-thi', 'hsa.edu.vn')),
    'vact': dict(
        ngan='V-ACT', ten='Đánh giá năng lực ĐHQG TP.HCM', nho='ĐHQG TP.HCM',
        thieu='Đây chưa phải đề đủ: trang chưa có Tiếng Việt, Tiếng Anh và ngữ liệu Lịch sử, Địa lí.',
        ta='120 câu, 150 phút, thi trên giấy, tất cả là câu chọn một trong bốn phương án. Thang 1200 điểm.',
        bang=[('Tiếng Việt', '30 câu', 0, 'Chưa có'), ('Tiếng Anh', '30 câu', 0, 'Chưa có'), ('Toán học', '30 câu', 1, 'Có đủ 30 câu'),
              ('Tư duy khoa học', '30 câu', 1, 'Có 12 câu logic, số liệu và 18 câu suy luận: Vật lí, Hoá học, Sinh học, kinh tế – xã hội. Chưa có ngữ liệu Lịch sử, Địa lí')],
        phan=[('toan', 'Toán học', 30, 40), ('khoahoc', 'Tư duy khoa học', 30, 35)], rieng=[],
        meo=['Đề thật không chia giờ từng phần. Mốc 40 phút và 35 phút do trang đặt ra để em tập nhịp 75 giây một câu.',
             'Bài xếp thứ tự, chọn nhóm: viết tắt tên, ghi các điều kiện thành sơ đồ rồi loại dần phương án sai.',
             'Câu số liệu: xem đơn vị và tổng của biểu đồ trước. Tỉ lệ giảm chưa chắc số lượng giảm.'],
        lich='28/3 và 23/5/2027',
        can_cu='Số câu từng chủ đề ước theo <a href="https://cetqa.vnuhcm.edu.vn/Files/Tai%20Nguyen/DGNL/De%20thi%20minh%20hoa%202026%20Final.pdf" rel="noopener">đề minh hoạ năm 2026</a>.',
        nguon=('https://cetqa.vnuhcm.edu.vn//danh-gia-nang-luc', 'cetqa.vnuhcm.edu.vn')),
    'tsa': dict(
        ngan='TSA', ten='Đánh giá tư duy Đại học Bách khoa Hà Nội', nho='Bách khoa Hà Nội',
        thieu='Đây chưa phải đề đủ: trang chưa có phần Đọc hiểu.',
        ta='100 câu, 150 phút, thi trên máy tính. Có câu chọn nhiều phương án, đúng sai, kéo thả, điền đáp số. Thang 100 điểm.',
        bang=[('Tư duy Toán học', '40 câu, 60 phút', 1, 'Có đủ 40 câu, đủ năm dạng câu hỏi'), ('Tư duy Đọc hiểu', '20 câu, 30 phút', 0, 'Chưa có'),
              ('Tư duy Khoa học, giải quyết vấn đề', '40 câu, 60 phút', 1, 'Có đủ 40 câu: 8 bài thí nghiệm, số liệu về Vật lí, Hoá học, Sinh học')],
        phan=[('toan', 'Tư duy Toán học', 40, 60), ('khoahoc', 'Tư duy Khoa học, giải quyết vấn đề', 40, 60)], rieng=[],
        meo=['Câu nhiều ý chỉ được điểm khi đúng hết các ý, nên soát từng ý trước khi sang câu khác.',
             'Câu chọn nhiều phương án không cho biết có mấy phương án đúng. Xét riêng từng phương án, đừng dừng khi vừa thấy một câu đúng.',
             'Phần Khoa học hỏi theo từng bài đọc. Đọc lướt để biết đo cái gì, thay đổi cái gì, rồi quay lại số liệu khi trả lời.'],
        lich='16 – 17/1, 20 – 21/3 và 22 – 23/5/2027',
        can_cu='Đại học Bách khoa Hà Nội không công bố đề đã thi, nên số câu từng chủ đề là ước lượng theo <a href="https://hust.edu.vn/vi/tuyen-sinh/dai-hoc/bai-thi-danh-gia-tu-duy-2023-muc-do-danh-gia-tu-duy-dang-cau-hoi-va-cac-vi-du-mau-651869.html" rel="noopener">câu hỏi mẫu của trường</a> và nhận xét của thí sinh đã thi.',
        nguon=('https://tsa.hust.edu.vn', 'tsa.hust.edu.vn')),
}

def _ham(f, ten):
    """Lấy nguyên một hàm trong src/<f>: từ dòng "function tên(" tới dấu } ở đầu dòng."""
    return re.search(rf'^function {ten}\(.*?^\}}', (ROOT / 'src' / f).read_text(encoding='utf8'), re.S | re.M).group(0)

def css():
    head = (ROOT / 'src' / 'head.html').read_text(encoding='utf8')
    kh = '\n'.join(l for l in head.split('\n') if re.match(r'\.(hw|fr|ol|ig|vc|rt|cb|hz|cs|ss|lm)\b', l)).replace('border-bottom:1px solid #000', 'border-bottom:1px solid currentColor')
    return '\n' + kh + '\n' + (ROOT / 'src' / 'dgnl' / 'lam-bai.css').read_text(encoding='utf8')

def js():
    khung = (ROOT / 'src' / 'dgnl' / 'khung.js').read_text(encoding='utf8')
    cd = re.search(r'const CD=(\{.*?\});', khung, re.S).group(1)
    return ('<script>\nconst CD=' + cd + ';\n' + '\n'.join([_ham('online.js', 'qzNum'), _ham('ui.js', 'veCan'), _ham('ui.js', 'prettyMath')]) + '\n' +
            (ROOT / 'src' / 'dgnl' / 'lam-bai.js').read_text(encoding='utf8') + '</script>\n')

def body():
    v = hashlib.sha1(b''.join((ROOT / 'dgnl' / f'{k}-{i}.json').read_bytes() for k in KY for i in range(1, SO_DE + 1))).hexdigest()[:8]
    tab = ''.join(f'<button type="button" role="tab" data-ky="{k}" aria-controls="{k}" aria-selected="{"true" if k == "hsa" else "false"}">{d["ngan"]}<small>{d["nho"]}</small></button>' for k, d in KY.items())
    ra = ''
    for k, d in KY.items():
        for m, _, n, phut in d['phan']:   # chữ trên trang phải khớp đề đã xuất
            for i in range(1, SO_DE + 1):
                p = next(x for x in json.loads((ROOT / 'dgnl' / f'{k}-{i}.json').read_text(encoding='utf8'))['phan'] if x['id'] == m)
                assert (len(p['cau']), p['phut']) == (n, phut), (k, i, m)
        chua = '<span class="ko">Chưa có</span>'
        bang = ''.join(f'<tr><td>{a}</td><td>{b.replace(", ", "<br>")}</td><td>{e.replace("Chưa có", chua)}</td></tr>' for a, b, c, e in d['bang'])
        de = ''
        for i in range(1, SO_DE + 1):
            hang = ''.join(f'<div class="hang" data-bai="{k}-{i}-{m}"><span>{t}<small>{n} câu, {p} phút</small><small class="kq" hidden></small></span><span class="nut"><a class="btnlink lam" href="?de={k}-{i}&amp;phan={m}" aria-label="Làm đề {i}, {t}">Làm bài</a></span></div>' for m, t, n, p in d['phan'])
            if d['rieng']:
                hang += f'<details><summary>Làm riêng một môn, 20 phút</summary><div class="rieng">' + ''.join(f'<a href="?de={k}-{i}&amp;phan=khoahoc&amp;mon={m}">{t}, {n} câu</a>' for m, t, n in d['rieng']) + '</div></details>'
            de += f'<li><h3>Đề {i}</h3>{hang}</li>'
        ra += f'''    <section class="kt" id="{k}" role="tabpanel" aria-labelledby="h-{k}">
      <h2 id="h-{k}">{d["ten"]} ({d["ngan"]})</h2>
      <p>{d["ta"]}</p>
      <p class="thieu">{d["thieu"]}</p>
      <ul class="de">{de}</ul>
      <h2>Trang có gì, chưa có gì so với đề thật</h2>
      <table class="cau-truc"><thead><tr><th scope="col">Phần thi</th><th scope="col">Đề thật</th><th scope="col">Trên trang này</th></tr></thead><tbody>{bang}</tbody></table>
      <h2>Lưu ý khi làm bài</h2>
      <ul>{"".join(f"<li>{x}</li>" for x in d["meo"])}</ul>
      <p><b>Lịch thi dự kiến:</b> {d["lich"]}. Lịch và cách đăng ký có thể thay đổi, em xem thông báo ở <a href="{d["nguon"][0]}" rel="noopener">{d["nguon"][1]}</a>.</p>
      <p class="note">{d["can_cu"]}</p>
    </section>
'''
    return f'''
    <div id="lam" data-v="{v}" hidden></div>
    <div class="gt">
    <div class="ky" role="tablist" aria-label="Chọn kì thi">{tab}</div>
{ra}    <section id="can-cu">
      <h2>Đề lấy từ đâu</h2>
      <p>Đề do trang tự soạn theo cấu trúc năm 2026, không phải đề chính thức và không phải đề các trường đã thi. Câu Toán lớp 10 – 12 và câu lẻ các môn Khoa học lấy từ ngân hàng câu hỏi của trang; bài thí nghiệm, logic, số liệu được soạn riêng, trong đó số liệu là số giả định để ra đề. Máy đã soát đáp án từng câu, nhưng chưa có thầy cô nào duyệt cả đề. Thấy câu nào sai, em <a href="gioi-thieu.html#lien-he">báo cho trang</a> giúp.</p>
      <p>Muốn ôn lại từng bài trước khi làm đề: <a href="hoc/toan-12/">Toán 12</a>, <a href="hoc/toan-11/">Toán 11</a>, <a href="hoc/ly-12/">Vật lí 12</a>, <a href="hoc/hoa-12/">Hoá học 12</a>, <a href="hoc/sinh-12/">Sinh học 12</a>. Thi tốt nghiệp THPT thì vào <a href="on-thi-tot-nghiep.html">trang ôn thi tốt nghiệp</a>.</p>
    </section>
    </div>
'''
