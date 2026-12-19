/* vm-widata.js · Vĩ mô TVN: bảng số vĩ mô đầy đủ và dự báo của các tổ chức (tên tệp, tên biến giữ từ bản 30/10/2026).
   Từ 19/12/2026 số lấy từ kho số liệu vĩ mô TVN đang tự cập nhật (Cục Thống kê, NHNN, Vietcombank, S&P Global, data.vietnambiz.vn),
   xuất bằng C:\hermes\tvn-vimo-kqkd-web\nguon\xuat_trang_vimo.py; dự báo lấy từ báo cáo công khai của chính tổ chức (nguon/du_bao_to_chuc.json).
   Tệp độc lập, nạp sau mã trang, không sửa phần dựng sẵn. Đọc widata.json, hoặc window.__vmWidataSo khi trang nhúng sẵn số (web app, bản offline, dashboard trên claude.ai; nguon/dung.py nhúng):
   - cuối trang 01 Tổng quan: "Bảng số vĩ mô đầy đủ", gập sẵn, mỗi chỉ tiêu một ô (số mới nhất, kỳ, so kỳ trước, đường 24 kỳ, nguồn gốc); chỉ tiêu chưa có số từ nguồn gốc ghi cuối nhóm;
   - trang 08 Dự báo: "Dự báo của các tổ chức" (trung vị khi nhiều nơi, thấp – cao, bấm dòng xem từng nơi, ngày công bố). */
(function () {
  if (window.__vmWidata) return; window.__vmWidata = 1;
  var D = document;
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var le = function (v) { v = Math.abs(v); return v >= 1000 ? 0 : v >= 100 ? 1 : 2; };
  var so = function (v, n) { return v == null || !isFinite(v) ? "—" : Number(v).toLocaleString("vi-VN", { minimumFractionDigits: n, maximumFractionDigits: n }); };
  var dau = function (v, n) { return (v > 0 ? "+" : "") + so(v, n); };
  var ngay = function (s) { return s ? s.slice(8, 10) + "/" + s.slice(5, 7) + "/" + s.slice(0, 4) : ""; };

  function duong(ls) {
    var a = (ls || []).filter(function (v) { return v != null && isFinite(v); });
    if (a.length < 2) return "";
    var w = 140, h = 26, lo = Math.min.apply(null, a), hi = Math.max.apply(null, a), r = hi - lo || 1;
    var d = a.map(function (v, i) { return (i / (a.length - 1) * w).toFixed(1) + "," + (h - 2 - (v - lo) / r * (h - 4)).toFixed(1); }).join(" ");
    return '<svg class="wd-l" viewBox="0 0 ' + w + " " + h + '" preserveAspectRatio="none" aria-hidden="true"><polyline fill="none" stroke="var(--tvn-gold,#E0A126)" stroke-width="1.4" points="' + d + '"/></svg>';
  }
  function o(x) {
    var pt = x.dv === "%" || x.dv === "Điểm", d = x.truoc == null ? null : x.gt - x.truoc, doi = "";
    // % thì so bằng điểm; tỷ USD (cán cân, xuất nhập khẩu, BOP) so bằng chênh tuyệt đối kèm đơn vị (cán cân đổi dấu thì % vô nghĩa); còn lại so bằng %
    if (d != null) doi = pt ? dau(d, 2) + " điểm" : x.dv === "tỷ USD" ? dau(d, 2) + " tỷ USD" : x.truoc > 0 && x.gt > 0 ? dau((x.gt / x.truoc - 1) * 100, 1) + "%" : dau(d, le(d));
    var n = x.id === "tg_tran" || x.id === "tg_san" ? 2 : le(x.gt);   // trần, sàn = trung tâm ± 5%, có phần lẻ
    return '<div class="wd-o"><div class="wd-t">' + esc(x.ten) + '</div><div class="wd-s">' + so(x.gt, n) + ' <small>' + esc(x.dv) + '</small></div>'
      + '<div class="wd-k">' + esc(x.ky) + (x.chu ? " · " + esc(x.chu) : "") + (doi ? " · so " + esc(x.ky_truoc || "kỳ trước") + " " + doi : "") + "</div>" + duong(x.ls)
      + (x.ng ? '<div class="wd-n">Nguồn: ' + esc(x.ng) + "</div>" : "") + "</div>";
  }
  function nhom(ds) {
    return ds.filter(function (g) { return g.the.length || (g.thieu || []).length; }).map(function (g) {
      return '<h4 class="wd-h">' + esc(g.ten) + '</h4><div class="wd-g">' + g.the.map(o).join("") + "</div>"
        + ((g.thieu || []).length ? '<p class="wd-thieu">Chưa có số từ nguồn gốc: ' + g.thieu.map(esc).join("; ") + ".</p>" : "");
    }).join("");
  }
  function css() {
    var s = D.createElement("style");
    s.textContent = ".wd-card summary{cursor:pointer;font-weight:700;font-size:16px}.wd-card summary small{font-weight:500;color:var(--color-fg-muted)}"
      + ".wd-tabs{display:flex;gap:6px;flex-wrap:wrap;margin:12px 0}.wd-tabs button{border:1px solid var(--color-border-line);background:transparent;color:var(--color-fg);border-radius:999px;padding:6px 14px;min-height:36px;cursor:pointer;font:inherit;font-size:13px}"
      + ".wd-tabs button[aria-pressed=true]{background:var(--tvn-gold,#E0A126);border-color:var(--tvn-gold,#E0A126);color:#0E1C38;font-weight:700}"
      + ".wd-h{margin:16px 0 8px;font-size:13px;letter-spacing:.02em;text-transform:uppercase;color:var(--color-fg-muted)}"
      + ".wd-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,13rem),1fr));gap:8px}"
      + ".wd-o{border:1px solid var(--color-border-line);border-radius:12px;padding:10px 12px;min-width:0}"
      + ".wd-t{font-size:12.5px;color:var(--color-fg-muted);line-height:1.35}.wd-s{font-size:20px;font-weight:700;margin:2px 0}.wd-s small{font-size:12px;font-weight:500;color:var(--color-fg-muted)}"
      + ".wd-k{font-size:12px;color:var(--color-fg-muted)}.wd-l{display:block;width:100%;height:26px;margin-top:4px}"
      + ".wd-n{font-size:11.5px;color:var(--color-fg-muted);margin-top:4px}.wd-thieu{font-size:12.5px;color:var(--color-fg-muted);margin:8px 0 0}"
      + ".wd-db .ct a{color:inherit}"
      + ".wd-db tr[data-i]{cursor:pointer}.wd-db td.so{text-align:right;white-space:nowrap}.wd-db tr.ct td{font-size:12.5px;color:var(--color-fg-muted)}";
    D.head.appendChild(s);
  }
  function tongQuan(w) {
    var p = D.getElementById("p1"); if (!p) return;
    var the = 0; ["tt", "kt"].forEach(function (t) { (w[t] || []).forEach(function (g) { the += g.the.length; }); });
    var c = D.createElement("div"); c.className = "vm-chap";
    c.innerHTML = '<details class="card wd-card"><summary>Bảng số vĩ mô đầy đủ <small>' + the + ' chỉ tiêu: lãi suất điều hành, tín dụng, tỷ giá, rổ CPI, đối ngoại, ngân sách, lao động</small></summary>'
      + '<p class="note">Mỗi ô: số mới nhất, kỳ số liệu, thay đổi so với kỳ trước (chỉ tiêu tính bằng % thì so bằng điểm %), đường 24 kỳ gần nhất, nguồn gốc. Lãi suất, tỷ giá, giá hằng ngày lấy theo số cuối tháng. '
      + "Cập nhật ngày " + ngay(String(w.lay_luc || "").slice(0, 10)) + "; chỉ tiêu chưa có số từ nguồn gốc ghi cuối mỗi nhóm, không dùng số cũ." + '</p>'
      + '<div class="wd-tabs" role="group"><button type="button" data-t="tt" aria-pressed="true">Tiền tệ, tỷ giá</button><button type="button" data-t="kt" aria-pressed="false">Kinh tế</button></div><div class="wd-than"></div></details>';
    p.appendChild(c);
    var than = c.querySelector(".wd-than"), chon = function (t) {
      than.innerHTML = nhom(w[t] || []);
      c.querySelectorAll("[data-t]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-t") === t)); });
    };
    c.querySelectorAll("[data-t]").forEach(function (b) { b.addEventListener("click", function () { chon(b.getAttribute("data-t")); }); });
    chon("tt");
  }
  function duBao(w) {
    var p = D.getElementById("p7"), ds = w.du_bao || []; if (!p || !ds.length) return;
    var c = D.createElement("div"); c.className = "vm-chap";
    c.innerHTML = '<div class="card"><h3>Dự báo của các tổ chức</h3><p class="note">Bản mới nhất của mỗi tổ chức, lấy từ báo cáo công khai của chính tổ chức đó; ngày công bố ghi ở từng nơi. Bấm một dòng để xem từng nơi.</p>'
      + '<div class="scroll"><table class="vt wd-db"><thead><tr><th>Chỉ tiêu</th><th>Năm</th><th>Mức dự báo</th><th>Thấp – cao</th><th>Số nơi</th></tr></thead><tbody>'
      + ds.map(function (r, i) {
        // số tổ chức công bố 1 chữ số lẻ; trung vị của số chẵn nơi có thể ra 2 chữ số lẻ; một nơi thì ghi tên nơi đó, không gọi trung vị
        var pt = String(r.dv || "").charAt(0) === "%" ? "%" : "", s1 = function (v) { return so(v, 1) + pt; };
        var tv = r.n > 1 ? so(r.trung_vi, Math.abs(r.trung_vi * 10 - Math.round(r.trung_vi * 10)) < 1e-9 ? 1 : 2) + pt + " <small>trung vị</small>" : s1(r.trung_vi) + " <small>" + esc(r.ds[0].to_chuc) + "</small>";
        return '<tr data-i="' + i + '"><td>' + esc(r.ten) + '</td><td>' + r.nam + '</td><td class="so"><b>' + tv + '</b></td><td class="so">' + (r.n > 1 ? s1(r.thap) + " – " + s1(r.cao) : "—") + '</td><td class="so">' + r.n + "</td></tr>"
          + '<tr class="ct" data-ct="' + i + '" hidden><td colspan="5">' + r.ds.map(function (x) { var t = esc(x.to_chuc) + (x.bao_cao ? ", " + esc(x.bao_cao) : ""); return (/^https:\/\//.test(x.url || "") ? '<a href="' + esc(x.url) + '" target="_blank" rel="noopener">' + t + "</a>" : t) + " <b>" + s1(x.gt) + "</b> (" + ngay(x.ngay) + ")"; }).join(" · ") + "</td></tr>";
      }).join("") + "</tbody></table></div></div>";
    p.appendChild(c);
    c.querySelectorAll("tr[data-i]").forEach(function (tr) {
      tr.addEventListener("click", function () { var x = c.querySelector('tr[data-ct="' + tr.getAttribute("data-i") + '"]'); x.hidden = !x.hidden; });
    });
  }
  function chay() {
    (window.__vmWidataSo ? Promise.resolve({ ok: true, json: function () { return window.__vmWidataSo; } }) : fetch("widata.json", { cache: "no-cache" })).then(function (r) { return r.ok ? r.json() : null; }).then(function (w) {
      if (!w) return; css(); tongQuan(w); duBao(w);
    }).catch(function () {});
  }
  // chờ trang dựng xong phần Tổng quan rồi mới gắn (bản nhúng sẵn chạy ngay khi nạp, sớm hơn bản GitHub nạp sau)
  function sau() { setTimeout(chay, 400); }
  if (D.readyState === "complete") sau(); else addEventListener("load", sau);
})();
