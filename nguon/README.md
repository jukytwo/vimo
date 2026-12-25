# Nguồn duy nhất của trang Vĩ mô TVN

Từ 03/11/2026, trang Vĩ mô có bốn bản và tất cả được dựng từ thư mục này. Không sửa tay riêng từng bản.

| Bản | Ở đâu | Dựng ra từ |
|---|---|---|
| GitHub | `index.html`, `sw.js` ở gốc kho này | `nguon/data` + mã trong `index.html` |
| Web app | https://claude.ai/artifact/9TF3fiAxhWLBg3JJ4pwn91 | `nguon/data` + `nguon/khung/web.html.txt` |
| Bản offline | https://claude.ai/artifact/S5PDz2x69Nyp79a3rFNze2 | `nguon/data` + `nguon/khung/offline.html.txt` |
| Dashboard | https://claude.ai/artifact/AGyQN82eej4rHWtj8sNhQ1 (bộ `datasets`) | `nguon/data` |

`nguon/data/<bộ>.json` là số liệu gốc, 14 bộ: kpi, gdp, check, credit, people, policy, sectors, forecast, meta, series, i18n, supplyside, kb, model.

Hai bản trên claude.ai dùng đường dẫn clip đầy đủ (`https://jukytwo.github.io/vimo/...`); `dung.py` tự đổi, không ghi đường dẫn đầy đủ vào `nguon/data`.

## Cập nhật số liệu

1. Sửa `nguon/data/<bộ>.json` bằng Python: đọc, sửa đúng dòng theo cặp (table, id), ghi lại với `ensure_ascii=False, indent=1`. Giữ nguyên mọi dòng và trường khác.
   Hai loại ngày trong `meta.json`, không ghi lẫn: `last_upd` (YYYY-MM-DD) là ngày sửa trang, hiện ở nhãn "cập nhật" đầu trang; `asof` (DD/MM/YYYY) là ngày của số mới nhất dùng trong phần phân tích, hiện ở mọi chỗ "Số liệu đến"; `capnhat.ngay` là ngày số mới nhất của riêng khối đó. Sửa trang mà không có số của hôm nay thì chỉ đổi `last_upd`, giữ `asof`. `--kiem` báo LỆCH NGÀY khi ghi sai thứ tự.
2. `python3 nguon/dung.py` ghi số vào `index.html`, đổi bản `sw.js`, xuất `nguon/out/web.html`, `nguon/out/offline.html`, `nguon/out/dashboard/<bộ>.json`.
3. `python3 nguon/dung.py --kiem` phải báo KHỚP.
4. Commit `nguon/data`, `index.html`, `sw.js` (tác giả jukytwo), push lên main.
5. Đăng lên claude.ai (phiên phải đọc artifact trước khi đăng, bằng Artifact action read):
   - Web app: Artifact publish, url web app, file_path `nguon/out/web.html`.
   - Bản offline: Artifact publish, url bản offline, file_path `nguon/out/offline.html`.
   - Dashboard, với mỗi bộ đã đổi: ArtifactData get `datasets/<bộ>` (lấy version và id tài sản cũ trong source.url); Artifact publish url dashboard, asset true, file_path `nguon/out/dashboard/<bộ>.json`; ArtifactData update `datasets/<bộ>` với `{"source": {"kind": "file", "name": "<bộ>.json", "url": "/_blob/<id mới>"}, "updated": {"at": "<giờ ISO +07:00>", "by": "Claude"}}` và if_version; xong mới xóa tài sản cũ.
6. Đối chiếu sau khi đăng: đọc lại hai trang claude.ai, chạy `python3 nguon/dung.py --kiem <web.html đã lưu> <offline.html đã lưu>`.
7. Số liệu tháng mới (Cục Thống kê công bố ngày 3 hằng tháng): ngoài `nguon/data`, nhãn tháng của CPI còn viết cứng ở bốn nơi, phải đổi theo: `index.html`, `nguon/khung/web.html.txt`, `nguon/khung/offline.html.txt` (dải số đầu trang "CPI tháng N"/"Sep CPI" và kỳ của ô Tín dụng "từ đầu năm, đến cuối tháng 11 · 30/9: … so cùng kỳ"/"year to date, to end-Nov · 30 Sep: …", câu Hỏi đáp "CPI tháng N tăng", "Lạm phát tháng N là" và bản tiếng Anh) và dashboard (bộ `files`: `index.html` dải số, `qa.js` ba câu Hỏi đáp). Câu mới không có trường `_en` thì thêm mẫu vào `i18n.json` (số thay bằng `#`). Số tháng lấy từ kho độc lập web Vĩ mô KQKD (`C:\hermes\tvn-vimo-kqkd-web\du_lieu\kho_doc_lap`, đọc bằng tvn-trading-venv), đối chiếu thông cáo Cục Thống kê (từ 06/12/2026 không dùng WiData). Làm lần đầu ngày 06/11/2026 cho số tháng 10.

## Sửa giao diện

- Bản GitHub: sửa `index.html` hoặc các tệp js riêng (`vm-ui.js`, `vm-widata.js`, `khoa-tra-phi.js`).
- Web app và bản offline: sửa `nguon/khung/<bản>.html.txt`, giữ đúng một chỗ `__VM_DATA__` và một chỗ `__VM_UI__` (`dung.py` chèn `vm-ui.js` ở gốc kho vào đó, nên sửa `vm-ui.js` là cả hai bản cùng đổi sau khi dựng và đăng lại). Đuôi `.txt` để GitHub Pages không chạy khung như một trang.
- Rồi chạy dựng, kiểm, commit, đăng như trên.

## Bảng số vĩ mô đầy đủ, dự báo tổ chức (tên tệp `widata.*` giữ từ bản WiData 30/10/2026)

`vm-widata.js` và `widata.json` ở gốc kho là nguồn của "Bảng số vĩ mô đầy đủ" và "Dự báo của các tổ chức". Từ 19/12/2026 `widata.json` do `C:\hermes\tvn-vimo-kqkd-web\nguon\xuat_trang_vimo.py` xuất từ kho số liệu vĩ mô TVN (Cục Thống kê, NHNN, Vietcombank, S&P Global, VBMA, data.vietnambiz.vn; mỗi ô có trường `ng` nguồn gốc, mỗi nhóm có `thieu` chỉ tiêu chưa có số từ nguồn gốc) và `nguon/du_bao_to_chuc.json` (dự báo từ báo cáo công khai của chính tổ chức, có ngày công bố). Tác vụ TVN-VimoTrang-0830/1700/2300 trên laptop (`nguon/day_trang_vimo.ps1`) xuất lại và đẩy `widata.json` khi số đổi; bản GitHub tự mới, ba bản claude.ai là bản chụp lúc đăng. Bản GitHub tự tải `widata.json`; ba bản trên claude.ai không tự tải tệp được nên `dung.py` nhúng sẵn số (`window.__vmWidataSo`) vào web app, bản offline và xuất `nguon/out/dashboard_files/` (vm-ui.js, vm-widata.js, widata.js) cho dashboard. Đổi `widata.json` thì chạy dựng và đăng lại các bản.

## Dashboard

Trang của dashboard nằm trong bộ `files` của chính dashboard (index.html, tools.js, i18n.js, ux.js, share.js, report.js, qa.js, extra.js) và nạp thêm `widata.js`, `vm-ui.js`, `vm-widata.js` (từ 03/11/2026). Khi `vm-ui.js`, `vm-widata.js` hay `widata.json` đổi: chạy dựng rồi ghi ba tệp trong `nguon/out/dashboard_files/` vào bộ `files` (ArtifactData update `files/<tên>` với `{"text": ...}`).
Người chưa đăng nhập claude.ai mở dashboard sẽ thấy trang trống (dashboard chỉ cho người đăng nhập đọc số liệu), nên nút chia sẻ trong dashboard trỏ về trang công khai https://jukytwo.github.io/vimo/.

## Mã nguồn đọc được (bản cũ)

Bộ mã chưa làm rối nằm trong dashboard, bộ `files` (index.html, tools.js, i18n.js, ux.js, share.js, report.js, qa.js, extra.js) và bộ `kit` (build_app.py, build_offline.py, build_gh.py, protect.py, ...). Bộ này dừng ở khoảng 23/10/2026: thiếu các sửa đổi sau đó (khung TVN Insight, sửa giao diện 27/10, sửa nền tối, Bảng số vĩ mô đầy đủ, kết luận xuống dòng theo câu...). KHÔNG dựng lại trang từ bộ này, vì làm thế sẽ mất các sửa đổi trên. Gộp bộ này về khớp với bản đang chạy là việc của đợt dọn mã tiếp theo.
