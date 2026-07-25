(() => {
  const profiles = {
    sleep: {
      title: "睡眠与昼夜节律恢复专项分析",
      subtitle: "整夜心电、血氧、体位与体动的可回放恢复时间轴",
      groups: [
        {
          title: "夜间心率与 RR",
          tag: "SLEEP RATE / RR",
          metrics: [
            ["分析心搏", "26,412", "7 h 06 min 推定睡眠窗口"],
            ["推定睡眠平均心率", "62 bpm", "整夜演示均值"],
            ["最慢 / 最快心率", "47 / 101 bpm", "最低点 / 觉醒峰值"],
            ["最长 RR", "1.96 s", "未见 >2.0 s 停搏"],
            ["夜间过缓占时", "2.6%", "<50 bpm 演示阈值"],
            ["入睡后心率下降", "12 bpm", "相对入睡前稳定窗"],
            ["觉醒相关心率峰值", "96 bpm", "体动同步窗口"],
            ["有效联合信号", "94.8%", "ECG / SpO₂ / 体动质量门控"]
          ]
        },
        {
          title: "夜间节律与复极",
          tag: "RHYTHM / QT / ST",
          metrics: [
            ["房早 PAC", "84", "负荷 0.32%"],
            ["室早 PVC", "172", "负荷 0.65%"],
            ["PAC 成对 / 连发", "2 / 0", "夜间房性事件构成"],
            ["PVC 成对 / 连发", "1 / 0", "代表片段已保留"],
            ["AF/AFL 负荷", "0%", "未见持续候选片段"],
            [">2.0 s 停搏", "0", "最长 RR 1.96 s"],
            ["平均 / 最大 QTc", "392 / 431 ms", "整夜复极趋势"],
            ["ST 重点事件", "0", "连续趋势未触发"]
          ]
        },
        {
          title: "HRV 与多传感器",
          tag: "HRV / OXIMETRY",
          metrics: [
            ["睡眠 SDNN", "146 ms", "整夜总体变异"],
            ["睡眠 RMSSD", "42 ms", "较入睡前提高 56%"],
            ["睡眠 pNN50", "12.6%", "NN50 比例"],
            ["LF / HF 频域组成", "812 / 580 / 1.40", "ms² / ms² / 比值"],
            ["平均 / 最低 SpO₂", "94% / 86%", "联合传感器演示值"],
            ["血氧下降事件", "18 次", "其中 11 次伴心率响应"],
            ["仰卧关联事件", "7 次", "体位同步识别"],
            ["估计睡眠 / 记录窗口", "7 h 06 / 7 h 36", "23:18–06:54"]
          ]
        }
      ],
      analysis: {
        title: "整夜心肺响应与 HRV 恢复",
        summary: "睡眠窗口内同步呈现 SpO₂ 下降、体位、体动和心率加速，并联合分析夜间 PAC/PVC、长 RR、QTc 与 HRV 恢复；重点时段支持直接回放。",
        pipeline: ["睡眠窗口估计", "血氧与体位对齐", "心率响应计算", "节律与复极筛查", "跨夜恢复比较"],
        points: [
          "18 次血氧下降事件中，11 次同步出现明显心率加速。",
          "7 次事件集中于仰卧窗口，报告保留体位与原始 ECG 的同步证据。",
          "整夜未见持续 AF/AFL 或 >2.0 s 停搏，散发异位搏动可逐条回放。"
        ],
        highlights: [["推定睡眠", "7 h 06"], ["血氧下降", "18 次"], ["同步心率响应", "11 次"], ["睡眠 RMSSD", "42 ms"]]
      },
      windows: {
        title: "整夜心肺恢复阶段",
        columns: ["夜间窗口", "心率 / HRV", "SpO₂ / 体位", "专项分析结果"],
        rows: [
          ["入睡前 · 22:30–23:18", "74 bpm · RMSSD 27 ms", "95% · 侧卧", "建立清醒参考"],
          ["稳定睡眠 · 00:10–02:00", "59 bpm · RMSSD 46 ms", "94% · 侧卧", "恢复水平较好"],
          ["事件簇 · 02:12–03:06", "62 → 88 bpm", "最低 86% · 仰卧", "血氧下降伴心率响应"],
          ["觉醒前 · 06:20–06:54", "64 → 96 bpm", "95% · 大体动", "觉醒相关生理激活"]
        ]
      },
      trace: {
        config: "单导联 ECG + SpO₂ + 体动 / 体位",
        modules: "睡眠窗 / 夜间 HRV / QTc 启用 · ST 趋势启用"
      },
      evidence: {
        title: "血氧下降事件的同期心率响应",
        time: "N1 · 02:14:21",
        lead: "模拟 Lead I",
        rate: "88 bpm",
        rr: "682 ms",
        qt: "SpO₂ 86%",
        pattern: "tachy"
      }
    },

    stress: {
      title: "压力反应与恢复专项分析",
      subtitle: "个人昼夜基线、压力事件、活动背景与恢复速度",
      groups: [
        {
          title: "连续心率与个人基线",
          tag: "BASELINE / RATE",
          metrics: [
            ["分析心搏", "682,110", "6 d 16 h 有效记录"],
            ["平均心率", "71 bpm", "全周期总体水平"],
            ["最慢 / 最快心率", "49 / 126 bpm", "睡眠 / 压力事件窗口"],
            ["最长 RR", "1.72 s", "未见 >2.0 s 停搏"],
            ["日间基线心率", "74 bpm", "活动校正后参考"],
            ["夜间基线心率", "62 bpm", "稳定睡眠窗口"],
            ["压力事件峰值", "108 bpm", "事件 A 最大响应"],
            ["有效信号", "95.1%", "ECG / 体动 / 事件质量门控"]
          ]
        },
        {
          title: "节律与用药安全",
          tag: "RHYTHM / QT / ST",
          metrics: [
            ["房早 PAC", "818", "负荷 0.12%"],
            ["室早 PVC", "546", "负荷 0.08%"],
            ["成对 / 连发事件", "3 / 0", "房室性事件合计"],
            ["AF/AFL 负荷", "0%", "未见持续候选片段"],
            [">2.0 s 停搏", "0", "最长 RR 1.72 s"],
            ["持续快速节律", "0", "未见高优先事件"],
            ["平均 / 最大 QTc", "410 / 452 ms", "最大值位于用药后 2 h"],
            ["ST 重点事件", "0", "连续趋势未触发"]
          ]
        },
        {
          title: "HRV 与事件响应",
          tag: "HRV / RECOVERY",
          metrics: [
            ["全程 SDNN", "104 ms", "总体变异"],
            ["日间 / 夜间 RMSSD", "24 / 38 ms", "清醒活动 / 睡眠恢复"],
            ["pNN50", "7.2%", "全程 NN50 比例"],
            ["LF / HF 频域组成", "694 / 330 / 2.10", "ms² / ms² / 比值"],
            ["完整压力标记", "2 / 2", "均具备同步证据窗"],
            ["事件前 / 事件期 RMSSD", "24 / 19 ms", "匹配日间低体动窗口 · -21%"],
            ["心率响应半恢复时间", "18 min", "回落至峰值响应一半"],
            ["呼吸频率变化", "16.2 → 21.8 /min", "事件窗演示联动"]
          ]
        }
      ],
      analysis: {
        title: "活动校正后的压力响应与恢复速度",
        summary: "个人昼夜基线结合主动标记、呼吸和体动背景，呈现心率、RMSSD、频域组成与 QTc 的相对变化，并输出响应强度、心率半恢复时间和跨日恢复趋势。",
        pipeline: ["个人基线建立", "活动与呼吸校正", "压力事件建窗", "心率半恢复时间计算", "工作日 / 休息日比较"],
        points: [
          "两次主动压力标记均具备完整的心率、HRV、呼吸和体动证据窗。",
          "事件 A 心率由 71 升至 108 bpm，RMSSD 降至 19 ms，18 分钟后响应衰减一半。",
          "周末夜间 RMSSD 回升至 41 ms，工作日与休息日采用同口径比较。"
        ],
        highlights: [["压力联动", "2 / 2"], ["峰值心率", "108 bpm"], ["半恢复时间", "18 min"], ["夜间 RMSSD", "38 ms"]]
      },
      windows: {
        title: "压力事件与恢复速度",
        columns: ["分析窗口", "心率 / HRV", "节律 / 多传感器", "专项分析结果"],
        rows: [
          ["个人夜间基线", "62 bpm · RMSSD 38 ms", "QTc 406 ms · 呼吸 14.8", "恢复参考窗口"],
          ["压力事件 A", "71 → 108 · RMSSD 19", "窦性加速 · 呼吸 21.8", "明显急性生理响应"],
          ["事件后 18 min", "86 bpm · RMSSD 24", "活动量已回落", "响应衰减至约一半"],
          ["周末恢复", "66 bpm · RMSSD 41", "QTc 408 ms · 低体动", "恢复水平较工作日改善"]
        ]
      },
      trace: {
        config: "单导联 ECG + 体动 + 呼吸 + 主动事件",
        modules: "昼夜 HRV / 压力建窗 / QTc 启用 · ST 趋势启用"
      },
      evidence: {
        title: "主动压力标记后的窦性心率响应",
        time: "D3 · 15:22:18",
        lead: "模拟 Lead I",
        rate: "108 bpm",
        rr: "556 ms",
        qt: "RMSSD 19 ms",
        pattern: "tachy"
      }
    },

    sport: {
      title: "运动训练与恢复准备度专项分析",
      subtitle: "训练区间、节律表现、心率恢复与次日 RMSSD",
      groups: [
        {
          title: "训练负荷与心率恢复",
          tag: "TRAINING / HRR",
          metrics: [
            ["分析心搏", "1,253,460", "12 d 23 h 有效记录"],
            ["有效训练", "7 / 8 次", "1 次因信号不足未纳入"],
            ["训练前静息心率", "64 bpm", "典型训练日稳定窗"],
            ["训练峰值心率", "158 bpm", "间歇段最大值"],
            ["目标区间占比", "82%", "206 / 251 min"],
            ["1 min 心率恢复", "19 bpm", "158 → 139 bpm"],
            ["2 min 心率恢复", "31 bpm", "158 → 127 bpm"],
            ["有效信号", "95.4%", "ECG / 体动 / GPS 联合门控"]
          ]
        },
        {
          title: "运动相关节律与复极",
          tag: "RHYTHM / QT / ST",
          metrics: [
            ["房早 PAC", "104", "全记录负荷 0.01%"],
            ["室早 PVC", "186", "全记录负荷 0.01%"],
            ["训练期 PVC", "43", "7 次有效训练合计"],
            ["室早成对", "1 次", "负荷高点自动留存"],
            ["AF/AFL 负荷", "0%", "未见持续候选片段"],
            [">2.0 s 停搏 / NSVT", "0 / 0", "未见高优先事件"],
            ["平均 / 最大 QTc", "401 / 438 ms", "训练前后趋势"],
            ["ST 重点事件", "0", "运动与恢复期未触发"]
          ]
        },
        {
          title: "HRV 与恢复准备度",
          tag: "HRV / READINESS",
          metrics: [
            ["非训练期 SDNN", "126 ms", "全程总体变异"],
            ["个人基线 RMSSD", "31 ms", "连续晨间稳定窗"],
            ["高负荷当夜 RMSSD", "26 ms", "较基线下降 16%"],
            ["次日 RMSSD", "33 ms", "回到个人常态区间"],
            ["pNN50", "7.1%", "非训练窗口"],
            ["LF / HF 频域组成", "506 / 322 / 1.57", "ms² / ms² / 比值"],
            ["累计目标区间", "206 min", "7 次训练合计"],
            ["次日静息心率", "63 bpm", "较训练前 -1 bpm"]
          ]
        }
      ],
      analysis: {
        title: "训练负荷、节律表现与次日恢复",
        summary: "体动、GPS 与心率斜率共同识别热身、目标训练、峰值和恢复阶段；报告包含区间达标率、1/2 分钟 HRR、运动相关节律事件及当夜与次日 RMSSD。",
        pipeline: ["训练自动分段", "心率区间统计", "运动节律筛查", "HRR 恢复计算", "次日准备度比较"],
        points: [
          "7 次有效训练中，206 分钟处于目标区间，累计达标占比 82%。",
          "一次室早成对位于高负荷窗口，已与原始 ECG、速度和心率同步留存。",
          "高负荷当夜 RMSSD 下降至 26 ms，次日回升至 33 ms，并回到个人常态区间。"
        ],
        highlights: [["有效训练", "7 / 8"], ["目标区间", "82%"], ["2 min HRR", "31 bpm"], ["次日 RMSSD", "33 ms"]]
      },
      windows: {
        title: "典型训练与恢复周期",
        columns: ["训练阶段", "心率 / HRV", "节律 / 运动数据", "专项分析结果"],
        rows: [
          ["热身 · 0–10 min", "64 → 98 bpm", "散发 PAC · 配速渐增", "平稳进入目标区间"],
          ["间歇训练 · 10–42 min", "126–158 bpm", "PVC 0.2% · GPS 同步", "82% 时长处于目标区"],
          ["恢复 · 0–2 min", "158 → 127 bpm", "无持续快速节律", "2 min HRR 31 bpm"],
          ["次日清晨", "63 bpm · RMSSD 33", "QTc 399 ms · 低体动", "恢复至个人常态"]
        ]
      },
      trace: {
        config: "单导联 ECG + 六轴体动 + GPS / 训练任务",
        modules: "训练分段 / HRR / HRV / QTc / ST 趋势启用"
      },
      evidence: {
        title: "间歇高负荷窗口的室早成对",
        time: "W2-D3 · 16:24:52",
        lead: "模拟 Lead I",
        rate: "148 bpm",
        rr: "高负荷窗",
        qt: "ST 未触发",
        pattern: "couplet"
      }
    },

    shift: {
      title: "工作节律与轮班适应专项分析",
      subtitle: "班前准备、夜间任务负荷、班间睡眠与恢复缺口",
      groups: [
        {
          title: "连续任务心率",
          tag: "SHIFT RATE / RR",
          metrics: [
            ["分析心搏", "313,908", "70 h 42 min 有效记录"],
            ["平均心率", "74 bpm", "72 h 轮班观察"],
            ["最慢 / 最快心率", "52 / 128 bpm", "班间睡眠 / 任务峰值"],
            ["最长 RR", "1.68 s", "未见 >2.0 s 停搏"],
            ["班前静息心率", "66 bpm", "第一班前稳定窗"],
            ["夜班活动校正心率", "+13 bpm", "相对同体动日间基线"],
            ["连续高激活时段", "3 段", "每段 >20 min"],
            ["有效信号", "96.0%", "ECG / 体动 / 班次日志门控"]
          ]
        },
        {
          title: "长时值勤节律与复极",
          tag: "RHYTHM / QT / ST",
          metrics: [
            ["房早 PAC", "220", "负荷 0.07%"],
            ["室早 PVC", "346", "负荷 0.11%"],
            ["PAC / PVC 成对", "2 / 1", "无持续连发"],
            ["短阵室上速", "1 阵 · 8 搏", "任务高激活期留存"],
            ["AF/AFL 负荷", "0%", "未见持续候选片段"],
            [">2.0 s 停搏 / NSVT", "0 / 0", "未见高优先事件"],
            ["平均 / 最大 QTc", "412 / 445 ms", "班前 / 夜班趋势"],
            ["ST 重点事件", "0", "连续趋势未触发"]
          ]
        },
        {
          title: "昼夜节律与恢复缺口",
          tag: "CIRCADIAN / HRV",
          metrics: [
            ["全程 SDNN", "105 ms", "72 h 总体变异"],
            ["日间基线 RMSSD", "30 ms", "低体动清醒窗"],
            ["夜班 RMSSD", "20 ms", "任务期中位水平"],
            ["班间睡眠 RMSSD", "28 ms", "短睡眠恢复窗"],
            ["恢复夜 RMSSD", "35 ms", "回升至基线以上"],
            ["LF / HF 频域组成", "648 / 270 / 2.40", "夜班任务窗"],
            ["班间推定睡眠", "5 h 18 min", "低于个人 7 h 02 基线"],
            ["回归基线时间", "32 h", "第二夜班后恢复轨迹"]
          ]
        }
      ],
      analysis: {
        title: "72 小时轮班负荷与恢复轨迹",
        summary: "班次日志、体动与环境光共同标记工作和休息窗口。报告按个人同体动水平比较心率与 HRV，给出夜班激活、班间睡眠恢复、累积恢复缺口及回归基线时间。",
        pipeline: ["班次与睡眠分段", "个人昼夜基线", "活动 / 光照校正", "恢复缺口计算", "连续班次比较"],
        points: [
          "夜班同等活动量下的心率较日间基线高 13 bpm，RMSSD 降至 20 ms。",
          "班间推定睡眠仅 5 h 18 min，恢复水平未完全回到个人夜间基线。",
          "第二夜班结束后约 32 小时，静息心率与 RMSSD 同时回到个人常态区间。"
        ],
        highlights: [["观察周期", "72 h"], ["夜班心率偏离", "+13 bpm"], ["班间睡眠", "5 h 18"], ["回归基线", "32 h"]]
      },
      windows: {
        title: "连续轮班负荷与恢复",
        columns: ["任务窗口", "心率 / HRV", "睡眠 / 活动", "专项分析结果"],
        rows: [
          ["第一班前 · 18:00–20:00", "66 bpm · RMSSD 30", "低体动 · 正常光照", "建立班前准备基线"],
          ["第一夜班 · 00:00–06:00", "83 bpm · RMSSD 21", "中等体动 · 夜间光照", "持续生理激活"],
          ["班间睡眠 · 09:10–14:28", "58 bpm · RMSSD 28", "5 h 18 · 低体动", "恢复不充分"],
          ["恢复夜 · D3 23:10–06:22", "56 bpm · RMSSD 35", "7 h 12 · 低体动", "约 32 h 回归基线"]
        ]
      },
      trace: {
        config: "单导联 ECG + 体动 + 班次 / 睡眠日志 + 环境光",
        modules: "轮班分段 / 昼夜 HRV / QTc 启用 · ST 趋势启用"
      },
      evidence: {
        title: "夜班任务高激活期的窦性加速",
        time: "N2 · 03:18:40",
        lead: "模拟 Lead I",
        rate: "124 bpm",
        rr: "484 ms",
        qt: "RMSSD 18 ms",
        pattern: "tachy"
      }
    },

    altitude: {
      title: "高原旅行与低氧适应专项分析",
      subtitle: "平原基线、抵达首夜与 72 小时心肺适应轨迹",
      groups: [
        {
          title: "阶段心率与低氧响应",
          tag: "ALTITUDE / RATE",
          metrics: [
            ["分析心搏", "468,720", "平原 36 h + 高原 69 h"],
            ["平原静息心率", "66 bpm", "出发前个人基线"],
            ["抵达后 6 h 心率", "78 bpm", "活动校正后"],
            ["高原首夜平均心率", "82 bpm", "较基线 +24%"],
            ["高原 72 h 心率", "74 bpm", "逐步接近基线"],
            ["最长 RR", "1.54 s", "未见 >2.0 s 停搏"],
            ["平原 / 首夜 / 72 h SpO₂", "97 / 88 / 92%", "阶段平均值"],
            ["有效联合信号", "95.2%", "ECG / SpO₂ / 海拔 / 体动门控"]
          ]
        },
        {
          title: "阶段节律与复极",
          tag: "RHYTHM / QT / ST",
          metrics: [
            ["PAC 负荷", "0.10 → 0.30 → 0.16%", "基线 / 首夜 / 72 h"],
            ["PVC 负荷", "0.20 → 0.60 → 0.30%", "基线 / 首夜 / 72 h"],
            ["首夜 PAC / PVC", "128 / 254", "阶段事件计数"],
            ["成对 / 连发", "2 / 0", "房室性事件合计"],
            ["AF/AFL 负荷", "0%", "全程未见持续片段"],
            [">2.0 s 停搏 / NSVT", "0 / 0", "未见高优先事件"],
            ["平均 QTc", "398 → 420 → 407 ms", "阶段复极趋势"],
            ["最大 QTc / ST 事件", "442 ms / 0", "重点时段支持回放"]
          ]
        },
        {
          title: "HRV 与适应轨迹",
          tag: "HRV / ADAPTATION",
          metrics: [
            ["SDNN", "128 → 92 → 116 ms", "基线 / 首夜 / 72 h"],
            ["RMSSD", "34 → 25 → 30 ms", "首夜较基线 -26%"],
            ["pNN50", "8.5 → 4.9 → 7.1%", "阶段变化"],
            ["LF / HF 频域组成", "1.6 → 2.5 → 1.9", "基线 / 首夜 / 72 h"],
            ["首夜夜间低氧事件", "22 次", "SpO₂ 下降 ≥3% 演示规则"],
            ["低氧伴心率响应", "15 / 22", "同步加速窗口"],
            ["同活动量心率偏离", "+11 bpm", "首夜相对平原基线"],
            ["72 h RMSSD / 基线", "88%", "多指标向基线回归"]
          ]
        }
      ],
      analysis: {
        title: "平原至高原的 72 小时适应轨迹",
        summary: "平原阶段提供心率、HRV、SpO₂ 和活动基线；抵达后按 6/12/24/48/72 小时计算活动校正偏离度，呈现首夜负荷、低氧与心率联动和多指标回归趋势。",
        pipeline: ["平原个人基线", "海拔 / 活动校正", "低氧事件对齐", "阶段偏离计算", "72 h 恢复轨迹"],
        points: [
          "首夜平均心率较平原基线上升 24%，RMSSD 同步下降 26%，适应负荷明显。",
          "22 次夜间低氧事件中，15 次伴随心率加速，可回看同步原始 ECG。",
          "至 72 小时，平均心率、RMSSD、SpO₂ 与 PVC 负荷均向个人基线回归。"
        ],
        highlights: [["首夜心率偏离", "+24%"], ["首夜 RMSSD 偏离", "-26%"], ["低氧联动", "15 / 22"], ["72 h SpO₂", "92%"]]
      },
      windows: {
        title: "高原 72 小时阶段适应",
        columns: ["阶段", "心率 / HRV", "SpO₂ / 节律", "专项分析结果"],
        rows: [
          ["平原基线", "66 bpm · RMSSD 34", "97% · PVC 0.20%", "建立个人参考区间"],
          ["抵达 6–12 h", "78 bpm · RMSSD 27", "90% · PVC 0.40%", "急性偏离上升"],
          ["高原首夜", "82 bpm · RMSSD 25", "88% · PVC 0.60%", "适应负荷最高"],
          ["48–72 h", "74 bpm · RMSSD 30", "92% · PVC 0.30%", "多指标逐步恢复"]
        ]
      },
      trace: {
        config: "单导联 ECG + SpO₂ + 体动 + 海拔",
        modules: "低氧联动 / 阶段 HRV / QTc / ST 趋势启用"
      },
      evidence: {
        title: "高原首夜低氧窗口的散发 PVC",
        time: "首夜 · 02:36:40",
        lead: "模拟 Lead I",
        rate: "82 bpm",
        rr: "732 ms",
        qt: "SpO₂ 88%",
        pattern: "pvc"
      }
    },

    heat: {
      title: "高温作业与热负荷恢复专项分析",
      subtitle: "作业工段、环境热暴露、体温与心率恢复",
      groups: [
        {
          title: "工段心率与恢复",
          tag: "HEAT LOAD / HRR",
          metrics: [
            ["分析心搏", "38,410", "7 h 52 min 有效作业记录"],
            ["作业平均心率", "96 bpm", "完整班次总体水平"],
            ["最慢 / 最快心率", "61 / 146 bpm", "班前 / 高热工段"],
            ["最长 RR", "1.32 s", "未见 >2.0 s 停搏"],
            ["高热工段心率漂移", "+17 bpm", "同体动水平前后比较"],
            ["1 min 恢复心率", "23 bpm", "142 → 119 bpm"],
            ["3 min 恢复心率", "46 bpm", "142 → 96 bpm"],
            ["有效联合信号", "94.6%", "ECG / 体动 / 皮温 / 环境门控"]
          ]
        },
        {
          title: "作业节律与复极",
          tag: "RHYTHM / QT / ST",
          metrics: [
            ["房早 PAC", "42", "负荷 0.11%"],
            ["室早 PVC", "68", "负荷 0.18%"],
            ["PAC / PVC 成对", "0 / 0", "未见连发事件"],
            ["AF/AFL 负荷", "0%", "未见持续候选片段"],
            [">2.0 s 停搏", "0", "最长 RR 1.32 s"],
            ["持续快速节律 / NSVT", "0 / 0", "窦性加速为主"],
            ["平均 / 最大 QTc", "406 / 437 ms", "班前与高热工段趋势"],
            ["ST 重点事件", "0", "连续趋势未触发"]
          ]
        },
        {
          title: "HRV 与环境热暴露",
          tag: "HRV / ENVIRONMENT",
          metrics: [
            ["全程 SDNN", "88 ms", "完整班次总体变异"],
            ["班前 RMSSD", "32 ms", "低热暴露稳定窗"],
            ["高热工段 RMSSD", "16 ms", "较班前下降 50%"],
            ["休息后 RMSSD", "25 ms", "恢复至班前的 78%"],
            ["LF / HF 频域组成", "702 / 248 / 2.83", "高热工段频域结构"],
            ["环境温度 / 湿度", "35.8°C / 62%", "高热工段均值"],
            ["WBGT 峰值", "30.6°C", "环境监测演示值"],
            ["核心温度峰值", "38.3°C", "专业扩展配置"]
          ]
        }
      ],
      analysis: {
        title: "作业热暴露、生理负荷与休息恢复",
        summary: "连续记录按工段和休息节点分段，心率漂移按同等工作量校正，并同步环境温湿度、WBGT 与体温变化；1/3 分钟恢复心率和 RMSSD 回升共同呈现个体恢复过程。",
        pipeline: ["工段 / 休息切分", "环境热暴露同步", "活动校正心率漂移", "节律与复极筛查", "休息后恢复评估"],
        points: [
          "高热工段同等体动水平下心率较前段漂移 17 bpm，RMSSD 降至 16 ms。",
          "进入阴凉休息区后 3 分钟心率下降 46 bpm，RMSSD 回升至 25 ms。",
          "报告同步呈现环境、作业强度和个人心电响应，支持工段与班次比较。"
        ],
        highlights: [["WBGT 峰值", "30.6°C"], ["心率漂移", "+17 bpm"], ["3 min HRR", "46 bpm"], ["休息后 RMSSD", "25 ms"]]
      },
      windows: {
        title: "作业与休息热负荷时间轴",
        columns: ["作业窗口", "心率 / HRV", "环境 / 体动", "专项分析结果"],
        rows: [
          ["班前准备 · 07:30–08:00", "68 bpm · RMSSD 32", "26.4°C · 低体动", "建立班前个人基线"],
          ["常规工段 · 08:00–10:10", "94 bpm · RMSSD 24", "31.8°C · 中体动", "负荷与工作量匹配"],
          ["高热工段 · 10:20–11:15", "111 bpm · RMSSD 16", "35.8°C · 同等体动", "出现 +17 bpm 心率漂移"],
          ["阴凉休息 · 11:15–11:25", "142 → 96 bpm", "27.2°C · 静止", "3 min HRR 46 bpm"]
        ]
      },
      trace: {
        config: "单导联 ECG + 六轴体动 + 核心温度扩展 + 环境温湿度 / WBGT",
        modules: "工段分段 / HRR / HRV / QTc / ST 趋势启用"
      },
      evidence: {
        title: "高热工段的活动校正心率漂移",
        time: "SHIFT · 10:52:18",
        lead: "模拟 Lead I",
        rate: "142 bpm",
        rr: "423 ms",
        qt: "WBGT 30.6°C",
        pattern: "tachy"
      }
    },

    lifestyle: {
      title: "生活方式干预与康养效果专项分析",
      subtitle: "干预前、中、后及随访的同口径个人响应",
      groups: [
        {
          title: "阶段心率与睡眠恢复",
          tag: "INTERVENTION / RATE",
          metrics: [
            ["分析心搏", "590,880", "21 个有效夜间记录"],
            ["基线 / 干预 / 随访夜间心率", "72 / 68 / 69 bpm", "三阶段中位水平"],
            ["最慢 / 最快心率", "48 / 119 bpm", "睡眠 / 日间活动窗口"],
            ["最长 RR", "1.86 s", "未见 >2.0 s 停搏"],
            ["入睡后心率下降", "9 → 13 bpm", "基线 → 干预阶段"],
            ["推定睡眠时长", "6 h 12 → 7 h 02", "基线 → 干预阶段"],
            ["随访推定睡眠", "6 h 48 min", "干预结束后 7 日"],
            ["有效联合信号", "95.0%", "ECG / 体动 / 干预日志门控"]
          ]
        },
        {
          title: "节律与复极阶段比较",
          tag: "RHYTHM / QT / ST",
          metrics: [
            ["PAC 负荷", "0.10 → 0.08 → 0.09%", "基线 / 干预 / 随访"],
            ["PVC 负荷", "0.24 → 0.18 → 0.20%", "基线 / 干预 / 随访"],
            ["PAC / PVC 成对", "2 / 3", "全周期事件合计"],
            ["AF/AFL 负荷", "0%", "未见持续候选片段"],
            [">2.0 s 停搏", "0", "最长 RR 1.86 s"],
            ["持续快速节律 / NSVT", "0 / 0", "未见高优先事件"],
            ["平均 QTc", "404 → 400 → 402 ms", "阶段复极趋势"],
            ["最大 QTc / ST 事件", "436 ms / 0", "重点时段支持回放"]
          ]
        },
        {
          title: "HRV 与干预应答",
          tag: "HRV / RESPONSE",
          metrics: [
            ["SDNN", "110 → 128 → 123 ms", "基线 / 干预 / 随访"],
            ["夜间 RMSSD", "28 → 36 → 34 ms", "阶段恢复变化"],
            ["pNN50", "6.2 → 9.8 → 8.9%", "阶段 NN50 比例"],
            ["LF / HF 频域组成", "2.2 → 1.6 → 1.7", "阶段频域结构"],
            ["呼吸频率", "17.4 → 15.8 /min", "稳定睡眠中位数"],
            ["干预完成度", "24 / 28 天", "呼吸 / 运动 / 作息任务"],
            ["RMSSD 相对变化", "+29%", "干预阶段相对基线"],
            ["随访保持率", "75%", "保留干预期 RMSSD 增量"]
          ]
        }
      ],
      analysis: {
        title: "个人干预响应与随访保持",
        summary: "基线、干预和随访采用相同佩戴时段与质量门控。报告对齐夜间心率、睡眠窗口、HRV、呼吸、活动及完成日志，给出改善幅度、应答类型和干预结束后的保持情况。",
        pipeline: ["干预前个人基线", "任务依从性对齐", "阶段配对比较", "个人应答分型", "随访保持评估"],
        points: [
          "干预阶段夜间 RMSSD 由 28 升至 36 ms，夜间心率由 72 降至 68 bpm。",
          "24 / 28 天完成计划任务，睡眠窗口延长 50 分钟，稳定睡眠呼吸频率下降。",
          "干预结束后 RMSSD 保持在 34 ms，保留干预期增量的 75%。"
        ],
        highlights: [["完成度", "24 / 28"], ["夜间 RMSSD", "+29%"], ["睡眠延长", "+50 min"], ["随访保持", "75%"]]
      },
      windows: {
        title: "干预前、中、后个人响应",
        columns: ["阶段窗口", "心率 / HRV", "睡眠 / 行为", "专项分析结果"],
        rows: [
          ["基线 · W0 / D1–D3", "72 bpm · RMSSD 28", "睡眠 6 h 12 · 常规作息", "建立个人参考区间"],
          ["干预中 · W2 / D14–D16", "69 bpm · RMSSD 33", "累计完成 13 / 14 · 呼吸训练", "出现早期应答"],
          ["干预结束 · W4 / D26–D28", "68 bpm · RMSSD 36", "完成 24 / 28 · 睡眠 7 h 02", "多指标同步改善"],
          ["随访 · W6 / D40–D42", "69 bpm · RMSSD 34", "睡眠 6 h 48 · 自主执行", "保持 75% RMSSD 增量"]
        ]
      },
      trace: {
        config: "单导联 ECG + 体动 + 呼吸 + 睡眠 / 干预日志",
        modules: "阶段配对 / 夜间 HRV / QTc 启用 · ST 趋势启用"
      },
      evidence: {
        title: "干预后稳定睡眠的窦性节律",
        time: "D18 · 02:06:12",
        lead: "模拟 Lead I",
        rate: "58 bpm",
        rr: "1,034 ms",
        qt: "RMSSD 41 ms",
        pattern: "sinus"
      }
    },

    research: {
      title: "科研试验与真实世界数据专项分析",
      subtitle: "受试者依从性、原始 ECG 质量、数字终点与审计交付",
      groups: [
        {
          title: "队列数据与质量门控",
          tag: "COHORT / QUALITY",
          metrics: [
            ["计划 / 有效受试者", "60 / 56", "7 日演示研究项目"],
            ["累计分析心搏", "42.6 M", "56 份有效记录"],
            ["有效信号中位数", "92.8%", "逐人质量门控后"],
            ["有效佩戴中位数", "6.6 d", "目标佩戴 7 d"],
            ["平均心率中位数", "73 bpm", "IQR 68–80 bpm"],
            ["最慢 / 最快心率范围", "41–72 / 108–176", "个体分布 bpm"],
            ["最长 RR 最大值", "3.10 s", "可回看受试者与原始波形"],
            ["ePRO 完成率", "94.0%", "事件 / 问卷同步率"]
          ]
        },
        {
          title: "队列节律与复极终点",
          tag: "RHYTHM ENDPOINTS",
          metrics: [
            ["PAC 负荷中位数", "0.18%", "IQR 0.06–0.54%"],
            ["PVC 负荷中位数", "0.21%", "IQR 0.08–0.72%"],
            ["疑似 AF/AFL", "3 人", "共 11 段候选片段"],
            ["AF 负荷 ≥1%", "1 人", "专家优先复核"],
            [">2.0 s 停搏", "2 人", "最大 RR 3.10 s"],
            ["NSVT 候选", "1 人", "代表片段已留存"],
            ["QTc 重点复核", "4 人", "按演示方案阈值入队"],
            ["ST 趋势复核", "3 人", "保留对应原始 ECG"]
          ]
        },
        {
          title: "HRV、多模态与数据交付",
          tag: "HRV / DATA PACKAGE",
          metrics: [
            ["SDNN 中位数", "118 ms", "IQR 92–141 ms"],
            ["RMSSD 中位数", "31 ms", "IQR 22–44 ms"],
            ["pNN50 中位数", "7.6%", "IQR 3.8–13.2%"],
            ["LF / HF 频域组成中位数", "1.80", "IQR 1.21–2.54"],
            ["体动数据覆盖", "98.1%", "全队列同步覆盖"],
            ["SpO₂ 子集覆盖", "91.0%", "24 人增强模块"],
            ["协议事件标记", "1,248 条", "任务、症状与用药节点"],
            ["可追溯数据包", "56 / 56", "原始数据、标签、字典与审计链"]
          ]
        }
      ],
      analysis: {
        title: "队列指标、受试者窗口与原始证据",
        summary: "研究协议统一配置任务、传感器和 ePRO 节点。交付内容包括逐人信号质量与心搏分析、队列级数字终点、缺失数据图、优先复核清单、去标识化原始数据、标签、数据字典和审计记录。",
        pipeline: ["协议与终点配置", "受试者 / 设备管理", "多模态质量门控", "数字终点计算", "数据包与审计交付"],
        points: [
          "60 名演示受试者中，完整可分析数据包 56 份，有效信号中位数 92.8%。",
          "11 段 AF/AFL 候选、长 RR、NSVT 与 QTc 事件均可由队列看板回看原始 ECG。",
          "心电、体动、SpO₂ 子集与 1,248 条协议事件使用统一时间戳和数据字典交付。"
        ],
        highlights: [["有效受试者", "56 / 60"], ["有效信号", "92.8%"], ["协议事件", "1,248"], ["可追溯数据包", "56 / 56"]]
      },
      windows: {
        title: "协议窗口与数字终点交付",
        columns: ["协议窗口", "完成情况", "ECG / 多模态数据", "数字终点输出"],
        rows: [
          ["基线 · D0", "60 / 60", "静息 ECG + ePRO", "个体基线与质量参考"],
          ["任务期 · D1–D5", "58 / 60", "ECG + 体动 + 1,036 事件", "任务响应与节律终点"],
          ["睡眠子集 · N1–N3", "22 / 24", "ECG + SpO₂ + 体动", "夜间 HRV 与心肺联动"],
          ["随访 · D7", "56 / 60", "ECG + ePRO + 212 事件", "配对终点与审计数据包"]
        ]
      },
      trace: {
        config: "模块化 ECG + 体动 + SpO₂ 子集 + ePRO / API",
        modules: "协议事件 / 队列 HRV / QTc / ST / 数据审计启用"
      },
      evidence: {
        title: "RS-024 疑似 AF/AFL 候选片段",
        time: "D4 · 10:32:14",
        lead: "模拟 Lead I",
        rate: "118 bpm",
        rr: "RR 不规则",
        qt: "候选持续 12 min",
        pattern: "af"
      }
    }
  };

  const evidenceLibrary = {
    ishne: {
      short: "ISHNE-HRS 动态心电共识",
      title: "2017 ISHNE-HRS 动态心电与外部监测专家共识",
      kind: "专家共识",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6931745/"
    },
    hrv: {
      short: "ESC/NASPE HRV 标准",
      title: "心率变异性测量、解释与应用标准",
      kind: "专业学会标准",
      url: "https://www.escardio.org/static-file/Escardio/Guidelines/Scientific-Statements/guidelines-Heart-Rate-Variability-FT-1996.pdf"
    },
    ecgAge: {
      short: "AHA 期刊 ECG-age 研究",
      title: "基于标准 12 导联 ECG 的年龄估计研究",
      kind: "同行评议研究",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7661045/"
    },
    framingham: {
      short: "Framingham 心血管风险年龄",
      title: "Framingham 一般心血管风险模型与风险年龄",
      kind: "经验证风险模型",
      url: "https://pubmed.ncbi.nlm.nih.gov/18212285/"
    },
    cdcHeartAge: {
      short: "CDC Heart Age",
      title: "CDC 心脏年龄风险沟通框架",
      kind: "公共卫生框架",
      url: "https://www.cdc.gov/vitalsigns/pdf/2015-09-vitalsigns.pdf"
    },
    chinaPar: {
      short: "China-PAR 10 年 ASCVD 风险",
      title: "中国人群动脉粥样硬化性心血管病 10 年风险预测模型",
      kind: "中国队列风险模型",
      url: "https://pubmed.ncbi.nlm.nih.gov/27682885/"
    },
    sleepHealth: {
      short: "AHA 多维睡眠健康",
      title: "AHA 多维睡眠健康科学声明",
      kind: "科学声明",
      url: "https://professional.heart.org/en/science-news/multidimensional-sleep-health-definitions-and-implications-for-cardiometabolic-health/top-things-to-know"
    },
    actigraphy: {
      short: "AASM 体动睡眠指南",
      title: "AASM 体动记录用于睡眠与昼夜节律评估指南",
      kind: "临床实践指南",
      url: "https://aasm.org/actigraphy-guideline-release/"
    },
    sleepRegularity: {
      short: "Sleep Regularity Index",
      title: "睡眠规律性指数的定义与验证研究",
      kind: "同行评议研究",
      url: "https://pubmed.ncbi.nlm.nih.gov/28607474/"
    },
    stressHrv: {
      short: "HRV 与压力综述",
      title: "HRV 用于心理压力响应评估的系统综述",
      kind: "系统综述",
      url: "https://pubmed.ncbi.nlm.nih.gov/37290411/"
    },
    pss: {
      short: "PSS 感知压力量表",
      title: "Perceived Stress Scale 感知压力量表原始验证研究",
      kind: "标准化量表",
      url: "https://pubmed.ncbi.nlm.nih.gov/6668417/"
    },
    hrr: {
      short: "运动后心率恢复 HRR",
      title: "运动后 1 分钟心率恢复与预后研究",
      kind: "经典队列研究",
      url: "https://pubmed.ncbi.nlm.nih.gov/10536127/"
    },
    exercise: {
      short: "运动强度处方声明",
      title: "运动强度、心率储备与运动处方临床实践声明",
      kind: "临床实践声明",
      url: "https://pubmed.ncbi.nlm.nih.gov/36281325/"
    },
    trainingLoad: {
      short: "IOC 训练负荷共识",
      title: "国际奥委会运动负荷与健康风险共识",
      kind: "国际专家共识",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5013087/"
    },
    sessionRpe: {
      short: "Session-RPE 训练负荷方法",
      title: "Session-RPE 用于训练内部负荷量化的原始验证研究",
      kind: "同行评议研究",
      url: "https://pubmed.ncbi.nlm.nih.gov/11708692/"
    },
    nioshFatigue: {
      short: "NIOSH 工作疲劳框架",
      title: "NIOSH 工作疲劳与监测技术实施框架",
      kind: "职业健康指南",
      url: "https://www.cdc.gov/niosh/fatigue/about/index.html"
    },
    fatigueTech: {
      short: "NIOSH 疲劳监测技术",
      title: "NIOSH 疲劳监测技术选择与验证原则",
      kind: "职业健康指南",
      url: "https://www.cdc.gov/niosh/bulletin/2021/fatigue.html"
    },
    kssPvt: {
      short: "KSS / PVT 轮班研究",
      title: "轮班工作中的 KSS 嗜睡评分与 PVT 警觉性测试",
      kind: "同行评议研究",
      url: "https://pubmed.ncbi.nlm.nih.gov/30874565/"
    },
    nasaTlx: {
      short: "NASA Task Load Index",
      title: "NASA-TLX 六维任务负荷量表",
      kind: "标准化任务量表",
      url: "https://www.nasa.gov/human-systems-integration-division/nasa-task-load-index-tlx/"
    },
    lakeLouise: {
      short: "2018 Lake Louise 评分",
      title: "2018 Lake Louise 急性高原反应症状评分共识",
      kind: "国际专家共识",
      url: "https://pubmed.ncbi.nlm.nih.gov/29583031/"
    },
    altitude: {
      short: "CDC 高原旅行医学",
      title: "CDC Yellow Book 高原旅行与高原病章节",
      kind: "旅行医学指南",
      url: "https://www.cdc.gov/yellow-book/hcp/environmental-hazards-risks/high-altitude-travel-and-altitude-illness.html"
    },
    wbgt: {
      short: "ISO 7243 WBGT",
      title: "ISO 7243:2017 热环境 WBGT 筛查标准",
      kind: "国际标准",
      url: "https://www.iso.org/standard/67188.html"
    },
    heatNiosh: {
      short: "NIOSH 高温作业标准",
      title: "NIOSH 高温与热环境职业暴露建议标准",
      kind: "职业健康标准",
      url: "https://www.cdc.gov/niosh/docs/2016-106/default.html"
    },
    psi: {
      short: "生理应变指数 PSI",
      title: "基于核心温度与心率的生理应变指数",
      kind: "经验证生理指标",
      url: "https://pubmed.ncbi.nlm.nih.gov/9688970/"
    },
    lifes8: {
      short: "AHA Life's Essential 8",
      title: "AHA Life's Essential 8 心血管健康指标体系",
      kind: "专业学会框架",
      url: "https://professional.heart.org/en/science-news/lifes-essential-8"
    },
    fdaDht: {
      short: "FDA 远程数字健康技术指南",
      title: "临床研究远程数据采集数字健康技术指南",
      kind: "监管指南",
      url: "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/digital-health-technologies-remote-data-acquisition-clinical-investigations"
    },
    v3: {
      short: "V3 数字生物标志物框架",
      title: "Verification、Analytical Validation 与 Clinical Validation 评价框架",
      kind: "同行评议框架",
      url: "https://www.nature.com/articles/s41746-020-0260-4"
    }
  };

  const reportExtensions = {
    sleep: {
      overview: {
        label: "睡眠规律性指数 SRI",
        value: "84",
        unit: "/100",
        level: "作息规律",
        tone: "good",
        comparison: "基于连续 7 夜睡眠 / 清醒窗口",
        description: "相邻日期同一时刻的睡眠与清醒状态较为稳定，并结合六维睡眠健康、夜间 HRV 和血氧事件共同解读。",
        factors: [["睡眠健康六维", "4 / 6"], ["睡眠规律性 SRI", "84 / 100"], ["夜间心率下降", "16%"], ["RMSSD 恢复", "+56%"]]
      },
      indicators: [
        { name: "睡眠健康六维达标", value: "4 / 6", status: "两项待改善", tone: "watch", meaning: "按 RU-SATED 的规律性、满意度、日间警觉、时相、效率和时长六个维度组织睡眠健康信息。", method: "项目规则统计达标维度数；本次规律性、满意度、效率与时长达标，日间警觉和睡眠时相建议优先改善。", basis: "sleepHealth", sources: ["Q", "M"] },
        { name: "睡眠规律性指数 SRI", value: "84 / 100", status: "规律", tone: "good", meaning: "同一时刻在相邻两天保持相同睡眠或清醒状态的概率，分数越高代表作息越稳定。", method: "连续 7 夜体动、睡眠日志与睡眠窗口逐分钟计算。", basis: "sleepRegularity", sources: ["A", "M"] },
        { name: "夜间 RMSSD 恢复幅度", value: "+56%", status: "恢复明确", tone: "good", meaning: "稳定睡眠 RMSSD 相对入睡前参考窗的变化，呈现夜间 HRV 回升幅度。", method: "同一受检者、同一晚、相同质量标准下的 5 分钟窗口配对。", basis: "hrv", sources: ["E", "A"] },
        { name: "血氧下降伴心率响应比例", value: "61% · 11 / 18", status: "建议复核", tone: "watch", meaning: "血氧下降事件中同步出现心率加速的比例，用于定位需要回放的夜间心肺事件。", method: "SpO₂ 下降 ≥3%、持续 ≥10 秒，且随后 30 秒内心率上升 ≥10 bpm；本次 11 / 18 个事件满足。", basis: "sleepHealth", sources: ["E", "M", "A"] }
      ],
      groupInsights: [
        { status: "记录质量达标", summary: "有效联合信号 94.8%，足以支持整夜和跨夜比较。", focus: "心率、最长 RR 与觉醒峰值均保留时间定位。" },
        { status: "未见持续高优先事件", summary: "未见持续 AF/AFL 或超过 2.0 秒停搏，散发 PAC/PVC 可逐条回放。", focus: "QTc 与 ST 结果结合原始片段复核。" },
        { status: "恢复受事件簇影响", summary: "02:12 至 03:06 的仰卧血氧事件伴心率上升，整夜恢复被局部打断。", focus: "需要睡眠分期或呼吸事件诊断时，按 PSG 或相应合规检查流程完成。" }
      ],
      references: ["sleepHealth", "actigraphy", "sleepRegularity", "hrv", "ishne"],
      appendix: [
        { title: "稳定睡眠参考窦性节律", time: "N6 · 03:02:10", lead: "模拟 Lead I", rate: "58 bpm", rr: "1,034 ms", qt: "RMSSD 46 ms", pattern: "sinus" },
        { title: "觉醒相关心率加速片段", time: "N4 · 04:36:08", lead: "模拟 Lead I", rate: "96 bpm", rr: "625 ms", qt: "大体动同步", pattern: "tachy" }
      ]
    },
    stress: {
      overview: {
        label: "心率响应半恢复时间",
        value: "18",
        unit: "min",
        level: "恢复良好",
        tone: "good",
        comparison: "高反应事件后 18 分钟回落 50%",
        description: "以事件前个人低体动参考窗为起点，结合心率响应、事件期 RMSSD、PSS-10 与夜间补偿共同解读。",
        factors: [["心率响应", "+37 bpm"], ["事件期 RMSSD", "-21%"], ["半恢复时间", "18 min"], ["PSS-10", "16 / 40"]]
      },
      indicators: [
        { name: "事件心率响应", value: "+37 bpm", status: "反应明确", tone: "watch", meaning: "事件窗口相对个人低体动基线的心率升幅，呈现急性生理激活强度。", method: "活动和呼吸背景校正后，由 71 bpm 升至 108 bpm。", basis: "stressHrv", sources: ["E", "M", "A"] },
        { name: "事件期 RMSSD 变化", value: "-21%", status: "短时下降", tone: "watch", meaning: "事件期 RMSSD 相对匹配的日间低体动参考窗变化，用于比较事件前后的 HRV。", method: "日间参考窗 24 ms，事件期 19 ms；采用稳定、无异位搏动的配对窗口。", basis: "hrv", sources: ["E", "A"] },
        { name: "心率响应半恢复时间", value: "18 min", status: "恢复较快", tone: "good", meaning: "事件心率相对峰值回落一半所需时间，便于比较不同任务和干预效果。", method: "以事件前低体动心率和事件峰值为两端计算。", basis: "stressHrv", sources: ["E", "A"] },
        { name: "感知压力量表 PSS-10", value: "16 / 40", status: "本次量表结果", tone: "neutral", meaning: "受检者对近一个月压力的主观感知，与生理响应一起阅读。", method: "标准 10 题问卷由受检者填写，结果与连续 ECG 按同一时间轴呈现。", basis: "pss", sources: ["Q"] }
      ],
      groupInsights: [
        { status: "个人基线稳定", summary: "日间与夜间分别建立个人基线，昼夜差异单独呈现。", focus: "重点关注同体动水平下的心率偏离。" },
        { status: "节律总体稳定", summary: "未见持续快速节律或持续 AF/AFL，QTc 峰值位于用药后窗口。", focus: "用药节点和 QTc 结果支持专业复核。" },
        { status: "事件可解释", summary: "两次主动标记均具备心率、HRV、呼吸和体动证据窗。", focus: "PSS-10 与事件日志用于补充主观体验。" }
      ],
      references: ["pss", "stressHrv", "hrv", "ishne"],
      appendix: [
        { title: "个人夜间恢复参考片段", time: "D2 · 02:18:20", lead: "模拟 Lead I", rate: "62 bpm", rr: "968 ms", qt: "RMSSD 38 ms", pattern: "sinus" },
        { title: "事件后恢复中段窦性节律", time: "D3 · 15:40:18", lead: "模拟 Lead I", rate: "86 bpm", rr: "698 ms", qt: "恢复 50%", pattern: "sinus" }
      ]
    },
    sport: {
      overview: {
        label: "1 分钟心率恢复 HRR1",
        value: "19",
        unit: "bpm",
        level: "负荷与恢复匹配",
        tone: "good",
        comparison: "固定恢复姿势下，峰值后 1 分钟下降 19 bpm",
        description: "连接训练冲量、目标区间、1/2 分钟心率恢复、运动节律与次日晨间 RMSSD。",
        factors: [["目标区间", "82%"], ["训练冲量 TRIMP", "68 AU"], ["HRR 1 min", "19 bpm"], ["次日 RMSSD", "33 ms"]]
      },
      indicators: [
        { name: "训练冲量 TRIMP", value: "68 AU", status: "符合本周计划", tone: "good", meaning: "把训练持续时间和相对心率强度合成为单次内部训练负荷，便于周期比较。", method: "采用 Banister TRIMP：训练时长 × 心率储备比例 × 强度权重；同步展示目标区间与 session-RPE。", basis: "trainingLoad", sources: ["E", "A", "Q"] },
        { name: "session-RPE 主观训练负荷", value: "420 AU", status: "体感与计划一致", tone: "good", meaning: "训练后的整体用力感乘以训练时长，补充心率负荷难以表达的个体体验。", method: "session-RPE 7 × 训练 60 分钟；在训练结束后按项目规定节点完成记录。", basis: "sessionRpe", sources: ["Q", "A"] },
        { name: "运动后心率恢复 HRR1 / HRR2", value: "19 / 31 bpm", status: "恢复持续", tone: "good", meaning: "停止运动后第 1 与第 2 分钟相对峰值心率的下降幅度，呈现早期恢复过程。", method: "158 bpm 分别降至 139 / 127 bpm；固定恢复姿势与冷身流程。", basis: "hrr", sources: ["E", "A"] },
        { name: "次日 RMSSD 回归", value: "+6%", status: "回到常态", tone: "good", meaning: "次日晨间 RMSSD 相对个人基线的偏离，显示高负荷后的恢复状态。", method: "33 ms 对比个人基线 31 ms；采用固定晨间稳定窗。", basis: "hrv", sources: ["E", "A"] }
      ],
      groupInsights: [
        { status: "训练覆盖完整", summary: "7 次训练具备可分析心率、体动和 GPS 数据，1 次低质量任务未纳入。", focus: "HRR 需保持相同停止方式和恢复姿势。" },
        { status: "重点片段已留存", summary: "高负荷窗出现一次室早成对，未见持续快速节律。", focus: "运动相关心电事件交由运动医学或心电专业人员复核。" },
        { status: "次日恢复充分", summary: "高负荷当夜 RMSSD 短时下降，次日回到个人常态区间。", focus: "跨次比较采用个人连续基线与一致任务条件。" }
      ],
      references: ["trainingLoad", "sessionRpe", "hrr", "hrv", "ishne"],
      appendix: [
        { title: "训练前稳定窦性节律", time: "W2-D3 · 15:42:06", lead: "模拟 Lead I", rate: "64 bpm", rr: "938 ms", qt: "QTc 401 ms", pattern: "sinus" },
        { title: "运动后 2 分钟恢复片段", time: "W2-D3 · 16:51:24", lead: "模拟 Lead I", rate: "127 bpm", rr: "472 ms", qt: "HRR2 31 bpm", pattern: "tachy" }
      ]
    },
    shift: {
      overview: {
        label: "Karolinska 嗜睡评分 KSS",
        value: "7",
        unit: "/9",
        level: "明显困倦",
        tone: "watch",
        comparison: "第二夜班后半程达到本周期峰值",
        description: "结合班间睡眠缺口、PVT 反应延迟、Raw NASA-TLX 任务负荷与连续心率 / HRV 变化。",
        factors: [["班间睡眠", "5 h 18"], ["KSS", "7 / 9"], ["PVT 延迟", "6 次"], ["Raw TLX", "64 / 100"]]
      },
      indicators: [
        { name: "班间睡眠缺口", value: "1 h 44", status: "需要补偿", tone: "watch", meaning: "班间推定睡眠相对个人常态睡眠时长的差值，表示可用恢复时间不足。", method: "5 h 18 min 对比个人 7 h 02 min 基线；由体动与日志估计。", basis: "nioshFatigue", sources: ["M", "A"] },
        { name: "Karolinska 嗜睡评分 KSS", value: "7 / 9", status: "明显困倦", tone: "watch", meaning: "值勤人员对当前困倦程度的即时自评，与生理和绩效指标配合使用。", method: "班前、班中和班后固定节点完成单题量表。", basis: "kssPvt", sources: ["Q"] },
        { name: "PVT 注意力迟缓次数", value: "6 次", status: "较班前增加", tone: "watch", meaning: "简短反应时任务中反应时间不低于 500 ms 的次数，用于观察持续注意变化。", method: "班后完成 5 分钟 PVT，并与个人班前结果比较。", basis: "kssPvt", sources: ["Q"] },
        { name: "Raw NASA-TLX 任务负荷", value: "64 / 100", status: "负荷偏高", tone: "watch", meaning: "从脑力、体力、时间压力、表现、努力和挫折六个维度记录本班次主观工作负荷。", method: "六个维度取未加权平均分，与 KSS、PVT、睡眠和连续心电共同解读。", basis: "nasaTlx", sources: ["Q"] }
      ],
      groupInsights: [
        { status: "夜班负荷升高", summary: "同等活动量下心率较日间基线高 13 bpm，连续高激活共 3 段。", focus: "班次、体动和光照按统一时间轴解释。" },
        { status: "未见持续高优先节律", summary: "一次短阵室上速位于高激活期，已保留事件前后条带。", focus: "组织端呈现匿名群体趋势，个人结果纳入健康支持流程。" },
        { status: "恢复债可量化", summary: "班间睡眠偏短且 RMSSD 未完全回归，恢复夜后逐步恢复。", focus: "KSS 和 PVT 补充睡意与警觉性信息。" }
      ],
      references: ["nioshFatigue", "fatigueTech", "kssPvt", "nasaTlx", "actigraphy", "hrv"],
      appendix: [
        { title: "第一班前个人参考片段", time: "N1 · 18:42:10", lead: "模拟 Lead I", rate: "66 bpm", rr: "909 ms", qt: "RMSSD 30 ms", pattern: "sinus" },
        { title: "恢复夜稳定睡眠片段", time: "D3 · 02:28:54", lead: "模拟 Lead I", rate: "56 bpm", rr: "1,071 ms", qt: "RMSSD 35 ms", pattern: "sinus" }
      ]
    },
    altitude: {
      overview: {
        label: "Lake Louise 高原症状评分",
        value: "4",
        unit: "/12",
        level: "重点观察",
        tone: "watch",
        comparison: "伴头痛，首夜为本周期重点窗口",
        description: "症状评分与首夜平均 SpO₂、静息心率升幅和 72 小时 RMSSD 回归同步呈现。",
        factors: [["Lake Louise", "4 / 12"], ["首夜平均 SpO₂", "88%"], ["首夜静息心率", "+24%"], ["RMSSD 缺口恢复", "56%"]]
      },
      indicators: [
        { name: "Lake Louise 高原症状评分", value: "4 / 12", status: "重点观察", tone: "watch", meaning: "由头痛、胃肠症状、疲劳和头晕组成的国际通用急性高原反应症状评分。", method: "抵达后与每日晨间自评；本例伴头痛，纳入现场医疗观察。", basis: "lakeLouise", sources: ["Q"] },
        { name: "首夜平均 SpO₂", value: "88%", status: "低于平原基线", tone: "watch", meaning: "首夜平均血氧水平，与海拔、症状、个人平原基线和同伴分布共同阅读。", method: "连续 SpO₂ 质量门控后计算；海拔 3,650 m，平原基线 97%。", basis: "altitude", sources: ["M"] },
        { name: "首夜静息心率升幅", value: "+24%", status: "首夜升高", tone: "watch", meaning: "高原首夜低体动静息心率相对平原个人基线的升幅。", method: "82 bpm 对比 66 bpm；排除活动和明显节律事件。", basis: "altitude", sources: ["E", "M", "A"] },
        { name: "72 小时 RMSSD 缺口恢复", value: "56%", status: "逐步恢复", tone: "good", meaning: "首夜 RMSSD 相对平原基线的缺口，在 72 小时内已恢复的比例。", method: "(30−25) / (34−25)=56%；平原、首夜与 72 h 采用相同夜间窗口。", basis: "hrv", sources: ["E", "A"] }
      ],
      groupInsights: [
        { status: "首夜负荷最高", summary: "首夜平均 SpO₂ 88%，静息心率较平原上升 24%。", focus: "高原适应以 3 至 5 天连续变化和症状为核心。" },
        { status: "节律变化可回放", summary: "首夜 PAC/PVC 负荷上升，72 小时后回落，未见持续高优先节律。", focus: "异常节律与症状窗口保留原始 ECG。" },
        { status: "适应方向改善", summary: "SpO₂、静息心率与 RMSSD 在 48 至 72 小时同步改善。", focus: "急性高原病判断依赖症状和现场医疗评估。" }
      ],
      references: ["lakeLouise", "altitude", "hrv", "ishne"],
      appendix: [
        { title: "平原低体动参考片段", time: "BASE · 02:06:18", lead: "模拟 Lead I", rate: "66 bpm", rr: "909 ms", qt: "SpO₂ 97%", pattern: "sinus" },
        { title: "高原第 3 夜恢复片段", time: "H72 · 02:12:40", lead: "模拟 Lead I", rate: "74 bpm", rr: "811 ms", qt: "SpO₂ 92%", pattern: "sinus" }
      ]
    },
    heat: {
      overview: {
        label: "生理应变指数 PSI",
        value: "5.9",
        unit: "/10",
        level: "中度偏高",
        tone: "watch",
        comparison: "高热重防护工段达到本班次峰值",
        description: "专业配置下由核心温度与心率计算，并与 WBGT、工作量和休息恢复联合解释。",
        factors: [["WBGT 峰值", "30.6°C"], ["核心温度", "38.3°C"], ["PSI 计算窗心率", "142 bpm"], ["3 min HRR", "46 bpm"]]
      },
      indicators: [
        { name: "生理应变指数 PSI", value: "5.9 / 10", status: "中度偏高", tone: "watch", meaning: "核心温度与心率等权计算的 0 至 10 分热应变指标，用于专业高温监测配置。", method: "核心温度 37.0→38.3°C，心率 68→142 bpm；按 Moran PSI 公式计算。", basis: "psi", sources: ["E", "M", "A"] },
        { name: "湿球黑球温度 WBGT", value: "30.6°C", status: "需结合工况", tone: "watch", meaning: "综合温度、湿度、辐射和空气流动的环境热负荷筛查指标。", method: "现场 WBGT 仪实测；结合工作量、服装和热适应状态确定措施。", basis: "wbgt", sources: ["M"] },
        { name: "3 分钟恢复心率", value: "46 bpm", status: "恢复明确", tone: "good", meaning: "进入休息区后 PSI 计算窗心率在 3 分钟内的下降幅度，用于评估休息点效果。", method: "142 bpm 降至 96 bpm；固定休息姿势和测量节点。", basis: "heatNiosh", sources: ["E", "A"] },
        { name: "活动校正心率漂移", value: "+17 bpm", status: "热负荷增加", tone: "watch", meaning: "相同工作量下，随热暴露延长出现的额外心率升高。", method: "体动、工段和环境同步后，与前一常规工段比较。", basis: "heatNiosh", sources: ["E", "M", "A"] }
      ],
      groupInsights: [
        { status: "高热段负荷集中", summary: "高热工段 PSI 计算窗心率 142 bpm，活动校正后仍有 17 bpm 漂移。", focus: "环境和个体负荷需同时呈现。" },
        { status: "节律总体稳定", summary: "未见持续 AF/AFL 或 NSVT，QTc 和 ST 未触发重点事件。", focus: "高温相关不适仍按现场应急流程处理。" },
        { status: "休息效果可见", summary: "阴凉休息 3 分钟心率下降 46 bpm，RMSSD 回升至班前的 78%。", focus: "具备核心温度与心率同步数据时输出 PSI。" }
      ],
      references: ["wbgt", "heatNiosh", "psi", "ishne", "hrv"],
      appendix: [
        { title: "班前低热暴露参考片段", time: "SHIFT · 07:42:16", lead: "模拟 Lead I", rate: "68 bpm", rr: "882 ms", qt: "WBGT 24.8°C", pattern: "sinus" },
        { title: "阴凉休息 3 分钟恢复片段", time: "SHIFT · 11:18:22", lead: "模拟 Lead I", rate: "96 bpm", rr: "625 ms", qt: "HRR3 46 bpm", pattern: "tachy" }
      ]
    },
    lifestyle: {
      overview: {
        label: "心血管风险年龄",
        value: "43",
        unit: "岁",
        level: "高于实龄 4 岁",
        tone: "watch",
        comparison: "实际年龄 39 岁",
        description: "采用 Framingham 风险年龄方法，由年龄、性别、血压、治疗、吸烟、糖尿病和 BMI 计算。",
        factors: [["实龄", "39 岁"], ["风险年龄差", "+4 岁"], ["Life's Essential 8", "76 / 100"], ["China-PAR 10 年风险", "3.8%"]]
      },
      indicators: [
        { name: "心血管风险年龄", value: "43 岁", status: "高于实龄 4 岁", tone: "watch", meaning: "把综合心血管风险换算为具有相同风险的健康人年龄，便于理解风险差距。", method: "Framingham 非实验室模型 v2008；男，39 岁，SBP 132 mmHg（未治疗），不吸烟，无糖尿病，BMI 25.6；计算日期 2026-07-20。", basis: "framingham", sources: ["R"] },
        { name: "Life's Essential 8", value: "76 / 100", status: "良好", tone: "good", meaning: "从饮食、活动、烟草、睡眠、体重、血脂、血糖和血压评价整体心血管健康。", method: "八项分值为 72 / 80 / 100 / 68 / 74 / 78 / 71 / 65，按 AHA 方法取平均。", basis: "lifes8", sources: ["Q", "R"] },
        { name: "夜间 RMSSD 改善", value: "+29%", status: "改善明确", tone: "good", meaning: "干预阶段夜间 RMSSD 相对基线的变化，用于观察个体 HRV 应答。", method: "28 ms 升至 36 ms；三个阶段采用相同夜间窗口。", basis: "hrv", sources: ["E", "A"] },
        { name: "China-PAR 10 年 ASCVD 风险", value: "3.8%", status: "持续管理", tone: "neutral", meaning: "基于中国人群队列建立的 10 年动脉粥样硬化性心血管病风险估计。", method: "China-PAR 模型；华北，腰围 88 cm，SBP 132 mmHg，TC 5.2、HDL-C 1.2 mmol/L，不吸烟，无糖尿病及早发家族史。", basis: "chinaPar", sources: ["R"] }
      ],
      groupInsights: [
        { status: "夜间恢复改善", summary: "干预阶段夜间心率下降 4 bpm，推定睡眠延长 50 分钟。", focus: "阶段比较保持相同佩戴任务和质量门控。" },
        { status: "心电趋势稳定", summary: "PAC/PVC 负荷轻度下降，未见持续 AF/AFL 或高优先事件。", focus: "心血管风险年龄采用完整临床风险变量计算。" },
        { status: "应答多数保持", summary: "夜间 RMSSD 提升 29%，随访保留改善幅度的 75%。", focus: "Framingham 一般 CVD 风险年龄与 China-PAR ASCVD 风险分别呈现。" }
      ],
      references: ["chinaPar", "framingham", "cdcHeartAge", "lifes8", "hrv", "ishne"],
      appendix: [
        { title: "干预前夜间参考片段", time: "D4 · 02:08:42", lead: "模拟 Lead I", rate: "64 bpm", rr: "938 ms", qt: "RMSSD 28 ms", pattern: "sinus" },
        { title: "随访夜间保持片段", time: "D40 · 02:14:08", lead: "模拟 Lead I", rate: "61 bpm", rr: "984 ms", qt: "RMSSD 34 ms", pattern: "sinus" }
      ]
    },
    research: {
      reportMeta: {
        subject: "示例研究队列 · 60 名受试者",
        quality: "有效信号中位数 92.8%"
      },
      overview: {
        label: "可分析数据完整度",
        value: "94.8",
        unit: "%",
        level: "达到方案阈值",
        tone: "good",
        comparison: "56 / 60 份完整可追溯数据包",
        description: "按信号、任务窗口和受试者分层统计，并同步呈现时间校准、终点复现与数据包验收结果。",
        factors: [["数据完整度", "94.8%"], ["最大同步偏差", "0.4 min"], ["终点复现率", "100%"], ["完整数据包", "56 / 60"]]
      },
      indicators: [
        { name: "可分析数据完整度", value: "94.8%", status: "达到方案阈值", tone: "good", meaning: "计划采集时间中通过质量审核且可用于预设终点计算的比例。", method: "按信号、传感器、任务窗和受试者分层统计；方案阈值 90%。", basis: "fdaDht", sources: ["A"] },
        { name: "最大实测同步偏差", value: "0.4 min", status: "小于 1 min 限值", tone: "good", meaning: "ECG、扩展传感器与 ePRO 事件在统一时间轴上的最大实测时间差。", method: "设备时钟、服务器时间戳和事件日志三方核对；方案限值 1 min。", basis: "fdaDht", sources: ["A"] },
        { name: "数字终点复现率", value: "100%", status: "锁定规则复算一致", tone: "good", meaning: "锁定输入、参数与版本后，独立重算结果与交付终点一致的比例。", method: "对预设终点执行独立复算，并核对输入哈希、参数版本和结果表。", basis: "v3", sources: ["A"] },
        { name: "受试者数据包完整率", value: "93.3%", status: "56 / 60", tone: "good", meaning: "全部入组对象中，具备原始数据、质量标签、派生表、事件表和审计记录的比例。", method: "按预设交付清单逐项验收；可分析对象 56 / 56 均已形成完整数据包。", basis: "fdaDht", sources: ["A"] }
      ],
      groupInsights: [
        { status: "队列质量达标", summary: "有效信号中位数 92.8%，56 名受试者形成完整数据包。", focus: "缺失与低质量区间在个体和队列层面同时保留。" },
        { status: "高价值事件可下钻", summary: "AF/AFL、长 RR、NSVT、QTc 与 ST 候选均可回到受试者原始片段。", focus: "候选事件与专业审核结论分层保存。" },
        { status: "终点可复现", summary: "原始数据、派生指标、数据字典和算法版本具备统一审计链。", focus: "研究方案与统计分析计划共同定义正式阈值。" }
      ],
      references: ["fdaDht", "v3", "ishne", "hrv"],
      appendix: [
        { title: "RS-011 稳定窦性参考片段", time: "D2 · 09:20:14", lead: "模拟 Lead I", rate: "72 bpm", rr: "833 ms", qt: "质量 98%", pattern: "sinus" },
        { title: "RS-036 室早候选复核片段", time: "D5 · 14:08:46", lead: "模拟 Lead I", rate: "84 bpm", rr: "PVC 单发", qt: "审核已完成", pattern: "pvc" }
      ]
    }
  };

  Object.entries(reportExtensions).forEach(([scene, extension]) => {
    const profile = profiles[scene];
    if (!profile) return;
    const baseEvidence = profile.evidence;
    Object.assign(profile, extension);
    profile.appendix = [baseEvidence, ...(extension.appendix || [])];
    profile.groups = profile.groups.map((group, index) => ({
      ...group,
      insight: extension.groupInsights?.[index] || null
    }));
  });

  window.MetaEvidenceLibrary = Object.freeze(evidenceLibrary);
  window.MetaReportProfiles = Object.freeze(profiles);
})();
