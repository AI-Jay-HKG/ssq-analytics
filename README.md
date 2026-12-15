# 雙色球量化分析系統 | SSQ Analytics

中國福利彩票雙色球分析框架公開版：每期四組紙上推介（均衡／遺漏／近熱／避熱門），
開獎後逐組覆盤、累計命中對理論值量度，方向變更要證據達門檻先提出。

**網站**：GitHub Pages（本 repo 發佈）

## 框架要點（SSQ v1）

- 四組策略各有可量度門檻（總和、奇偶、三區、遺漏、近 50 期熱度、熱門度、藍球條件）
- 跨組每對重疊 ≤1、合共 ≥20 個不同紅球、四個不同藍球
- 推介可由種子重現；每期覆盤做結構合規檢查（連達標邊際）同累計對理論值
- 理論值：每組每期紅球 1.0909、藍球 0.0625、任何獎項 0.0671

## 誠實聲明

雙色球每期獨立隨機開獎，頭獎機率 1/17,721,088，任何獎項機率約 6.71%。
300 期回測顯示冇任何策略可靠地贏過隨機；系統價值係紀律、結構合規同量度覆盤，
唔係預測優勢。所有金額均為紙上假設（每期 ¥8），唔係投注建議。

## 結構

- `index.html` / `style.css` / `app.js` — 靜態網站（總覽／本期推介／統計／覆盤／框架說明）
- `data.js` — 由分析帳本產生嘅數據快照（每期覆盤後更新）
- `build_site.py` — 由帳本重新產生 `data.js` 嘅腳本

數據來源：中國福利彩票開獎紀錄。

## 授權

MIT License — 可以自由下載、使用、修改同再發佈，保留版權聲明即可。詳見 `LICENSE`。

---

*SSQ Analytics — disciplined paper analysis for China Welfare Lottery Double Color
Ball. Four strategy sets per draw with post-draw structural reviews measured against
theory. A 300-draw backtest shows no strategy reliably beats random
(jackpot 1/17,721,088).*
