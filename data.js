window.SITE_DATA = {
 "site_title": "雙色球量化分析系統",
 "site_subtitle": "SSQ Analytics",
 "updated_at": "2026-12-18 11:58 HKT",
 "framework_version": "SSQ v2（26146 起）",
 "version_approval": {
  "approved_version": "ssq-v2",
  "effective_from": "26146",
  "approved_at": "2026-12-16T12:10:14+08:00",
  "approved_by_user_quote": "換雙色球評分版，26146 生效",
  "formula_version": "ssq-v2-scored-1",
  "generation": "engine_ssq_scored.make_sets_scored(engine_ssq.load_draws())",
  "change_scope": "generation method only: exhaustive scoring of all 1,107,568 red combinations with v1 thresholds and v1 score formulas (exact scaled arithmetic), proven global optimum quadruple, lexicographic tie-break, no randomness, no seed. Strategy thresholds, score formulas, cross-set rules, blue rules, statistics, review and governance rules unchanged.",
  "backtest_basis": {
   "window": "300 draws 2024147-2026144 expanding window; paired subset 296 (v1 failed to generate in 4)",
   "avg_total_red_hits_per_draw": {
    "v1": 4.402,
    "v2_scored": 4.318,
    "theory": 4.364,
    "paired_diff": -0.085,
    "paired_se": 0.106,
    "paired_z": -0.8
   },
   "framework_total_score_mean": {
    "v1": 77.36,
    "v2_scored": 89.36,
    "mean_diff": 12.0,
    "draws_scored_lower": 0
   },
   "generation_failures": {
    "v1": 4,
    "v2_scored": 0
   },
   "honesty": "hit-rate difference is noise; no win-probability edge claimed for either version"
  },
  "previous_version": "ssq-v1 (26143-26145; 26145 issued under v1 and reviewed under v1)",
  "known_character": "higher cross-draw repetition (same set as previous draw: A 41%, B 26%, C 38%, D 55% in backtest) and distinct reds near the 20 floor (mean 20.26 vs v1 20.53); neither affects win probability",
  "change_scope_correction": "2026-12-18 debug: red-combination total corrected 906,192 -> 1,107,568 (=C(33,6)); engine always enumerated C(33,6), picks and proofs unaffected."
 },
 "cumulative_by_version": {
  "ssq-v1": {
   "issues_reviewed": 3,
   "tickets": 12,
   "total_red_hits": 13,
   "blue_hits": 0,
   "any_prize_tickets": 0,
   "note": "26143-26145 complete; v1 closed at 26145"
  },
  "ssq-v2": {
   "issues_reviewed": 0,
   "tickets": 0,
   "total_red_hits": 0,
   "blue_hits": 0,
   "any_prize_tickets": 0,
   "note": "starts at 26146"
  }
 },
 "honesty": "雙色球每期獨立隨機開獎，頭獎機率 1/17,721,088，任何獎項機率約 6.71%。300 期回測顯示冇任何策略可靠地贏過隨機；本系統價值係紀律、結構合規同量度覆盤，唔係預測優勢。推介屬分析量度，唔係投注建議。",
 "pending_issue": "26146",
 "pending_date": "2026-12-20",
 "generation": {
  "framework_version": "ssq-v2",
  "seed_key": null,
  "seed_note": "v2 無種子：確定性全域評分生成，公式版本 ssq-v2-scored-1",
  "formula_version": "ssq-v2-scored-1",
  "generation_call": "engine_ssq_scored.make_sets_scored(engine_ssq.load_draws())",
  "based_on_latest_issue": "2026145",
  "based_on_latest_date": "2026-12-17",
  "draws_used": 3542,
  "stats": {
   "draws": 3542,
   "first": {
    "issue": "2003001",
    "date": "2003-02-23",
    "reds": [
     10,
     11,
     12,
     13,
     26,
     28
    ],
    "blue": 11
   },
   "latest": {
    "issue": "2026145",
    "date": "2026-12-17",
    "reds": [
     4,
     9,
     10,
     14,
     22,
     32
    ],
    "blue": 10
   },
   "red_chi_square_df32": 46.91,
   "blue_chi_square_df15": 8.19,
   "red_freq_top": [
    [
     14,
     699
    ],
    [
     22,
     690
    ],
    [
     26,
     685
    ],
    [
     1,
     684
    ],
    [
     17,
     676
    ],
    [
     6,
     675
    ],
    [
     18,
     672
    ],
    [
     2,
     668
    ]
   ],
   "red_freq_bottom": [
    [
     33,
     584
    ],
    [
     28,
     587
    ],
    [
     21,
     600
    ],
    [
     29,
     601
    ],
    [
     23,
     605
    ],
    [
     31,
     607
    ],
    [
     11,
     618
    ],
    [
     24,
     619
    ]
   ],
   "blue_freq_top": [
    [
     1,
     240
    ],
    [
     15,
     238
    ],
    [
     16,
     238
    ],
    [
     12,
     230
    ],
    [
     11,
     229
    ]
   ],
   "blue_freq_bottom": [
    [
     13,
     205
    ],
    [
     10,
     207
    ],
    [
     8,
     208
    ],
    [
     2,
     212
    ],
    [
     9,
     217
    ]
   ],
   "red_omission_top": [
    [
     25,
     16
    ],
    [
     26,
     10
    ],
    [
     11,
     9
    ],
    [
     29,
     8
    ],
    [
     19,
     7
    ],
    [
     24,
     7
    ],
    [
     2,
     6
    ],
    [
     8,
     6
    ],
    [
     16,
     6
    ],
    [
     23,
     6
    ]
   ],
   "blue_omission_top": [
    [
     7,
     47
    ],
    [
     16,
     37
    ],
    [
     6,
     36
    ],
    [
     4,
     26
    ],
    [
     9,
     21
    ],
    [
     15,
     14
    ],
    [
     11,
     13
    ],
    [
     13,
     12
    ]
   ],
   "red_last50_top": [
    [
     30,
     17
    ],
    [
     22,
     15
    ],
    [
     4,
     14
    ],
    [
     10,
     13
    ],
    [
     13,
     12
    ],
    [
     14,
     12
    ],
    [
     26,
     12
    ],
    [
     5,
     10
    ],
    [
     9,
     10
    ],
    [
     16,
     10
    ]
   ],
   "blue_last50_top": [
    [
     12,
     6
    ],
    [
     2,
     5
    ],
    [
     4,
     5
    ],
    [
     8,
     5
    ],
    [
     11,
     5
    ],
    [
     3,
     4
    ],
    [
     14,
     4
    ],
    [
     5,
     3
    ]
   ],
   "sum_mean": 100.99,
   "sum_median": 101.0,
   "sum_p10_p90": [
    74,
    128
   ],
   "span_mean": 24.26,
   "avg_red_omission": 3.909,
   "avg_red_last50": 9.091
  },
  "generation": {
   "seed_key": null,
   "generator": "ssq-v2-scored-deterministic (formula ssq-v2-scored-1; thresholds and scores = v1 definitions, exact scaled arithmetic)",
   "based_on_latest_issue": "2026145",
   "based_on_latest_date": "2026-12-17",
   "sets": {
    "A": {
     "reds": [
      7,
      8,
      14,
      17,
      27,
      30
     ],
     "blue": 15,
     "score": 0.2881,
     "metrics": {
      "sum": 103,
      "odd": 3,
      "zones": [
       2,
       2,
       2
      ],
      "span": 23,
      "max_run": 2,
      "consecutive_pairs": 1,
      "avg_red_omission": 2,
      "overall_avg_red_omission": 3.909,
      "red_omission_top8_count": 1,
      "avg_red_last50": 9.333,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 2,
      "blue_omission": 14,
      "blue_last50": 2,
      "popularity_score": 4,
      "reds_ge_27": 2,
      "reds_gt_31": 0
     },
     "red_rank": 1,
     "strategy_alone_top": {
      "reds": [
       7,
       8,
       14,
       17,
       27,
       30
      ],
      "blue": 15,
      "score": 0.2881
     },
     "cross_set_cost": 0.0
    },
    "B": {
     "reds": [
      2,
      11,
      19,
      25,
      26,
      29
     ],
     "blue": 7,
     "score": 31.1568,
     "metrics": {
      "sum": 112,
      "odd": 4,
      "zones": [
       2,
       1,
       3
      ],
      "span": 27,
      "max_run": 2,
      "consecutive_pairs": 1,
      "avg_red_omission": 9.333,
      "overall_avg_red_omission": 3.909,
      "red_omission_top8_count": 6,
      "avg_red_last50": 8.667,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 1,
      "blue_omission": 47,
      "blue_last50": 1,
      "popularity_score": 1,
      "reds_ge_27": 1,
      "reds_gt_31": 0
     },
     "red_rank": 1,
     "strategy_alone_top": {
      "reds": [
       2,
       11,
       19,
       25,
       26,
       29
      ],
      "blue": 7,
      "score": 31.1568
     },
     "cross_set_cost": 0.0
    },
    "C": {
     "reds": [
      4,
      10,
      13,
      22,
      26,
      30
     ],
     "blue": 12,
     "score": 46.1288,
     "metrics": {
      "sum": 105,
      "odd": 1,
      "zones": [
       2,
       2,
       2
      ],
      "span": 26,
      "max_run": 1,
      "consecutive_pairs": 0,
      "avg_red_omission": 2,
      "overall_avg_red_omission": 3.909,
      "red_omission_top8_count": 1,
      "avg_red_last50": 13.833,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 6,
      "blue_omission": 8,
      "blue_last50": 6,
      "popularity_score": 1,
      "reds_ge_27": 1,
      "reds_gt_31": 0
     },
     "red_rank": 2,
     "strategy_alone_top": {
      "reds": [
       4,
       10,
       14,
       22,
       26,
       30
      ],
      "blue": 12,
      "score": 46.1393
     },
     "cross_set_cost": 0.0104
    },
    "D": {
     "reds": [
      1,
      3,
      27,
      29,
      31,
      33
     ],
     "blue": 1,
     "score": 6.0128,
     "metrics": {
      "sum": 124,
      "odd": 6,
      "zones": [
       2,
       0,
       4
      ],
      "span": 32,
      "max_run": 1,
      "consecutive_pairs": 0,
      "avg_red_omission": 3.333,
      "overall_avg_red_omission": 3.909,
      "red_omission_top8_count": 1,
      "avg_red_last50": 8.167,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 0,
      "blue_omission": 4,
      "blue_last50": 1,
      "popularity_score": 0,
      "reds_ge_27": 4,
      "reds_gt_31": 1
     },
     "red_rank": 4,
     "strategy_alone_top": {
      "reds": [
       1,
       14,
       27,
       29,
       31,
       33
      ],
      "blue": 1,
      "score": 6.0229
     },
     "cross_set_cost": 0.0102
    }
   },
   "cross_set": {
    "distinct_reds": 20,
    "distinct_blues": 4,
    "pairwise_red_overlap": {
     "A-B": 0,
     "A-C": 1,
     "A-D": 1,
     "B-C": 1,
     "B-D": 1,
     "C-D": 0
    },
    "max_pairwise_red_overlap": 1,
    "total_score": 83.5865,
    "optimality": "proven global optimum of total score over all threshold-passing, cross-set-compliant quadruples (branch-and-bound with valid upper bounds + lexicographic tie-break phase; blue assignment solved exactly, independent of reds by separability)",
    "total_scaled_exact": 142110462,
    "scale": 1700160
   },
   "search": {
    "method": "branch-and-bound optimum + lexicographic phase (proven global optimum)",
    "candidate_counts": {
     "A": 148748,
     "B": 38694,
     "C": 18453,
     "D": 282673
    },
    "optimal_red_total_scaled": 116108640,
    "unconstrained_top_red_total_scaled": 116143680,
    "cross_set_cost_scaled": 35040,
    "phase1": {
     "b_nodes": 2,
     "bc_nodes": 5,
     "a_iterations": 22,
     "d_scan_steps": 283,
     "greedy_total_scaled": 116108640,
     "phase1_example_ranks": [
      0,
      0,
      1,
      3
     ]
    },
    "phase2": {
     "a_checked": 19,
     "b_checked": 9,
     "c_checked": 14,
     "filtered_counts": [
      20,
      2,
      3,
      11
     ]
    },
    "search_nodes": 354
   },
   "eligible_blues": {
    "A": [
     1,
     2,
     3,
     5,
     8,
     10,
     11,
     12,
     13,
     14,
     15
    ],
    "B": [
     4,
     6,
     7,
     9,
     16
    ],
    "C": [
     2,
     3,
     4,
     8,
     11,
     12,
     14
    ],
    "D": [
     1,
     2,
     3,
     4,
     5,
     7,
     11,
     12,
     13,
     14,
     15
    ]
   }
  },
  "definition_checks": {
   "A": {
    "pass": true,
    "metrics": {
     "sum": 103,
     "odd": 3,
     "zones": [
      2,
      2,
      2
     ],
     "span": 23,
     "max_run": 2,
     "consecutive_pairs": 1,
     "avg_red_omission": 2,
     "overall_avg_red_omission": 3.909,
     "red_omission_top8_count": 1,
     "avg_red_last50": 9.333,
     "overall_avg_red_last50": 9.091,
     "red_last50_top10_count": 2,
     "blue_omission": 14,
     "blue_last50": 2,
     "popularity_score": 4,
     "reds_ge_27": 2,
     "reds_gt_31": 0
    }
   },
   "B": {
    "pass": true,
    "metrics": {
     "sum": 112,
     "odd": 4,
     "zones": [
      2,
      1,
      3
     ],
     "span": 27,
     "max_run": 2,
     "consecutive_pairs": 1,
     "avg_red_omission": 9.333,
     "overall_avg_red_omission": 3.909,
     "red_omission_top8_count": 6,
     "avg_red_last50": 8.667,
     "overall_avg_red_last50": 9.091,
     "red_last50_top10_count": 1,
     "blue_omission": 47,
     "blue_last50": 1,
     "popularity_score": 1,
     "reds_ge_27": 1,
     "reds_gt_31": 0
    }
   },
   "C": {
    "pass": true,
    "metrics": {
     "sum": 105,
     "odd": 1,
     "zones": [
      2,
      2,
      2
     ],
     "span": 26,
     "max_run": 1,
     "consecutive_pairs": 0,
     "avg_red_omission": 2,
     "overall_avg_red_omission": 3.909,
     "red_omission_top8_count": 1,
     "avg_red_last50": 13.833,
     "overall_avg_red_last50": 9.091,
     "red_last50_top10_count": 6,
     "blue_omission": 8,
     "blue_last50": 6,
     "popularity_score": 1,
     "reds_ge_27": 1,
     "reds_gt_31": 0
    }
   },
   "D": {
    "pass": true,
    "metrics": {
     "sum": 124,
     "odd": 6,
     "zones": [
      2,
      0,
      4
     ],
     "span": 32,
     "max_run": 1,
     "consecutive_pairs": 0,
     "avg_red_omission": 3.333,
     "overall_avg_red_omission": 3.909,
     "red_omission_top8_count": 1,
     "avg_red_last50": 8.167,
     "overall_avg_red_last50": 9.091,
     "red_last50_top10_count": 0,
     "blue_omission": 4,
     "blue_last50": 1,
     "popularity_score": 0,
     "reds_ge_27": 4,
     "reds_gt_31": 1
    }
   }
  },
  "reproducibility": {
   "method": "deterministic-rerun",
   "identical": true,
   "gen_seconds": [
    3.0,
    0.4
   ],
   "optimality": {
    "total_scaled_exact": 142110462,
    "optimal_red_total_scaled": 116108640,
    "blue_total_scaled": 26001822,
    "match": true,
    "candidate_counts": {
     "A": 148748,
     "B": 38694,
     "C": 18453,
     "D": 282673
    },
    "cross_set_cost_scaled": 35040,
    "search_nodes": 354,
    "detail": "總分等於分支定界證明嘅全球最高（total_scaled_exact = optimal_red_total_scaled + blue_total_scaled），同分字典序由phase2保證，每組strategy_pass通過"
   }
  },
  "repetition_vs_26145": {
   "A": {
    "same_as_26145": false,
    "red_overlap_with_26145_same_strategy": 1
   },
   "B": {
    "same_as_26145": false,
    "red_overlap_with_26145_same_strategy": 3
   },
   "C": {
    "same_as_26145": false,
    "red_overlap_with_26145_same_strategy": 2
   },
   "D": {
    "same_as_26145": false,
    "red_overlap_with_26145_same_strategy": 4
   }
  }
 },
 "latest_review": {
  "issue": "26145",
  "issue_full": "2026145",
  "draw_date": "2026-12-17",
  "reviewed_at": "2026-12-17T22:30:00+08:00",
  "framework_version": "ssq-v1",
  "winning_reds": [
   4,
   9,
   10,
   14,
   22,
   32
  ],
  "winning_blue": 10,
  "sources": [
   {
    "name": "500.com datachart",
    "url": "https://datachart.500.com/ssq/history/newinc/history.php?limit=4000&sort=0",
    "reds": [
     4,
     9,
     10,
     14,
     22,
     32
    ],
    "blue": 10,
    "date": "2026-12-17",
    "prize_fields": "0（21:41–22:15 多次重載仍未更新）"
   },
   {
    "name": "新浪彩票",
    "url": "https://lotto.sina.cn/open/openDetail.d.html?lottId=101&issueno=2026145",
    "issue": "2026145",
    "reds": [
     4,
     9,
     10,
     14,
     22,
     32
    ],
    "blue": 10,
    "date": "2026-12-17",
    "prize_fields": "暫無數據（獎池/銷量 0.00億，未更新）；26145 開獎新聞至 22:15 未刊出"
   },
   {
    "name": "彩经趋势 caijingqushi.com",
    "url": "https://www.caijingqushi.com/kaijiang/ssq/2026145.html",
    "issue": "2026145",
    "reds": [
     4,
     9,
     10,
     14,
     22,
     32
    ],
    "blue": 10,
    "date": "2026-12-17",
    "prize_fields": "中獎注數空白、一二等單注空白；獎池/銷量「-」未更新"
   },
   {
    "name": "中國福利彩票 cwl.gov.cn（官方，優先）",
    "url": "https://www.cwl.gov.cn/",
    "status": "被网宿云安全平台封鎖（首頁同雙色球頁兩入口、等候/重載/更換瀏覽環境後仍封鎖），未能取得官方公告對照；搜尋未找到已索引的2026145官方公告頁，待封鎖解除後覆核"
   },
   {
    "name": "中國福利彩票 cwl.gov.cn（官方，2026-12-18 覆核）",
    "url": "https://www.cwl.gov.cn/ygkj/ssq/kjgg/",
    "status": "2026-12-18 09:17–09:45 HKT 覆核仍被网宿云安全平台封鎖：首頁、/ygkj/ssq/kjgg/、/ygkj/wqkjgg/、/ygkj/ssq/ydjzjmx/ 多入口，等候最長600秒、重載、更換瀏覽環境（一次成功更換後仍封鎖，其後因暫無新瀏覽器可用被拒）均返回同一封鎖頁「网宿云安全平台检测到您当前的访问行为存在异常，请稍后重试...」，頁面無任何控件，未能取得2026145官方公告",
    "checked_at": "2026-12-18T09:45:00+08:00"
   },
   {
    "name": "新浪開獎新聞（2026-12-18 覆核補充）",
    "url": "https://sports.sina.com.cn/l/2026-12-17/doc-inkenfcw6879522.shtml",
    "issue": "2026145",
    "reds": [
     4,
     9,
     10,
     14,
     22,
     32
    ],
    "blue": 10,
    "date": "2026-12-17",
    "prize_fields": "12億大派奖第18期：一等獎90注單注111萬餘元（觸發封頂，歷史最低）；二等獎467注單注4.7萬餘元，其中357注二等獎特別獎加獎5.6萬餘元（派獎後10.3萬餘元）；六等獎翻番獎625萬餘注每注加獎5元；銷量4.02億餘元；獎池餘額12.83億餘元；二等特別獎派完，26146起僅六等翻番獎（餘額119,386,680元）。第三方報道，待官方確認"
   },
   {
    "name": "彩经趋势 caijingqushi.com（2026-12-18 覆核更新）",
    "url": "https://www.caijingqushi.com/kaijiang/ssq/2026145.html",
    "issue": "2026145",
    "reds": [
     4,
     9,
     10,
     14,
     22,
     32
    ],
    "blue": 10,
    "date": "2026-12-17",
    "prize_fields": "2026-12-18 09:18 HKT 頁面：一等獎90注×1,111,111元；二等獎467注×47,911元；三等獎3,387注×3,000元；銷量4.03億；獎池12.83億。與新浪新聞注數一致；其四等500元/五等30元與基本獎級（200/10元）不符，唔採用，待官方確認"
   }
  ],
  "sources_agree": true,
  "official_first_second_prize": "未核實（官方）：2026-12-18 上午覆核，cwl.gov.cn 仍被网宿云安全平台封鎖（首頁、/ygkj/ssq/kjgg/、/ygkj/wqkjgg/、/ygkj/ssq/ydjzjmx/ 多入口，等候最長600秒、重載、更換瀏覽環境均返回同一封鎖頁「网宿云安全平台检测到您当前的访问行为存在异常，请稍后重试...」），未能取得 2026145 官方公告逐項核對。第三方來源現已公布並互相一致（待官方確認，唔作官方數字）：開獎號碼紅球04,09,10,14,22,32、藍球10，與 ledger 一致；新浪開獎新聞（12億大派奖第18期）報一等獎90注單注111萬餘元、二等獎467注單注4.7萬餘元（其中357注二等獎特別獎加獎5.6萬餘元，派獎後10.3萬餘元）、六等獎翻番獎625萬餘注、銷量4.02億餘元、獎池餘額12.83億餘元；彩經趨勢列一等90注×1,111,111元、二等467注×47,911元、銷量4.03億、獎池12.83億（其四/五等固定獎金額與基本獎級不符，唔採用）。本期四組最高3紅0藍，按基本獎級及新浪所述派獎結構（二等特別獎、六等翻番）均未達獎級，計分同累計不變；官方公告待封鎖解除後再核，26146 推介不變。",
  "results": {
   "A": {
    "reds": [
     2,
     5,
     17,
     20,
     26,
     33
    ],
    "blue": 15,
    "matched_reds": [],
    "red_hits": 0,
    "blue_hit": false,
    "prize": null,
    "fixed_prize_cny": 0,
    "floating_prize_cny": null
   },
   "B": {
    "reds": [
     4,
     11,
     14,
     25,
     29,
     32
    ],
    "blue": 7,
    "matched_reds": [
     4,
     14,
     32
    ],
    "red_hits": 3,
    "blue_hit": false,
    "prize": null,
    "fixed_prize_cny": 0,
    "floating_prize_cny": null
   },
   "C": {
    "reds": [
     5,
     13,
     14,
     16,
     21,
     30
    ],
    "blue": 12,
    "matched_reds": [
     14
    ],
    "red_hits": 1,
    "blue_hit": false,
    "prize": null,
    "fixed_prize_cny": 0,
    "floating_prize_cny": null
   },
   "D": {
    "reds": [
     1,
     12,
     24,
     27,
     29,
     33
    ],
    "blue": 4,
    "matched_reds": [],
    "red_hits": 0,
    "blue_hit": false,
    "prize": null,
    "fixed_prize_cny": 0,
    "floating_prize_cny": null
   }
  },
  "cumulative": {
   "issues_reviewed": 3,
   "tickets": 12,
   "total_red_hits": 13,
   "blue_hits": 0,
   "any_prize_tickets": 0
  },
  "theory_expectation": {
   "total_red_hits_12_tickets": 13.0909,
   "blue_hits_12_tickets": 0.75,
   "any_prize_12_tickets": 0.8052,
   "total_red_hits_4_tickets": 4.3636,
   "blue_hits_4_tickets": 0.25,
   "any_prize_4_tickets": 0.2684
  },
  "reproducibility": {
   "seed_key": "26145",
   "based_on_latest_issue": "2026144",
   "match": true,
   "cross_set": {
    "distinct_reds": 20,
    "distinct_blues": 4,
    "pairwise_red_overlap": {
     "A-B": 0,
     "A-C": 1,
     "A-D": 1,
     "B-C": 1,
     "B-D": 1,
     "C-D": 0
    },
    "max_pairwise_red_overlap": 1,
    "total_score": 72.2241
   }
  },
  "definition_checks": {
   "A": {
    "pass": true,
    "metrics": {
     "sum": 103,
     "odd": 3,
     "zones": [
      2,
      2,
      2
     ],
     "span": 31,
     "max_run": 1,
     "consecutive_pairs": 0,
     "avg_red_omission": 3.833,
     "overall_avg_red_omission": 3.848,
     "red_omission_top8_count": 1,
     "avg_red_last50": 9.167,
     "overall_avg_red_last50": 9.091,
     "red_last50_top10_count": 3,
     "blue_omission": 13,
     "blue_last50": 2,
     "popularity_score": 0,
     "reds_ge_27": 1,
     "reds_gt_31": 1
    }
   },
   "B": {
    "pass": true,
    "metrics": {
     "sum": 115,
     "odd": 3,
     "zones": [
      2,
      1,
      3
     ],
     "span": 28,
     "max_run": 1,
     "consecutive_pairs": 0,
     "avg_red_omission": 7.667,
     "overall_avg_red_omission": 3.848,
     "red_omission_top8_count": 5,
     "avg_red_last50": 9.667,
     "overall_avg_red_last50": 9.091,
     "red_last50_top10_count": 2,
     "blue_omission": 46,
     "blue_last50": 1,
     "popularity_score": 0,
     "reds_ge_27": 2,
     "reds_gt_31": 1
    }
   },
   "C": {
    "pass": true,
    "metrics": {
     "sum": 99,
     "odd": 3,
     "zones": [
      1,
      4,
      1
     ],
     "span": 25,
     "max_run": 2,
     "consecutive_pairs": 1,
     "avg_red_omission": 2.333,
     "overall_avg_red_omission": 3.848,
     "red_omission_top8_count": 1,
     "avg_red_last50": 11.667,
     "overall_avg_red_last50": 9.091,
     "red_last50_top10_count": 5,
     "blue_omission": 7,
     "blue_last50": 6,
     "popularity_score": 2,
     "reds_ge_27": 1,
     "reds_gt_31": 0
    }
   },
   "D": {
    "pass": true,
    "metrics": {
     "sum": 126,
     "odd": 4,
     "zones": [
      1,
      1,
      4
     ],
     "span": 32,
     "max_run": 1,
     "consecutive_pairs": 0,
     "avg_red_omission": 3.667,
     "overall_avg_red_omission": 3.848,
     "red_omission_top8_count": 1,
     "avg_red_last50": 8.333,
     "overall_avg_red_last50": 9.091,
     "red_last50_top10_count": 0,
     "blue_omission": 25,
     "blue_last50": 5,
     "popularity_score": 0,
     "reds_ge_27": 3,
     "reds_gt_31": 1
    }
   }
  },
  "structural_inspection": {
   "definition_compliance": {
    "A": "通過：奇數3（=3）、和值103（85–120，距最近邊界17）、三區2/2/2、跨度31（≥18，+13）、連號對0（≤1）、藍球15遺漏13（≤18.5，餘量5.5）",
    "B": "通過：平均遺漏7.667（門檻6.158，+1.509）、遺漏Top8有5個（≥2）、三區2/1/3、無三連、藍球07遺漏46（≥第75百分位20）",
    "C": "通過（貼線）：平均近50 11.667（門檻11.364，+0.303）、近50 Top10有5個（≥2）、三區1/4/1、無三連、藍球12近50有6次（≥4）",
    "D": "通過：熱門度0（≤2，餘量2）、連號對0、≥27紅球3個、>31紅球1個、藍球04非熱門且非上期藍球08",
    "cross_set": "通過（貼下限）：distinct紅球20（下限20）、distinct藍球4、最大兩兩重疊1（≤1）",
    "reproducibility": "v1 期數：seed 26145 重跑 make_sets 重現已發出號碼（match=true），無實現錯誤"
   },
   "cumulative_vs_theory": {
    "per_strategy": {
     "A": {
      "tickets": 3,
      "red_hits": 1,
      "theory_red_hits": 3.2727,
      "se_total_red": 1.5031,
      "z_red": -1.512,
      "blue_hits": 0,
      "theory_blue": 0.1875,
      "se_blue": 0.4193,
      "z_blue": -0.447,
      "any_prize": 0,
      "theory_any_prize": 0.2013,
      "se_any_prize": 0.4334,
      "z_any_prize": -0.465
     },
     "B": {
      "tickets": 3,
      "red_hits": 4,
      "theory_red_hits": 3.2727,
      "se_total_red": 1.5031,
      "z_red": 0.484,
      "blue_hits": 0,
      "theory_blue": 0.1875,
      "se_blue": 0.4193,
      "z_blue": -0.447,
      "any_prize": 0,
      "theory_any_prize": 0.2013,
      "se_any_prize": 0.4334,
      "z_any_prize": -0.465
     },
     "C": {
      "tickets": 3,
      "red_hits": 4,
      "theory_red_hits": 3.2727,
      "se_total_red": 1.5031,
      "z_red": 0.484,
      "blue_hits": 0,
      "theory_blue": 0.1875,
      "se_blue": 0.4193,
      "z_blue": -0.447,
      "any_prize": 0,
      "theory_any_prize": 0.2013,
      "se_any_prize": 0.4334,
      "z_any_prize": -0.465
     },
     "D": {
      "tickets": 3,
      "red_hits": 4,
      "theory_red_hits": 3.2727,
      "se_total_red": 1.5031,
      "z_red": 0.484,
      "blue_hits": 0,
      "theory_blue": 0.1875,
      "se_blue": 0.4193,
      "z_blue": -0.447,
      "any_prize": 0,
      "theory_any_prize": 0.2013,
      "se_any_prize": 0.4334,
      "z_any_prize": -0.465
     }
    },
    "total": {
     "tickets": 12,
     "red_hits": 13,
     "theory_red_hits": 13.0908,
     "se_red_total": 3.0061,
     "z_red": -0.03,
     "blue_hits": 0,
     "theory_blue": 0.75,
     "se_blue": 0.8385,
     "z_blue": -0.894,
     "any_prize": 0,
     "theory_any_prize": 0.8052,
     "se_any_prize": 0.8667,
     "z_any_prize": -0.929
    },
    "by_version": {
     "ssq-v1": {
      "issues_reviewed": 3,
      "tickets": 12,
      "red_hits": 13,
      "theory_red_hits": 13.0909,
      "z_red": -0.03,
      "blue_hits": 0,
      "theory_blue": 0.75,
      "z_blue": -0.894,
      "any_prize": 0,
      "theory_any_prize": 0.8052,
      "z_any_prize": -0.929
     },
     "ssq-v2": {
      "issues_reviewed": 0,
      "tickets": 0,
      "red_hits": 0,
      "theory_red_hits": 0,
      "blue_hits": 0,
      "any_prize": 0,
      "note": "26146 起計"
     }
    },
    "method_note": "紅球標準誤以單注超幾何標準差0.8678按獨立近似合成（逐組n=3、合計n=12）；四組同場開獎且兩兩重疊≤1，注間相關性令實際標準誤略有偏差，樣本只有3期，z只作噪音範圍參考，單期唔觸發改方向",
    "interpretation": "逐組紅球z介乎−1.512至+0.484，全部喺噪音範圍；合計紅球13對理論13.091（z−0.030）；藍球0對0.75（z−0.894）、任意獎級0對0.805（z−0.929）均喺1個標準誤內。無持續偏離證據。本期B組3紅0藍未達五等（需3紅+藍或4紅），四組無獎級。"
   },
   "variant_backtests": {
    "window_200_v2": {
     "from_issue": "2025097",
     "to_issue": "2026145",
     "draws": 200,
     "method": "expanding window; ssq-v2 scored generation (phase-1 proven optimum example; lex phase skipped for backtest speed); variants share one prepare per target",
     "results": {
      "v2": {
       "n_draws": 200,
       "failures": 0,
       "per_strategy": {
        "A": {
         "avg_red_hits": [
          1.12,
          0.0654
         ],
         "blue_hit_rate": [
          0.05,
          0.0154
         ],
         "any_prize_rate": [
          0.055,
          0.0161
         ]
        },
        "B": {
         "avg_red_hits": [
          1.06,
          0.0586
         ],
         "blue_hit_rate": [
          0.065,
          0.0174
         ],
         "any_prize_rate": [
          0.07,
          0.018
         ]
        },
        "C": {
         "avg_red_hits": [
          1.185,
          0.0592
         ],
         "blue_hit_rate": [
          0.06,
          0.0168
         ],
         "any_prize_rate": [
          0.065,
          0.0174
         ]
        },
        "D": {
         "avg_red_hits": [
          1.075,
          0.0632
         ],
         "blue_hit_rate": [
          0.065,
          0.0174
         ],
         "any_prize_rate": [
          0.08,
          0.0192
         ]
        }
       },
       "avg_total_red_hits_per_draw": [
        4.44,
        0.109
       ],
       "blue_hits_total": 48,
       "any_prize_total": 54,
       "avg_distinct_reds": 20.315,
       "share_distinct_eq_20": 0.74
      },
      "V22": {
       "n_draws": 200,
       "failures": 0,
       "per_strategy": {
        "A": {
         "avg_red_hits": [
          1.02,
          0.0616
         ],
         "blue_hit_rate": [
          0.05,
          0.0154
         ],
         "any_prize_rate": [
          0.05,
          0.0154
         ]
        },
        "B": {
         "avg_red_hits": [
          1.055,
          0.0588
         ],
         "blue_hit_rate": [
          0.065,
          0.0174
         ],
         "any_prize_rate": [
          0.07,
          0.018
         ]
        },
        "C": {
         "avg_red_hits": [
          1.185,
          0.0588
         ],
         "blue_hit_rate": [
          0.06,
          0.0168
         ],
         "any_prize_rate": [
          0.065,
          0.0174
         ]
        },
        "D": {
         "avg_red_hits": [
          1.065,
          0.0604
         ],
         "blue_hit_rate": [
          0.065,
          0.0174
         ],
         "any_prize_rate": [
          0.075,
          0.0186
         ]
        }
       },
       "avg_total_red_hits_per_draw": [
        4.325,
        0.0872
       ],
       "blue_hits_total": 48,
       "any_prize_total": 52,
       "avg_distinct_reds": 22,
       "share_distinct_eq_20": 0.0,
       "paired_vs_v2": {
        "n_pairs": 200,
        "per_strategy": {
         "A": {
          "red_hits_diff_mean_se": [
           -0.1,
           0.0745
          ],
          "any_prize_diff_mean_se": [
           -0.005,
           0.005
          ]
         },
         "B": {
          "red_hits_diff_mean_se": [
           -0.005,
           0.0087
          ],
          "any_prize_diff_mean_se": [
           0,
           0.0
          ]
         },
         "C": {
          "red_hits_diff_mean_se": [
           0,
           0.01
          ],
          "any_prize_diff_mean_se": [
           0,
           0.0
          ]
         },
         "D": {
          "red_hits_diff_mean_se": [
           -0.01,
           0.0283
          ],
          "any_prize_diff_mean_se": [
           -0.005,
           0.005
          ]
         }
        },
        "total_red_hits_diff_mean_se": [
         -0.115,
         0.0782
        ],
        "total_red_hits_diff_z": -1.471
       }
      },
      "VC30": {
       "n_draws": 200,
       "failures": 0,
       "per_strategy": {
        "A": {
         "avg_red_hits": [
          1.12,
          0.0654
         ],
         "blue_hit_rate": [
          0.05,
          0.0154
         ],
         "any_prize_rate": [
          0.055,
          0.0161
         ]
        },
        "B": {
         "avg_red_hits": [
          1.06,
          0.0586
         ],
         "blue_hit_rate": [
          0.065,
          0.0174
         ],
         "any_prize_rate": [
          0.07,
          0.018
         ]
        },
        "C": {
         "avg_red_hits": [
          1.185,
          0.0592
         ],
         "blue_hit_rate": [
          0.06,
          0.0168
         ],
         "any_prize_rate": [
          0.065,
          0.0174
         ]
        },
        "D": {
         "avg_red_hits": [
          1.075,
          0.0632
         ],
         "blue_hit_rate": [
          0.065,
          0.0174
         ],
         "any_prize_rate": [
          0.08,
          0.0192
         ]
        }
       },
       "avg_total_red_hits_per_draw": [
        4.44,
        0.109
       ],
       "blue_hits_total": 48,
       "any_prize_total": 54,
       "avg_distinct_reds": 20.315,
       "share_distinct_eq_20": 0.74,
       "paired_vs_v2": {
        "n_pairs": 200,
        "per_strategy": {
         "A": {
          "red_hits_diff_mean_se": [
           0,
           0.0
          ],
          "any_prize_diff_mean_se": [
           0,
           0.0
          ]
         },
         "B": {
          "red_hits_diff_mean_se": [
           0,
           0.0
          ],
          "any_prize_diff_mean_se": [
           0,
           0.0
          ]
         },
         "C": {
          "red_hits_diff_mean_se": [
           0,
           0.0
          ],
          "any_prize_diff_mean_se": [
           0,
           0.0
          ]
         },
         "D": {
          "red_hits_diff_mean_se": [
           0,
           0.0
          ],
          "any_prize_diff_mean_se": [
           0,
           0.0
          ]
         }
        },
        "total_red_hits_diff_mean_se": [
         0,
         0.0
        ],
        "total_red_hits_diff_z": null
       }
      },
      "VB18": {
       "n_draws": 200,
       "failures": 0,
       "per_strategy": {
        "A": {
         "avg_red_hits": [
          1.12,
          0.0654
         ],
         "blue_hit_rate": [
          0.05,
          0.0154
         ],
         "any_prize_rate": [
          0.055,
          0.0161
         ]
        },
        "B": {
         "avg_red_hits": [
          1.06,
          0.0586
         ],
         "blue_hit_rate": [
          0.065,
          0.0174
         ],
         "any_prize_rate": [
          0.07,
          0.018
         ]
        },
        "C": {
         "avg_red_hits": [
          1.185,
          0.0592
         ],
         "blue_hit_rate": [
          0.06,
          0.0168
         ],
         "any_prize_rate": [
          0.065,
          0.0174
         ]
        },
        "D": {
         "avg_red_hits": [
          1.075,
          0.0632
         ],
         "blue_hit_rate": [
          0.065,
          0.0174
         ],
         "any_prize_rate": [
          0.08,
          0.0192
         ]
        }
       },
       "avg_total_red_hits_per_draw": [
        4.44,
        0.109
       ],
       "blue_hits_total": 48,
       "any_prize_total": 54,
       "avg_distinct_reds": 20.315,
       "share_distinct_eq_20": 0.74,
       "paired_vs_v2": {
        "n_pairs": 200,
        "per_strategy": {
         "A": {
          "red_hits_diff_mean_se": [
           0,
           0.0
          ],
          "any_prize_diff_mean_se": [
           0,
           0.0
          ]
         },
         "B": {
          "red_hits_diff_mean_se": [
           0,
           0.0
          ],
          "any_prize_diff_mean_se": [
           0,
           0.0
          ]
         },
         "C": {
          "red_hits_diff_mean_se": [
           0,
           0.0
          ],
          "any_prize_diff_mean_se": [
           0,
           0.0
          ]
         },
         "D": {
          "red_hits_diff_mean_se": [
           0,
           0.0
          ],
          "any_prize_diff_mean_se": [
           0,
           0.0
          ]
         }
        },
        "total_red_hits_diff_mean_se": [
         0,
         0.0
        ],
        "total_red_hits_diff_z": null
       }
      },
      "VD1": {
       "n_draws": 200,
       "failures": 0,
       "per_strategy": {
        "A": {
         "avg_red_hits": [
          1.12,
          0.0654
         ],
         "blue_hit_rate": [
          0.05,
          0.0154
         ],
         "any_prize_rate": [
          0.055,
          0.0161
         ]
        },
        "B": {
         "avg_red_hits": [
          1.06,
          0.0586
         ],
         "blue_hit_rate": [
          0.065,
          0.0174
         ],
         "any_prize_rate": [
          0.07,
          0.018
         ]
        },
        "C": {
         "avg_red_hits": [
          1.185,
          0.0592
         ],
         "blue_hit_rate": [
          0.06,
          0.0168
         ],
         "any_prize_rate": [
          0.065,
          0.0174
         ]
        },
        "D": {
         "avg_red_hits": [
          1.075,
          0.0632
         ],
         "blue_hit_rate": [
          0.065,
          0.0174
         ],
         "any_prize_rate": [
          0.08,
          0.0192
         ]
        }
       },
       "avg_total_red_hits_per_draw": [
        4.44,
        0.109
       ],
       "blue_hits_total": 48,
       "any_prize_total": 54,
       "avg_distinct_reds": 20.315,
       "share_distinct_eq_20": 0.74,
       "paired_vs_v2": {
        "n_pairs": 200,
        "per_strategy": {
         "A": {
          "red_hits_diff_mean_se": [
           0,
           0.0
          ],
          "any_prize_diff_mean_se": [
           0,
           0.0
          ]
         },
         "B": {
          "red_hits_diff_mean_se": [
           0,
           0.0
          ],
          "any_prize_diff_mean_se": [
           0,
           0.0
          ]
         },
         "C": {
          "red_hits_diff_mean_se": [
           0,
           0.0
          ],
          "any_prize_diff_mean_se": [
           0,
           0.0
          ]
         },
         "D": {
          "red_hits_diff_mean_se": [
           0,
           0.0
          ],
          "any_prize_diff_mean_se": [
           0,
           0.0
          ]
         }
        },
        "total_red_hits_diff_mean_se": [
         0,
         0.0
        ],
        "total_red_hits_diff_z": null
       }
      },
      "VBLUE": {
       "n_draws": 200,
       "failures": 0,
       "per_strategy": {
        "A": {
         "avg_red_hits": [
          1.12,
          0.0654
         ],
         "blue_hit_rate": [
          0.05,
          0.0154
         ],
         "any_prize_rate": [
          0.055,
          0.0161
         ]
        },
        "B": {
         "avg_red_hits": [
          1.06,
          0.0586
         ],
         "blue_hit_rate": [
          0.065,
          0.0174
         ],
         "any_prize_rate": [
          0.07,
          0.018
         ]
        },
        "C": {
         "avg_red_hits": [
          1.185,
          0.0592
         ],
         "blue_hit_rate": [
          0.06,
          0.0168
         ],
         "any_prize_rate": [
          0.065,
          0.0174
         ]
        },
        "D": {
         "avg_red_hits": [
          1.075,
          0.0632
         ],
         "blue_hit_rate": [
          0.065,
          0.0174
         ],
         "any_prize_rate": [
          0.08,
          0.0192
         ]
        }
       },
       "avg_total_red_hits_per_draw": [
        4.44,
        0.109
       ],
       "blue_hits_total": 48,
       "any_prize_total": 54,
       "avg_distinct_reds": 20.315,
       "share_distinct_eq_20": 0.74,
       "paired_vs_v2": {
        "n_pairs": 200,
        "per_strategy": {
         "A": {
          "red_hits_diff_mean_se": [
           0,
           0.0
          ],
          "any_prize_diff_mean_se": [
           0,
           0.0
          ]
         },
         "B": {
          "red_hits_diff_mean_se": [
           0,
           0.0
          ],
          "any_prize_diff_mean_se": [
           0,
           0.0
          ]
         },
         "C": {
          "red_hits_diff_mean_se": [
           0,
           0.0
          ],
          "any_prize_diff_mean_se": [
           0,
           0.0
          ]
         },
         "D": {
          "red_hits_diff_mean_se": [
           0,
           0.0
          ],
          "any_prize_diff_mean_se": [
           0,
           0.0
          ]
         }
        },
        "total_red_hits_diff_mean_se": [
         0,
         0.0
        ],
        "total_red_hits_diff_z": null
       }
      },
      "VDISP": {
       "n_draws": 200,
       "failures": 0,
       "per_strategy": {
        "A": {
         "avg_red_hits": [
          1.105,
          0.0593
         ],
         "blue_hit_rate": [
          0.05,
          0.0154
         ],
         "any_prize_rate": [
          0.055,
          0.0161
         ]
        },
        "B": {
         "avg_red_hits": [
          1.055,
          0.0575
         ],
         "blue_hit_rate": [
          0.065,
          0.0174
         ],
         "any_prize_rate": [
          0.07,
          0.018
         ]
        },
        "C": {
         "avg_red_hits": [
          1.18,
          0.0582
         ],
         "blue_hit_rate": [
          0.06,
          0.0168
         ],
         "any_prize_rate": [
          0.065,
          0.0174
         ]
        },
        "D": {
         "avg_red_hits": [
          1.08,
          0.0626
         ],
         "blue_hit_rate": [
          0.065,
          0.0174
         ],
         "any_prize_rate": [
          0.075,
          0.0186
         ]
        }
       },
       "avg_total_red_hits_per_draw": [
        4.42,
        0.104
       ],
       "blue_hits_total": 48,
       "any_prize_total": 53,
       "avg_distinct_reds": 20.35,
       "share_distinct_eq_20": 0.71,
       "paired_vs_v2": {
        "n_pairs": 200,
        "per_strategy": {
         "A": {
          "red_hits_diff_mean_se": [
           -0.015,
           0.0455
          ],
          "any_prize_diff_mean_se": [
           0,
           0.0
          ]
         },
         "B": {
          "red_hits_diff_mean_se": [
           -0.005,
           0.0194
          ],
          "any_prize_diff_mean_se": [
           0,
           0.0
          ]
         },
         "C": {
          "red_hits_diff_mean_se": [
           -0.005,
           0.0229
          ],
          "any_prize_diff_mean_se": [
           0,
           0.0
          ]
         },
         "D": {
          "red_hits_diff_mean_se": [
           0.005,
           0.0287
          ],
          "any_prize_diff_mean_se": [
           -0.005,
           0.005
          ]
         }
        },
        "total_red_hits_diff_mean_se": [
         -0.02,
         0.06
        ],
        "total_red_hits_diff_z": -0.333
       }
      }
     },
     "v2_repetition": {
      "pairs": 199,
      "same_set_as_prev": {
       "A": 0.4121,
       "B": 0.2513,
       "C": 0.4171,
       "D": 0.5829
      }
     },
     "interpretation": "v2 現行：每期四注紅球 4.44（SE 0.109，理論 4.3636）、藍球合計 48（理論 50.0）、任意獎級合計 54（理論 53.7）、distinct 平均 20.315（=20 佔 0.74）；V22：配對紅球總差 -0.115（SE 0.0782，z -1.471）、藍球合計 48、任意獎級合計 52、distinct 平均 22；VC30：配對紅球總差 +0（SE 0.0，z None）、藍球合計 48、任意獎級合計 54、distinct 平均 20.315；VB18：配對紅球總差 +0（SE 0.0，z None）、藍球合計 48、任意獎級合計 54、distinct 平均 20.315；VD1：配對紅球總差 +0（SE 0.0，z None）、藍球合計 48、任意獎級合計 54、distinct 平均 20.315；VBLUE：配對紅球總差 +0（SE 0.0，z None）、藍球合計 48、任意獎級合計 54、distinct 平均 20.315；VDISP：配對紅球總差 -0.02（SE 0.06，z -0.333）、藍球合計 48、任意獎級合計 53、distinct 平均 20.35。六個變體配對總紅球差異 |z| 最大 1.471，未有變體顯示超出噪音嘅實質可重複改善；distinct≥22 覆蓋較分散屬構造性結果，命中/獎級差異喺噪音範圍。唔包裝成優化。"
    },
    "v2_approval_basis_300": "300期配對（2024147–2026144）：v1 4.402 對 v2 4.318（理論4.364，配對差z−0.80）；本期26145屬v1覆盤，v2累計由26146起計，唔將v1期數混入v2表現。"
   },
   "data_integrity": {
    "draws": 3542,
    "latest_issue": "2026145",
    "red_chi_square_df32": 46.91,
    "blue_chi_square_df15": 8.19,
    "sources": "三個獨立來源（500 datachart、新浪彩票、彩经趋势）期號/日期/號碼一致；官方cwl.gov.cn被网宿云安全封鎖，公告待覆核；一二等獎注數/金額、銷量、獎池三源一致地未公布（非互相矛盾），本期無獎級，計分不受影響",
    "rules_change": "2026年雙色球派獎活動進行中（26144為第17期，26145二等獎特別獎2000萬、六等獎翻番獎餘額150,649,950元見新浪26144報道）；基礎獎級結構（三至六等固定獎）未變，派獎屬臨時推廣，唔令現行設定不適用",
    "chi_note": "chi-square只作隨機一致性檢查，唔作號碼取向依據"
   },
   "alternative_directions": [
    "distinct≥22：200期v2配對回測覆蓋較分散但命中/獎級差異喺噪音範圍；26146 distinct=20貼下限屬v2已知性格（總分最大化代價），記錄觀察，深檢視（20期）再評估，唔即時建議更改",
    "C門檻收緊（1.30）：v1三期C均貼線+0.303，v2生成C餘量明顯擴大（26146 C平均近50 13.833，+2.469），貼線問題喺v2下已緩解；VC30配對差異喺噪音範圍，唔事後改門檻",
    "B遺漏門檻收緊（1.8）：VB18配對差異喺噪音範圍，無實質改善證據",
    "D熱門度收緊（≤1）/分獎校準：VD1配對差異喺噪音範圍；手上無逐獎級派彩/中獎注數完整序列可校準熱門度權重，唔聲稱有明確分獎改善",
    "藍球規則（C藍球近50≥5）同跨期分散（VDISP）：配對差異喺噪音範圍；v2相鄰期重複屬預期性格，唔當異常",
    "預算/組數：維持四組紀律；任何方向只影響結構紀律、覆蓋同分獎風險，唔提高中獎概率"
   ],
   "evidence_bar_assessment": {
    "definition_compliance_failure": false,
    "sustained_deviation_beyond_noise_with_backtest_support": false,
    "substantive_repeatable_backtest_improvement": false,
    "d_popularity_calibration_gain": false,
    "data_rules_change_making_settings_inapplicable": false
   }
  },
  "structural_conclusion": "無需改方向：四組同跨組檢查全部通過v1定義（C貼線+0.303、distinct紅球20貼下限，屬觀察項；seed重現驗證通過）；累計3期12注紅球13對理論13.091（z−0.030），逐組|z|≤1.512，喺噪音範圍；200期v2變體配對回測（distinct≥22、C 1.30、B 1.8、D≤1、藍球、跨期分散）均未顯示超出噪音嘅改善；數據完整性正常，派獎屬臨時推廣唔令舊設定不適用。26146起按已批准ssq-v2生成。",
  "direction_change": "none",
  "official_recheck_2026_12_18": {
   "checked_at": "2026-12-18T09:45:00+08:00",
   "official_status": "blocked_waf",
   "official_block_text": "网宿云安全平台检测到您当前的访问行为存在异常，请稍后重试...",
   "official_entries_tried": [
    "https://www.cwl.gov.cn/",
    "https://www.cwl.gov.cn/ygkj/ssq/kjgg/",
    "https://www.cwl.gov.cn/ygkj/wqkjgg/",
    "https://www.cwl.gov.cn/ygkj/ssq/ydjzjmx/"
   ],
   "winning_numbers_match_third_party": true,
   "third_party_prize_figures_consistent": true,
   "scoring_changed": false,
   "cumulative_changed": false,
   "generation_26146_changed": false,
   "next_step": "待 cwl.gov.cn 封鎖解除後再核官方公告（一二等獎注數/金額、銷量、獎池確切數字）；在此之前官方數字維持未核實，唔以第三方數字代替"
  }
 },
 "reviews": [
  {
   "issue": "26143",
   "issue_full": "2026143",
   "draw_date": "2026-12-13",
   "reviewed_at": "2026-12-13T21:51:00+08:00",
   "winning_reds": [
    7,
    15,
    17,
    21,
    27,
    30
   ],
   "winning_blue": 14,
   "sources": [
    {
     "name": "500.com datachart",
     "url": "https://datachart.500.com/ssq/history/newinc/history.php?limit=4000&sort=0",
     "reds": [
      7,
      15,
      17,
      21,
      27,
      30
     ],
     "blue": 14,
     "date": "2026-12-13",
     "prize_fields": "0（未更新）"
    },
    {
     "name": "新浪彩票",
     "url": "https://sports.sina.com.cn/lotto/ssq/index.shtml",
     "issue": "2026143",
     "reds": [
      7,
      15,
      17,
      21,
      27,
      30
     ],
     "blue": 14,
     "date": "2026-12-13",
     "prize_fields": "奖金核算中／暂无数据"
    },
    {
     "name": "500彩票网",
     "url": "https://m.500.com/info/kaijiang/ssq/",
     "issue": "26143",
     "reds": [
      7,
      15,
      17,
      21,
      27,
      30
     ],
     "blue": 14,
     "date": "2026-12-13",
     "prize_fields": "奖金信息稍后更新"
    },
    {
     "name": "中國福利彩票 cwl.gov.cn（官方，優先）",
     "url": "https://www.cwl.gov.cn/",
     "status": "被网宿云安全平台阻擋（IP封鎖），未能取得官方公告對照；搜尋未找到已索引的2026143官方公告頁"
    }
   ],
   "sources_agree": true,
   "official_first_second_prize": "未核實：官方站被阻擋，兩個獨立來源均顯示獎金核算中／稍后更新；本期四組無一、二等獎，不影響計分",
   "results": {
    "A": {
     "reds": [
      1,
      8,
      19,
      20,
      24,
      29
     ],
     "blue": 15,
     "matched_reds": [],
     "red_hits": 0,
     "blue_hit": false,
     "prize": null,
     "fixed_prize_cny": 0,
     "floating_prize_cny": null
    },
    "B": {
     "reds": [
      6,
      11,
      13,
      25,
      26,
      31
     ],
     "blue": 16,
     "matched_reds": [],
     "red_hits": 0,
     "blue_hit": false,
     "prize": null,
     "fixed_prize_cny": 0,
     "floating_prize_cny": null
    },
    "C": {
     "reds": [
      4,
      10,
      15,
      22,
      26,
      30
     ],
     "blue": 3,
     "matched_reds": [
      15,
      30
     ],
     "red_hits": 2,
     "blue_hit": false,
     "prize": null,
     "fixed_prize_cny": 0,
     "floating_prize_cny": null
    },
    "D": {
     "reds": [
      2,
      14,
      23,
      27,
      30,
      33
     ],
     "blue": 7,
     "matched_reds": [
      27,
      30
     ],
     "red_hits": 2,
     "blue_hit": false,
     "prize": null,
     "fixed_prize_cny": 0,
     "floating_prize_cny": null
    }
   },
   "cumulative": {
    "issues_reviewed": 1,
    "tickets": 4,
    "total_red_hits": 4,
    "blue_hits": 0,
    "any_prize_tickets": 0
   },
   "theory_expectation": {
    "total_red_hits_4_tickets": 4.3636,
    "blue_hits_4_tickets": 0.25,
    "any_prize_4_tickets": 0.268
   },
   "reproducibility": {
    "seed_key": "26143",
    "based_on_latest_issue": "2026142",
    "match": true,
    "cross_set": {
     "distinct_reds": 22,
     "distinct_blues": 4,
     "pairwise_red_overlap": {
      "A-B": 0,
      "A-C": 0,
      "A-D": 0,
      "B-C": 1,
      "B-D": 0,
      "C-D": 1
     },
     "max_pairwise_red_overlap": 1,
     "total_score": 69.8716
    }
   },
   "definition_checks": {
    "A": {
     "pass": true,
     "metrics": {
      "sum": 101,
      "odd": 3,
      "zones": [
       2,
       2,
       2
      ],
      "span": 28,
      "max_run": 2,
      "consecutive_pairs": 1,
      "avg_red_omission": 2.833,
      "overall_avg_red_omission": 3.636,
      "red_omission_top8_count": 0,
      "avg_red_last50": 8.333,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 2,
      "blue_omission": 11,
      "blue_last50": 2,
      "popularity_score": 3,
      "reds_ge_27": 1,
      "reds_gt_31": 0
     }
    },
    "B": {
     "pass": true,
     "metrics": {
      "sum": 112,
      "odd": 4,
      "zones": [
       2,
       1,
       3
      ],
      "span": 25,
      "max_run": 2,
      "consecutive_pairs": 1,
      "avg_red_omission": 8.167,
      "overall_avg_red_omission": 3.636,
      "red_omission_top8_count": 5,
      "avg_red_last50": 10,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 2,
      "blue_omission": 34,
      "blue_last50": 2,
      "popularity_score": 3,
      "reds_ge_27": 1,
      "reds_gt_31": 0
     }
    },
    "C": {
     "pass": true,
     "metrics": {
      "sum": 107,
      "odd": 1,
      "zones": [
       2,
       2,
       2
      ],
      "span": 26,
      "max_run": 1,
      "consecutive_pairs": 0,
      "avg_red_omission": 3.667,
      "overall_avg_red_omission": 3.636,
      "red_omission_top8_count": 3,
      "avg_red_last50": 12.5,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 5,
      "blue_omission": 3,
      "blue_last50": 4,
      "popularity_score": 1,
      "reds_ge_27": 1,
      "reds_gt_31": 0
     }
    },
    "D": {
     "pass": true,
     "metrics": {
      "sum": 129,
      "odd": 3,
      "zones": [
       1,
       1,
       4
      ],
      "span": 31,
      "max_run": 1,
      "consecutive_pairs": 0,
      "avg_red_omission": 3.5,
      "overall_avg_red_omission": 3.636,
      "red_omission_top8_count": 1,
      "avg_red_last50": 9.333,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 2,
      "blue_omission": 44,
      "blue_last50": 1,
      "popularity_score": 0,
      "reds_ge_27": 3,
      "reds_gt_31": 1
     }
    }
   },
   "structural_conclusion": "四組全部通過v1門檻，跨組約束通過（distinct紅球22、distinct藍球4、最大兩兩重疊1）；生成器無違反定義。單期結果不觸發改方向：無需改方向。單期樣本（4注）不足以判斷任何優勢或劣勢。",
   "direction_change": "none"
  },
  {
   "issue": "26144",
   "issue_full": "2026144",
   "draw_date": "2026-12-15",
   "reviewed_at": "2026-12-15T23:10:56+08:00",
   "winning_reds": [
    10,
    13,
    27,
    30,
    31,
    32
   ],
   "winning_blue": 8,
   "sources": [
    {
     "name": "500.com datachart",
     "url": "https://datachart.500.com/ssq/history/newinc/history.php?limit=4000&sort=0",
     "reds": [
      10,
      13,
      27,
      30,
      31,
      32
     ],
     "blue": 8,
     "date": "2026-12-15",
     "prize_fields": "0（21:40 HKT 擷取時未更新）"
    },
    {
     "name": "新浪彩票",
     "url": "https://lottery.sina.com.cn/kaijiang/detail.shtml?game=101",
     "issue": "2026144",
     "reds": [
      10,
      13,
      27,
      30,
      31,
      32
     ],
     "blue": 8,
     "date": "2026-12-15",
     "sales_cny": 392317168,
     "pool_cny": 1316200893,
     "prizes": {
      "一等奖": [
       3,
       10000000
      ],
      "二等奖": [
       60,
       452034
      ],
      "二等奖特别奖": [
       29,
       689655
      ],
      "三等奖": [
       881,
       3000
      ],
      "四等奖": [
       54364,
       200
      ],
      "五等奖": [
       1137827,
       10
      ],
      "六等奖": [
       11770609,
       5
      ],
      "六等奖翻番奖": [
       6852664,
       5
      ]
     }
    },
    {
     "name": "牛彩网 cz89.com",
     "url": "https://www.cz89.com/kaijiang/ssq",
     "issue": "2026144",
     "reds": [
      10,
      13,
      27,
      30,
      31,
      32
     ],
     "blue": 8,
     "date": "2026-12-15",
     "prizes": {
      "一等奖": [
       3,
       10000000
      ],
      "二等奖": [
       60,
       452034
      ],
      "三等奖": [
       881,
       3000
      ],
      "四等奖": [
       54364,
       200
      ],
      "五等奖": [
       1137827,
       10
      ],
      "六等奖": [
       11770609,
       5
      ]
     }
    },
    {
     "name": "彩经趋势 caijingqushi.com",
     "url": "https://www.caijingqushi.com/kaijiang/ssq/2026144.html",
     "issue": "2026144",
     "reds": [
      10,
      13,
      27,
      30,
      31,
      32
     ],
     "blue": 8,
     "date": "2026-12-15",
     "prizes": {
      "一等奖": [
       3,
       10000000
      ],
      "二等奖": [
       60,
       452034
      ],
      "三等奖": [
       881,
       3000
      ],
      "四等奖": [
       54364,
       500
      ],
      "五等奖": [
       1137827,
       30
      ],
      "六等奖": [
       11770609,
       5
      ],
      "福运奖": [
       null,
       5
      ]
     },
     "note": "四等/五等單注金額呈現為500/30（派獎合計呈現），注數同其餘來源一致"
    },
    {
     "name": "中國福利彩票 cwl.gov.cn（官方，優先）",
     "url": "https://www.cwl.gov.cn/c/2026/12/15/676363.shtml",
     "status": "被网宿云安全平台阻擋（多次重載、更換瀏覽環境後仍封鎖），未能取得官方公告對照；公告頁存在，待封鎖解除後覆核"
    }
   ],
   "sources_agree": true,
   "official_first_second_prize": {
    "status": "official_verified",
    "verified_at": "2026-12-16T09:21:52+08:00",
    "source": "中國福利彩票官方公告 https://www.cwl.gov.cn/html5/c/2026/12/15/676363.shtml",
    "reds": [
     10,
     13,
     27,
     30,
     31,
     32
    ],
    "blue": 8,
    "first_prize": {
     "count": 3,
     "amount_cny": 10000000
    },
    "second_prize": {
     "count": 60,
     "amount_cny": 452034
    },
    "second_prize_special": {
     "count": 29,
     "amount_cny": 689655
    },
    "note": "覆盤當晚官方站被 CDN 安全封鎖，2026-12-16 上午覆核成功，官方數字與三個來源一致，計分無需更改"
   },
   "results": {
    "A": {
     "reds": [
      2,
      8,
      19,
      22,
      23,
      27
     ],
     "blue": 15,
     "matched_reds": [
      27
     ],
     "red_hits": 1,
     "blue_hit": false,
     "prize": null,
     "fixed_prize_cny": 0,
     "floating_prize_cny": null
    },
    "B": {
     "reds": [
      4,
      6,
      9,
      13,
      17,
      25
     ],
     "blue": 7,
     "matched_reds": [
      13
     ],
     "red_hits": 1,
     "blue_hit": false,
     "prize": null,
     "fixed_prize_cny": 0,
     "floating_prize_cny": null
    },
    "C": {
     "reds": [
      5,
      7,
      14,
      16,
      22,
      30
     ],
     "blue": 12,
     "matched_reds": [
      30
     ],
     "red_hits": 1,
     "blue_hit": false,
     "prize": null,
     "fixed_prize_cny": 0,
     "floating_prize_cny": null
    },
    "D": {
     "reds": [
      14,
      17,
      27,
      29,
      31,
      33
     ],
     "blue": 13,
     "matched_reds": [
      27,
      31
     ],
     "red_hits": 2,
     "blue_hit": false,
     "prize": null,
     "fixed_prize_cny": 0,
     "floating_prize_cny": null
    }
   },
   "cumulative": {
    "issues_reviewed": 2,
    "tickets": 8,
    "total_red_hits": 9,
    "blue_hits": 0,
    "any_prize_tickets": 0
   },
   "theory_expectation": {
    "total_red_hits_8_tickets": 8.7273,
    "blue_hits_8_tickets": 0.5,
    "any_prize_8_tickets": 0.5368,
    "total_red_hits_4_tickets": 4.3636,
    "blue_hits_4_tickets": 0.25,
    "any_prize_4_tickets": 0.2684
   },
   "reproducibility": {
    "seed_key": "26144",
    "based_on_latest_issue": "2026143",
    "match": true,
    "cross_set": {
     "distinct_reds": 20,
     "distinct_blues": 4,
     "pairwise_red_overlap": {
      "A-B": 0,
      "A-C": 1,
      "A-D": 1,
      "B-C": 0,
      "B-D": 1,
      "C-D": 1
     },
     "max_pairwise_red_overlap": 1,
     "total_score": 69.9544
    }
   },
   "definition_checks": {
    "A": {
     "pass": true,
     "metrics": {
      "sum": 101,
      "odd": 3,
      "zones": [
       2,
       2,
       2
      ],
      "span": 25,
      "max_run": 2,
      "consecutive_pairs": 1,
      "avg_red_omission": 3,
      "overall_avg_red_omission": 3.848,
      "red_omission_top8_count": 0,
      "avg_red_last50": 8,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 1,
      "blue_omission": 12,
      "blue_last50": 2,
      "popularity_score": 3,
      "reds_ge_27": 1,
      "reds_gt_31": 0
     }
    },
    "B": {
     "pass": true,
     "metrics": {
      "sum": 74,
      "odd": 4,
      "zones": [
       3,
       2,
       1
      ],
      "span": 21,
      "max_run": 1,
      "consecutive_pairs": 0,
      "avg_red_omission": 7.167,
      "overall_avg_red_omission": 3.848,
      "red_omission_top8_count": 4,
      "avg_red_last50": 10.167,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 3,
      "blue_omission": 45,
      "blue_last50": 1,
      "popularity_score": 3,
      "reds_ge_27": 0,
      "reds_gt_31": 0
     }
    },
    "C": {
     "pass": true,
     "metrics": {
      "sum": 94,
      "odd": 2,
      "zones": [
       2,
       3,
       1
      ],
      "span": 25,
      "max_run": 1,
      "consecutive_pairs": 0,
      "avg_red_omission": 1.833,
      "overall_avg_red_omission": 3.848,
      "red_omission_top8_count": 0,
      "avg_red_last50": 11.667,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 5,
      "blue_omission": 6,
      "blue_last50": 6,
      "popularity_score": 1,
      "reds_ge_27": 1,
      "reds_gt_31": 0
     }
    },
    "D": {
     "pass": true,
     "metrics": {
      "sum": 151,
      "odd": 5,
      "zones": [
       0,
       2,
       4
      ],
      "span": 19,
      "max_run": 1,
      "consecutive_pairs": 0,
      "avg_red_omission": 4.167,
      "overall_avg_red_omission": 3.848,
      "red_omission_top8_count": 2,
      "avg_red_last50": 8.833,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 1,
      "blue_omission": 10,
      "blue_last50": 1,
      "popularity_score": 0,
      "reds_ge_27": 4,
      "reds_gt_31": 1
     }
    }
   },
   "structural_inspection": {
    "definition_compliance": {
     "A": "通過：奇數3（=3）、和值101（85–120，距最近邊界16）、三區2/2/2、跨度25（≥18，+7）、連號對1（≤1）、藍球15遺漏12（≤17.625，餘量5.625）",
     "B": "通過：平均遺漏7.167（門檻6.158，+1.010）、遺漏Top8有4個（≥2）、三區3/2/1、無三連、藍球07遺漏45（≥第75百分位19）",
     "C": "通過（貼線）：平均近50 11.667（門檻11.364，+0.303）、近50 Top10有5個（≥2）、三區2/3/1、無三連、藍球12近50有6次（≥4）",
     "D": "通過：熱門度0（≤2，餘量2）、連號對0、≥27紅球4個、>31紅球1個、藍球13非熱門且非上期藍球14",
     "cross_set": "通過（貼下限）：distinct紅球20（下限20）、distinct藍球4、最大兩兩重疊1（≤1）"
    },
    "cumulative_vs_theory": {
     "per_strategy": {
      "A": {
       "tickets": 2,
       "red_hits": 1,
       "theory_red_hits": 2.1818,
       "se_total_red": 1.2273,
       "z_red": -0.963,
       "blue_hits": 0,
       "theory_blue": 0.125,
       "any_prize": 0,
       "theory_any_prize": 0.1342
      },
      "B": {
       "tickets": 2,
       "red_hits": 1,
       "theory_red_hits": 2.1818,
       "se_total_red": 1.2273,
       "z_red": -0.963,
       "blue_hits": 0,
       "theory_blue": 0.125,
       "any_prize": 0,
       "theory_any_prize": 0.1342
      },
      "C": {
       "tickets": 2,
       "red_hits": 3,
       "theory_red_hits": 2.1818,
       "se_total_red": 1.2273,
       "z_red": 0.667,
       "blue_hits": 0,
       "theory_blue": 0.125,
       "any_prize": 0,
       "theory_any_prize": 0.1342
      },
      "D": {
       "tickets": 2,
       "red_hits": 4,
       "theory_red_hits": 2.1818,
       "se_total_red": 1.2273,
       "z_red": 1.481,
       "blue_hits": 0,
       "theory_blue": 0.125,
       "any_prize": 0,
       "theory_any_prize": 0.1342
      }
     },
     "total": {
      "tickets": 8,
      "red_hits": 9,
      "theory_red_hits": 8.7273,
      "se_red_total": 2.4545,
      "z_red": 0.111,
      "blue_hits": 0,
      "theory_blue": 0.5,
      "se_blue": 0.6847,
      "z_blue": -0.73,
      "any_prize": 0,
      "theory_any_prize": 0.5368,
      "se_any_prize": 0.7076,
      "z_any_prize": -0.759
     },
     "method_note": "紅球標準誤以單注超幾何標準差0.8678按獨立近似合成（逐組n=2、合計n=8）；四組同場開獎且兩兩重疊≤1，注間相關性令實際標準誤略有偏差，樣本只有2期，z只作噪音範圍參考，單期/雙期唔觸發改方向",
     "interpretation": "逐組紅球z介乎−0.963至+1.481，全部喺噪音範圍；合計紅球9對理論8.727（z+0.111）；藍球0對0.5、任意獎級0對0.537均喺1個標準誤內。無持續偏離證據。"
    },
    "variant_backtests": {
     "window_200": {
      "from_issue": "2025096",
      "to_issue": "2026144",
      "draws": 200,
      "method": "expanding window，配對seed；v1對V22（distinct≥22）同VC30（C門檻1.25→1.30）",
      "v1_all": {
       "n": 800,
       "avg_red_hits": [
        1.0575,
        0.0304
       ],
       "blue_hit_rate": [
        0.06,
        0.0084
       ],
       "any_prize_rate": [
        0.065,
        0.0087
       ]
      },
      "V22_all": {
       "n": 800,
       "avg_red_hits": [
        1.085,
        0.0305
       ],
       "blue_hit_rate": [
        0.0563,
        0.0081
       ],
       "any_prize_rate": [
        0.0612,
        0.0085
       ]
      },
      "VC30_all": {
       "n": 800,
       "avg_red_hits": [
        1.06,
        0.0306
       ],
       "blue_hit_rate": [
        0.06,
        0.0084
       ],
       "any_prize_rate": [
        0.065,
        0.0087
       ]
      },
      "avg_distinct_reds": {
       "v1": 20.51,
       "V22": 22.04,
       "VC30": 20.52
      },
      "paired_diff_vs_v1": {
       "V22": {
        "A": {
         "n_pairs": 200,
         "red_hits_diff_mean_se": [
          0.11,
          0.0603
         ],
         "any_prize_diff_mean_se": [
          -0.005,
          0.018
         ]
        },
        "B": {
         "n_pairs": 200,
         "red_hits_diff_mean_se": [
          0.04,
          0.038
         ],
         "any_prize_diff_mean_se": [
          0.005,
          0.005
         ]
        },
        "C": {
         "n_pairs": 200,
         "red_hits_diff_mean_se": [
          -0.03,
          0.0387
         ],
         "any_prize_diff_mean_se": [
          -0.01,
          0.01
         ]
        },
        "D": {
         "n_pairs": 200,
         "red_hits_diff_mean_se": [
          -0.01,
          0.0616
         ],
         "any_prize_diff_mean_se": [
          -0.005,
          0.0194
         ]
        }
       },
       "VC30": {
        "A": {
         "n_pairs": 200,
         "red_hits_diff_mean_se": [
          0,
          0.0
         ],
         "any_prize_diff_mean_se": [
          0,
          0.0
         ]
        },
        "B": {
         "n_pairs": 200,
         "red_hits_diff_mean_se": [
          0,
          0.0
         ],
         "any_prize_diff_mean_se": [
          0,
          0.0
         ]
        },
        "C": {
         "n_pairs": 200,
         "red_hits_diff_mean_se": [
          0.015,
          0.0111
         ],
         "any_prize_diff_mean_se": [
          0,
          0.0
         ]
        },
        "D": {
         "n_pairs": 200,
         "red_hits_diff_mean_se": [
          -0.005,
          0.005
         ],
         "any_prize_diff_mean_se": [
          0,
          0.0
         ]
        }
       }
      },
      "generation_failures": {
       "v1": 0,
       "V22": 0,
       "VC30": 0
      },
      "interpretation": "V22平均distinct由20.51升至22.04（覆蓋較分散屬構造性結果），但配對任意獎級差異約0、紅球差異逐組不一致（A+0.110±0.060、B+0.040±0.038、C−0.030±0.039、D−0.010±0.062），未超出噪音；VC30對C紅球差異+0.015±0.011、任意獎級差異0。兩變體均無實質可重複改善，唔包裝成優化。"
     },
     "v1_300_refresh": {
      "window": {
       "from_issue": "2024147",
       "to_issue": "2026144",
       "draws": 300
      },
      "strategies": {
       "A": {
        "avg_red_hits": [
         1.05,
         0.051
        ],
        "blue_hit_rate": [
         0.0533,
         0.013
        ],
        "any_prize_rate": [
         0.06,
         0.0137
        ]
       },
       "B": {
        "avg_red_hits": [
         1.0133,
         0.0508
        ],
        "blue_hit_rate": [
         0.0533,
         0.013
        ],
        "any_prize_rate": [
         0.0567,
         0.0133
        ]
       },
       "C": {
        "avg_red_hits": [
         1.1133,
         0.0521
        ],
        "blue_hit_rate": [
         0.0767,
         0.0154
        ],
        "any_prize_rate": [
         0.0867,
         0.0162
        ]
       },
       "D": {
        "avg_red_hits": [
         1.1033,
         0.051
        ],
        "blue_hit_rate": [
         0.06,
         0.0137
        ],
        "any_prize_rate": [
         0.0667,
         0.0144
        ]
       }
      },
      "random_any_prize_rate": [
       0.0715,
       0.0033
      ],
      "interpretation": "300期刷新（2024147–2026144）：A1.050、B1.013、C1.113、D1.103對理論1.0909，全部喺約1.5個標準誤內，同v1基準結論一致：無可靠優勢。"
     }
    },
    "data_integrity": {
     "draws": 3541,
     "latest_issue": "2026144",
     "red_chi_square_df32": 46.48,
     "blue_chi_square_df15": 8.33,
     "sources": "四個來源（500 datachart、新浪、牛彩网、彩经趋势）期號/日期/號碼/注數一致；官方cwl.gov.cn被网宿云安全封鎖，公告頁待覆核；四等/五等單注金額呈現差異屬派獎合計呈現方式，唔影響本期計分",
     "rules_change": "2026年雙色球派獎活動進行中（二等奖特别奖、六等奖翻番奖、福运奖見新浪/彩经趋势欄位）；基礎獎級結構（三至六等固定獎）未變，派獎屬臨時推廣，唔令v1設定不適用；本期四組最高2紅0藍，任何獎級均未中，計分不受派獎呈現差異影響",
     "chi_note": "chi-square只作隨機一致性檢查，唔作號碼取向依據"
    },
    "alternative_directions": [
     "distinct≥22：覆蓋較分散，但200期配對回測未顯示命中/獎級改善超出噪音；26145再次distinct=20，列觀察，深檢視（20期）或累積更多回測證據先再評估，唔即時建議更改",
     "C門檻收緊（1.30）：回測差異約0；C貼線（26144、26145均+0.303）屬門檻附近嘅正常量度分布，唔事後改門檻",
     "D分獎校準：手上無逐獎級派彩/中獎注數完整序列可校準熱門度權重，唔聲稱有明確分獎改善",
     "預算/組數：維持四組紀律；任何方向只影響結構紀律、覆蓋同分獎風險，唔提高中獎概率"
    ],
    "evidence_bar_assessment": {
     "definition_compliance_failure": false,
     "sustained_deviation_beyond_noise_with_backtest_support": false,
     "substantive_repeatable_backtest_improvement": false,
     "d_popularity_calibration_gain": false,
     "data_rules_change_making_settings_inapplicable": false
    }
   },
   "structural_conclusion": "無需改方向：四組同跨組檢查全部通過v1定義（C貼線+0.303、distinct紅球20貼下限，屬觀察項）；累計2期8注紅球9對理論8.727（z+0.111），逐組|z|≤1.481，喺噪音範圍；200期變體配對回測同300期刷新均未顯示超出噪音嘅改善；數據完整性正常，派獎屬臨時推廣唔令舊設定不適用。26145維持ssq-v1生成。",
   "direction_change": "none"
  },
  {
   "issue": "26145",
   "issue_full": "2026145",
   "draw_date": "2026-12-17",
   "reviewed_at": "2026-12-17T22:30:00+08:00",
   "framework_version": "ssq-v1",
   "winning_reds": [
    4,
    9,
    10,
    14,
    22,
    32
   ],
   "winning_blue": 10,
   "sources": [
    {
     "name": "500.com datachart",
     "url": "https://datachart.500.com/ssq/history/newinc/history.php?limit=4000&sort=0",
     "reds": [
      4,
      9,
      10,
      14,
      22,
      32
     ],
     "blue": 10,
     "date": "2026-12-17",
     "prize_fields": "0（21:41–22:15 多次重載仍未更新）"
    },
    {
     "name": "新浪彩票",
     "url": "https://lotto.sina.cn/open/openDetail.d.html?lottId=101&issueno=2026145",
     "issue": "2026145",
     "reds": [
      4,
      9,
      10,
      14,
      22,
      32
     ],
     "blue": 10,
     "date": "2026-12-17",
     "prize_fields": "暫無數據（獎池/銷量 0.00億，未更新）；26145 開獎新聞至 22:15 未刊出"
    },
    {
     "name": "彩经趋势 caijingqushi.com",
     "url": "https://www.caijingqushi.com/kaijiang/ssq/2026145.html",
     "issue": "2026145",
     "reds": [
      4,
      9,
      10,
      14,
      22,
      32
     ],
     "blue": 10,
     "date": "2026-12-17",
     "prize_fields": "中獎注數空白、一二等單注空白；獎池/銷量「-」未更新"
    },
    {
     "name": "中國福利彩票 cwl.gov.cn（官方，優先）",
     "url": "https://www.cwl.gov.cn/",
     "status": "被网宿云安全平台封鎖（首頁同雙色球頁兩入口、等候/重載/更換瀏覽環境後仍封鎖），未能取得官方公告對照；搜尋未找到已索引的2026145官方公告頁，待封鎖解除後覆核"
    },
    {
     "name": "中國福利彩票 cwl.gov.cn（官方，2026-12-18 覆核）",
     "url": "https://www.cwl.gov.cn/ygkj/ssq/kjgg/",
     "status": "2026-12-18 09:17–09:45 HKT 覆核仍被网宿云安全平台封鎖：首頁、/ygkj/ssq/kjgg/、/ygkj/wqkjgg/、/ygkj/ssq/ydjzjmx/ 多入口，等候最長600秒、重載、更換瀏覽環境（一次成功更換後仍封鎖，其後因暫無新瀏覽器可用被拒）均返回同一封鎖頁「网宿云安全平台检测到您当前的访问行为存在异常，请稍后重试...」，頁面無任何控件，未能取得2026145官方公告",
     "checked_at": "2026-12-18T09:45:00+08:00"
    },
    {
     "name": "新浪開獎新聞（2026-12-18 覆核補充）",
     "url": "https://sports.sina.com.cn/l/2026-12-17/doc-inkenfcw6879522.shtml",
     "issue": "2026145",
     "reds": [
      4,
      9,
      10,
      14,
      22,
      32
     ],
     "blue": 10,
     "date": "2026-12-17",
     "prize_fields": "12億大派奖第18期：一等獎90注單注111萬餘元（觸發封頂，歷史最低）；二等獎467注單注4.7萬餘元，其中357注二等獎特別獎加獎5.6萬餘元（派獎後10.3萬餘元）；六等獎翻番獎625萬餘注每注加獎5元；銷量4.02億餘元；獎池餘額12.83億餘元；二等特別獎派完，26146起僅六等翻番獎（餘額119,386,680元）。第三方報道，待官方確認"
    },
    {
     "name": "彩经趋势 caijingqushi.com（2026-12-18 覆核更新）",
     "url": "https://www.caijingqushi.com/kaijiang/ssq/2026145.html",
     "issue": "2026145",
     "reds": [
      4,
      9,
      10,
      14,
      22,
      32
     ],
     "blue": 10,
     "date": "2026-12-17",
     "prize_fields": "2026-12-18 09:18 HKT 頁面：一等獎90注×1,111,111元；二等獎467注×47,911元；三等獎3,387注×3,000元；銷量4.03億；獎池12.83億。與新浪新聞注數一致；其四等500元/五等30元與基本獎級（200/10元）不符，唔採用，待官方確認"
    }
   ],
   "sources_agree": true,
   "official_first_second_prize": "未核實（官方）：2026-12-18 上午覆核，cwl.gov.cn 仍被网宿云安全平台封鎖（首頁、/ygkj/ssq/kjgg/、/ygkj/wqkjgg/、/ygkj/ssq/ydjzjmx/ 多入口，等候最長600秒、重載、更換瀏覽環境均返回同一封鎖頁「网宿云安全平台检测到您当前的访问行为存在异常，请稍后重试...」），未能取得 2026145 官方公告逐項核對。第三方來源現已公布並互相一致（待官方確認，唔作官方數字）：開獎號碼紅球04,09,10,14,22,32、藍球10，與 ledger 一致；新浪開獎新聞（12億大派奖第18期）報一等獎90注單注111萬餘元、二等獎467注單注4.7萬餘元（其中357注二等獎特別獎加獎5.6萬餘元，派獎後10.3萬餘元）、六等獎翻番獎625萬餘注、銷量4.02億餘元、獎池餘額12.83億餘元；彩經趨勢列一等90注×1,111,111元、二等467注×47,911元、銷量4.03億、獎池12.83億（其四/五等固定獎金額與基本獎級不符，唔採用）。本期四組最高3紅0藍，按基本獎級及新浪所述派獎結構（二等特別獎、六等翻番）均未達獎級，計分同累計不變；官方公告待封鎖解除後再核，26146 推介不變。",
   "results": {
    "A": {
     "reds": [
      2,
      5,
      17,
      20,
      26,
      33
     ],
     "blue": 15,
     "matched_reds": [],
     "red_hits": 0,
     "blue_hit": false,
     "prize": null,
     "fixed_prize_cny": 0,
     "floating_prize_cny": null
    },
    "B": {
     "reds": [
      4,
      11,
      14,
      25,
      29,
      32
     ],
     "blue": 7,
     "matched_reds": [
      4,
      14,
      32
     ],
     "red_hits": 3,
     "blue_hit": false,
     "prize": null,
     "fixed_prize_cny": 0,
     "floating_prize_cny": null
    },
    "C": {
     "reds": [
      5,
      13,
      14,
      16,
      21,
      30
     ],
     "blue": 12,
     "matched_reds": [
      14
     ],
     "red_hits": 1,
     "blue_hit": false,
     "prize": null,
     "fixed_prize_cny": 0,
     "floating_prize_cny": null
    },
    "D": {
     "reds": [
      1,
      12,
      24,
      27,
      29,
      33
     ],
     "blue": 4,
     "matched_reds": [],
     "red_hits": 0,
     "blue_hit": false,
     "prize": null,
     "fixed_prize_cny": 0,
     "floating_prize_cny": null
    }
   },
   "cumulative": {
    "issues_reviewed": 3,
    "tickets": 12,
    "total_red_hits": 13,
    "blue_hits": 0,
    "any_prize_tickets": 0
   },
   "theory_expectation": {
    "total_red_hits_12_tickets": 13.0909,
    "blue_hits_12_tickets": 0.75,
    "any_prize_12_tickets": 0.8052,
    "total_red_hits_4_tickets": 4.3636,
    "blue_hits_4_tickets": 0.25,
    "any_prize_4_tickets": 0.2684
   },
   "reproducibility": {
    "seed_key": "26145",
    "based_on_latest_issue": "2026144",
    "match": true,
    "cross_set": {
     "distinct_reds": 20,
     "distinct_blues": 4,
     "pairwise_red_overlap": {
      "A-B": 0,
      "A-C": 1,
      "A-D": 1,
      "B-C": 1,
      "B-D": 1,
      "C-D": 0
     },
     "max_pairwise_red_overlap": 1,
     "total_score": 72.2241
    }
   },
   "definition_checks": {
    "A": {
     "pass": true,
     "metrics": {
      "sum": 103,
      "odd": 3,
      "zones": [
       2,
       2,
       2
      ],
      "span": 31,
      "max_run": 1,
      "consecutive_pairs": 0,
      "avg_red_omission": 3.833,
      "overall_avg_red_omission": 3.848,
      "red_omission_top8_count": 1,
      "avg_red_last50": 9.167,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 3,
      "blue_omission": 13,
      "blue_last50": 2,
      "popularity_score": 0,
      "reds_ge_27": 1,
      "reds_gt_31": 1
     }
    },
    "B": {
     "pass": true,
     "metrics": {
      "sum": 115,
      "odd": 3,
      "zones": [
       2,
       1,
       3
      ],
      "span": 28,
      "max_run": 1,
      "consecutive_pairs": 0,
      "avg_red_omission": 7.667,
      "overall_avg_red_omission": 3.848,
      "red_omission_top8_count": 5,
      "avg_red_last50": 9.667,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 2,
      "blue_omission": 46,
      "blue_last50": 1,
      "popularity_score": 0,
      "reds_ge_27": 2,
      "reds_gt_31": 1
     }
    },
    "C": {
     "pass": true,
     "metrics": {
      "sum": 99,
      "odd": 3,
      "zones": [
       1,
       4,
       1
      ],
      "span": 25,
      "max_run": 2,
      "consecutive_pairs": 1,
      "avg_red_omission": 2.333,
      "overall_avg_red_omission": 3.848,
      "red_omission_top8_count": 1,
      "avg_red_last50": 11.667,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 5,
      "blue_omission": 7,
      "blue_last50": 6,
      "popularity_score": 2,
      "reds_ge_27": 1,
      "reds_gt_31": 0
     }
    },
    "D": {
     "pass": true,
     "metrics": {
      "sum": 126,
      "odd": 4,
      "zones": [
       1,
       1,
       4
      ],
      "span": 32,
      "max_run": 1,
      "consecutive_pairs": 0,
      "avg_red_omission": 3.667,
      "overall_avg_red_omission": 3.848,
      "red_omission_top8_count": 1,
      "avg_red_last50": 8.333,
      "overall_avg_red_last50": 9.091,
      "red_last50_top10_count": 0,
      "blue_omission": 25,
      "blue_last50": 5,
      "popularity_score": 0,
      "reds_ge_27": 3,
      "reds_gt_31": 1
     }
    }
   },
   "structural_inspection": {
    "definition_compliance": {
     "A": "通過：奇數3（=3）、和值103（85–120，距最近邊界17）、三區2/2/2、跨度31（≥18，+13）、連號對0（≤1）、藍球15遺漏13（≤18.5，餘量5.5）",
     "B": "通過：平均遺漏7.667（門檻6.158，+1.509）、遺漏Top8有5個（≥2）、三區2/1/3、無三連、藍球07遺漏46（≥第75百分位20）",
     "C": "通過（貼線）：平均近50 11.667（門檻11.364，+0.303）、近50 Top10有5個（≥2）、三區1/4/1、無三連、藍球12近50有6次（≥4）",
     "D": "通過：熱門度0（≤2，餘量2）、連號對0、≥27紅球3個、>31紅球1個、藍球04非熱門且非上期藍球08",
     "cross_set": "通過（貼下限）：distinct紅球20（下限20）、distinct藍球4、最大兩兩重疊1（≤1）",
     "reproducibility": "v1 期數：seed 26145 重跑 make_sets 重現已發出號碼（match=true），無實現錯誤"
    },
    "cumulative_vs_theory": {
     "per_strategy": {
      "A": {
       "tickets": 3,
       "red_hits": 1,
       "theory_red_hits": 3.2727,
       "se_total_red": 1.5031,
       "z_red": -1.512,
       "blue_hits": 0,
       "theory_blue": 0.1875,
       "se_blue": 0.4193,
       "z_blue": -0.447,
       "any_prize": 0,
       "theory_any_prize": 0.2013,
       "se_any_prize": 0.4334,
       "z_any_prize": -0.465
      },
      "B": {
       "tickets": 3,
       "red_hits": 4,
       "theory_red_hits": 3.2727,
       "se_total_red": 1.5031,
       "z_red": 0.484,
       "blue_hits": 0,
       "theory_blue": 0.1875,
       "se_blue": 0.4193,
       "z_blue": -0.447,
       "any_prize": 0,
       "theory_any_prize": 0.2013,
       "se_any_prize": 0.4334,
       "z_any_prize": -0.465
      },
      "C": {
       "tickets": 3,
       "red_hits": 4,
       "theory_red_hits": 3.2727,
       "se_total_red": 1.5031,
       "z_red": 0.484,
       "blue_hits": 0,
       "theory_blue": 0.1875,
       "se_blue": 0.4193,
       "z_blue": -0.447,
       "any_prize": 0,
       "theory_any_prize": 0.2013,
       "se_any_prize": 0.4334,
       "z_any_prize": -0.465
      },
      "D": {
       "tickets": 3,
       "red_hits": 4,
       "theory_red_hits": 3.2727,
       "se_total_red": 1.5031,
       "z_red": 0.484,
       "blue_hits": 0,
       "theory_blue": 0.1875,
       "se_blue": 0.4193,
       "z_blue": -0.447,
       "any_prize": 0,
       "theory_any_prize": 0.2013,
       "se_any_prize": 0.4334,
       "z_any_prize": -0.465
      }
     },
     "total": {
      "tickets": 12,
      "red_hits": 13,
      "theory_red_hits": 13.0908,
      "se_red_total": 3.0061,
      "z_red": -0.03,
      "blue_hits": 0,
      "theory_blue": 0.75,
      "se_blue": 0.8385,
      "z_blue": -0.894,
      "any_prize": 0,
      "theory_any_prize": 0.8052,
      "se_any_prize": 0.8667,
      "z_any_prize": -0.929
     },
     "by_version": {
      "ssq-v1": {
       "issues_reviewed": 3,
       "tickets": 12,
       "red_hits": 13,
       "theory_red_hits": 13.0909,
       "z_red": -0.03,
       "blue_hits": 0,
       "theory_blue": 0.75,
       "z_blue": -0.894,
       "any_prize": 0,
       "theory_any_prize": 0.8052,
       "z_any_prize": -0.929
      },
      "ssq-v2": {
       "issues_reviewed": 0,
       "tickets": 0,
       "red_hits": 0,
       "theory_red_hits": 0,
       "blue_hits": 0,
       "any_prize": 0,
       "note": "26146 起計"
      }
     },
     "method_note": "紅球標準誤以單注超幾何標準差0.8678按獨立近似合成（逐組n=3、合計n=12）；四組同場開獎且兩兩重疊≤1，注間相關性令實際標準誤略有偏差，樣本只有3期，z只作噪音範圍參考，單期唔觸發改方向",
     "interpretation": "逐組紅球z介乎−1.512至+0.484，全部喺噪音範圍；合計紅球13對理論13.091（z−0.030）；藍球0對0.75（z−0.894）、任意獎級0對0.805（z−0.929）均喺1個標準誤內。無持續偏離證據。本期B組3紅0藍未達五等（需3紅+藍或4紅），四組無獎級。"
    },
    "variant_backtests": {
     "window_200_v2": {
      "from_issue": "2025097",
      "to_issue": "2026145",
      "draws": 200,
      "method": "expanding window; ssq-v2 scored generation (phase-1 proven optimum example; lex phase skipped for backtest speed); variants share one prepare per target",
      "results": {
       "v2": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.12,
           0.0654
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.055,
           0.0161
          ]
         },
         "B": {
          "avg_red_hits": [
           1.06,
           0.0586
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.07,
           0.018
          ]
         },
         "C": {
          "avg_red_hits": [
           1.185,
           0.0592
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "D": {
          "avg_red_hits": [
           1.075,
           0.0632
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.08,
           0.0192
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.44,
         0.109
        ],
        "blue_hits_total": 48,
        "any_prize_total": 54,
        "avg_distinct_reds": 20.315,
        "share_distinct_eq_20": 0.74
       },
       "V22": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.02,
           0.0616
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.05,
           0.0154
          ]
         },
         "B": {
          "avg_red_hits": [
           1.055,
           0.0588
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.07,
           0.018
          ]
         },
         "C": {
          "avg_red_hits": [
           1.185,
           0.0588
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "D": {
          "avg_red_hits": [
           1.065,
           0.0604
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.075,
           0.0186
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.325,
         0.0872
        ],
        "blue_hits_total": 48,
        "any_prize_total": 52,
        "avg_distinct_reds": 22,
        "share_distinct_eq_20": 0.0,
        "paired_vs_v2": {
         "n_pairs": 200,
         "per_strategy": {
          "A": {
           "red_hits_diff_mean_se": [
            -0.1,
            0.0745
           ],
           "any_prize_diff_mean_se": [
            -0.005,
            0.005
           ]
          },
          "B": {
           "red_hits_diff_mean_se": [
            -0.005,
            0.0087
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "C": {
           "red_hits_diff_mean_se": [
            0,
            0.01
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "D": {
           "red_hits_diff_mean_se": [
            -0.01,
            0.0283
           ],
           "any_prize_diff_mean_se": [
            -0.005,
            0.005
           ]
          }
         },
         "total_red_hits_diff_mean_se": [
          -0.115,
          0.0782
         ],
         "total_red_hits_diff_z": -1.471
        }
       },
       "VC30": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.12,
           0.0654
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.055,
           0.0161
          ]
         },
         "B": {
          "avg_red_hits": [
           1.06,
           0.0586
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.07,
           0.018
          ]
         },
         "C": {
          "avg_red_hits": [
           1.185,
           0.0592
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "D": {
          "avg_red_hits": [
           1.075,
           0.0632
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.08,
           0.0192
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.44,
         0.109
        ],
        "blue_hits_total": 48,
        "any_prize_total": 54,
        "avg_distinct_reds": 20.315,
        "share_distinct_eq_20": 0.74,
        "paired_vs_v2": {
         "n_pairs": 200,
         "per_strategy": {
          "A": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "B": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "C": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "D": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          }
         },
         "total_red_hits_diff_mean_se": [
          0,
          0.0
         ],
         "total_red_hits_diff_z": null
        }
       },
       "VB18": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.12,
           0.0654
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.055,
           0.0161
          ]
         },
         "B": {
          "avg_red_hits": [
           1.06,
           0.0586
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.07,
           0.018
          ]
         },
         "C": {
          "avg_red_hits": [
           1.185,
           0.0592
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "D": {
          "avg_red_hits": [
           1.075,
           0.0632
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.08,
           0.0192
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.44,
         0.109
        ],
        "blue_hits_total": 48,
        "any_prize_total": 54,
        "avg_distinct_reds": 20.315,
        "share_distinct_eq_20": 0.74,
        "paired_vs_v2": {
         "n_pairs": 200,
         "per_strategy": {
          "A": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "B": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "C": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "D": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          }
         },
         "total_red_hits_diff_mean_se": [
          0,
          0.0
         ],
         "total_red_hits_diff_z": null
        }
       },
       "VD1": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.12,
           0.0654
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.055,
           0.0161
          ]
         },
         "B": {
          "avg_red_hits": [
           1.06,
           0.0586
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.07,
           0.018
          ]
         },
         "C": {
          "avg_red_hits": [
           1.185,
           0.0592
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "D": {
          "avg_red_hits": [
           1.075,
           0.0632
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.08,
           0.0192
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.44,
         0.109
        ],
        "blue_hits_total": 48,
        "any_prize_total": 54,
        "avg_distinct_reds": 20.315,
        "share_distinct_eq_20": 0.74,
        "paired_vs_v2": {
         "n_pairs": 200,
         "per_strategy": {
          "A": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "B": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "C": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "D": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          }
         },
         "total_red_hits_diff_mean_se": [
          0,
          0.0
         ],
         "total_red_hits_diff_z": null
        }
       },
       "VBLUE": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.12,
           0.0654
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.055,
           0.0161
          ]
         },
         "B": {
          "avg_red_hits": [
           1.06,
           0.0586
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.07,
           0.018
          ]
         },
         "C": {
          "avg_red_hits": [
           1.185,
           0.0592
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "D": {
          "avg_red_hits": [
           1.075,
           0.0632
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.08,
           0.0192
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.44,
         0.109
        ],
        "blue_hits_total": 48,
        "any_prize_total": 54,
        "avg_distinct_reds": 20.315,
        "share_distinct_eq_20": 0.74,
        "paired_vs_v2": {
         "n_pairs": 200,
         "per_strategy": {
          "A": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "B": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "C": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "D": {
           "red_hits_diff_mean_se": [
            0,
            0.0
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          }
         },
         "total_red_hits_diff_mean_se": [
          0,
          0.0
         ],
         "total_red_hits_diff_z": null
        }
       },
       "VDISP": {
        "n_draws": 200,
        "failures": 0,
        "per_strategy": {
         "A": {
          "avg_red_hits": [
           1.105,
           0.0593
          ],
          "blue_hit_rate": [
           0.05,
           0.0154
          ],
          "any_prize_rate": [
           0.055,
           0.0161
          ]
         },
         "B": {
          "avg_red_hits": [
           1.055,
           0.0575
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.07,
           0.018
          ]
         },
         "C": {
          "avg_red_hits": [
           1.18,
           0.0582
          ],
          "blue_hit_rate": [
           0.06,
           0.0168
          ],
          "any_prize_rate": [
           0.065,
           0.0174
          ]
         },
         "D": {
          "avg_red_hits": [
           1.08,
           0.0626
          ],
          "blue_hit_rate": [
           0.065,
           0.0174
          ],
          "any_prize_rate": [
           0.075,
           0.0186
          ]
         }
        },
        "avg_total_red_hits_per_draw": [
         4.42,
         0.104
        ],
        "blue_hits_total": 48,
        "any_prize_total": 53,
        "avg_distinct_reds": 20.35,
        "share_distinct_eq_20": 0.71,
        "paired_vs_v2": {
         "n_pairs": 200,
         "per_strategy": {
          "A": {
           "red_hits_diff_mean_se": [
            -0.015,
            0.0455
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "B": {
           "red_hits_diff_mean_se": [
            -0.005,
            0.0194
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "C": {
           "red_hits_diff_mean_se": [
            -0.005,
            0.0229
           ],
           "any_prize_diff_mean_se": [
            0,
            0.0
           ]
          },
          "D": {
           "red_hits_diff_mean_se": [
            0.005,
            0.0287
           ],
           "any_prize_diff_mean_se": [
            -0.005,
            0.005
           ]
          }
         },
         "total_red_hits_diff_mean_se": [
          -0.02,
          0.06
         ],
         "total_red_hits_diff_z": -0.333
        }
       }
      },
      "v2_repetition": {
       "pairs": 199,
       "same_set_as_prev": {
        "A": 0.4121,
        "B": 0.2513,
        "C": 0.4171,
        "D": 0.5829
       }
      },
      "interpretation": "v2 現行：每期四注紅球 4.44（SE 0.109，理論 4.3636）、藍球合計 48（理論 50.0）、任意獎級合計 54（理論 53.7）、distinct 平均 20.315（=20 佔 0.74）；V22：配對紅球總差 -0.115（SE 0.0782，z -1.471）、藍球合計 48、任意獎級合計 52、distinct 平均 22；VC30：配對紅球總差 +0（SE 0.0，z None）、藍球合計 48、任意獎級合計 54、distinct 平均 20.315；VB18：配對紅球總差 +0（SE 0.0，z None）、藍球合計 48、任意獎級合計 54、distinct 平均 20.315；VD1：配對紅球總差 +0（SE 0.0，z None）、藍球合計 48、任意獎級合計 54、distinct 平均 20.315；VBLUE：配對紅球總差 +0（SE 0.0，z None）、藍球合計 48、任意獎級合計 54、distinct 平均 20.315；VDISP：配對紅球總差 -0.02（SE 0.06，z -0.333）、藍球合計 48、任意獎級合計 53、distinct 平均 20.35。六個變體配對總紅球差異 |z| 最大 1.471，未有變體顯示超出噪音嘅實質可重複改善；distinct≥22 覆蓋較分散屬構造性結果，命中/獎級差異喺噪音範圍。唔包裝成優化。"
     },
     "v2_approval_basis_300": "300期配對（2024147–2026144）：v1 4.402 對 v2 4.318（理論4.364，配對差z−0.80）；本期26145屬v1覆盤，v2累計由26146起計，唔將v1期數混入v2表現。"
    },
    "data_integrity": {
     "draws": 3542,
     "latest_issue": "2026145",
     "red_chi_square_df32": 46.91,
     "blue_chi_square_df15": 8.19,
     "sources": "三個獨立來源（500 datachart、新浪彩票、彩经趋势）期號/日期/號碼一致；官方cwl.gov.cn被网宿云安全封鎖，公告待覆核；一二等獎注數/金額、銷量、獎池三源一致地未公布（非互相矛盾），本期無獎級，計分不受影響",
     "rules_change": "2026年雙色球派獎活動進行中（26144為第17期，26145二等獎特別獎2000萬、六等獎翻番獎餘額150,649,950元見新浪26144報道）；基礎獎級結構（三至六等固定獎）未變，派獎屬臨時推廣，唔令現行設定不適用",
     "chi_note": "chi-square只作隨機一致性檢查，唔作號碼取向依據"
    },
    "alternative_directions": [
     "distinct≥22：200期v2配對回測覆蓋較分散但命中/獎級差異喺噪音範圍；26146 distinct=20貼下限屬v2已知性格（總分最大化代價），記錄觀察，深檢視（20期）再評估，唔即時建議更改",
     "C門檻收緊（1.30）：v1三期C均貼線+0.303，v2生成C餘量明顯擴大（26146 C平均近50 13.833，+2.469），貼線問題喺v2下已緩解；VC30配對差異喺噪音範圍，唔事後改門檻",
     "B遺漏門檻收緊（1.8）：VB18配對差異喺噪音範圍，無實質改善證據",
     "D熱門度收緊（≤1）/分獎校準：VD1配對差異喺噪音範圍；手上無逐獎級派彩/中獎注數完整序列可校準熱門度權重，唔聲稱有明確分獎改善",
     "藍球規則（C藍球近50≥5）同跨期分散（VDISP）：配對差異喺噪音範圍；v2相鄰期重複屬預期性格，唔當異常",
     "預算/組數：維持四組紀律；任何方向只影響結構紀律、覆蓋同分獎風險，唔提高中獎概率"
    ],
    "evidence_bar_assessment": {
     "definition_compliance_failure": false,
     "sustained_deviation_beyond_noise_with_backtest_support": false,
     "substantive_repeatable_backtest_improvement": false,
     "d_popularity_calibration_gain": false,
     "data_rules_change_making_settings_inapplicable": false
    }
   },
   "structural_conclusion": "無需改方向：四組同跨組檢查全部通過v1定義（C貼線+0.303、distinct紅球20貼下限，屬觀察項；seed重現驗證通過）；累計3期12注紅球13對理論13.091（z−0.030），逐組|z|≤1.512，喺噪音範圍；200期v2變體配對回測（distinct≥22、C 1.30、B 1.8、D≤1、藍球、跨期分散）均未顯示超出噪音嘅改善；數據完整性正常，派獎屬臨時推廣唔令舊設定不適用。26146起按已批准ssq-v2生成。",
   "direction_change": "none",
   "official_recheck_2026_12_18": {
    "checked_at": "2026-12-18T09:45:00+08:00",
    "official_status": "blocked_waf",
    "official_block_text": "网宿云安全平台检测到您当前的访问行为存在异常，请稍后重试...",
    "official_entries_tried": [
     "https://www.cwl.gov.cn/",
     "https://www.cwl.gov.cn/ygkj/ssq/kjgg/",
     "https://www.cwl.gov.cn/ygkj/wqkjgg/",
     "https://www.cwl.gov.cn/ygkj/ssq/ydjzjmx/"
    ],
    "winning_numbers_match_third_party": true,
    "third_party_prize_figures_consistent": true,
    "scoring_changed": false,
    "cumulative_changed": false,
    "generation_26146_changed": false,
    "next_step": "待 cwl.gov.cn 封鎖解除後再核官方公告（一二等獎注數/金額、銷量、獎池確切數字）；在此之前官方數字維持未核實，唔以第三方數字代替"
   }
  }
 ],
 "backtest": {
  "window": {
   "from_issue": "2024145",
   "to_issue": "2026142",
   "draws": 300
  },
  "theory": {
   "avg_red_hits": 1.0909,
   "blue_hit_rate": 0.0625,
   "any_prize_rate": 0.0671,
   "total_combos": 17721088,
   "jackpot_probability": "1/17,721,088"
  },
  "strategies": {
   "A": {
    "n_tickets": 300,
    "avg_red_hits": [
     1.0433,
     0.051
    ],
    "blue_hit_rate": [
     0.0533,
     0.013
    ],
    "any_prize_rate": [
     0.06,
     0.0137
    ],
    "red_ge3_rate": [
     0.05,
     0.0126
    ],
    "prize_counts": {
     "五等奖": 3,
     "六等奖": 15
    }
   },
   "B": {
    "n_tickets": 300,
    "avg_red_hits": [
     1.01,
     0.0509
    ],
    "blue_hit_rate": [
     0.0533,
     0.013
    ],
    "any_prize_rate": [
     0.0567,
     0.0133
    ],
    "red_ge3_rate": [
     0.0633,
     0.0141
    ],
    "prize_counts": {
     "六等奖": 15,
     "五等奖": 2
    }
   },
   "C": {
    "n_tickets": 300,
    "avg_red_hits": [
     1.12,
     0.0529
    ],
    "blue_hit_rate": [
     0.08,
     0.0157
    ],
    "any_prize_rate": [
     0.0933,
     0.0168
    ],
    "red_ge3_rate": [
     0.0667,
     0.0144
    ],
    "prize_counts": {
     "六等奖": 23,
     "五等奖": 5
    }
   },
   "D": {
    "n_tickets": 300,
    "avg_red_hits": [
     1.0967,
     0.0506
    ],
    "blue_hit_rate": [
     0.06,
     0.0137
    ],
    "any_prize_rate": [
     0.0667,
     0.0144
    ],
    "red_ge3_rate": [
     0.0467,
     0.0122
    ],
    "prize_counts": {
     "五等奖": 6,
     "六等奖": 14
    }
   }
  },
  "random_simulation": {
   "RANDOM": {
    "n_tickets": 6000,
    "avg_red_hits": [
     1.093,
     0.0111
    ],
    "blue_hit_rate": [
     0.0663,
     0.0032
    ],
    "any_prize_rate": [
     0.0712,
     0.0033
    ],
    "red_ge3_rate": [
     0.057,
     0.003
    ],
    "prize_counts": {
     "六等奖": 374,
     "五等奖": 52,
     "四等奖": 1
    }
   }
  },
  "interpretation": "No reliable edge over theory/random in 300-draw expanding-window backtest; C is nominally highest but within about 1.6 standard errors on any-prize rate and should not be treated as predictive advantage.",
  "scored_comparison_2026_12_16": {
   "window": {
    "from_issue": "2024147",
    "to_issue": "2026144",
    "draws": 300,
    "paired_draws": 296
   },
   "avg_total_red_hits_per_draw": {
    "v1": 4.402,
    "v2_scored": 4.318,
    "theory": 4.364
   },
   "paired_diff_scored_minus_v1": {
    "mean": -0.085,
    "se": 0.106,
    "z": -0.8
   },
   "blue_hits": {
    "v1": 76,
    "v2_scored": 75,
    "expected": 74.0
   },
   "any_prize": {
    "v1": 80,
    "v2_scored": 83,
    "expected": 79.4
   },
   "framework_total_score_mean": {
    "v1": 77.36,
    "v2_scored": 89.36
   },
   "generation_failures": {
    "v1": 4,
    "v2_scored": 0
   },
   "demo_26145_total_score": {
    "v1": 72.2241,
    "v2_scored": 82.8526
   },
   "interpretation": "hit difference within noise; no edge claimed. v2 chosen for framework fidelity, determinism and zero generation-failure risk."
  }
 },
 "stats": {
  "draws": 3542,
  "red_chi_square_df32": 46.91,
  "blue_chi_square_df15": 8.19,
  "reds": [
   {
    "n": 1,
    "count": 684,
    "omission": 3,
    "last50": 9,
    "last100": 19
   },
   {
    "n": 2,
    "count": 668,
    "omission": 6,
    "last50": 9,
    "last100": 17
   },
   {
    "n": 3,
    "count": 646,
    "omission": 3,
    "last50": 6,
    "last100": 13
   },
   {
    "n": 4,
    "count": 635,
    "omission": 0,
    "last50": 14,
    "last100": 25
   },
   {
    "n": 5,
    "count": 635,
    "omission": 3,
    "last50": 10,
    "last100": 20
   },
   {
    "n": 6,
    "count": 675,
    "omission": 5,
    "last50": 8,
    "last100": 17
   },
   {
    "n": 7,
    "count": 662,
    "omission": 2,
    "last50": 7,
    "last100": 17
   },
   {
    "n": 8,
    "count": 653,
    "omission": 6,
    "last50": 3,
    "last100": 12
   },
   {
    "n": 9,
    "count": 658,
    "omission": 0,
    "last50": 10,
    "last100": 19
   },
   {
    "n": 10,
    "count": 660,
    "omission": 0,
    "last50": 13,
    "last100": 22
   },
   {
    "n": 11,
    "count": 618,
    "omission": 9,
    "last50": 9,
    "last100": 17
   },
   {
    "n": 12,
    "count": 629,
    "omission": 5,
    "last50": 7,
    "last100": 13
   },
   {
    "n": 13,
    "count": 647,
    "omission": 1,
    "last50": 12,
    "last100": 18
   },
   {
    "n": 14,
    "count": 699,
    "omission": 0,
    "last50": 12,
    "last100": 25
   },
   {
    "n": 15,
    "count": 621,
    "omission": 2,
    "last50": 7,
    "last100": 18
   },
   {
    "n": 16,
    "count": 623,
    "omission": 6,
    "last50": 10,
    "last100": 21
   },
   {
    "n": 17,
    "count": 676,
    "omission": 2,
    "last50": 7,
    "last100": 12
   },
   {
    "n": 18,
    "count": 672,
    "omission": 5,
    "last50": 8,
    "last100": 18
   },
   {
    "n": 19,
    "count": 647,
    "omission": 7,
    "last50": 7,
    "last100": 13
   },
   {
    "n": 20,
    "count": 661,
    "omission": 4,
    "last50": 10,
    "last100": 15
   },
   {
    "n": 21,
    "count": 600,
    "omission": 2,
    "last50": 8,
    "last100": 18
   },
   {
    "n": 22,
    "count": 690,
    "omission": 0,
    "last50": 15,
    "last100": 22
   },
   {
    "n": 23,
    "count": 605,
    "omission": 6,
    "last50": 5,
    "last100": 12
   },
   {
    "n": 24,
    "count": 619,
    "omission": 7,
    "last50": 9,
    "last100": 26
   },
   {
    "n": 25,
    "count": 628,
    "omission": 16,
    "last50": 7,
    "last100": 18
   },
   {
    "n": 26,
    "count": 685,
    "omission": 10,
    "last50": 12,
    "last100": 16
   },
   {
    "n": 27,
    "count": 659,
    "omission": 1,
    "last50": 10,
    "last100": 20
   },
   {
    "n": 28,
    "count": 587,
    "omission": 4,
    "last50": 6,
    "last100": 18
   },
   {
    "n": 29,
    "count": 601,
    "omission": 8,
    "last50": 8,
    "last100": 18
   },
   {
    "n": 30,
    "count": 650,
    "omission": 1,
    "last50": 17,
    "last100": 30
   },
   {
    "n": 31,
    "count": 607,
    "omission": 1,
    "last50": 10,
    "last100": 16
   },
   {
    "n": 32,
    "count": 668,
    "omission": 0,
    "last50": 9,
    "last100": 17
   },
   {
    "n": 33,
    "count": 584,
    "omission": 4,
    "last50": 6,
    "last100": 18
   }
  ],
  "blues": [
   {
    "n": 1,
    "count": 240,
    "omission": 4,
    "last50": 1,
    "last100": 7
   },
   {
    "n": 2,
    "count": 212,
    "omission": 5,
    "last50": 5,
    "last100": 10
   },
   {
    "n": 3,
    "count": 221,
    "omission": 6,
    "last50": 4,
    "last100": 8
   },
   {
    "n": 4,
    "count": 219,
    "omission": 26,
    "last50": 5,
    "last100": 10
   },
   {
    "n": 5,
    "count": 220,
    "omission": 9,
    "last50": 3,
    "last100": 9
   },
   {
    "n": 6,
    "count": 219,
    "omission": 36,
    "last50": 1,
    "last100": 2
   },
   {
    "n": 7,
    "count": 219,
    "omission": 47,
    "last50": 1,
    "last100": 5
   },
   {
    "n": 8,
    "count": 208,
    "omission": 1,
    "last50": 5,
    "last100": 8
   },
   {
    "n": 9,
    "count": 217,
    "omission": 21,
    "last50": 3,
    "last100": 5
   },
   {
    "n": 10,
    "count": 207,
    "omission": 0,
    "last50": 3,
    "last100": 4
   },
   {
    "n": 11,
    "count": 229,
    "omission": 13,
    "last50": 5,
    "last100": 9
   },
   {
    "n": 12,
    "count": 230,
    "omission": 8,
    "last50": 6,
    "last100": 7
   },
   {
    "n": 13,
    "count": 205,
    "omission": 12,
    "last50": 1,
    "last100": 3
   },
   {
    "n": 14,
    "count": 220,
    "omission": 2,
    "last50": 4,
    "last100": 4
   },
   {
    "n": 15,
    "count": 238,
    "omission": 14,
    "last50": 2,
    "last100": 5
   },
   {
    "n": 16,
    "count": 238,
    "omission": 37,
    "last50": 1,
    "last100": 4
   }
  ],
  "red_hottest": [
   [
    14,
    699
   ],
   [
    22,
    690
   ],
   [
    26,
    685
   ],
   [
    1,
    684
   ],
   [
    17,
    676
   ],
   [
    6,
    675
   ],
   [
    18,
    672
   ],
   [
    2,
    668
   ]
  ],
  "red_coldest": [
   [
    33,
    584
   ],
   [
    28,
    587
   ],
   [
    21,
    600
   ],
   [
    29,
    601
   ],
   [
    23,
    605
   ],
   [
    31,
    607
   ],
   [
    11,
    618
   ],
   [
    24,
    619
   ]
  ],
  "red_longest_omission": [
   [
    25,
    16
   ],
   [
    26,
    10
   ],
   [
    11,
    9
   ],
   [
    29,
    8
   ],
   [
    19,
    7
   ],
   [
    24,
    7
   ],
   [
    2,
    6
   ],
   [
    8,
    6
   ]
  ],
  "blue_longest_omission": [
   [
    7,
    47
   ],
   [
    16,
    37
   ],
   [
    6,
    36
   ],
   [
    4,
    26
   ],
   [
    9,
    21
   ],
   [
    15,
    14
   ],
   [
    11,
    13
   ],
   [
    13,
    12
   ]
  ],
  "red_last50_top6": [
   [
    30,
    17
   ],
   [
    22,
    15
   ],
   [
    4,
    14
   ],
   [
    10,
    13
   ],
   [
    13,
    12
   ],
   [
    14,
    12
   ]
  ],
  "sum_mean": 100.992,
  "sum_median": 101,
  "sum_p10": 74,
  "sum_p90": 128,
  "span_mean": 24.257,
  "avg_red_omission": 3.909,
  "avg_red_last50": 9.091,
  "avg_blue_omission": 15.062,
  "blue_omission_p75": 21,
  "omission_top8": [
   25,
   26,
   11,
   29,
   19,
   24,
   2,
   8
  ],
  "last50_top10": [
   30,
   22,
   4,
   10,
   13,
   14,
   26,
   5,
   9,
   16
  ],
  "prev_blue": 10,
  "distributions": {
   "sum": [
    {
     "range": "20-29",
     "count": 1
    },
    {
     "range": "30-39",
     "count": 1
    },
    {
     "range": "40-49",
     "count": 19
    },
    {
     "range": "50-59",
     "count": 64
    },
    {
     "range": "60-69",
     "count": 159
    },
    {
     "range": "70-79",
     "count": 317
    },
    {
     "range": "80-89",
     "count": 476
    },
    {
     "range": "90-99",
     "count": 623
    },
    {
     "range": "100-109",
     "count": 654
    },
    {
     "range": "110-119",
     "count": 541
    },
    {
     "range": "120-129",
     "count": 368
    },
    {
     "range": "130-139",
     "count": 200
    },
    {
     "range": "140-149",
     "count": 88
    },
    {
     "range": "150-159",
     "count": 26
    },
    {
     "range": "160-169",
     "count": 3
    },
    {
     "range": "170-179",
     "count": 2
    }
   ],
   "span": [
    {
     "range": "5-9",
     "count": 8
    },
    {
     "range": "10-14",
     "count": 123
    },
    {
     "range": "15-19",
     "count": 492
    },
    {
     "range": "20-24",
     "count": 1038
    },
    {
     "range": "25-29",
     "count": 1395
    },
    {
     "range": "30-34",
     "count": 486
    }
   ],
   "odd": [
    35,
    244,
    819,
    1253,
    863,
    283,
    45
   ],
   "zones": [
    [
     218,
     911,
     1276,
     856,
     245,
     33,
     3
    ],
    [
     221,
     901,
     1323,
     809,
     250,
     37,
     1
    ],
    [
     273,
     935,
     1306,
     788,
     219,
     20,
     1
    ]
   ]
  },
  "pairs_top12": [
   {
    "pair": [
     6,
     14
    ],
    "count": 136
   },
   {
    "pair": [
     1,
     22
    ],
    "count": 134
   },
   {
    "pair": [
     1,
     18
    ],
    "count": 130
   },
   {
    "pair": [
     20,
     26
    ],
    "count": 128
   },
   {
    "pair": [
     9,
     22
    ],
    "count": 127
   },
   {
    "pair": [
     4,
     30
    ],
    "count": 126
   },
   {
    "pair": [
     2,
     17
    ],
    "count": 126
   },
   {
    "pair": [
     8,
     17
    ],
    "count": 125
   },
   {
    "pair": [
     7,
     14
    ],
    "count": 125
   },
   {
    "pair": [
     14,
     27
    ],
    "count": 125
   },
   {
    "pair": [
     17,
     30
    ],
    "count": 124
   },
   {
    "pair": [
     14,
     30
    ],
    "count": 124
   }
  ]
 },
 "latest_draws": [
  {
   "issue": "2026145",
   "date": "2026-12-17",
   "reds": [
    4,
    9,
    10,
    14,
    22,
    32
   ],
   "blue": 10
  },
  {
   "issue": "2026144",
   "date": "2026-12-15",
   "reds": [
    10,
    13,
    27,
    30,
    31,
    32
   ],
   "blue": 8
  },
  {
   "issue": "2026143",
   "date": "2026-12-13",
   "reds": [
    7,
    15,
    17,
    21,
    27,
    30
   ],
   "blue": 14
  },
  {
   "issue": "2026142",
   "date": "2026-12-10",
   "reds": [
    1,
    3,
    5,
    15,
    21,
    22
   ],
   "blue": 8
  },
  {
   "issue": "2026141",
   "date": "2026-12-08",
   "reds": [
    10,
    15,
    20,
    28,
    32,
    33
   ],
   "blue": 1
  },
  {
   "issue": "2026140",
   "date": "2026-12-06",
   "reds": [
    1,
    6,
    7,
    10,
    12,
    18
   ],
   "blue": 2
  },
  {
   "issue": "2026139",
   "date": "2026-12-03",
   "reds": [
    2,
    8,
    15,
    16,
    23,
    32
   ],
   "blue": 3
  },
  {
   "issue": "2026138",
   "date": "2026-12-01",
   "reds": [
    2,
    14,
    19,
    21,
    24,
    27
   ],
   "blue": 10
  },
  {
   "issue": "2026137",
   "date": "2026-11-29",
   "reds": [
    2,
    7,
    9,
    12,
    18,
    29
   ],
   "blue": 12
  },
  {
   "issue": "2026136",
   "date": "2026-11-26",
   "reds": [
    9,
    11,
    22,
    27,
    30,
    33
   ],
   "blue": 5
  },
  {
   "issue": "2026135",
   "date": "2026-11-24",
   "reds": [
    2,
    10,
    16,
    22,
    26,
    30
   ],
   "blue": 8
  },
  {
   "issue": "2026134",
   "date": "2026-11-22",
   "reds": [
    4,
    5,
    10,
    17,
    21,
    32
   ],
   "blue": 8
  }
 ],
 "recent30": [
  {
   "issue": "2026145",
   "date": "2026-12-17",
   "reds": [
    4,
    9,
    10,
    14,
    22,
    32
   ],
   "blue": 10
  },
  {
   "issue": "2026144",
   "date": "2026-12-15",
   "reds": [
    10,
    13,
    27,
    30,
    31,
    32
   ],
   "blue": 8
  },
  {
   "issue": "2026143",
   "date": "2026-12-13",
   "reds": [
    7,
    15,
    17,
    21,
    27,
    30
   ],
   "blue": 14
  },
  {
   "issue": "2026142",
   "date": "2026-12-10",
   "reds": [
    1,
    3,
    5,
    15,
    21,
    22
   ],
   "blue": 8
  },
  {
   "issue": "2026141",
   "date": "2026-12-08",
   "reds": [
    10,
    15,
    20,
    28,
    32,
    33
   ],
   "blue": 1
  },
  {
   "issue": "2026140",
   "date": "2026-12-06",
   "reds": [
    1,
    6,
    7,
    10,
    12,
    18
   ],
   "blue": 2
  },
  {
   "issue": "2026139",
   "date": "2026-12-03",
   "reds": [
    2,
    8,
    15,
    16,
    23,
    32
   ],
   "blue": 3
  },
  {
   "issue": "2026138",
   "date": "2026-12-01",
   "reds": [
    2,
    14,
    19,
    21,
    24,
    27
   ],
   "blue": 10
  },
  {
   "issue": "2026137",
   "date": "2026-11-29",
   "reds": [
    2,
    7,
    9,
    12,
    18,
    29
   ],
   "blue": 12
  },
  {
   "issue": "2026136",
   "date": "2026-11-26",
   "reds": [
    9,
    11,
    22,
    27,
    30,
    33
   ],
   "blue": 5
  },
  {
   "issue": "2026135",
   "date": "2026-11-24",
   "reds": [
    2,
    10,
    16,
    22,
    26,
    30
   ],
   "blue": 8
  },
  {
   "issue": "2026134",
   "date": "2026-11-22",
   "reds": [
    4,
    5,
    10,
    17,
    21,
    32
   ],
   "blue": 8
  },
  {
   "issue": "2026133",
   "date": "2026-11-19",
   "reds": [
    7,
    10,
    11,
    14,
    21,
    26
   ],
   "blue": 13
  },
  {
   "issue": "2026132",
   "date": "2026-11-17",
   "reds": [
    5,
    9,
    13,
    17,
    18,
    21
   ],
   "blue": 11
  },
  {
   "issue": "2026131",
   "date": "2026-11-15",
   "reds": [
    1,
    10,
    19,
    26,
    31,
    33
   ],
   "blue": 15
  },
  {
   "issue": "2026130",
   "date": "2026-11-12",
   "reds": [
    1,
    2,
    6,
    16,
    20,
    28
   ],
   "blue": 2
  },
  {
   "issue": "2026129",
   "date": "2026-11-10",
   "reds": [
    3,
    9,
    16,
    20,
    25,
    30
   ],
   "blue": 5
  },
  {
   "issue": "2026128",
   "date": "2026-11-08",
   "reds": [
    5,
    6,
    10,
    25,
    27,
    30
   ],
   "blue": 11
  },
  {
   "issue": "2026127",
   "date": "2026-11-05",
   "reds": [
    13,
    14,
    19,
    25,
    29,
    32
   ],
   "blue": 12
  },
  {
   "issue": "2026126",
   "date": "2026-11-03",
   "reds": [
    9,
    10,
    13,
    22,
    29,
    32
   ],
   "blue": 12
  },
  {
   "issue": "2026125",
   "date": "2026-11-01",
   "reds": [
    4,
    6,
    10,
    15,
    26,
    27
   ],
   "blue": 11
  },
  {
   "issue": "2026124",
   "date": "2026-10-29",
   "reds": [
    3,
    11,
    17,
    22,
    23,
    29
   ],
   "blue": 9
  },
  {
   "issue": "2026123",
   "date": "2026-10-27",
   "reds": [
    4,
    5,
    20,
    21,
    26,
    30
   ],
   "blue": 12
  },
  {
   "issue": "2026122",
   "date": "2026-10-25",
   "reds": [
    1,
    2,
    4,
    17,
    19,
    30
   ],
   "blue": 9
  },
  {
   "issue": "2026121",
   "date": "2026-10-22",
   "reds": [
    2,
    7,
    20,
    24,
    26,
    30
   ],
   "blue": 2
  },
  {
   "issue": "2026120",
   "date": "2026-10-20",
   "reds": [
    13,
    14,
    16,
    18,
    20,
    31
   ],
   "blue": 3
  },
  {
   "issue": "2026119",
   "date": "2026-10-18",
   "reds": [
    12,
    22,
    23,
    25,
    27,
    30
   ],
   "blue": 4
  },
  {
   "issue": "2026118",
   "date": "2026-10-15",
   "reds": [
    5,
    21,
    22,
    23,
    28,
    31
   ],
   "blue": 14
  },
  {
   "issue": "2026117",
   "date": "2026-10-13",
   "reds": [
    4,
    11,
    14,
    22,
    26,
    27
   ],
   "blue": 4
  },
  {
   "issue": "2026116",
   "date": "2026-10-11",
   "reds": [
    10,
    19,
    24,
    27,
    28,
    33
   ],
   "blue": 12
  }
 ],
 "governance": {
  "approved_framework_version": "ssq-v2",
  "structural_review_required_each_draw": true,
  "user_instruction": "每次覆盤自動檢視各組結構，檢視優化需要，或更好的方向，如有，清楚跟我說明原因，再問我換唔換新方向",
  "user_instruction_at": "2026-12-14T00:13:21+08:00",
  "evidence_bar": [
   "definition compliance failure",
   "sustained deviation beyond noise with backtest support",
   "substantive repeatable backtest improvement",
   "clear D popularity-sharing calibration gain",
   "data/rules/baseline change making current settings inapplicable"
  ],
  "proposal_handling": "record pending_direction_proposal, do not apply; generate next picks with approved version; ask user 換/維持; silence is not approval",
  "implementation_error_exception": "fix generator to match definitions before next picks if not yet issued and disclose; ask first if fix would change already-issued picks user may have bought",
  "deep_review_every_reviewed_issues": 20,
  "approved_version_effective_from": "26146",
  "version_note": "26145 and earlier: ssq-v1. 26146 onwards: ssq-v2 (generation method only; thresholds unchanged). Cumulative performance tracked per version: v1 cumulative retained, v2 cumulative starts at 26146."
 },
 "pending_direction_proposal": null,
 "governance_baseline_check": {
  "checked_at": "2026-12-14T00:13:00+08:00",
  "scope": "SSQ v1 governance baseline before 26144 draw; reviewed issues=1 (26143), pending issue=26144",
  "cumulative_after_26143": {
   "tickets": 4,
   "total_red_hits": 4,
   "theory_total_red_hits": 4.3636,
   "difference": -0.3636,
   "blue_hits": 0,
   "theory_blue_hits": 0.25,
   "any_prize_tickets": 0,
   "theory_any_prize_tickets": 0.268,
   "per_strategy": {
    "A": {
     "red_hits": 0,
     "theory": 1.0909,
     "se": 0.8678,
     "z": -1.257,
     "blue_hit": false,
     "prize": null
    },
    "B": {
     "red_hits": 0,
     "theory": 1.0909,
     "se": 0.8678,
     "z": -1.257,
     "blue_hit": false,
     "prize": null
    },
    "C": {
     "red_hits": 2,
     "theory": 1.0909,
     "se": 0.8678,
     "z": 1.048,
     "blue_hit": false,
     "prize": null
    },
    "D": {
     "red_hits": 2,
     "theory": 1.0909,
     "se": 0.8678,
     "z": 1.048,
     "blue_hit": false,
     "prize": null
    }
   },
   "interpretation": "All per-strategy red-hit z values are within ±1.3 with only one ticket per strategy; total red hits 4 vs 4.3636 is well within random fluctuation. No sustained deviation evidence."
  },
  "pending_26144_structure": {
   "A": {
    "pass": true,
    "sum": 101,
    "odd": 3,
    "zones": [
     2,
     2,
     2
    ],
    "span": 25,
    "consecutive_pairs": 1,
    "blue_omission": 12
   },
   "B": {
    "pass": true,
    "avg_red_omission": 7.167,
    "threshold": 6.157,
    "margin": 1.01,
    "omission_top8_count": 4,
    "blue_omission": 45
   },
   "C": {
    "pass": true,
    "avg_red_last50": 11.667,
    "threshold": 11.364,
    "margin": 0.303,
    "last50_top10_count": 5,
    "blue_last50": 6,
    "watch": "narrow pass; monitor margin distribution in future reviews, do not change threshold post hoc"
   },
   "D": {
    "pass": true,
    "popularity_score": 0,
    "threshold_max": 2,
    "reds_ge_27": 4,
    "reds_gt_31": 1,
    "blue": 13,
    "previous_blue": 14
   },
   "cross_set": {
    "distinct_reds": 20,
    "minimum": 20,
    "distinct_blues": 4,
    "max_pairwise_red_overlap": 1,
    "watch": "distinct reds exactly at minimum; test distinct>=22 variant in future backtests before proposing any change"
   }
  },
  "backtest_reference": "v1 300-draw expanding-window backtest (2024145-2026142): A1.0433(SE0.0510), B1.0100(0.0509), C1.1200(0.0529), D1.0967(0.0506) vs theory1.0909; C any-prize +1.56SE not reliable after multiple comparisons.",
  "conclusion": "無需改方向",
  "reasons": [
   "26144 all definition checks pass",
   "26143 cumulative performance within noise (per-strategy |z|<=1.3, n=1 ticket each)",
   "v1 backtest shows no reliable edge or variant improvement beyond noise",
   "watch items only: C narrow margin +0.303 and distinct reds at minimum 20; these require future variant backtests, not an immediate direction change"
  ],
  "pending_direction_proposal": null
 },
 "definitions": {
  "sets": "每期四組（紅球 6/33 + 藍球 1/16）：A 均衡型（奇偶 3、總和 85–120、三區各有、跨度 ≥18）、B 遺漏型（平均遺漏達門檻、含遺漏首 8、藍球遺漏高）、C 近熱型（近 50 期平均達門檻、含近熱首 10、藍球近熱）、D 避熱門型（熱門度低、含大號、藍球避開熱門）；跨組每對重疊 ≤1、合共 ≥20 個不同紅球、四個不同藍球。",
  "review": "每期開獎後覆盤：逐組紅球命中同藍球、獎項、累計命中對理論值（每組每期紅球 1.0909、藍球 0.0625）、各組結構合規檢查（連達標邊際）、變體回測、數據完整性；方向變更要證據達門檻加用戶批准，唔自行改版。",
  "theory": "理論值：每組每期紅球命中 1.0909、藍球 0.0625、任何獎項 0.0671；四組合計紅球 4.3636。",
  "generation": "生成方法：26145 及之前用 SSQ v1（種子隨機抽樣，抽中候選入面揀最高分）；26146 起用 SSQ v2 純框架評分——枚舉全部 1,107,568 個紅球組合，逐一按同一套門檻同評分公式計分，揀證明到嘅全球最高總分四組，完全冇隨機成分、冇種子，重跑必得同一答案。門檻、評分公式、跨組規則、藍球規則同 v1 完全相同，v2 只改「點揀」。300 期配對回測：兩版命中差距喺噪音範圍（z −0.80），v2 框架總分每期必高過 v1 而且冇生成失敗。v2 已知性格：相鄰期號碼重複率高、distinct 紅球貼近下限 20，唔影響中獎概率。"
 }
};
