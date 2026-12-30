"""Kiểm tra bộ đề, dạng bài bổ sung và ghi noi-dung-bo-sung/bo-sung.js cho trang on-tap.html.

    python3 tools/soan_bo_sung.py                # kiểm tất cả, đúng hết mới ghi
    python3 tools/soan_bo_sung.py toan-de.txt    # chỉ kiểm một file, không ghi

Cách viết file .txt: noi-dung-bo-sung/HUONG-DAN-SOAN.md
Máy kiểm được phép tính, số hình, phạm vi số, âm vần đã học. Máy KHÔNG biết câu văn có tự nhiên,
hay phương án sai có tình cờ cũng đúng không: phần đó người phải đọc.
"""
import json, re, sys, unicodedata
from pathlib import Path

GOC = Path(__file__).resolve().parent.parent / 'noi-dung-bo-sung'
THANH = {'\u0300': 'huyền', '\u0301': 'sắc', '\u0309': 'hỏi', '\u0303': 'ngã', '\u0323': 'nặng'}
DAU = ['ngh', 'ng', 'nh', 'gh', 'gi', 'ch', 'kh', 'ph', 'th', 'tr', 'qu'] + list('bcdđghklmnprstvx')
HINH = {'tron', 'vuong', 'tamgiac', 'chunhat', 'lapphuong', 'hop'}
NHOM = {'gk1', 'ck1', 'dang', 'nangcao'}
TRA_LOI = {'a', 'dien', 'dau', 'ds', 'noi', 'xep'}

AM_VAN = {}
for _d in (GOC / 'am-van-theo-bai.txt').read_text('utf-8').splitlines():
    if _d and _d[0] != '#':
        _k, _v = _d.split(':')
        AM_VAN[int(_k)] = _v.split()


def tach(w):
    n = unicodedata.normalize('NFD', w.lower())
    t = next((THANH[c] for c in n if c in THANH), '')
    s = unicodedata.normalize('NFC', ''.join(c for c in n if c not in THANH))
    if s == 'gi':
        return 'gi', 'i', t, s
    d = next((d for d in DAU if s.startswith(d) and len(s) > len(d)), '')
    return d, s[len(d):], t, s


def tinh(bt):
    """Tính biểu thức cộng trừ, trả về mọi giá trị trung gian; phần tử cuối là kết quả."""
    bt = bt.replace('−', '-').replace('–', '-').replace(' ', '')
    if not re.fullmatch(r'\d+([+-]\d+)*', bt):
        raise ValueError(f'không tính được "{bt}"')
    so = [int(x) for x in re.findall(r'[+-]?\d+', bt)]
    ra = [so[0]]
    for x in so[1:]:
        ra.append(ra[-1] + x)
    return ra


def doc_hinh(s):
    ra = []
    for nhom in re.split(r'\s+\+\s+', s.strip()):
        o = []
        for p in nhom.split():
            m = re.fullmatch(r'(.+?)(?:\*(\d+)(?:-(\d+))?)?', p)
            v, n, bo = m[1], int(m[2] or 1), int(m[3] or 0)
            if v[0] == '[':
                if v[1:-1] not in HINH:
                    raise ValueError(f'hình lạ {v}')
            elif re.search(r'[\w*]', v):
                raise ValueError(f'hinh phải là emoji hoặc [tên hình]: "{p}"')
            if bo > n:
                raise ValueError(f'gạch nhiều hơn số có: {p}')
            o.append([v, n, bo])
        ra.append(o)
    return ra


def kiem_cau(c, bo):
    """Trả về (câu cho app, danh sách lỗi)."""
    loi, toan, bai = [], bo['mon'] == 'toan', bo['bai']
    tl = [k for k in c if k in TRA_LOI]
    if len(tl) != 1:
        return None, [f'cần đúng một dòng trả lời, đang có {tl}']
    k, v = tl[0], c[tl[0]]
    if not c.get('!'):
        loi.append('thiếu lời giải thích "!"')
    o = {'loai': k, 'de': c['?'], 'giai': c.get('!', '')}
    gioi_han = 10 if bai <= 20 else 100

    def pham_vi(ds):
        for x in ds:
            if not 0 <= x <= gioi_han:
                loi.append(f'số {x} ngoài phạm vi 0–{gioi_han}')

    def phep(s):
        if '+' in s and bai < 10: loi.append('phép cộng học từ Bài 10')
        if re.search(r'\d\s*[-−–]\s*\d', s) and bai < 11: loi.append('phép trừ học từ Bài 11')

    if toan:
        ca_cau = ' '.join(c.get(x, '') for x in ('?', 'a', 'dien', 'dau', 'noi', 'xep', 'kt'))
        pham_vi(int(x) for x in re.findall(r'\d+', re.sub(r'\[|\]', '', ca_cau)))
        phep(ca_cau)
    if 'hinh' in c:
        o['hinh'] = doc_hinh(c['hinh'])
    if 'doc' in c:
        o['doc'] = c['doc']

    if k == 'a':
        ds = [x.strip() for x in v.split('|')]
        dung = [i for i, x in enumerate(ds) if x.startswith('*')]
        ds = [x.lstrip('*').strip() for x in ds]
        if not 2 <= len(ds) <= 6: loi.append('cần 2–6 phương án')
        if len(set(ds)) < len(ds): loi.append('phương án bị trùng')
        if not dung: loi.append('chưa đánh dấu * đáp án đúng')
        if len(dung) == len(ds): loi.append('mọi phương án đều đúng')
        o.update(chon=ds, dung=dung)
        if toan and len(dung) == 1:
            so = re.fullmatch(r'\d+', ds[dung[0]])
            if 'kt' in c:
                if c['kt'].strip() == 'hinh':
                    kq = sum(n - b for nh in o['hinh'] for _, n, b in nh)
                else:
                    buoc = tinh(c['kt']); pham_vi(buoc); kq = buoc[-1]
                m = re.search(r'\d+', ds[dung[0]])
                if not m or int(m[0]) != kq: loi.append(f'kt ra {kq}, đáp án ghi "{ds[dung[0]]}"')
            elif so:
                loi.append('đáp án là số thì cần dòng kt')
    elif k == 'dien':
        if not toan: loi.append('dien chỉ dùng cho Toán')
        dong = [x.strip() for x in v.split(';')]
        if '[' not in v: loi.append('chưa có ô [ ]')
        for x in dong:
            if re.search(r'\[(?!\d+\])', x): loi.append(f'ô phải là số: {x}')
            s = re.sub(r'[\[\]]', '', x)
            if '=' in s and re.fullmatch(r'[\d+\-−–= ]+', s):
                gt = []
                for ve in s.split('='):
                    b = tinh(ve); pham_vi(b); gt.append(b[-1])
                if len(set(gt)) > 1: loi.append(f'phép tính sai: {s}')
                if any(y.count('[') > 1 for y in x.split('=')): loi.append(f'hai ô trống trong một vế có nhiều đáp án: {x}')
            elif re.fullmatch(r'[\d, ]+', s):
                d = [int(y) for y in s.split(',')]
                if len(d) > 2 and len({b - a for a, b in zip(d, d[1:])}) > 1:
                    loi.append(f'dãy không cách đều: {s}')
            else:
                loi.append(f'không kiểm được dòng điền "{x}" (chỉ nhận phép tính hoặc dãy số)')
        o['dong'] = dong
    elif k == 'dau':
        o['dong'] = [x.strip() for x in v.split(';')]
        for x in o['dong']:
            m = re.fullmatch(r'([^\[]+)\[([<>=])\]([^\[]+)', x)
            if not m:
                loi.append(f'dau sai cách viết: {x}'); continue
            a, b = tinh(m[1]), tinh(m[3]); pham_vi(a + b)
            if m[2] != ('>' if a[-1] > b[-1] else '<' if a[-1] < b[-1] else '='): loi.append(f'dấu sai: {x}')
    elif k == 'ds':
        if v not in ('Đ', 'S'): loi.append('ds phải là Đ hoặc S')
        o['dung'] = v == 'Đ'
    elif k == 'noi':
        cap = [[y.strip() for y in x.rsplit('=', 1)] for x in v.split(';')]
        if any(len(x) != 2 or not all(x) for x in cap) or not 3 <= len(cap) <= 5:
            return None, loi + ['noi cần 3–5 cặp "trái = phải"']
        if len({x[1] for x in cap}) < len(cap) or len({x[0] for x in cap}) < len(cap): loi.append('noi có vế bị trùng')
        for a, b in cap:
            if toan and re.fullmatch(r'[\d+\-−– ]+', a) and re.fullmatch(r'[\d+\-−– ]+', b):
                x, y = tinh(a), tinh(b); pham_vi(x + y)
                if x[-1] != y[-1]: loi.append(f'nối sai: {a} = {b}')
        o['cap'] = cap
    elif k == 'xep':
        o['day'] = [x.strip() for x in v.split(';')]
        if not 3 <= len(o['day']) <= 8: loi.append('xep cần 3–8 phần')
        if len(set(o['day'])) < len(o['day']): loi.append('xep có phần bị trùng')
        if toan and all(re.fullmatch(r'\d+', x) for x in o['day']):
            d = [int(x) for x in o['day']]
            if d not in (sorted(d), sorted(d, reverse=True)): loi.append('xep số chưa đúng thứ tự')

    if not toan:
        hoc = {x for n, ds in AM_VAN.items() if n <= bai for x in ds}
        chu = ' '.join([c.get('doc', '')] + o.get('chon', []) + o.get('day', []) + [y for x in o.get('cap', []) for y in x])
        for w in re.findall(r'[^\W\d_…]*…[^\W\d_…]*|[^\W\d_]+', chu):
            if '…' in w: continue
            d, van, t, s = tach(w)
            if s in hoc or w.lower() in hoc: continue
            if (t and t not in hoc) or (d and d not in hoc) or van not in hoc:
                loi.append(f'"{w}" có âm vần chưa học tới Bài {bai} ({d}+{van}+{t})')
    return o, loi


def doc_file(f, ds, loi):
    bo = cau = None

    def xong():
        if cau is not None:
            try:
                o, l = kiem_cau(cau, bo)
            except (ValueError, KeyError) as e:
                o, l = None, [f'{e!r}']
            loi.extend(f'{f.name}:{cau["dong"]} {x}  ← {cau["?"][:50]}' for x in l)
            if o: bo['cau'].append(o)

    for i, d in enumerate(f.read_text('utf-8').splitlines(), 1):
        d = unicodedata.normalize('NFC', d.strip())
        if not d or d[0] == '#': continue
        if d.startswith('=='):
            xong(); cau = None
            p = [x.strip() for x in d[2:].split('|')]
            if len(p) not in (5, 6) or p[2] not in ('toan', 'tv') or p[3] not in NHOM or not p[4].isdigit():
                sys.exit(f'{f.name}:{i} dòng == sai: {d}')
            bo = {'ma': p[0], 'ten': p[1], 'mon': p[2], 'nhom': p[3], 'bai': int(p[4]), 'cau': []}
            if p[3] in ('dang', 'nangcao'):
                if len(p) < 6: sys.exit(f'{f.name}:{i} thiếu cột các bài ôn')
                bo['on'] = [int(x) for x in p[5].split(',')]
            ds.append(bo)
        elif d[0] == '?':
            xong(); cau = {'?': d[1:].strip(), 'dong': i}
        elif cau is None:
            sys.exit(f'{f.name}:{i} dòng nằm ngoài câu hỏi: {d}')
        elif d[0] == '!':
            cau['!'] = d[1:].strip()
        else:
            k, _, v = d.partition(':')
            if k not in TRA_LOI | {'hinh', 'doc', 'kt'} or k in cau:
                loi.append(f'{f.name}:{i} dòng lạ hoặc lặp: {d}')
            cau[k] = v.strip()
    xong()


def main():
    ten = sys.argv[1:]
    fs = [GOC / x for x in ten] if ten else [f for f in sorted(GOC.glob('*-*.txt')) if f.name != 'am-van-theo-bai.txt']
    ds, loi = [], []
    for f in fs: doc_file(f, ds, loi)
    ma = [b['ma'] for b in ds]
    loi += [f'mã {m} bị lặp' for m in {m for m in ma if ma.count(m) > 1}]
    de = {}
    for b in ds:
        if len(b['cau']) < 8: loi.append(f'{b["ma"]}: mới có {len(b["cau"])} câu đúng, cần ít nhất 8')
        if len({c['loai'] for c in b['cau']}) < 3: loi.append(f'{b["ma"]}: cần ít nhất 3 dạng trả lời')
        for c in b['cau']:
            khoa = json.dumps({k: x for k, x in c.items() if k != 'giai'}, ensure_ascii=False)
            if khoa in de: loi.append(f'{b["ma"]}: câu trùng với {de[khoa]}: {c["de"][:50]}')
            de[khoa] = b['ma']
    if loi:
        print('\n'.join(loi)); sys.exit(f'{len(loi)} lỗi, chưa ghi')
    print(f'Đúng hết: {len(ds)} bộ, {sum(len(b["cau"]) for b in ds)} câu')
    if not ten:
        (GOC / 'bo-sung.js').write_text('// Do tools/soan_bo_sung.py sinh ra, đừng sửa tay.\nwindow.BO_SUNG = ' + json.dumps(ds, ensure_ascii=False, separators=(',', ':')) + ';\n', 'utf-8')


if __name__ == '__main__':
    main()
