(function () {
  var D = window.SITE_DATA || {};
  function wk(s) {
    s = String(s == null ? "" : s);
    var names = ["日", "一", "二", "三", "四", "五", "六"];
    // Annotate EVERY YYYY-MM-DD in the string (a string can carry several
    // dates, e.g. source names); each gets its own weekday. ISO timestamps
    // use the Hong Kong weekday of the instant; bare dates use the date.
    return s.replace(/(\d{4})-(\d{2})-(\d{2})/g, function (m, y, mo, d, offset) {
      var rest = s.slice(offset + m.length);
      var wd = null;
      var tm = rest.match(/^T\d{2}:\d{2}(:\d{2})?(\.\d+)?(Z|[+-]\d{2}:?\d{2})?/);
      if (tm) {
        var t = new Date(m + tm[0]);
        if (!isNaN(t)) wd = names[new Date(t.getTime() + 8 * 3600 * 1000).getUTCDay()];
      }
      if (wd == null) wd = names[new Date(Date.UTC(+y, +mo - 1, +d)).getUTCDay()];
      return m + "（星期" + wd + "）";
    });
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function balls(reds, blue, matched) {
    var m = {};
    (matched || []).forEach(function (x) { m[x] = true; });
    var h = '<div class="balls">' + (reds || []).map(function (n) {
      var dim = matched && !m[n] ? ' style="opacity:.35"' : "";
      return '<span class="ball"' + dim + ">" + pad(n) + "</span>";
    }).join("");
    if (blue != null) h += '<span class="ball blue">' + pad(blue) + "</span>";
    return h + "</div>";
  }
  function smallBall(n, blue) {
    return '<span class="ball small' + (blue ? " blue" : "") + '">' + pad(n) + "</span>";
  }

  document.getElementById("site-title").textContent = D.site_title || "雙色球量化分析系統";
  document.getElementById("site-subtitle").textContent = D.site_subtitle || "SSQ Analytics";
  document.getElementById("framework-badge").textContent = "框架 " + (D.framework_version || "");
  document.getElementById("updated-at").textContent = "數據更新：" + wk(D.updated_at || "");
  var latest = (D.latest_draws || [])[0] || {};
  document.getElementById("latest-line").innerHTML =
    "最新一期：第 " + esc(latest.issue || "—") + " 期 · " + wk(esc(latest.date || "")) + " · 紅球 " +
    (latest.reds || []).map(pad).join(" ") + " + 藍 " + pad(latest.blue || 0) +
    " · 共 " + ((D.stats || {}).draws || 0) + " 期 · 框架 " + esc(D.framework_version || "SSQ v2");

  var tabs = document.querySelectorAll(".tab");
  tabs.forEach(function (t) {
    t.addEventListener("click", function () {
      tabs.forEach(function (x) { x.classList.remove("active"); });
      t.classList.add("active");
      document.querySelectorAll(".panel").forEach(function (p) { p.classList.remove("active"); });
      document.getElementById("tab-" + t.dataset.tab).classList.add("active");
    });
  });

  var names = { A: "A 均衡型", B: "B 遺漏型", C: "C 近熱型", D: "D 避熱門型" };
  var gen = D.generation || {};
  var sets = (gen.generation && gen.generation.sets) || gen.sets || {};
  var checks = gen.definition_checks || {};
  // v2 scored generations carry metrics inside each set; fall back to them
  // so the compliance lines render even without a definition_checks block.
  ["A", "B", "C", "D"].forEach(function (k) {
    if ((!checks[k] || !checks[k].metrics) && sets[k] && sets[k].metrics) {
      checks[k] = { pass: sets[k].pass !== false, metrics: sets[k].metrics };
    }
  });
  var cross = (gen.generation && gen.generation.cross_set) || gen.cross_set || {};
  var rv = D.latest_review || {};
  var cum = rv.cumulative || {};
  var st = D.stats || {};

  function checkLines(k) {
    var c = checks[k];
    if (!c || !c.metrics) return "";
    var m = c.metrics;
    var lines = [];
    if (k === "A") {
      lines.push("奇數 " + m.odd + "（需 3）");
      lines.push("和值 " + m.sum + "（需 85–120）");
      lines.push("三區 " + (m.zones || []).join("-") + "（每區 1–3）");
      lines.push("跨度 " + m.span + "（需 ≥18）");
      lines.push("連號對 " + m.consecutive_pairs + "、最大連號 " + m.max_run + "（需 ≤1 對、無三連）");
      lines.push("藍球遺漏 " + m.blue_omission + (st.avg_blue_omission != null ? "（需 ≤平均+4 = " + (st.avg_blue_omission + 4).toFixed(2) + "）" : ""));
    } else if (k === "B") {
      // Margins from exact integer sums (metrics carry rounded averages):
      // sum_omission = round(avg*6), total omission = round(overall*33).
      var bThr = 1.6 * Math.round(m.overall_avg_red_omission * 33) / 33;
      var bMargin = Math.round(m.avg_red_omission * 6) / 6 - bThr;
      lines.push("平均遺漏 " + m.avg_red_omission + "（門檻 " + bThr.toFixed(3) + "，邊際 " + (bMargin >= 0 ? "+" : "") + bMargin.toFixed(3) + (bMargin < 0 ? "，未達門檻" : (bMargin < 0.5 ? "，貼線通過" : "")) + "）");
      lines.push("遺漏 Top8 入選 " + m.red_omission_top8_count + "（需 ≥2）");
      lines.push("三區 " + (m.zones || []).join("-") + "（每區 ≥1）");
      lines.push("藍球遺漏 " + m.blue_omission + "（需 ≥75 百分位" + (st.blue_omission_p75 != null ? " " + st.blue_omission_p75 : "") + "）");
    } else if (k === "C") {
      // Exact margin: sum_last50/6 - 1.25*(300/33); rounded inputs gave
      // +2.469 for 26146 where the exact margin is +2.470.
      var cThr = 1.25 * 300 / 33;
      var cMargin = Math.round(m.avg_red_last50 * 6) / 6 - cThr;
      lines.push("平均近50 " + m.avg_red_last50 + "（門檻 " + cThr.toFixed(3) + "，邊際 " + (cMargin >= 0 ? "+" : "") + cMargin.toFixed(3) + (cMargin < 0 ? "，未達門檻" : (cMargin < 0.5 ? "，貼線通過" : "")) + "）");
      lines.push("近50 Top10 入選 " + m.red_last50_top10_count + "（需 ≥2）");
      lines.push("三區 " + (m.zones || []).join("-") + "（每區 ≥1）");
      lines.push("藍球近50 " + m.blue_last50 + "（需 ≥4）");
    } else if (k === "D") {
      lines.push("熱門度 " + m.popularity_score + "（需 ≤2）");
      lines.push(">31 有 " + m.reds_gt_31 + " 個、≥27 有 " + m.reds_ge_27 + " 個（需 >31 ≥1 或 ≥27 ≥3）");
      lines.push("連號對 " + m.consecutive_pairs + "、最大連號 " + m.max_run);
      lines.push("藍球非熱門且唔同上期");
    }
    return '<ul class="check-list">' + lines.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
  }

  function subPages(id, pages) {
    var el = document.getElementById(id);
    el.innerHTML = '<div class="subnav">' + pages.map(function (p, i) {
      return '<button type="button" class="sub-btn' + (i === 0 ? " active" : "") + '" data-sub="' + i + '">' + p.label + "</button>";
    }).join("") + "</div>" + pages.map(function (p, i) {
      return '<div class="subpage' + (i === 0 ? " active" : "") + '" data-subpage="' + i + '">' +
        (p.intro ? '<p class="tab-intro">' + p.intro + "</p>" : "") + p.html + "</div>";
    }).join("");
    el.querySelectorAll(".sub-btn").forEach(function (b) {
      b.addEventListener("click", function () {
        el.querySelectorAll(".sub-btn").forEach(function (x) { x.classList.remove("active"); });
        b.classList.add("active");
        el.querySelectorAll(".subpage").forEach(function (x) { x.classList.toggle("active", x.dataset.subpage === b.dataset.sub); });
        window.scrollTo(0, 0);
      });
    });
  }

  // ---------- Tab 1: 下一期推介 / Tab 2: 覆盤 ----------
  var picksHtml = '<div class="card honesty"><h2>先講清楚</h2><p>' + esc(D.honesty) + "</p></div>" +
    '<p class="tab-intro">呢頁只睇下一期四組推介；揀號方法喺上面「揀號方法」，過往成績喺「覆盤」頁。</p>';
  picksHtml += '<div class="card"><h2>第 ' + esc(D.pending_issue || "—") + " 期四組紙上組合 · " + wk(esc(D.pending_date || "")) + " 21:15 開獎</h2>";
  var searchInfo = (gen.generation && gen.generation.search) || gen.search || {};
  var candCounts = searchInfo.candidate_counts || {};
  picksHtml += ["A", "B", "C", "D"].filter(function (k) { return sets[k]; }).map(function (k) {
    var pass = checks[k] && checks[k].pass;
    var s = sets[k];
    var extra = "";
    if (s.score != null) {
      extra += "<li>框架分 " + Number(s.score).toFixed(4) +
        (s.red_rank != null ? " · 紅球排名第 " + s.red_rank + "（候選 " + (candCounts[k] != null ? Number(candCounts[k]).toLocaleString() : "—") + " 組）" : "") + "</li>";
    }
    if (s.strategy_alone_top) {
      var top = s.strategy_alone_top;
      extra += "<li>單獨最高：" + (top.reds || []).map(pad).join(" ") + " + " + pad(top.blue) +
        "（" + Number(top.score).toFixed(4) + "）· 跨組成本 " + (s.cross_set_cost != null ? Number(s.cross_set_cost).toFixed(4) : "—") + "</li>";
    }
    return '<p class="set-name">' + names[k] + ' <span class="tag ' + (pass ? "ok" : "bad") + '">' + (pass ? "✓ 符合框架定義" : "✗ 未符合定義") + "</span></p>" +
      balls(s.reds, s.blue) +
      '<details class="fold"><summary>點解揀呢組（合規檢查同框架分）</summary>' + checkLines(k) +
      (extra ? '<ul class="check-list">' + extra + "</ul>" : "") + "</details>";
  }).join("");
  var genSeed = gen.seed_key || (gen.generation && gen.generation.seed_key);
  var genVer = gen.framework_version || (genSeed ? "ssq-v1" : "ssq-v2");
  var genMethod = genSeed
    ? "生成版本 " + esc(genVer) + "；seed <code>" + esc(genSeed) + "</code>"
    : "生成版本 " + esc(genVer) + "（純框架評分，全球最高分證明，無種子）" +
      (cross.total_score != null ? "；框架總分 " + cross.total_score : "") +
      (cross.total_scaled_exact != null ? "；總縮放分 " + Number(cross.total_scaled_exact).toLocaleString() + "（scale " + Number(cross.scale || 0).toLocaleString() + "，等於證明最高分）" : "") +
      (searchInfo.search_nodes != null ? "；搜尋節點 " + Number(searchInfo.search_nodes).toLocaleString() : "");
  picksHtml += "<p>跨組檢查：distinct 紅球 " + (cross.distinct_reds || "—") + "（需 ≥20）、藍球不同 " + (cross.distinct_blues || "—") +
    " 個、最大兩兩重疊 " + (cross.max_pairwise_red_overlap != null ? cross.max_pairwise_red_overlap : "—") +
    "（需 ≤1）；" + genMethod + "，基準至第 " +
    esc(gen.based_on_latest_issue || "") + " 期，共 " + (gen.draws_used || st.draws || "") + " 期。</p></div>";

  var gbc = D.governance_baseline_check;
  var gbcCurrent = gbc && String(gbc.pending_issue || gbc.pendingIssue || "") === String(D.pending_issue || "");
  if (gbcCurrent) {
    picksHtml += '<div class="card"><h2>結構檢視（開獎前基準）</h2>' +
      "<p><strong>結論：" + esc(gbc.conclusion || "") + "</strong>（範圍：" + esc(gbc.scope || "") + "）</p>" +
      '<p class="muted">詳細檢視理由喺上面「揀號方法」嘅「結構檢視（開獎前基準）」卡。</p></div>';
  } else {
    // Stored baseline belongs to an older pending issue; show the current
    // generation's own definition checks instead of a stale baseline.
    var allPass = ["A", "B", "C", "D"].every(function (k) { return checks[k] && checks[k].pass; });
    picksHtml += '<div class="card"><h2>結構檢視（開獎前基準）</h2>' +
      "<p>第 " + esc(D.pending_issue || "") + " 期四組定義檢查" + (allPass ? "全部通過" : "有未通過項目，見各組明細") +
      "；跨組 distinct 紅球 " + (cross.distinct_reds != null ? cross.distinct_reds : "—") + "（需 ≥20" +
      (cross.distinct_reds === 20 ? "，啱啱達下限，屬觀察項" : "") + "）、最大兩兩重疊 " +
      (cross.max_pairwise_red_overlap != null ? cross.max_pairwise_red_overlap : "—") + "（需 ≤1）。開獎後覆盤會再做完整結構檢視。</p></div>";
  }

  var prop = D.pending_direction_proposal;
  if (prop) {
    var propLines = "";
    if (typeof prop === "string") {
      propLines = "<p>" + wk(esc(prop)) + "</p>";
    } else {
      propLines = '<ul class="check-list">' + Object.keys(prop).map(function (key) {
        var v = prop[key];
        return "<li>" + esc(key) + "：" + wk(esc(typeof v === "object" ? JSON.stringify(v) : v)) + "</li>";
      }).join("") + "</ul>";
    }
    picksHtml += '<div class="card proposal"><h2>優化建議（待你決定）</h2>' + propLines +
      "<p>未經批准，維持現行版本。換唔換新方向？</p></div>";
  }

  var def = D.definitions || {};
  var picksMethod = '<div class="card"><h2>四組點揀（框架定義）</h2><p>' + esc(def.sets) + "</p><p>" + esc(def.generation || "") + "</p></div>";
  if (gbcCurrent) {
    picksMethod += '<div class="card"><h2>結構檢視（開獎前基準）</h2>' +
      "<p>範圍：" + esc(gbc.scope || "") + " · 檢視時間：" + wk(esc(gbc.checked_at || "")) + "</p>" +
      "<p><strong>結論：" + esc(gbc.conclusion || "") + "</strong></p>" +
      '<ul class="check-list">' + (gbc.reasons || []).map(function (r) { return "<li>" + wk(esc(r)) + "</li>"; }).join("") + "</ul></div>";
  }

  var reviewHtml = "";
  // Reviews
  var reviewsHtml = (D.reviews || []).slice().reverse().map(function (r, ri) {
    var res = r.results || {};
    var rows = ["A", "B", "C", "D"].filter(function (k) { return res[k]; }).map(function (k) {
      var x = res[k];
      return '<p class="set-name">' + names[k] + " — 紅球命中 " + x.red_hits + (x.matched_reds && x.matched_reds.length ? "（" + x.matched_reds.map(pad).join(" ") + "）" : "") +
        "、藍球" + (x.blue_hit ? "命中" : "未中") + "、" + (x.prize ? esc(x.prize) : "無獎") + "</p>" + balls(x.reds, x.blue, x.matched_reds);
    }).join("");
    var src = (r.sources || []).map(function (s) { return esc(s.name || ""); }).filter(Boolean).join("、");
    var body = "<p>開獎號碼：</p>" + balls(r.winning_reds, r.winning_blue) + rows +
      (r.structural_conclusion ? "<h3>結構檢視</h3><p>" + wk(esc(r.structural_conclusion)) + "</p>" : "") +
      (r.official_first_second_prize ? "<h3>官方獎級核實</h3><p>" + wk(esc(r.official_first_second_prize)) + "</p>" : "") +
      "<p class='muted'>來源：" + wk(src) + " · 覆盤時間：" + wk(esc(r.reviewed_at || "")) + "</p>";
    if (ri === 0) {
      return '<div class="card"><h2>覆盤紀錄 — 第 ' + esc(r.issue || "") + " 期（" + wk(esc(r.draw_date || "")) + "）</h2>" + body + "</div>";
    }
    return '<div class="card"><details class="fold"><summary>覆盤紀錄 — 第 ' + esc(r.issue || "") + " 期（" + wk(esc(r.draw_date || "")) + "）</summary>" + body + "</details></div>";
  }).join("");
  var reviewListHtml = reviewsHtml || '<div class="card"><h2>覆盤紀錄</h2><p>未有覆盤紀錄。</p></div>';

  // Cumulative vs theory with SE/z, split by framework version (mirrors the
  // private tool). Theory per ticket: reds 36/33, blue 1/16, any prize
  // 1/16 + (15/16)*P(reds>=5); red variance is hypergeometric.
  var P_ANY = 1188988 / 17721088; // exact: blue hit, or reds>=4 without blue (5th tier at 4+0)
  var VAR_RED = 6 * (6 / 33) * (27 / 33) * (27 / 32);
  function cumRow(label, t, reds, blues, prizes) {
    function zCell(obs, exp, se) {
      if (!t || !se) return "—";
      var z = (obs - exp) / se;
      return (z >= 0 ? "+" : "") + z.toFixed(2);
    }
    var rExp = t * 36 / 33, rSe = Math.sqrt(t * VAR_RED);
    var bExp = t / 16, bSe = Math.sqrt(t * (1 / 16) * (15 / 16));
    var aExp = t * P_ANY, aSe = Math.sqrt(t * P_ANY * (1 - P_ANY));
    return "<tr><td>" + label + "</td><td>" + t + "</td>" +
      "<td>" + reds + "（期望 " + rExp.toFixed(2) + "，z " + zCell(reds, rExp, rSe) + "）</td>" +
      "<td>" + blues + "（期望 " + bExp.toFixed(2) + "，z " + zCell(blues, bExp, bSe) + "）</td>" +
      "<td>" + prizes + "（期望 " + aExp.toFixed(2) + "，z " + zCell(prizes, aExp, aSe) + "）</td></tr>";
  }
  var cumRows = "";
  var cbv = D.cumulative_by_version || {};
  Object.keys(cbv).sort().reverse().forEach(function (v) {
    var c = cbv[v] || {};
    cumRows += cumRow(esc(v) + "（" + (c.issues_reviewed || 0) + " 期）", c.tickets || 0, c.total_red_hits || 0, c.blue_hits || 0, c.any_prize_tickets || 0);
  });
  cumRows += cumRow("總累計（" + (cum.issues_reviewed || 0) + " 期）", cum.tickets || 0, cum.total_red_hits || 0, cum.blue_hits || 0, cum.any_prize_tickets || 0);
  var stratHits = { A: 0, B: 0, C: 0, D: 0 };
  (D.reviews || []).forEach(function (r) {
    ["A", "B", "C", "D"].forEach(function (k) {
      if (r.results && r.results[k]) stratHits[k] += r.results[k].red_hits || 0;
    });
  });
  var stratRows = ["A", "B", "C", "D"].map(function (k) {
    var t = (D.reviews || []).length;
    var exp = t * 36 / 33, se = Math.sqrt(t * VAR_RED);
    var z = se ? (stratHits[k] - exp) / se : 0;
    return "<tr><td>" + names[k] + "</td><td>" + stratHits[k] + "</td><td>" + exp.toFixed(2) + "</td><td>" + (se ? (z >= 0 ? "+" : "") + z.toFixed(2) : "—") + "</td></tr>";
  }).join("");
  var reviewCumHtml = '<div class="card"><h2>累計 vs 理論期望</h2><div class="big-stats">' +
    '<div class="stat"><div class="v">' + (cum.issues_reviewed || 0) + '</div><div class="k">已覆盤期數</div></div>' +
    '<div class="stat"><div class="v">' + (cum.total_red_hits || 0) + '</div><div class="k">紅球命中（期望 4.3636/期）</div></div>' +
    '<div class="stat"><div class="v">' + (cum.blue_hits || 0) + '</div><div class="k">藍球命中（期望 0.25/期）</div></div>' +
    '<div class="stat"><div class="v">' + (cum.any_prize_tickets || 0) + '</div><div class="k">中獎注數（期望 0.268/期）</div></div>' +
    "</div>" +
    "<p>z 值即係實際同理論期望差幾多個標準誤：|z| 喺 2 以內即係同隨機期望冇明顯分別，唔構成改方向證據。版本分開計：ssq-v1 已於 26145 結束，ssq-v2 由 26146 起。</p>" +
    '<div class="table-scroll"><table class="cum-table"><thead><tr><th>版本</th><th>注數</th><th>紅球命中</th><th>藍球命中</th><th>中獎注數</th></tr></thead><tbody>' + cumRows + "</tbody></table></div>" +
    "<h3>逐組紅球命中</h3>" +
    '<div class="table-scroll"><table class="cum-table"><thead><tr><th>組別</th><th>紅球命中</th><th>理論期望</th><th>z</th></tr></thead><tbody>' + stratRows + "</tbody></table></div></div>";

  var gov = D.governance || {};
  var reviewRules = '<div class="card"><h2>結構檢視管治</h2>' +
    "<p>已批准版本：" + esc(gov.approved_framework_version || "ssq-v2") + "（26146 起；26145 及之前為 ssq-v1）。每次覆盤自動檢視各組結構，檢視優化需要或更好方向；有建議會清楚說明原因再問換唔換，唔自行改版，沉默唔等於批准。</p>" +
    "<p>深檢視間隔：每 " + esc(gov.deep_review_every_reviewed_issues || 20) + " 期。證據門檻：定義合規失敗；累計偏離持續超出噪音且回測支持（變體改善要過多重測試修正門檻：配對 z ≥ max(2, Bonferroni 門檻)，試嘅變體越多門檻越高，唔好將噪音當優化）；回測顯示實質、可重複嘅結構改善；D 熱門度用派彩校準後有明確分獎改善；數據、玩法或獎級規則變化令舊設定不再適用。未達門檻一律維持現行版本。</p></div>";

  reviewRules += '<div class="card"><h2>覆盤點做</h2><p>' + esc(def.review) + "</p><p>" + esc(def.theory) + "</p>" +
    "<p class='muted'>公開版數據由覆盤排程更新，上次更新：" + wk(esc(D.updated_at)) + "。</p></div>";

  var recent30Html = '<div class="card"><h2>最近 30 期開獎</h2>' + (D.recent30 || []).map(function (d) {
    return '<div class="recent-row"><span class="recent-meta">第 ' + esc(d.issue) + " 期 · " + wk(esc(d.date)) + "</span>" +
      '<span class="recent-balls">' + (d.reds || []).map(function (n) { return smallBall(n); }).join("") + smallBall(d.blue, true) + "</span></div>";
  }).join("") + "</div>";
  subPages("picks-content", [
    { label: "四組推介", intro: "下一期四組號碼喺呢度；每組撳「點解揀呢組」睇合規檢查同框架分。", html: picksHtml },
    { label: "揀號方法", intro: "四組點樣按框架細則推算，同開獎前結構檢視基準。", html: picksMethod }
  ]);
  subPages("review-content", [
    { label: "逐期覆盤", intro: "每期開獎後逐組命中同結構檢視；最新一期展開，舊期數撳標題展開。", html: reviewListHtml },
    { label: "累計成績", intro: "累計命中同理論期望對照；貼近理論即係同隨機冇分別。", html: reviewCumHtml },
    { label: "管治規則", intro: "覆盤點做、幾時先會建議改方向；未經批准唔會自行改版。", html: reviewRules }
  ]);

  // ---------- Tab 2: 統計 ----------
  function barRow(label, value, max, suffix, cls) {
    var pct = max > 0 ? Math.round(value / max * 100) : 0;
    return '<div class="bar-row"><span class="bar-label">' + label + '</span>' +
      '<span class="bar-track"><span class="bar-fill ' + (cls || "") + '" style="width:' + pct + '%"></span></span>' +
      '<span class="bar-val">' + value + (suffix || "") + "</span></div>";
  }
  function numTable(items, blue, sortKey) {
    var sorted = items.slice();
    if (sortKey === "freq") sorted.sort(function (a, b) { return b.count - a.count || a.n - b.n; });
    else if (sortKey === "last50") sorted.sort(function (a, b) { return b.last50 - a.last50 || a.n - b.n; });
    else if (sortKey === "omission") sorted.sort(function (a, b) { return b.omission - a.omission || a.n - b.n; });
    else sorted.sort(function (a, b) { return a.n - b.n; });
    var max = Math.max.apply(null, items.map(function (x) { return x.count; }));
    return sorted.map(function (f) {
      return '<div class="bar-row"><span class="bar-label">' + smallBall(f.n, blue) + '</span>' +
        '<span class="bar-track"><span class="bar-fill ' + (blue ? "blue-fill" : "red-fill") + '" style="width:' + Math.round(f.count / max * 100) + '%"></span></span>' +
        '<span class="bar-val wide">' + f.count + " 次 · 近50 " + f.last50 + " · 近100 " + f.last100 + " · 遺漏 " + f.omission + "</span></div>";
    }).join("");
  }
  function sortBtns(id) {
    return '<div class="sort-btns" id="' + id + '">' +
      ["號碼", "頻率", "近50", "遺漏"].map(function (label, i) {
        var key = ["num", "freq", "last50", "omission"][i];
        return '<button type="button" class="sort-btn' + (i === 0 ? " active" : "") + '" data-key="' + key + '">' + label + "</button>";
      }).join("") + "</div>";
  }
  var dist = st.distributions || {};
  function distBars(list) {
    var max = Math.max.apply(null, list.map(function (x) { return x.count; }));
    var total = list.reduce(function (a, x) { return a + x.count; }, 0);
    return list.map(function (x) {
      return barRow(x.range, x.count, max, "（" + (total ? (x.count / total * 100).toFixed(1) : 0) + "%）", "blue-fill");
    }).join("");
  }
  var oddBars = (function () {
    var list = (dist.odd || []).map(function (c, i) { return { range: i + " 奇 " + (6 - i) + " 偶", count: c }; });
    return distBars(list);
  })();
  var zoneBars = (dist.zones || []).map(function (zd, zi) {
    var labels = ["第一區 1–11", "第二區 12–22", "第三區 23–33"];
    var list = zd.map(function (c, i) { return { range: i + " 個", count: c }; });
    return "<h4>" + labels[zi] + "</h4>" + distBars(list);
  }).join("");
  // Chi-square survival function (regularized upper incomplete gamma,
  // Numerical Recipes series/continued fraction) for honest p-values.
  function chiSf(x, k) {
    var a = k / 2, xx = x / 2, i;
    function gammln(z) {
      var c = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5];
      var y = z, tmp = z + 5.5;
      tmp -= (z + 0.5) * Math.log(tmp);
      var ser = 1.000000000190015;
      for (var j = 0; j < 6; j++) ser += c[j] / ++y;
      return -tmp + Math.log(2.5066282746310005 * ser / z);
    }
    if (xx < a + 1) {
      var ap = a, sum = 1 / a, del = sum;
      for (i = 0; i < 1000; i++) {
        ap += 1; del *= xx / ap; sum += del;
        if (Math.abs(del) < Math.abs(sum) * 1e-14) break;
      }
      return 1 - sum * Math.exp(-xx + a * Math.log(xx) - gammln(a));
    }
    var tiny = 1e-300, b = xx + 1 - a, c = 1 / tiny, d = 1 / b, h = d;
    for (i = 1; i < 1000; i++) {
      var an = -i * (i - a);
      b += 2; d = an * d + b;
      if (Math.abs(d) < tiny) d = tiny;
      c = b + an / c;
      if (Math.abs(c) < tiny) c = tiny;
      d = 1 / d; var delta = d * c; h *= delta;
      if (Math.abs(delta - 1) < 1e-14) break;
    }
    return Math.exp(-xx + a * Math.log(xx) - gammln(a)) * h;
  }
  function chiConclusion(rchi, bchi) {
    // Alert thresholds mirror the private tool (approx. 0.1% tail).
    var alert = rchi > 62.5 || bchi > 37.7;
    var rp = chiSf(rchi, 32), bp = chiSf(bchi, 15);
    var head = alert
      ? "隨機性檢查結論：觸發警戒（紅球 χ² = " + rchi + "；藍球 χ² = " + bchi + "），分佈同隨機有明顯出入，要先查數據來源，唔作選號依據。"
      : "隨機性檢查結論：未觸發警戒（紅球 χ² = " + rchi + "；藍球 χ² = " + bchi + "；警戒門檻紅 62.5／藍 37.7，約 0.1% 尾）。";
    return "<p>" + head + "</p>" +
      "<p>近似 p 值：紅球 " + rp.toFixed(3) + "、藍球 " + bp.toFixed(3) + "。紅球每期不重複抽取、33 個計數互相牽連，近似 p 值會誇大顯著性，所以只作一致性參考；數值貼近 5% 水平屬邊際，唔代表號碼有規律可跟。</p>";
  }
  var statsOverview = '<div class="card"><h2>點睇呢啲數字</h2>' +
    "<p><strong>遺漏</strong>：嗰個號碼已經幾多期冇出過。遺漏長唔代表「到期」會出，每期獨立隨機。</p>" +
    "<p><strong>近50／近100</strong>：最近 50／100 期出過幾多次，睇近期熱唔熱。</p>" +
    "<p><strong>和值</strong>：6 個紅球加埋嘅總和；<strong>跨度</strong>：最大紅球減最小紅球。兩個都只係形容組合形狀，唔影響中獎機會。</p>" +
    "<p><strong>卡方檢定（χ²）</strong>：檢查號碼分佈係咪同完全隨機差唔多。「與隨機一致」即係熱冷偏差唔出奇，唔可以預測下一期。</p>" +
    "<p><strong>熱門度</strong>：估計幾多人會揀呢組號碼（例如生日號、幸運號）。熱門度低只係中獎時可能少啲人分，唔會提高中獎機會。</p></div>" +
    '<div class="card"><h2>隨機性一致性檢查（' + st.draws + ' 期）</h2>' +
    chiConclusion(st.red_chi_square_df32, st.blue_chi_square_df15) +
    "<p>和值平均 " + st.sum_mean + "、中位數 " + st.sum_median + "、常見範圍（P10–P90）" + st.sum_p10 + "–" + st.sum_p90 + "；跨度平均 " + st.span_mean + "；紅球平均遺漏 " + st.avg_red_omission + " 期。</p>" +
    '<div class="two-col"><div><h3>近50期較活躍紅球</h3>' +
    (st.red_last50_top6 || []).map(function (x) { return "<p>" + smallBall(x[0]) + " " + x[1] + " 次</p>"; }).join("") +
    '</div><div><h3>遺漏較長紅球</h3>' +
    (st.red_longest_omission || []).slice(0, 6).map(function (x) { return "<p>" + smallBall(x[0]) + " " + x[1] + " 期</p>"; }).join("") +
    "</div></div><p class='muted'>活躍唔代表會延續，遺漏長唔代表到期；每期獨立隨機。</p></div>" +
    "";
  var statsRed = '<div class="card"><h2>紅球頻率 / 近50 / 近100 / 遺漏</h2>' + sortBtns("sort-red") + '<div id="red-table">' + numTable(st.reds || [], false, "num") + "</div></div>";
  var statsBlue = '<div class="card"><h2>藍球頻率 / 近50 / 近100 / 遺漏</h2>' + sortBtns("sort-blue") + '<div id="blue-table">' + numTable(st.blues || [], true, "num") + "</div></div>";
  var statsDist = '<div class="card"><h2>結構分布</h2><h3>和值分布</h3>' + distBars(dist.sum || []) +
    "<h3>跨度分布</h3>" + distBars(dist.span || []) +
    "<h3>奇數個數分布</h3>" + oddBars +
    "<h3>三區分布（每區紅球個數）</h3>" + zoneBars + "</div>";
  var statsPairs = '<div class="card"><h2>紅球配對共現（最高 12 對）</h2><div class="pair-grid">' +
    (st.pairs_top12 || []).map(function (x) {
      return '<div class="pair-cell">' + smallBall(x.pair[0]) + smallBall(x.pair[1]) + " " + x.count + " 次</div>";
    }).join("") + "</div><p class='muted'>共現次數高只係隨機波動，唔構成選號優勢。</p></div>";
  subPages("stats-content", [
    { label: "總覽", intro: "先睇點解讀呢啲數字，同隨機性一致性檢查結論。", html: statsOverview },
    { label: "紅球", intro: "每個紅球出現次數、近50/近100 同遺漏期數，可排序。", html: statsRed },
    { label: "藍球", intro: "每個藍球出現次數、近50/近100 同遺漏期數，可排序。", html: statsBlue },
    { label: "結構分布", intro: "和值、跨度、奇偶、三區嘅歷史分布形狀。", html: statsDist },
    { label: "配對共現", intro: "邊啲紅球成日一齊出；共現高只係隨機波動。", html: statsPairs },
    { label: "最近開獎", intro: "最近 30 期開獎號碼一覽。", html: recent30Html }
  ]);
  function wireSort(btnId, tableId, items, blue) {
    var box = document.getElementById(btnId);
    if (!box) return;
    box.addEventListener("click", function (e) {
      var b = e.target.closest(".sort-btn");
      if (!b) return;
      box.querySelectorAll(".sort-btn").forEach(function (x) { x.classList.remove("active"); });
      b.classList.add("active");
      document.getElementById(tableId).innerHTML = numTable(items, blue, b.dataset.key);
    });
  }
  wireSort("sort-red", "red-table", st.reds || [], false);
  wireSort("sort-blue", "blue-table", st.blues || [], true);

  // ---------- Tab 3: 結構分析 ----------
  var redMap = {}, blueMap = {};
  (st.reds || []).forEach(function (f) { redMap[f.n] = f; });
  (st.blues || []).forEach(function (f) { blueMap[f.n] = f; });
  var LUCKY = { 6: 1, 8: 1, 9: 1, 18: 1, 28: 1 };
  var POPBLUES = { 6: 1, 8: 1, 9: 1, 16: 1 };
  function popularity(reds, blue) {
    var score = reds.filter(function (x) { return LUCKY[x]; }).length;
    var tails = {};
    reds.forEach(function (x) { tails[x % 10] = (tails[x % 10] || 0) + 1; });
    var sameTail = Math.max.apply(null, Object.keys(tails).map(function (k) { return tails[k]; }));
    score += Math.max(0, sameTail - 2);
    var s = reds.slice().sort(function (a, b) { return a - b; });
    var pairs = 0;
    for (var i = 0; i < 5; i++) if (s[i + 1] - s[i] === 1) pairs++;
    score += pairs;
    if (s[5] <= 31 && s.filter(function (x) { return x <= 22; }).length >= 4) score += 1;
    if (POPBLUES[blue]) score += 1;
    return score;
  }
  function analyze(reds, blue) {
    var s = reds.slice().sort(function (a, b) { return a - b; });
    var sum = s.reduce(function (a, b) { return a + b; }, 0);
    var odd = s.filter(function (x) { return x % 2; }).length;
    var zones = [s.filter(function (x) { return x <= 11; }).length,
                 s.filter(function (x) { return x >= 12 && x <= 22; }).length,
                 s.filter(function (x) { return x >= 23; }).length];
    var span = s[5] - s[0];
    var pairs = 0, maxRun = 1, run = 1;
    for (var i = 0; i < 5; i++) {
      if (s[i + 1] - s[i] === 1) { pairs++; run++; maxRun = Math.max(maxRun, run); } else run = 1;
    }
    var tails = {};
    s.forEach(function (x) { tails[x % 10] = (tails[x % 10] || 0) + 1; });
    var sameTail = Math.max.apply(null, Object.keys(tails).map(function (k) { return tails[k]; }));
    var pop = popularity(s, blue);
    var avgOm = s.reduce(function (a, x) { return a + redMap[x].omission; }, 0) / 6;
    var avgL50 = s.reduce(function (a, x) { return a + redMap[x].last50; }, 0) / 6;
    var topOm = s.filter(function (x) { return (st.omission_top8 || []).indexOf(x) >= 0; }).length;
    var topL50 = s.filter(function (x) { return (st.last50_top10 || []).indexOf(x) >= 0; }).length;
    var bOm = blueMap[blue].omission, bL50 = blueMap[blue].last50;
    var checksA = odd === 3 && sum >= 85 && sum <= 120 && Math.min.apply(null, zones) >= 1 && Math.max.apply(null, zones) <= 3 &&
      maxRun <= 2 && pairs <= 1 && span >= 18 && bOm <= st.avg_blue_omission + 4;
    var checksB = avgOm >= 1.6 * st.avg_red_omission && topOm >= 2 && Math.min.apply(null, zones) >= 1 && maxRun <= 2 && bOm >= st.blue_omission_p75;
    var checksC = avgL50 >= 1.25 * st.avg_red_last50 && topL50 >= 2 && Math.min.apply(null, zones) >= 1 && maxRun <= 2 && bL50 >= 4;
    var checksD = pop <= 2 && maxRun <= 2 && pairs <= 1 &&
      (s.filter(function (x) { return x > 31; }).length >= 1 || s.filter(function (x) { return x >= 27; }).length >= 3) &&
      !POPBLUES[blue] && blue !== st.prev_blue;
    return { sum: sum, odd: odd, zones: zones, span: span, pairs: pairs, maxRun: maxRun, sameTail: sameTail,
             pop: pop, avgOm: avgOm, avgL50: avgL50, topOm: topOm, topL50: topL50, bOm: bOm, bL50: bL50,
             A: checksA, B: checksB, C: checksC, D: checksD };
  }
  var anaReds = {}, anaBlue = null;
  document.getElementById("analyzer-content").innerHTML =
    '<div class="card"><h2>結構分析器</h2>' +
    '<p>紅球（已揀 <span id="ana-count">0</span>/6）：</p><div class="pick-grid" id="ana-reds">' +
    Array.from({ length: 33 }, function (_, i) { return '<button type="button" class="pick-btn red-pick" data-n="' + (i + 1) + '">' + pad(i + 1) + "</button>"; }).join("") + "</div>" +
    '<p>藍球（揀 1 個）：</p><div class="pick-grid" id="ana-blues">' +
    Array.from({ length: 16 }, function (_, i) { return '<button type="button" class="pick-btn blue-pick" data-n="' + (i + 1) + '">' + pad(i + 1) + "</button>"; }).join("") + "</div>" +
    '<button type="button" id="ana-clear" class="action-btn">清除</button>' +
    '<div id="ana-result"><p>揀齊 6 個紅球同 1 個藍球後即顯示分析結果。</p></div></div>';
  function anaRender() {
    var reds = Object.keys(anaReds).filter(function (k) { return anaReds[k]; }).map(Number).sort(function (a, b) { return a - b; });
    document.getElementById("ana-count").textContent = reds.length;
    var out = document.getElementById("ana-result");
    if (reds.length !== 6 || anaBlue == null) {
      out.innerHTML = "<p>揀齊 6 個紅球同 1 個藍球後即顯示分析結果。</p>";
      return;
    }
    var a = analyze(reds, anaBlue);
    function metric(k, v) { return '<div class="stat"><div class="v small-v">' + v + '</div><div class="k">' + k + "</div></div>"; }
    function verdict(k, ok, text) {
      return '<p class="set-name">' + names[k] + ' <span class="tag ' + (ok ? "ok" : "bad") + '">' + (ok ? "✓ 符合" : "✗ 未符合") + "</span></p><p class='muted'>" + text + "</p>";
    }
    out.innerHTML = "<h3>分析結果</h3>" + balls(reds, anaBlue) +
      '<div class="big-stats">' +
      metric("和值（平均 " + st.sum_mean + "）", a.sum) +
      metric("奇偶", a.odd + " 奇 " + (6 - a.odd) + " 偶") +
      metric("三區", a.zones.join("-")) +
      metric("跨度（平均 " + st.span_mean + "）", a.span) +
      metric("最大連號／連號對", a.maxRun + "／" + a.pairs) +
      metric("同尾數最大", a.sameTail) +
      metric("熱門度（D 門檻 ≤2）", a.pop) +
      metric("紅球平均遺漏（全體 " + st.avg_red_omission + "）", a.avgOm.toFixed(2)) +
      metric("紅球平均近50（全體 " + st.avg_red_last50 + "）", a.avgL50.toFixed(2)) +
      metric("遺漏Top8／近50Top10", a.topOm + "／" + a.topL50) +
      metric("藍球遺漏／近50", a.bOm + "／" + a.bL50) +
      "</div>" +
      verdict("A", a.A, "奇偶 3、和值 85–120、三區各 1–3、跨度 ≥18、無三連、連號對 ≤1、藍球遺漏 ≤ 全體平均 +4") +
      verdict("B", a.B, "平均遺漏 ≥1.6×全體、遺漏 Top8 ≥2、三區各 ≥1、無三連、藍球遺漏 ≥75 百分位") +
      verdict("C", a.C, "平均近50 ≥1.25×全體、近50 Top10 ≥2、三區各 ≥1、無三連、藍球近50 ≥4") +
      verdict("D", a.D, "熱門度 ≤2、無三連、連號對 ≤1、>31 ≥1 或 ≥27 ≥3、藍球非熱門且唔同上期") +
      "<p class='muted'>符合定義只係結構紀律，唔改變中獎概率（任何獎項約 6.71%）。</p>";
  }
  document.getElementById("ana-reds").addEventListener("click", function (e) {
    var b = e.target.closest(".pick-btn");
    if (!b) return;
    var n = +b.dataset.n;
    var count = Object.keys(anaReds).filter(function (k) { return anaReds[k]; }).length;
    if (!anaReds[n] && count >= 6) return;
    anaReds[n] = !anaReds[n];
    b.className = "pick-btn red-pick" + (anaReds[n] ? " include" : "");
    anaRender();
  });
  document.getElementById("ana-blues").addEventListener("click", function (e) {
    var b = e.target.closest(".pick-btn");
    if (!b) return;
    anaBlue = +b.dataset.n;
    document.querySelectorAll("#ana-blues .pick-btn").forEach(function (x) { x.className = "pick-btn blue-pick"; });
    b.className = "pick-btn blue-pick include-blue";
    anaRender();
  });
  document.getElementById("ana-clear").addEventListener("click", function () {
    anaReds = {}; anaBlue = null;
    document.querySelectorAll("#ana-reds .pick-btn").forEach(function (x) { x.className = "pick-btn red-pick"; });
    document.querySelectorAll("#ana-blues .pick-btn").forEach(function (x) { x.className = "pick-btn blue-pick"; });
    anaRender();
  });

  // ---------- Tab 4: 回測 ----------
  var bt = D.backtest || {};
  var strat = bt.strategies || {};
  var btRows = ["A", "B", "C", "D"].filter(function (k) { return strat[k]; }).map(function (k) {
    var s = strat[k];
    function cell(v) { return v ? v[0].toFixed(4) + "（" + v[1].toFixed(4) + "）" : "—"; }
    return "<tr><td>" + names[k] + "</td><td class='num'>" + cell(s.avg_red_hits) + "</td><td class='num'>" + cell(s.blue_hit_rate) +
      "</td><td class='num'>" + cell(s.any_prize_rate) + "</td><td class='num'>" + cell(s.red_ge3_rate) + "</td></tr>";
  }).join("");
  var btV1 = '<div class="card"><h2>v1 回測：最近 300 期 expanding window（' + esc((bt.window || {}).from_issue || "") + "–" + esc((bt.window || {}).to_issue || "") + "）</h2>" +
    "<p>方法：每期只用之前嘅數據生成四組，再同當期開獎對照；括號內為標準誤。理論值：平均紅球命中 1.0909、藍球命中率 0.0625、任意獎級率 0.0671。</p>" +
    '<div class="table-scroll"><table><tr><th>組別</th><th class="num">平均紅球命中</th><th class="num">藍球命中率</th><th class="num">任意獎級率</th><th class="num">紅球≥3率</th></tr>' +
    btRows + "</table></div>" +
    "<p>結論：四組全部喺理論值噪音範圍內，冇可靠優勢。C 組任意獎級率偏高只屬多重比較噪音（差距約 1.56 個標準誤，唔足以證明優勢）。</p></div>";
  var btV2 = (function () {
      var sc = bt.scored_comparison_2026_12_16;
      if (!sc) return "";
      var at = sc.avg_total_red_hits_per_draw || {};
      var fs = sc.framework_total_score_mean || {};
      var gf = sc.generation_failures || {};
      return '<div class="card"><h2>v2 評分版對照：300 期配對回測（' + esc((sc.window || {}).from_issue || "") + "–" + esc((sc.window || {}).to_issue || "") + "）</h2>" +
        "<p>v2 自 26146 起用純框架評分生成（全部組合逐一計分，揀全球最高分），門檻同 v1 相同。配對比較（兩版都成功生成嘅 " + esc((sc.window || {}).paired_draws || "") + " 期）：</p>" +
        '<div class="table-scroll"><table><tr><th>指標</th><th class="num">v1 抽樣版</th><th class="num">v2 評分版</th><th class="num">理論值</th></tr>' +
        "<tr><td>每期四注紅球總命中（平均）</td><td class='num'>" + at.v1 + "</td><td class='num'>" + at.v2_scored + "</td><td class='num'>" + at.theory + "</td></tr>" +
        "<tr><td>框架總分（平均）</td><td class='num'>" + fs.v1 + "</td><td class='num'>" + fs.v2_scored + "</td><td class='num'>—</td></tr>" +
        "<tr><td>生成失敗期數</td><td class='num'>" + gf.v1 + "</td><td class='num'>" + gf.v2_scored + "</td><td class='num'>—</td></tr>" +
        "</table></div>" +
        "<p>命中差距喺噪音範圍（配對差 z −0.80），兩版中獎期望冇可靠分別，唔聲稱 v2 中獎機會高啲；v2 價值係號碼名副其實係框架最高分、重跑必得同一答案、冇生成失敗。</p></div>";
    })();
  subPages("backtest-content", [
    { label: "v2 對比", intro: "現行評分版同 v1 嘅 300 期配對比較。", html: btV2 || '<div class="card"><p>未有 v2 對照數據。</p></div>' },
    { label: "v1 回測", intro: "舊抽樣版 300 期回測：四組表現同理論值對照。", html: btV1 }
  ]);

  // ---------- Tab 5: 對獎預算 ----------
  var FIXED = { 3: 3000, 4: 200, 5: 10, 6: 5 };
  function prizeTier(redHits, blueHit) {
    if (redHits === 6 && blueHit) return { tier: 1, label: "一等獎（浮動獎金，未核實）" };
    if (redHits === 6) return { tier: 2, label: "二等獎（浮動獎金，未核實）" };
    if (redHits === 5 && blueHit) return { tier: 3, label: "三等獎 ¥3,000" };
    if ((redHits === 5) || (redHits === 4 && blueHit)) return { tier: 4, label: "四等獎 ¥200" };
    if ((redHits === 4) || (redHits === 3 && blueHit)) return { tier: 5, label: "五等獎 ¥10" };
    if ((redHits === 2 && blueHit) || (redHits === 1 && blueHit) || (redHits === 0 && blueHit)) return { tier: 6, label: "六等獎 ¥5" };
    return { tier: 0, label: "無獎" };
  }
  var winReds = {}, winBlue = null, betReds = {}, betBlue = null, tickets = [];
  function pickerHtml(id, count, cls) {
    return '<div class="pick-grid" id="' + id + '">' +
      Array.from({ length: count }, function (_, i) {
        return '<button type="button" class="pick-btn ' + cls + '" data-n="' + (i + 1) + '">' + pad(i + 1) + "</button>";
      }).join("") + "</div>";
  }
  var prizeCheck = '<div class="card"><h2>對獎</h2>' +
    "<p>開獎紅球（揀 6 個）：</p>" + pickerHtml("win-reds", 33, "red-pick") +
    "<p>開獎藍球（揀 1 個）：</p>" + pickerHtml("win-blues", 16, "blue-pick") +
    "<hr><p>投注紅球（揀 6 個）：</p>" + pickerHtml("bet-reds", 33, "red-pick") +
    "<p>投注藍球（揀 1 個）：</p>" + pickerHtml("bet-blues", 16, "blue-pick") +
    '<div class="controls"><button type="button" id="prize-add" class="action-btn" disabled>加入呢注</button>' +
    '<button type="button" id="prize-load" class="action-btn">載入 ' + esc(D.pending_issue || "") + " 四組</button>" +
    '<button type="button" id="prize-clear" class="action-btn">清除全部</button></div>' +
    '<div id="prize-result"></div>' +
    "<p class='muted'>固定獎金：三等 ¥3,000、四等 ¥200、五等 ¥10、六等 ¥5；一、二等浮動獎金未核實。</p></div>";
  var prizeBudget = '<div class="card"><h2>實際購買紀錄</h2>' +
    "<p>實際購買紀錄只存你部機嘅瀏覽器，唔會上傳。</p>" +
    '<div class="controls"><label>期號 <input id="act-issue" type="text" value="' + esc(D.pending_issue || "") + '"></label>' +
    '<label>實際金額 ¥ <input id="act-amount" type="number" step="0.01" min="0"></label>' +
    '<label>備註 <input id="act-note" type="text"></label>' +
    '<button type="button" id="act-add" class="action-btn">記錄實際購買</button></div>' +
    '<div id="act-list"></div>' +
    "<p>預算紀律：先定預算，輸咗唔追數，唔借錢買。</p></div>";
  subPages("prize-content", [
    { label: "對獎", intro: "揀開獎號碼同你嘅投注號碼，即時計獎級；可載入本期四組。", html: prizeCheck },
    { label: "預算", intro: "記錄你實際買咗幾多；紀錄只存你部機瀏覽器，唔會上傳。", html: prizeBudget }
  ]);
  function setPicker(gridId, sel, isBlue, single) {
    document.querySelectorAll("#" + gridId + " .pick-btn").forEach(function (b) {
      var n = +b.dataset.n;
      var on = single ? sel === n : !!sel[n];
      b.className = "pick-btn " + (isBlue ? "blue-pick" : "red-pick") + (on ? (isBlue ? " include-blue" : " include") : "");
    });
  }
  function prizeRender() {
    var wReds = Object.keys(winReds).filter(function (k) { return winReds[k]; }).map(Number);
    var bReds = Object.keys(betReds).filter(function (k) { return betReds[k]; }).map(Number);
    document.getElementById("prize-add").disabled = !(bReds.length === 6 && betBlue != null);
    var out = document.getElementById("prize-result");
    if (wReds.length !== 6 || winBlue == null) {
      out.innerHTML = "<p>揀齊開獎 6 紅 + 1 藍後即顯示對獎結果。</p>";
      return;
    }
    if (!tickets.length) {
      out.innerHTML = "<p>開獎號碼：</p>" + balls(wReds.sort(function (a, b) { return a - b; }), winBlue) + "<p>未有注單，揀好投注號碼撳「加入呢注」，或者載入本期四組。</p>";
      return;
    }
    out.innerHTML = "<p>開獎號碼：</p>" + balls(wReds.sort(function (a, b) { return a - b; }), winBlue) +
      tickets.map(function (t) {
        var matched = t.reds.filter(function (x) { return wReds.indexOf(x) >= 0; });
        var bh = t.blue === winBlue;
        var p = prizeTier(matched.length, bh);
        return '<p class="set-name">' + esc(t.label) + " — 紅球命中 " + matched.length + "、藍球" + (bh ? "命中" : "未中") + "、" + p.label + "</p>" +
          balls(t.reds, t.blue, matched);
      }).join("");
  }
  function wirePicker(gridId, selObj, isBlue, single, setSingle) {
    document.getElementById(gridId).addEventListener("click", function (e) {
      var b = e.target.closest(".pick-btn");
      if (!b) return;
      var n = +b.dataset.n;
      if (single) {
        setSingle(n);
        setPicker(gridId, n, isBlue, true);
      } else {
        var count = Object.keys(selObj).filter(function (k) { return selObj[k]; }).length;
        if (!selObj[n] && count >= 6) return;
        selObj[n] = !selObj[n];
        setPicker(gridId, selObj, isBlue, false);
      }
      prizeRender();
    });
  }
  wirePicker("win-reds", winReds, false, false);
  wirePicker("win-blues", null, true, true, function (n) { winBlue = n; });
  wirePicker("bet-reds", betReds, false, false);
  wirePicker("bet-blues", null, true, true, function (n) { betBlue = n; });
  // preset winning picker to latest draw
  (latest.reds || []).forEach(function (n) { winReds[n] = true; });
  winBlue = latest.blue;
  setPicker("win-reds", winReds, false, false);
  setPicker("win-blues", winBlue, true, true);
  document.getElementById("prize-add").addEventListener("click", function () {
    var reds = Object.keys(betReds).filter(function (k) { return betReds[k]; }).map(Number).sort(function (a, b) { return a - b; });
    if (reds.length !== 6 || betBlue == null) return;
    tickets.push({ label: "自選 " + (tickets.length + 1), reds: reds, blue: betBlue });
    betReds = {}; betBlue = null;
    setPicker("bet-reds", betReds, false, false);
    setPicker("bet-blues", betBlue, true, true);
    prizeRender();
  });
  document.getElementById("prize-load").addEventListener("click", function () {
    tickets = ["A", "B", "C", "D"].filter(function (k) { return sets[k]; }).map(function (k) {
      return { label: names[k], reds: sets[k].reds.slice(), blue: sets[k].blue };
    });
    prizeRender();
  });
  document.getElementById("prize-clear").addEventListener("click", function () {
    tickets = [];
    prizeRender();
  });
  prizeRender();

  var ACT_KEY = "ssq-actual-entries";
  function loadActual() {
    try { return JSON.parse(localStorage.getItem(ACT_KEY) || "[]"); } catch (e) { return []; }
  }
  function saveActual(list) {
    try { localStorage.setItem(ACT_KEY, JSON.stringify(list)); } catch (e) {}
  }
  function actRender() {
    var list = loadActual();
    var box = document.getElementById("act-list");
    if (!list.length) {
      box.innerHTML = "<p>未有實際購買紀錄。</p>";
      return;
    }
    var total = list.reduce(function (a, x) { return a + (+x.amount || 0); }, 0);
    box.innerHTML = list.map(function (x, i) {
      return '<div class="recent-row"><span class="recent-meta">第 ' + esc(x.issue) + " 期 · ¥" + esc(x.amount) + (x.note ? " · " + esc(x.note) : "") + '</span>' +
        '<button type="button" class="sort-btn" data-del="' + i + '">刪除</button></div>';
    }).join("") + "<p>實際購買合計：¥" + total.toFixed(2) + "</p>";
  }
  document.getElementById("act-add").addEventListener("click", function () {
    var issue = document.getElementById("act-issue").value.trim();
    var amount = document.getElementById("act-amount").value;
    var note = document.getElementById("act-note").value.trim();
    if (!issue || amount === "" || +amount < 0) return;
    var list = loadActual();
    list.push({ issue: issue, amount: amount, note: note });
    saveActual(list);
    document.getElementById("act-amount").value = "";
    document.getElementById("act-note").value = "";
    actRender();
  });
  document.getElementById("act-list").addEventListener("click", function (e) {
    var b = e.target.closest("[data-del]");
    if (!b) return;
    var list = loadActual();
    list.splice(+b.dataset.del, 1);
    saveActual(list);
    actRender();
  });
  actRender();
})();
