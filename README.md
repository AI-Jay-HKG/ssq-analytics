# 雙色球量化分析系統 | SSQ Analytics

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Live site](https://img.shields.io/badge/Live-GitHub%20Pages-blue)](https://ai-quant-hk.github.io/ssq-analytics/)

**網站（即時睇）**：https://ai-quant-hk.github.io/ssq-analytics/

中國福利彩票雙色球分析框架公開版：每期四組紙上推介（均衡／遺漏／近熱／避熱門），
開獎後逐組覆盤、累計命中對理論值量度，方向變更要證據達門檻先提出。

## 功能（5 個分頁）

- **推介覆盤**：本期四組連逐項定義檢查、結構檢視管治、逐期覆盤、累計對理論期望、最近 30 期
- **統計**：隨機性檢查（卡方）、紅藍球頻率／近50／近100／遺漏（四種排序）、結構分布、配對共現
- **結構分析**：揀 6 紅 + 1 藍即時計 11 項指標並檢查 A–D 定義
- **回測**：最近 300 期 expanding window 回測表（連標準誤）
- **對獎預算**：開獎／投注雙選號對獎、載入本期四組、紙上 vs 實際預算

## 框架要點（SSQ v2，26146 起）

- 四組策略各有可量度門檻（總和、奇偶、三區、遺漏、近 50 期熱度、熱門度、藍球條件），v2 同 v1 門檻完全相同
- 跨組每對重疊 ≤1、合共 ≥20 個不同紅球、四個不同藍球
- 生成方法：26145 及之前用 v1 種子隨機抽樣；26146 起用 v2 純框架評分——全部 1,107,568 個紅球組合逐一計分，揀證明到嘅全球最高總分，冇隨機成分、冇種子，重跑必得同一答案
- 每期覆盤做結構合規檢查（連達標邊際；v2 期數另驗證最高分證明）同累計對理論值，累計按版本分開記錄
- 理論值：每組每期紅球 1.0909、藍球 0.0625、任何獎項 0.0671

## 誠實聲明

雙色球每期獨立隨機開獎，頭獎機率 1/17,721,088，任何獎項機率約 6.71%。
300 期回測顯示冇任何策略可靠地贏過隨機；系統價值係紀律、結構合規同量度覆盤，
唔係預測優勢。所有金額均為紙上假設（每期 ¥8），唔係投注建議。

## 結構

- `index.html` / `style.css` / `app.js` — 靜態網站（推介覆盤／統計／結構分析／回測／對獎預算）
- `data.js` — 由分析帳本產生嘅數據快照（每期覆盤後更新）
- `build_site.py` — 由帳本重新產生 `data.js` 嘅腳本

數據來源：中國福利彩票開獎紀錄。

## 相關項目

- [香港賽馬量化分析系統](https://ai-quant-hk.github.io/hk-racing-analytics/) — 賽前分析、臨場版、逐場覆盤
- [香港六合彩量化分析系統](https://ai-quant-hk.github.io/hk-marksix-analytics/) — 六合彩四組推介＋七字複式，逐期覆盤

## English

SSQ Analytics is a statistical analysis framework for China's Double Color Ball
lottery: four structured picks per draw with measurable definition checks,
post-draw reviews against theoretical expectations, number statistics with
sorting, a 6+1 structure analyzer, a 300-draw expanding-window backtest, and a
prize checker with budget tracking. Analysis cannot raise winning odds
(jackpot 1/17,721,088); the value is discipline and measured review.

Keywords: Double Color Ball, SSQ, China Welfare Lottery, lottery statistics,
backtest, number frequency, omission analysis.

## 授權

MIT License，見 [LICENSE](LICENSE)。
