#!/usr/bin/env python3
"""Generate data.js for the public SSQ Analytics site from the SSQ ledger.

Sources of truth:
  ~/workspace/ssq/ledger_ssq.json      (framework, picks, reviews, backtest)
  ~/workspace/ssq/draws_current.json   (draw snapshot, engine default)
"""
import json
from datetime import datetime, timezone, timedelta
from pathlib import Path

HKT = timezone(timedelta(hours=8))
HERE = Path(__file__).resolve().parent
HOME = Path.home()
LEDGER = HOME / "workspace/ssq/ledger_ssq.json"
DRAWS = HOME / "workspace/ssq/draws_current.json"


def load_draws():
    raw = json.loads(DRAWS.read_text(encoding="utf-8"))
    rows = raw if isinstance(raw, list) else raw.get("draws", [])
    out = []
    for r in rows:
        if isinstance(r, list):
            issue, date, reds, blue = r[0], r[1], r[2], r[3]
        else:
            issue = r.get("issue") or r.get("issue_no") or r.get("code") or ""
            date = r.get("date") or ""
            reds = r.get("reds") or r.get("red") or r.get("front") or []
            blue = r.get("blue")
            if blue is None and r.get("back"):
                blue = r["back"][0]
        if reds:
            out.append({"issue": str(issue), "date": str(date)[:10],
                        "reds": [int(x) for x in reds], "blue": int(blue)})
    out.sort(key=lambda x: x["date"])
    return out


def stats(rows):
    n = len(rows)
    rfreq = {i: 0 for i in range(1, 34)}
    bfreq = {i: 0 for i in range(1, 17)}
    rlast = {i: None for i in rfreq}
    blast = {i: None for i in bfreq}
    r50 = {i: 0 for i in rfreq}
    b50 = {i: 0 for i in bfreq}
    r100 = {i: 0 for i in rfreq}
    b100 = {i: 0 for i in bfreq}
    sums = []
    spans = []
    odd_dist = [0] * 7
    zone_dist = [[0] * 7 for _ in range(3)]
    sum_buckets = {}
    span_buckets = {}
    from collections import Counter
    pairs = Counter()
    for idx, r in enumerate(rows):
        reds = sorted(r["reds"])
        sums.append(sum(reds))
        spans.append(reds[-1] - reds[0])
        odd_dist[sum(1 for x in reds if x % 2)] += 1
        zc = [sum(1 for x in reds if 1 <= x <= 11), sum(1 for x in reds if 12 <= x <= 22),
              sum(1 for x in reds if 23 <= x <= 33)]
        for zi in range(3):
            zone_dist[zi][zc[zi]] += 1
        sb = (sum(reds) // 10) * 10
        sum_buckets[sb] = sum_buckets.get(sb, 0) + 1
        spb = (spans[-1] // 5) * 5
        span_buckets[spb] = span_buckets.get(spb, 0) + 1
        for a in range(6):
            for b in range(a + 1, 6):
                pairs[(reds[a], reds[b])] += 1
        for x in r["reds"]:
            rfreq[x] += 1
            rlast[x] = idx
            if idx >= n - 50:
                r50[x] += 1
            if idx >= n - 100:
                r100[x] += 1
        bfreq[r["blue"]] += 1
        blast[r["blue"]] = idx
        if idx >= n - 50:
            b50[r["blue"]] += 1
        if idx >= n - 100:
            b100[r["blue"]] += 1
    rom = {i: (n - 1 - rlast[i]) if rlast[i] is not None else n for i in rfreq}
    bom = {i: (n - 1 - blast[i]) if blast[i] is not None else n for i in bfreq}
    rexp, bexp = n * 6 / 33, n / 16
    rchi = sum((rfreq[i] - rexp) ** 2 / rexp for i in rfreq)
    bchi = sum((bfreq[i] - bexp) ** 2 / bexp for i in bfreq)
    sums_sorted = sorted(sums)
    def pct(q):
        return sums_sorted[min(n - 1, int(q * n))] if n else 0
    bom_sorted = sorted(bom.values())
    return {
        "draws": n,
        "red_chi_square_df32": round(rchi, 2),
        "blue_chi_square_df15": round(bchi, 2),
        "reds": [{"n": i, "count": rfreq[i], "omission": rom[i], "last50": r50[i], "last100": r100[i]} for i in range(1, 34)],
        "blues": [{"n": i, "count": bfreq[i], "omission": bom[i], "last50": b50[i], "last100": b100[i]} for i in range(1, 17)],
        "red_hottest": sorted(rfreq.items(), key=lambda kv: (-kv[1], kv[0]))[:8],
        "red_coldest": sorted(rfreq.items(), key=lambda kv: (kv[1], kv[0]))[:8],
        "red_longest_omission": sorted(rom.items(), key=lambda kv: (-kv[1], kv[0]))[:8],
        "blue_longest_omission": sorted(bom.items(), key=lambda kv: (-kv[1], kv[0]))[:8],
        "red_last50_top6": sorted(r50.items(), key=lambda kv: (-kv[1], kv[0]))[:6],
        "sum_mean": round(sum(sums) / n, 3) if n else 0,
        "sum_median": pct(0.5),
        "sum_p10": pct(0.1),
        "sum_p90": pct(0.9),
        "span_mean": round(sum(spans) / n, 3) if n else 0,
        "avg_red_omission": round(sum(rom.values()) / 33, 3),
        "avg_red_last50": round(sum(r50.values()) / 33, 3),
        "avg_blue_omission": round(sum(bom.values()) / 16, 3),
        # Nearest-rank 75th percentile, identical to engine_ssq.Stats
        # (16 values -> 12th smallest, index 11). int(0.75*16)=12 was an
        # off-by-one that disagreed with the engine/tool (2026-12-16 debug).
        "blue_omission_p75": bom_sorted[int(0.75 * (len(bom_sorted) - 1))] if bom_sorted else 0,
        # Tie-break by smaller ball number, identical to the engine.
        "omission_top8": [i for i, _ in sorted(rom.items(), key=lambda kv: (-kv[1], kv[0]))[:8]],
        "last50_top10": [i for i, _ in sorted(r50.items(), key=lambda kv: (-kv[1], kv[0]))[:10]],
        "prev_blue": rows[-1]["blue"] if rows else None,
        "distributions": {
            "sum": [{"range": f"{k}-{k + 9}", "count": sum_buckets[k]} for k in sorted(sum_buckets)],
            "span": [{"range": f"{k}-{k + 4}", "count": span_buckets[k]} for k in sorted(span_buckets)],
            "odd": odd_dist,
            "zones": zone_dist,
        },
        "pairs_top12": [{"pair": [a, b], "count": c} for (a, b), c in pairs.most_common(12)],
    }


def main():
    ledger = json.loads(LEDGER.read_text(encoding="utf-8"))
    draws = load_draws()
    now = datetime.now(HKT).strftime("%Y-%m-%d %H:%M HKT")

    pending = ledger.get("pending_next_issue")
    # Pick the generation for the pending issue; fall back to the newest
    # generation_* entry. Never hardcode an issue number here: after each
    # review the ledger gains generation_<next> and pending moves on.
    gen = ledger.get(f"generation_{pending}") if pending else None
    if not gen:
        gens = sorted((k for k in ledger if k.startswith("generation_")),
                      key=lambda k: k.rsplit("_", 1)[-1])
        gen = ledger.get(gens[-1]) if gens else (ledger.get("generation") or {})
    # Reviews accumulate as review_<issue>; expose the latest one (its
    # cumulative block is the running total) plus the full list.
    review_keys = sorted((k for k in ledger if k.startswith("review_")),
                         key=lambda k: k.rsplit("_", 1)[-1])
    reviews = [ledger[k] for k in review_keys]
    review = reviews[-1] if reviews else {}
    backtest = ledger.get("backtest") or {}

    va = ledger.get("version_approval") or {}
    fw_display = "SSQ v2（26146 起）" if va.get("approved_version") == "ssq-v2" else "SSQ v1"

    # Public copy must never carry local filesystem paths from ledger
    # bookkeeping fields (report/raw file locations stay private).
    import copy, re

    def strip_local_paths(obj):
        if isinstance(obj, dict):
            return {k: strip_local_paths(v) for k, v in obj.items()
                    if k not in ("report", "raw", "path", "file")}
        if isinstance(obj, list):
            return [strip_local_paths(v) for v in obj]
        if isinstance(obj, str):
            return re.sub(r"(~|/home/hatch)/[^\s\"']*", "（內部檔案）", obj)
        return obj

    # User 2026-12-17 removed paper stake/return/net displays from the SSQ
    # tool and public site. The ledger keeps paper_* fields internally for
    # measurement, but they must never reach the public payload.
    def strip_paper_amounts(obj):
        if isinstance(obj, dict):
            # actual_purchase is the user's private purchase record; it must
            # never reach the public payload even if a future ledger entry
            # carries a real amount or note (2026-12-18 debug hardening).
            return {k: strip_paper_amounts(v) for k, v in obj.items()
                    if not k.startswith("paper_") and k != "actual_purchase"}
        if isinstance(obj, list):
            return [strip_paper_amounts(v) for v in obj]
        if isinstance(obj, str):
            obj = obj.replace("；金額只作紙上假設", "")
            obj = obj.replace("四注¥8紙上紀律", "四組紀律")
            return obj
        return obj

    va = strip_local_paths(copy.deepcopy(va))
    backtest = strip_local_paths(copy.deepcopy(backtest))

    data = {
        "site_title": "雙色球量化分析系統",
        "site_subtitle": "SSQ Analytics",
        "updated_at": now,
        "framework_version": fw_display,
        "version_approval": va,
        "cumulative_by_version": ledger.get("cumulative_by_version"),
        "honesty": "雙色球每期獨立隨機開獎，頭獎機率 1/17,721,088，任何獎項機率約 6.71%。"
                   "300 期回測顯示冇任何策略可靠地贏過隨機；本系統價值係紀律、結構合規同量度覆盤，唔係預測優勢。"
                   "推介屬分析量度，唔係投注建議。",
        "pending_issue": ledger.get("pending_next_issue"),
        "pending_date": ledger.get("pending_draw_date"),
        "generation": gen,
        "latest_review": review,
        "reviews": reviews,
        "backtest": backtest,
        "stats": stats(draws),
        "latest_draws": draws[-12:][::-1],
        "recent30": draws[-30:][::-1],
        "governance": ledger.get("governance"),
        "pending_direction_proposal": ledger.get("pending_direction_proposal"),
        "governance_baseline_check": ledger.get("governance_baseline_check_2026_12_14"),
        "definitions": {
            "sets": "每期四組（紅球 6/33 + 藍球 1/16）：A 均衡型（奇偶 3、總和 85–120、三區各有、跨度 ≥18）、B 遺漏型（平均遺漏達門檻、含遺漏首 8、藍球遺漏高）、C 近熱型（近 50 期平均達門檻、含近熱首 10、藍球近熱）、D 避熱門型（熱門度低、含大號、藍球避開熱門）；跨組每對重疊 ≤1、合共 ≥20 個不同紅球、四個不同藍球。",
            "review": "每期開獎後覆盤：逐組紅球命中同藍球、獎項、累計命中對理論值（每組每期紅球 1.0909、藍球 0.0625）、各組結構合規檢查（連達標邊際）、變體回測、數據完整性；方向變更要證據達門檻加用戶批准，唔自行改版。",
            "theory": "理論值：每組每期紅球命中 1.0909、藍球 0.0625、任何獎項 0.0671；四組合計紅球 4.3636。",
            "generation": "生成方法：26145 及之前用 SSQ v1（種子隨機抽樣，抽中候選入面揀最高分）；26146 起用 SSQ v2 純框架評分——枚舉全部 1,107,568 個紅球組合，逐一按同一套門檻同評分公式計分，揀證明到嘅全球最高總分四組，完全冇隨機成分、冇種子，重跑必得同一答案。門檻、評分公式、跨組規則、藍球規則同 v1 完全相同，v2 只改「點揀」。300 期配對回測：兩版命中差距喺噪音範圍（z −0.80），v2 框架總分每期必高過 v1 而且冇生成失敗。v2 已知性格：相鄰期號碼重複率高、distinct 紅球貼近下限 20，唔影響中獎概率。",
        },
    }
    # Final sweep over the whole payload (generation/reviews/governance
    # included), so a future ledger field carrying a local path can never
    # reach the public site (2026-12-16 debug hardening). Paper amount
    # fields are stripped in the same sweep (user, 2026-12-17).
    data = strip_paper_amounts(strip_local_paths(data))
    out = HERE / "data.js"
    out.write_text("window.SITE_DATA = " + json.dumps(data, ensure_ascii=False, indent=1) + ";\n",
                   encoding="utf-8")
    print(f"data.js written at {now}; draws={len(draws)}; pending={data['pending_issue']}")


if __name__ == "__main__":
    main()
