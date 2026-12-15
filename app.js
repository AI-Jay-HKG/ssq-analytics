(function () {
  var D = window.SITE_DATA || {};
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
      return '<span class="ball"' + (m[n] ? ' style="outline:3px solid var(--good)"' : "") + ">" + pad(n) + "</span>";
    }).join("");
    if (blue != null) h += '<span class="ball blue">' + pad(blue) + "</span>";
    return h + "</div>";
  }

  document.getElementById("site-title").textContent = D.site_title || "雙色球量化分析系統";
  document.getElementById("site-subtitle").textContent = D.site_subtitle || "SSQ Analytics";
  document.getElementById("framework-badge").textContent = "框架 " + (D.framework_version || "");
  document.getElementById("updated-at").textContent = "數據更新：" + (D.updated_at || "");

  var tabs = document.querySelectorAll(".tab");
  tabs.forEach(function (t) {
    t.addEventListener("click", function () {
      tabs.forEach(function (x) { x.classList.remove("active"); });
      t.classList.add("active");
      document.querySelectorAll(".panel").forEach(function (p) { p.classList.remove("active"); });
      document.getElementById("tab-" + t.dataset.tab).classList.add("active");
    });
  });

  document.getElementById("honesty-card").innerHTML = "<h2>先講清楚</h2><p>" + esc(D.honesty) + "</p>";

  var gen = D.generation || {};
  var sets = (gen.generation && gen.generation.sets) || gen.sets || {};
  var names = { A: "A 均衡型", B: "B 遺漏型", C: "C 近熱型", D: "D 避熱門型" };
  var picksHtml = ["A", "B", "C", "D"].filter(function (k) { return sets[k]; }).map(function (k) {
    return '<p class="set-name">' + names[k] + "</p>" + balls(sets[k].reds, sets[k].blue);
  }).join("");

  document.getElementById("next-card").innerHTML =
    "<h2>下一期推介</h2><p><strong>第 " + esc(D.pending_issue || "—") + " 期 · " + esc(D.pending_date || "") + "</strong></p>" +
    picksHtml + '<p class="muted">紙上假設每期 ¥8（四組各 ¥2）。開獎後覆盤會更新。</p>';

  var rv = D.latest_review || D.review_26143 || {};
  var cum = rv.cumulative || {};
  document.getElementById("cumulative-card").innerHTML =
    "<h2>累計表現（紙上）</h2>" +
    '<div class="big-stats">' +
    '<div class="stat"><div class="v">' + (cum.issues_reviewed || 0) + '</div><div class="k">已覆盤期數</div></div>' +
    '<div class="stat"><div class="v">' + (cum.total_red_hits || 0) + '</div><div class="k">紅球總命中</div></div>' +
    '<div class="stat"><div class="v">' + (cum.blue_hits || 0) + '</div><div class="k">藍球命中</div></div>' +
    '<div class="stat"><div class="v">' + (cum.any_prize_tickets || 0) + '</div><div class="k">中獎注數</div></div></div>' +
    '<p class="muted">理論期望：每期四組合計紅球 4.3636、藍球 0.25、任何獎項 0.268 注。紙上投注 ¥' + (cum.paper_stake_cny || 0) + '，回報 ¥' + (cum.paper_fixed_return_cny || 0) + '。</p>';

  document.getElementById("latest-card").innerHTML = "<h2>最近開獎</h2>" +
    (D.latest_draws || []).map(function (d) {
      return "<p><strong>" + esc(d.issue) + "</strong> · " + esc(d.date) + "</p>" + balls(d.reds, d.blue);
    }).join("");

  var checks = gen.definition_checks || {};
  var checkHtml = ["A", "B", "C", "D"].filter(function (k) { return checks[k]; }).map(function (k) {
    var m = checks[k].metrics || {};
    return "<tr><td>" + names[k] + "</td><td>" + (checks[k].pass ? "通過" : "未通過") +
      "</td><td class='num'>" + (m.sum != null ? m.sum : "—") + "</td><td class='num'>" + (m.span != null ? m.span : "—") +
      "</td><td class='num'>" + (m.avg_red_omission != null ? m.avg_red_omission : "—") +
      "</td><td class='num'>" + (m.avg_red_last50 != null ? m.avg_red_last50 : "—") + "</td></tr>";
  }).join("");
  document.getElementById("picks-content").innerHTML =
    '<div class="card"><h2>第 ' + esc(D.pending_issue || "—") + " 期推介（" + esc(D.pending_date || "") + "）</h2>" +
    picksHtml +
    "<h3>定義檢查</h3><table><tr><th>組別</th><th>結果</th><th class='num'>總和</th><th class='num'>跨度</th><th class='num'>平均遺漏</th><th class='num'>近50平均</th></tr>" + checkHtml + "</table>" +
    '<p class="muted">產生方式可重現：種子 <code>' + esc(gen.seed_key || (gen.generation && gen.generation.seed_key) || "") + '</code>，基準數據至第 ' + esc(gen.based_on_latest_issue || "") + " 期。</p></div>";

  var st = D.stats || {};
  function pairList(list) { return (list || []).map(function (x) { return pad(x[0]) + "（" + x[1] + "）"; }).join("、"); }
  var redRows = (st.reds || []).map(function (f) {
    return "<tr><td><span class='dot red'></span>" + pad(f.n) + "</td><td class='num'>" + f.count + "</td><td class='num'>" + f.omission + "</td><td class='num'>" + f.last50 + "</td></tr>";
  }).join("");
  var blueRows = (st.blues || []).map(function (f) {
    return "<tr><td><span class='dot blue'></span>" + pad(f.n) + "</td><td class='num'>" + f.count + "</td><td class='num'>" + f.omission + "</td><td class='num'>" + f.last50 + "</td></tr>";
  }).join("");
  document.getElementById("stats-content").innerHTML =
    '<div class="card"><h2>歷史統計（' + st.draws + " 期）</h2>" +
    "<p>紅球卡方 χ² = " + st.red_chi_square_df32 + "（df=32）；藍球 χ² = " + st.blue_chi_square_df15 + "（df=15），與隨機一致。</p>" +
    "<p>紅球最熱：" + pairList(st.red_hottest) + "<br>紅球最冷：" + pairList(st.red_coldest) +
    "<br>紅球最長遺漏：" + pairList(st.red_longest_omission) + "<br>藍球最長遺漏：" + pairList(st.blue_longest_omission) + "</p>" +
    "<h3>紅球</h3><table><tr><th>號碼</th><th class='num'>出現次數</th><th class='num'>遺漏期數</th><th class='num'>近 50 期</th></tr>" + redRows + "</table>" +
    "<h3>藍球</h3><table><tr><th>號碼</th><th class='num'>出現次數</th><th class='num'>遺漏期數</th><th class='num'>近 50 期</th></tr>" + blueRows + "</table></div>";

  var res = rv.results || {};
  var resHtml = ["A", "B", "C", "D"].filter(function (k) { return res[k]; }).map(function (k) {
    var r = res[k];
    return '<p class="set-name">' + names[k] + " — 紅球命中 " + r.red_hits + (r.blue_hit ? "、藍球命中" : "") + (r.prize ? "、" + esc(r.prize) : "、無獎") + "</p>" + balls(r.reds, r.blue, r.matched_reds);
  }).join("");
  document.getElementById("review-content").innerHTML =
    '<div class="card"><h2>第 ' + esc(rv.issue || "") + " 期覆盤（" + esc(rv.draw_date || "") + "）</h2>" +
    "<p>開獎號碼：</p>" + balls(rv.winning_reds, rv.winning_blue) + resHtml +
    "<p>紙上投注 ¥" + (rv.paper_stake_cny || 0) + "，回報 ¥" + (rv.paper_fixed_return_cny || 0) + "。</p>" +
    (rv.structural_conclusion ? '<p class="muted">' + esc(typeof rv.structural_conclusion === "string" ? rv.structural_conclusion : JSON.stringify(rv.structural_conclusion)) + "</p>" : "") +
    (rv.direction_change ? '<p class="muted">方向結論：' + esc(typeof rv.direction_change === "string" ? rv.direction_change : (rv.direction_change.conclusion || JSON.stringify(rv.direction_change))) + "</p>" : "") +
    "</div>";

  var def = D.definitions || {};
  var bt = D.backtest || {};
  var strat = bt.strategies || {};
  var btRows = ["A", "B", "C", "D"].filter(function (k) { return strat[k]; }).map(function (k) {
    var s = strat[k];
    return "<tr><td>" + names[k] + "</td><td class='num'>" + s.avg_red_hits[0] + " ±" + s.avg_red_hits[1] +
      "</td><td class='num'>" + (s.blue_hit_rate[0] * 100).toFixed(1) + "%</td><td class='num'>" + (s.any_prize_rate[0] * 100).toFixed(1) + "%</td></tr>";
  }).join("");
  document.getElementById("framework-content").innerHTML =
    '<div class="card"><h2>框架說明（' + esc(D.framework_version || "") + "）</h2>" +
    "<h3>四組策略</h3><p>" + esc(def.sets || "") + "</p>" +
    "<h3>覆盤管治</h3><p>" + esc(def.review || "") + "</p>" +
    "<h3>理論值</h3><p>" + esc(def.theory || "") + "</p>" +
    "<h3>300 期回測（" + esc((bt.window || {}).from_issue || "") + "–" + esc((bt.window || {}).to_issue || "") + "）</h3>" +
    "<table><tr><th>策略</th><th class='num'>平均紅球命中</th><th class='num'>藍球命中率</th><th class='num'>任何獎項率</th></tr>" + btRows +
    "<tr><td>理論值</td><td class='num'>1.0909</td><td class='num'>6.25%</td><td class='num'>6.71%</td></tr></table>" +
    '<p class="muted">四組全部喺理論值噪音範圍內，冇可靠優勢；C 組任何獎項率偏高只屬多重比較噪音。</p></div>';
})();
