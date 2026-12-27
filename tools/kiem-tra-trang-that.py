#!/usr/bin/env python3
"""Kiểm tra trang web đã xuất bản (trang chủ + Xưởng đề Toán), không cần AI, chỉ dùng thư viện có sẵn.

Đọc bản công khai trên congdh24p1999-blip.github.io:
  - robots.txt trang chủ khai đủ 2 sitemap;
  - mỗi sitemap đọc được, mọi địa chỉ trong đó mở được và không bị chặn lập chỉ mục (noindex);
  - mỗi trang trong sitemap có title, description, canonical, og:image (ảnh có thật), viewport, đúng 1 thẻ h1;
  - không còn chữ giữ chỗ (LINK_ZALO, TODO, lorem ipsum, {{ ... }}) trong chữ hiển thị hoặc đường link;
  - nút Zalo có link zalo.me hợp lệ;
  - mọi link nội bộ và file tải (PDF, Word, ảnh...) trên các trang đó có thật;
  - trang bán phiếu đã xuất bản có mã đếm GoatCounter.

Cách chạy:
  python3 tools/kiem-tra-trang-that.py                      # đọc trang thật qua mạng
  python3 tools/kiem-tra-trang-that.py --local H_DIR P_DIR  # thử trên bản sao trong máy (H: trang chủ, P: phieu-toan)
  python3 tools/kiem-tra-trang-that.py --issue              # (trong GitHub Actions) mở/cập nhật/đóng một issue duy nhất

Mã thoát: 0 khi chạy xong (dù có lỗi trang; lỗi trang được báo qua issue), 2 khi chính công cụ hỏng.
Thêm --fail-on-error để thoát 1 khi trang có lỗi.
"""
import argparse
import concurrent.futures as cf
import hashlib
import json
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from html.parser import HTMLParser

HOST = "congdh24p1999-blip.github.io"
BASE = "https://" + HOST
SITEMAPS = [BASE + "/sitemap.xml", BASE + "/phieu-toan/sitemap.xml"]
PAGES_NEED_GOAT = [BASE + "/phieu-toan/" + p for p in ("ban-phieu.html", "de-on-hk1.html", "de-on-hk2.html", "de-on-tn.html", "de-on-vao-10.html", "phieu-khtn-7.html", "de-thi-hoc-ki-2-toan-9.html", "de-thi-hoc-ki-2-toan-12.html")]
UA = "kiem-tra-trang/1.0 (+https://github.com/congdh24p1999-blip/phieu-toan)"
MARKER = "<!-- kiem-tra-trang-that -->"
PLACEHOLDER = re.compile(r"LINK_[A-Z_]{3,}|\bTODO\b|\bFIXME\b|lorem ipsum|\{\{[^}]{0,40}\}\}", re.I)
SKIP_SCHEMES = ("mailto:", "tel:", "javascript:", "data:", "sms:", "blob:")


# ---------- đọc trang ----------
class Fetcher:
    def __init__(self, local=None):
        self.local = local  # (thư mục trang chủ, thư mục phieu-toan) hoặc None
        self.cache = {}

    def _local_path(self, url):
        u = urllib.parse.urlparse(url)
        path = urllib.parse.unquote(u.path or "/")
        if path == "/phieu-toan" or path.startswith("/phieu-toan/"):
            root, rel = self.local[1], path[len("/phieu-toan"):]
        else:
            root, rel = self.local[0], path
        f = root + rel
        cands = [f + "index.html"] if f.endswith("/") or rel == "" else [f, f + ".html", f + "/index.html"]
        for c in cands:
            if os.path.isfile(c):
                return c
        return None

    def get(self, url, body=True):
        """Trả về (mã trạng thái, nội dung chữ hoặc None, địa chỉ cuối)."""
        key = (url, body)
        if key in self.cache:
            return self.cache[key]
        if not body and (url, True) in self.cache:
            return self.cache[(url, True)]
        if self.local:
            p = self._local_path(url)
            if not p:
                res = (404, None, url)
            else:
                txt = open(p, encoding="utf-8", errors="replace").read() if body else None
                res = (200, txt, url)
        else:
            res = self._net(url, body)
        self.cache[key] = res
        return res

    def _net(self, url, body):
        last = None
        for attempt in range(3):
            method = "GET" if body or attempt == 2 else "HEAD"
            req = urllib.request.Request(url, method=method, headers={"User-Agent": UA})
            try:
                with urllib.request.urlopen(req, timeout=30) as r:
                    data = r.read().decode("utf-8", errors="replace") if method == "GET" and body else None
                    return (r.status, data, r.geturl())
            except urllib.error.HTTPError as e:
                if e.code in (404, 410):
                    return (e.code, None, url)
                last = (e.code, None, url)
            except Exception as e:  # mạng chập chờn: thử lại
                last = (0, str(e)[:120], url)
            time.sleep(2 * (attempt + 1))
        return last


class Page(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.links, self.meta, self.title, self.h1 = [], {}, "", 0
        self.canonical = None
        self._in = []
        self._a = None
        self.anchors = []  # (href, chữ trong thẻ a)
        self.text = []

    def handle_starttag(self, t, a):
        a = dict(a)
        if t in ("script", "style", "title", "noscript", "template"):
            self._in.append(t)
        if t == "meta":
            n = (a.get("name") or a.get("property") or "").lower()
            if n:
                self.meta[n] = a.get("content") or ""
        if t == "link" and "canonical" in (a.get("rel") or "").lower().split():
            self.canonical = a.get("href")
        if t == "h1":
            self.h1 += 1
        for k in ("href", "src"):
            v = a.get(k)
            if v and t in ("a", "img", "link", "script", "source", "iframe", "video", "audio"):
                if t == "link" and (a.get("rel") or "").lower() in ("preconnect", "dns-prefetch"):
                    continue
                self.links.append((t, v.strip()))
        if t == "a":
            self._a = [a.get("href"), ""]

    def handle_endtag(self, t):
        if self._in and self._in[-1] == t:
            self._in.pop()
        if t == "a" and self._a is not None:
            self.anchors.append((self._a[0], self._a[1].strip()))
            self._a = None

    def handle_data(self, d):
        if self._in and self._in[-1] == "title":
            self.title += d
            return
        if self._in:
            return
        self.text.append(d)
        if self._a is not None:
            self._a[1] += d


def in_site(url):
    u = urllib.parse.urlparse(url)
    return u.scheme in ("http", "https") and u.netloc == HOST


def norm(url):
    u = urllib.parse.urlparse(url)
    return urllib.parse.urlunparse((u.scheme, u.netloc, u.path or "/", "", u.query, ""))


# ---------- kiểm tra ----------
def run(fetch):
    errors, warns = [], []  # mỗi mục: (trang, nội dung)
    pages = []

    # robots.txt
    st, txt, _ = fetch.get(BASE + "/robots.txt")
    if st != 200 or not txt:
        errors.append(("/robots.txt", f"không mở được (mã {st})"))
    else:
        declared = {l.split(":", 1)[1].strip() for l in txt.splitlines() if l.lower().startswith("sitemap:")}
        for sm in SITEMAPS:
            if sm not in declared:
                warns.append(("/robots.txt", f"chưa khai sitemap {sm}"))

    # sitemap
    for sm in SITEMAPS:
        st, txt, _ = fetch.get(sm)
        if st != 200 or not txt:
            errors.append((sm, f"sitemap không mở được (mã {st})"))
            continue
        try:
            root = ET.fromstring(txt.encode("utf-8"))
        except ET.ParseError as e:
            errors.append((sm, f"sitemap sai định dạng XML: {e}"))
            continue
        locs = [el.text.strip() for el in root.iter() if el.tag.endswith("loc") and el.text]
        if not locs:
            errors.append((sm, "sitemap không có địa chỉ nào"))
        for loc in locs:
            if not in_site(loc):
                errors.append((sm, f"địa chỉ ngoài trang: {loc}"))
                continue
            pages.append((loc, sm))

    # từng trang trong sitemap
    to_check = {}  # link nội bộ -> trang đầu tiên chứa nó
    for url, sm in pages:
        short = urllib.parse.urlparse(url).path
        st, html, final = fetch.get(url)
        if st != 200 or html is None:
            errors.append((short, f"trang trong sitemap không mở được (mã {st})"))
            continue
        p = Page()
        try:
            p.feed(html)
        except Exception as e:
            errors.append((short, f"không đọc được HTML: {e}"))
            continue
        robots = p.meta.get("robots", "").lower()
        if "noindex" in robots:
            errors.append((short, "có trong sitemap nhưng bị chặn lập chỉ mục (noindex)"))
        if not p.title.strip():
            errors.append((short, "thiếu thẻ title"))
        if not p.meta.get("description", "").strip():
            errors.append((short, "thiếu mô tả (meta description)"))
        if not p.canonical:
            errors.append((short, "thiếu thẻ canonical"))
        elif norm(urllib.parse.urljoin(url, p.canonical)) != norm(url):
            warns.append((short, f"canonical trỏ sang địa chỉ khác: {p.canonical}"))
        if "viewport" not in p.meta:
            errors.append((short, "thiếu thẻ viewport (hiển thị điện thoại)"))
        if p.h1 != 1:
            errors.append((short, f"có {p.h1} thẻ h1 (cần đúng 1)"))
        og = p.meta.get("og:image", "").strip()
        if not og:
            errors.append((short, "thiếu ảnh chia sẻ (og:image)"))
        else:
            ogu = urllib.parse.urljoin(url, og)
            if in_site(ogu):
                to_check.setdefault(norm(ogu), (short, "ảnh chia sẻ og:image"))
        seen_ph = set()
        for m in PLACEHOLDER.finditer(" ".join(p.text)):
            seen_ph.add(m.group(0))
        for _, v in p.links:
            m = PLACEHOLDER.search(v)
            if m:
                seen_ph.add(m.group(0))
        for ph in sorted(seen_ph):
            errors.append((short, f"còn chữ giữ chỗ: {ph}"))
        for href, label in p.anchors:
            if "zalo" not in label.lower():
                continue
            h = (href or "").strip()
            if not h or h == "#":
                errors.append((short, f"nút \"{label[:40]}\" không có link"))
            elif "zalo.me" in h and not re.match(r"^https://zalo\.me/[A-Za-z0-9_]+/?$", h):
                errors.append((short, f"nút \"{label[:40]}\" có link Zalo lạ: {h}"))
        if url in PAGES_NEED_GOAT and "goatcounter.com/count" not in html:
            errors.append((short, "trang đã xuất bản thiếu mã đếm GoatCounter"))
        for tag, v in p.links:
            if v.startswith(SKIP_SCHEMES) or v.startswith("#") or "${" in v or v.startswith("{"):
                continue
            full = urllib.parse.urljoin(final or url, v)
            if in_site(full):
                to_check.setdefault(norm(full), (short, v))

    # link nội bộ và file tải
    with cf.ThreadPoolExecutor(max_workers=1 if fetch.local else 8) as ex:
        futs = {ex.submit(fetch.get, u, False): u for u in sorted(to_check)}
        for f in cf.as_completed(futs):
            u = futs[f]
            st = f.result()[0]
            if st != 200:
                src, raw = to_check[u]
                what = "link hỏng" if st in (404, 410) else f"link không mở được (mã {st})"
                errors.append((src, f"{what}: {urllib.parse.urlparse(u).path}"))

    return sorted(set(errors)), sorted(set(warns)), len(pages), len(to_check)


# ---------- báo cáo ----------
def render(errors, warns, npages, nlinks):
    now = time.strftime("%H:%M %d/%m/%Y", time.gmtime(time.time() + 7 * 3600))
    out = [f"Kiểm tra lúc {now} (giờ Việt Nam): {npages} trang trong sitemap, {nlinks} link nội bộ và file tải."]
    if errors:
        out += ["", f"**{len(errors)} lỗi cần sửa:**", ""]
        out += [f"- `{pg}`: {msg}" for pg, msg in errors]
    else:
        out += ["", "Không có lỗi."]
    if warns:
        out += ["", f"Lưu ý ({len(warns)}, không tính là lỗi):", ""]
        out += [f"- `{pg}`: {msg}" for pg, msg in warns]
    return "\n".join(out)


def gh(method, path, data=None):
    token = os.environ["GITHUB_TOKEN"]
    req = urllib.request.Request(
        "https://api.github.com" + path, method=method,
        data=json.dumps(data).encode() if data is not None else None,
        headers={"Authorization": "Bearer " + token, "Accept": "application/vnd.github+json",
                 "User-Agent": UA, "X-GitHub-Api-Version": "2022-11-28"})
    with urllib.request.urlopen(req, timeout=30) as r:
        body = r.read()
        return json.loads(body) if body else None


def sync_issue(errors, report):
    repo = os.environ["GITHUB_REPOSITORY"]
    run_url = f"{os.environ.get('GITHUB_SERVER_URL', 'https://github.com')}/{repo}/actions/runs/{os.environ.get('GITHUB_RUN_ID', '')}"
    fp = hashlib.sha1(json.dumps(errors, ensure_ascii=False).encode()).hexdigest()[:12]
    open_issues = [i for i in gh("GET", f"/repos/{repo}/issues?state=open&creator=github-actions%5Bbot%5D&per_page=100")
                   if "pull_request" not in i and MARKER in (i.get("body") or "")]
    issue = open_issues[0] if open_issues else None
    body = (f"{MARKER}\n<!-- dau-van:{fp} -->\nIssue này do lịch kiểm tra trang hằng ngày tự mở và tự đóng khi hết lỗi.\n\n"
            f"{report}\n\n[Xem lần chạy]({run_url})")
    if errors:
        if not issue:
            gh("POST", f"/repos/{repo}/issues", {"title": f"Trang web có {len(errors)} lỗi (kiểm tra hằng ngày)", "body": body})
            print("Đã mở issue mới.")
        else:
            changed = f"dau-van:{fp}" not in (issue.get("body") or "")
            gh("PATCH", f"/repos/{repo}/issues/{issue['number']}",
               {"title": f"Trang web có {len(errors)} lỗi (kiểm tra hằng ngày)", "body": body})
            if changed:
                gh("POST", f"/repos/{repo}/issues/{issue['number']}/comments",
                   {"body": f"Danh sách lỗi đã thay đổi, còn {len(errors)} lỗi. Xem nội dung issue. [Lần chạy]({run_url})"})
            print(f"Đã cập nhật issue #{issue['number']}" + (" (lỗi thay đổi)." if changed else " (lỗi như cũ)."))
    elif issue:
        gh("POST", f"/repos/{repo}/issues/{issue['number']}/comments",
           {"body": f"Lần kiểm tra mới không còn lỗi, tự đóng issue. [Lần chạy]({run_url})"})
        gh("PATCH", f"/repos/{repo}/issues/{issue['number']}", {"state": "closed", "state_reason": "completed"})
        print(f"Đã đóng issue #{issue['number']}.")
    for extra in open_issues[1:]:  # phòng khi lỡ có issue trùng
        gh("PATCH", f"/repos/{repo}/issues/{extra['number']}", {"state": "closed", "state_reason": "not_planned"})


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--local", nargs=2, metavar=("TRANG_CHU", "PHIEU_TOAN"))
    ap.add_argument("--issue", action="store_true")
    ap.add_argument("--fail-on-error", action="store_true")
    a = ap.parse_args()
    fetch = Fetcher(tuple(os.path.abspath(x) for x in a.local) if a.local else None)
    errors, warns, npages, nlinks = run(fetch)
    if npages == 0 and not fetch.local:
        print("Không đọc được sitemap nào: có thể mạng hoặc GitHub Pages đang trục trặc.", file=sys.stderr)
    report = render(errors, warns, npages, nlinks)
    print(report)
    summ = os.environ.get("GITHUB_STEP_SUMMARY")
    if summ:
        with open(summ, "a", encoding="utf-8") as f:
            f.write("## Kiểm tra trang đã xuất bản\n\n" + report + "\n")
    if a.issue:
        sync_issue(errors, report)
    return 1 if (errors and a.fail_on_error) else 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except SystemExit:
        raise
    except Exception as e:
        print(f"Công cụ kiểm tra bị lỗi: {e!r}", file=sys.stderr)
        sys.exit(2)
