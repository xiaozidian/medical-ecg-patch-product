(() => {
  "use strict";

  const sources = {
    sri: { level: "B", title: "Sleep Regularity Index", organization: "Scientific Reports", url: "https://pubmed.ncbi.nlm.nih.gov/28607474/" },
    rusated: { level: "B", title: "RU-SATED 多维睡眠健康框架", organization: "Sleep Health", url: "https://pubmed.ncbi.nlm.nih.gov/28923164/" },
    actigraphy: { level: "A", title: "AASM 临床体动记录指南", organization: "American Academy of Sleep Medicine", url: "https://pubmed.ncbi.nlm.nih.gov/29991437/" },
    pss: { level: "B", title: "Perceived Stress Scale", organization: "Journal of Health and Social Behavior", url: "https://pubmed.ncbi.nlm.nih.gov/6668417/" },
    hrvStress: { level: "B", title: "HRV 与心理压力系统综述", organization: "Frontiers in Psychiatry", url: "https://pubmed.ncbi.nlm.nih.gov/37290411/" },
    hrv: { level: "A", title: "心率变异性测量、解释与应用标准", organization: "ESC / NASPE", url: "https://www.escardio.org/static-file/Escardio/Guidelines/Scientific-Statements/guidelines-Heart-Rate-Variability-FT-1996.pdf" },
    trimp: { level: "B", title: "训练负荷监测与 TRIMP", organization: "Sports Medicine", url: "https://pubmed.ncbi.nlm.nih.gov/19193951/" },
    sessionRpe: { level: "B", title: "Session-RPE 训练负荷方法", organization: "Journal of Strength and Conditioning Research", url: "https://pubmed.ncbi.nlm.nih.gov/11708692/" },
    hrr: { level: "B", title: "运动后心率恢复研究", organization: "New England Journal of Medicine", url: "https://pubmed.ncbi.nlm.nih.gov/10536127/" },
    kss: { level: "B", title: "KSS 与 PVT 警觉性验证", organization: "Sleep", url: "https://pubmed.ncbi.nlm.nih.gov/30874565/" },
    niosh: { level: "A", title: "工作疲劳风险框架", organization: "NIOSH", url: "https://www.cdc.gov/niosh/fatigue/about/index.html" },
    nasaTlx: { level: "B", title: "NASA Task Load Index", organization: "NASA Human Systems Integration Division", url: "https://www.nasa.gov/human-systems-integration-division/nasa-task-load-index-tlx/" },
    lakeLouise: { level: "A", title: "2018 Lake Louise 高原评分共识", organization: "Wilderness & Environmental Medicine", url: "https://pubmed.ncbi.nlm.nih.gov/29583031/" },
    altitudePhysiology: { level: "A", title: "High-Altitude Travel and Altitude Illness", organization: "CDC Yellow Book", url: "https://www.cdc.gov/yellow-book/hcp/environmental-hazards-risks/high-altitude-travel-and-altitude-illness.html" },
    wbgt: { level: "A", title: "ISO 7243:2017 WBGT", organization: "International Organization for Standardization", url: "https://www.iso.org/standard/67188.html" },
    psi: { level: "B", title: "Physiological Strain Index", organization: "American Journal of Physiology", url: "https://pubmed.ncbi.nlm.nih.gov/9688970/" },
    lifes8: { level: "A", title: "Life's Essential 8", organization: "American Heart Association", url: "https://professional.heart.org/en/science-news/lifes-essential-8" },
    framingham: { level: "B", title: "Framingham 一般心血管风险与风险年龄模型", organization: "Circulation", url: "https://pubmed.ncbi.nlm.nih.gov/18212285/" },
    chinaPar: { level: "B", title: "China-PAR 10 年 ASCVD 风险模型", organization: "Circulation", url: "https://pubmed.ncbi.nlm.nih.gov/27682885/" },
    fdaDht: { level: "A", title: "临床试验远程数字健康数据采集指南", organization: "U.S. FDA", url: "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/digital-health-technologies-remote-data-acquisition-clinical-investigations" },
    v3: { level: "B", title: "V3 数字医学验证框架", organization: "npj Digital Medicine", url: "https://www.nature.com/articles/s41746-020-0260-4" }
  };

  const metric = (formalName, displayName, value, explanation, source, inputs, calculation, interpretation, levelOverride = "") => ({
    formalName,
    displayName,
    value,
    explanation,
    evidenceLevel: levelOverride || sources[source].level,
    source,
    inputs,
    calculation,
    interpretation
  });

  const brochure = {
    sleep: {
      slogan: "一晚看结果，七晚看规律",
      promise: "把入睡、夜间事件、恢复和作息规律放在同一张时间轴上。",
      primary: { label: "睡眠规律度", value: "84", unit: "/100", note: "七夜作息较稳定" },
      rhythm: [
        ["周一", "23:18", "06:54", 86], ["周二", "23:42", "07:08", 82], ["周三", "23:26", "06:51", 88],
        ["周四", "00:08", "07:22", 69], ["周五", "23:37", "07:04", 80], ["周六", "00:14", "07:48", 65], ["周日", "23:31", "06:59", 87]
      ],
      dimensions: [
        ["规律 Regularity", "84", "入睡与起床时点的一致程度"],
        ["满意 Satisfaction", "良好", "晨间自评与夜间恢复共同阅读"],
        ["警觉 Alertness", "待改善", "起床后清醒感与夜间事件负荷"],
        ["时机 Timing", "偏晚", "睡眠窗口与个人作息目标的匹配"],
        ["效率 Efficiency", "93%", "推定睡眠占卧床窗口的比例"],
        ["时长 Duration", "7 h 06", "七夜中位睡眠时长"]
      ],
      metrics: [
        metric("Sleep Regularity Index", "睡眠规律度", "84 / 100", "衡量相邻时点处于相同睡眠或清醒状态的概率。", "sri", "连续睡眠/清醒序列", "逐时点比较相邻两天的睡眠状态一致性。", "更适合观察连续多夜作息规律，不替代睡眠分期。"),
        metric("RU-SATED Sleep Health", "六维睡眠健康", "4 / 6 良好", "从规律、满意、警觉、时机、效率和时长解释整体睡眠健康。", "rusated", "睡眠日志、问卷、睡眠窗口", "六个维度按预设口径分别呈现。", "用于快速理解睡眠问题位于哪个维度。"),
        metric("Nocturnal RMSSD Change", "夜间恢复增幅", "+56%", "比较入睡前与稳定睡眠窗口的 RMSSD 变化。", "hrv", "连续 RR、体动、睡眠窗口", "(睡眠 RMSSD−入睡前 RMSSD) / 入睡前 RMSSD。", "同一人的连续多夜变化比单次横向比较更有意义。"),
        metric("SpO₂–HR Coupled Events", "低氧心率联动", "61% · 11 / 18", "统计血氧下降事件中伴随同期心率加速的次数与比例。", "actigraphy", "SpO₂、ECG、体位、体动", "以血氧事件为中心建立前后心率响应窗。", "帮助定位需要回放的夜间事件与体位背景。", "C")
      ],
      deployment: ["连续 3–7 夜", "ECG + 体动为基础", "增强版叠加 SpO₂ / 呼吸 / 体位", "单夜报告 + 七夜趋势报告"],
      reportTitle: "夜间恢复与睡眠规律报告",
      reportLine: "先读睡眠规律、六维健康和夜间恢复，再查看节律事件与原始波形。"
    },
    stress: {
      slogan: "看见压力，也看见恢复",
      promise: "把真实任务中的生理激活、恢复速度和夜间补偿连续记录下来。",
      primary: { label: "心率半恢复时间", value: "18", unit: "min", note: "事件响应衰减至一半" },
      events: [
        ["基线", 71, 24, "低体动参考"], ["会议 A", 108, 19, "明显响应"], ["18 min", 86, 24, "恢复一半"], ["90 min", 74, 28, "接近基线"], ["当夜", 62, 38, "夜间补偿"]
      ],
      matrix: [
        ["主观压力低 / 生理反应低", "稳定任务", "保持现有节奏"],
        ["主观压力高 / 生理反应低", "主观负担突出", "关注任务体验与睡眠"],
        ["主观压力低 / 生理反应高", "隐性激活", "复核活动、咖啡因与事件"],
        ["主观压力高 / 生理反应高", "重点恢复窗口", "安排恢复并连续观察"]
      ],
      metrics: [
        metric("Perceived Stress Scale-10", "感知压力分", "16 / 40", "记录近一个月对不可控、不可预测和超负荷感受的主观评价。", "pss", "PSS-10 标准问卷", "按标准反向计分题与总分规则计算。", "与事件生理响应并列，不用单一问卷代替连续观察。"),
        metric("Event HR Response", "事件心率响应", "+37 bpm", "同等低体动条件下，事件期相对个人日间基线的心率升幅。", "hrvStress", "ECG、体动、事件标记", "事件峰值减去事件前匹配基线。", "用于比较同类任务的响应强度。"),
        metric("RMSSD Event Change", "事件恢复弹性", "−21%", "事件期 RMSSD 相对匹配基线的变化幅度。", "hrvStress", "NN 间期、体动、事件窗口", "(事件 RMSSD−基线 RMSSD) / 基线 RMSSD。", "需要在稳定节律、相近活动和一致窗口下比较。"),
        metric("Heart-rate Half-recovery Time", "心率半恢复时间", "18 min", "心率从事件峰值回落至峰值响应一半所需的时间。", "hrvStress", "事件前基线、峰值、连续心率", "求解 HR≤基线+(峰值−基线)/2 的首次持续时点。", "作为透明产品指标比较同类任务和干预前后变化。", "C")
      ],
      deployment: ["连续 5–7 天", "ECG + 体动 + 事件标记", "可选呼吸 / EDA", "个人报告与匿名项目视图"],
      reportTitle: "压力反应与自主神经恢复报告",
      reportLine: "主观感受、任务事件、生理响应与恢复速度按同一时间轴解读。"
    },
    sport: {
      slogan: "训练负荷够不够，恢复能不能跟上",
      promise: "把训练区间、内部负荷、运动后恢复和次日准备度连成一个周期。",
      primary: { label: "1 分钟心率恢复", value: "19", unit: "bpm", note: "峰值后首分钟下降幅度" },
      session: [
        ["热身", 10, 98, "进入状态"], ["目标训练", 32, 146, "82% 达标"], ["峰值", 6, 158, "重点窗口"], ["恢复 1 min", 1, 139, "HRR1 19"], ["恢复 2 min", 1, 127, "HRR2 31"]
      ],
      week: [
        ["D1", 52, 34], ["D2", 0, 37], ["D3", 68, 26], ["D4", 24, 31], ["D5", 71, 27], ["D6", 0, 35], ["D7", 39, 33]
      ],
      metrics: [
        metric("Banister Training Impulse", "训练冲量", "68 AU", "把训练时长和相对心率强度合成一次内部训练负荷。", "trimp", "训练时长、静息/峰值心率、连续心率", "时长 × 心率储备比例 × 强度权重。", "适合在同一人的连续训练周期内比较。"),
        metric("Session Rating of Perceived Exertion", "主观训练负荷", "420 AU", "把训练后的整体用力感与训练时长相乘。", "sessionRpe", "session-RPE、训练时长", "RPE × 训练分钟数。", "与心率负荷互补，反映外部计划在个体上的体感。"),
        metric("Heart Rate Recovery (1/2 min)", "运动后心率恢复", "19 / 31 bpm", "停止运动后第 1 与第 2 分钟相对峰值心率的下降幅度。", "hrr", "峰值心率、固定姿势恢复心率", "HRpeak−HR1min；HRpeak−HR2min。", "跨次比较需保持停止方式、冷身与姿势一致。"),
        metric("Next-day RMSSD Deviation", "次日恢复偏离", "+6%", "次日固定晨间窗口相对个人 RMSSD 基线的偏离。", "hrv", "晨间 RR、个人滚动基线", "(当日 RMSSD−个人基线)/个人基线。", "用于支持教练复盘，不单独决定训练处方。", "C")
      ],
      deployment: ["连续 7–28 天", "ECG + 体动 / GPS", "可接入配速、功率与训练计划", "运动员报告 + 教练周期视图"],
      reportTitle: "训练负荷与恢复准备度报告",
      reportLine: "单次训练看区间与 HRR，训练周期看负荷—恢复匹配和节律证据。"
    },
    shift: {
      slogan: "找到一个班次中最需要保护的时段",
      promise: "覆盖班前、值勤、通勤、睡眠与再上岗，识别警觉性下降和恢复缺口。",
      primary: { label: "Karolinska 嗜睡评分", value: "7", unit: "/9", note: "第二夜班后半程" },
      clock: [
        ["18:00", "班前", 3, 66], ["22:00", "值勤前段", 4, 74], ["02:00", "值勤后段", 7, 86],
        ["07:30", "通勤", 8, 91], ["09:00", "班后睡眠", 2, 58], ["17:00", "再上岗", 5, 72]
      ],
      privacy: [
        ["个人端", "KSS、PVT、睡眠缺口、心率/HRV 与事件波形"],
        ["职业健康端", "授权后的个体支持清单与复测进度"],
        ["组织端", "匿名班组时段热图、完成率和恢复覆盖"],
        ["医疗端", "重点节律与症状窗口的专业复核"]
      ],
      metrics: [
        metric("Karolinska Sleepiness Scale", "即时困倦度", "7 / 9", "用单题量表记录当前从清醒到非常困倦的状态。", "kss", "固定节点 KSS", "采用 1–9 分标准分级。", "适合班前、班中、班后重复测量。"),
        metric("Psychomotor Vigilance Task", "注意力迟缓次数", "6 次", "短时反应任务中反应时间不低于 500 ms 的次数。", "kss", "5 分钟 PVT 反应时", "统计预设阈值以上反应并与个人班前基线比较。", "用于观察持续注意变化，与 KSS 和睡眠共同阅读。"),
        metric("Raw NASA Task Load Index", "本班任务负荷", "64 / 100", "从脑力、体力、时间压力、表现、努力和挫折六维记录任务负担。", "nasaTlx", "六维自评", "六个维度取未加权平均分。", "帮助定位负荷来源，便于调整排班和任务设计。"),
        metric("Inter-shift Sleep Gap", "班间睡眠缺口", "1 h 44", "班间推定睡眠相对个人常态睡眠的差值。", "actigraphy", "体动、睡眠日志、个人基线", "个人常态时长减去本次班间睡眠时长。", "作为透明的恢复缺口指标与 HRV 回归共同呈现。", "C")
      ],
      deployment: ["连续 36–72 小时或 7–14 天", "ECG + 体动 + 班表/睡眠日志", "固定节点 KSS / PVT / TLX", "个人隐私报告 + 匿名班组视图"],
      reportTitle: "轮班负荷与警觉恢复报告",
      reportLine: "先看班次风险时段，再读睡眠缺口、警觉性和心电恢复，组织端仅呈现匿名结果。"
    },
    altitude: {
      slogan: "抵达只是开始，首夜最值得关注",
      promise: "用平原基线、症状、血氧和连续心电呈现抵达后 72 小时的适应轨迹。",
      primary: { label: "Lake Louise 高原评分", value: "4", unit: "/12", note: "伴头痛，首夜重点观察" },
      stages: [
        ["平原基线", 50, 97, 66, 34], ["抵达 6 h", 3650, 91, 80, 27], ["首夜", 3650, 88, 82, 25],
        ["48 h", 3650, 90, 77, 28], ["72 h", 3650, 92, 74, 30]
      ],
      field: [
        ["症状评分", "每日晨间与症状出现时完成"],
        ["首夜联合趋势", "SpO₂、静息心率、RMSSD 与节律事件"],
        ["同活动量比较", "排除步行与登高造成的心率差异"],
        ["72 小时回归", "比较恢复方向与重点人员"]
      ],
      metrics: [
        metric("2018 Lake Louise Score", "高原症状分", "4 / 12", "由头痛、胃肠症状、疲劳和头晕构成的急性高原反应症状评分。", "lakeLouise", "标准问卷与头痛条件", "四项症状按 0–3 分累计。", "评分与症状严重度、海拔和现场医疗评估共同使用。"),
        metric("Nocturnal Oxygen Saturation", "首夜血氧", "88%", "抵达高原后的首夜平均血氧，与平原个人基线比较。", "altitudePhysiology", "连续 SpO₂、信号质量", "质量门控后计算稳定睡眠窗口均值。", "用于描述低氧暴露，不单独判定急性高原病。"),
        metric("Resting HR Compensation", "静息心率代偿", "+24%", "同等低体动条件下首夜静息心率相对平原基线的升幅。", "altitudePhysiology", "ECG、体动、平原基线", "(首夜静息 HR−平原 HR)/平原 HR。", "体现低氧环境下的个体心率响应。", "C"),
        metric("RMSSD Deficit Recovery", "72 小时恢复进度", "56%", "首夜 RMSSD 缺口在 72 小时内恢复的比例。", "hrv", "平原、首夜与 72 h 固定夜间窗", "(72h−首夜)/(平原−首夜)。", "作为透明趋势指标呈现适应方向。", "C")
      ],
      deployment: ["平原 24–48 h + 高原 72 h", "ECG + SpO₂ + 体动 + 海拔", "每日 Lake Louise 症状记录", "个人适应报告 + 现场重点清单"],
      reportTitle: "高原低氧适应与首夜观察报告",
      reportLine: "症状评分居首，血氧、心率代偿与 HRV 回归解释适应过程，重点事件附原始心电。"
    },
    heat: {
      slogan: "同样的工作量，热让心脏多承担了多少",
      promise: "同步环境、工段、活动和心率，评估热暴露中的生理应变与休息效果。",
      primary: { label: "生理应变指数 PSI", value: "5.9", unit: "/10", note: "专业配置：核心温度 + 心率" },
      workrest: [
        ["班前", 24.8, 68, 37.0, "基线"], ["工段 A", 28.9, 118, 37.7, "负荷上升"], ["工段 B", 30.6, 142, 38.3, "峰值"],
        ["休息 3 min", 26.2, 96, 38.1, "快速恢复"], ["班后", 25.1, 78, 37.5, "继续回落"]
      ],
      tiers: [
        ["基础版", "ECG + 体动 + WBGT", "环境负荷、活动校正心率漂移、休息后 HRR"],
        ["专业版", "基础版 + 核心温度", "Moran PSI、工段峰值与恢复过程"],
        ["项目版", "专业版 + 工段/班组", "匿名工段热图、休息点效果与项目周报"]
      ],
      metrics: [
        metric("Wet Bulb Globe Temperature", "环境热负荷", "30.6°C", "综合空气温度、湿度、辐射和空气流动的现场热环境指标。", "wbgt", "WBGT 仪与工段时间", "按 ISO 7243 场景配置采集。", "需要结合工作量、服装和热适应状态确定行动。"),
        metric("Physiological Strain Index", "生理应变指数", "5.9 / 10", "由核心温度和心率等权构成的 0–10 分生理应变指标。", "psi", "核心温度、心率、各自基线", "5×(Tt−T0)/(39.5−T0)+5×(HRt−HR0)/(180−HR0)。", "仅在核心温度与心率同步可靠时输出。"),
        metric("Activity-adjusted HR Drift", "热致心率漂移", "+17 bpm", "相同活动量下，热暴露延长带来的额外心率升高。", "wbgt", "ECG、体动、工段、WBGT", "匹配活动强度后比较早期与后期稳定窗。", "把任务强度和热环境对心率的影响分开呈现。", "C"),
        metric("Three-minute Heart Rate Recovery", "三分钟恢复", "46 bpm", "进入休息区后 3 分钟内心率的下降幅度。", "psi", "工段峰值与休息后心率", "HRpeak−HR3min。", "用固定休息点比较不同工段和工作—休息安排。", "C")
      ],
      deployment: ["完整班次 + 恢复周期", "ECG + 体动 + WBGT", "专业版增加核心温度", "个人班次报告 + 匿名工段热图"],
      reportTitle: "高温作业热负荷与休息恢复报告",
      reportLine: "基础版解释环境与心率漂移，专业版增加 PSI；两版都保留工段与恢复证据。"
    },
    lifestyle: {
      slogan: "把健康改善翻译成看得懂的年龄和差距",
      promise: "把风险年龄、八维健康、连续恢复和干预保持度放在同一份阶段报告中。",
      primary: { label: "心血管风险年龄", value: "43", unit: "岁", note: "实际年龄 39 岁" },
      ages: [
        ["实际年龄", 39, "身份信息"], ["风险年龄", 43, "综合风险换算"], ["阶段目标", 40, "改善血压、睡眠与活动后"]
      ],
      lifes8: [
        ["饮食", 72], ["活动", 80], ["烟草", 100], ["睡眠", 68],
        ["体重", 74], ["血脂", 78], ["血糖", 71], ["血压", 65]
      ],
      metrics: [
        metric("Framingham Cardiovascular Risk Age", "心血管风险年龄", "43 岁", "把综合风险换算成具有同等风险的健康人年龄。", "framingham", "年龄、性别、SBP、治疗、吸烟、糖尿病、BMI/血脂", "采用选定且已声明版本的 Framingham 风险年龄模型。", "用于风险沟通，模型版本和输入变量随报告列出。"),
        metric("Life's Essential 8", "八维心血管健康", "76 / 100", "从饮食、活动、烟草、睡眠、体重、血脂、血糖和血压呈现整体健康。", "lifes8", "问卷、体测与检验数据", "八个维度按 AHA 口径评分后取平均。", "可直接定位下一阶段最值得改善的维度。"),
        metric("China-PAR 10-year ASCVD Risk", "十年心血管风险", "3.8%", "基于中国人群队列估计未来十年 ASCVD 发生风险。", "chinaPar", "China-PAR 所需完整临床变量", "按正式 China-PAR 模型计算并记录版本。", "与风险年龄分开呈现，避免混用不同终点。"),
        metric("Intervention Retention", "改善保持度", "75%", "随访阶段仍保留的夜间 RMSSD 改善幅度。", "lifes8", "基线、干预后与随访 RMSSD", "(随访−基线)/(干预后−基线)。", "作为透明产品指标观察改善是否保持。", "C"),
        metric("Nocturnal RMSSD Change", "夜间恢复改善", "+29%", "干预阶段固定夜间窗口 RMSSD 相对基线的变化。", "hrv", "基线与干预阶段夜间 NN 间期", "(干预 RMSSD−基线 RMSSD)/基线 RMSSD。", "采用同一人的相同时段与相同质量门控比较。")
      ],
      deployment: ["基线 + 干预 + 随访", "连续 ECG + 体动 + 睡眠/干预日志", "录入血压、血脂、血糖等风险变量", "个人健康报告 + 项目效果报告"],
      reportTitle: "生活方式干预与心血管健康报告",
      reportLine: "先用年龄与八维健康建立理解，再读临床风险、恢复变化和随访保持度。"
    },
    research: {
      slogan: "每一个数字，都能回到原始信号",
      promise: "从协议配置、采集质量到数字终点和数据包验收，建立完整可审计链。",
      primary: { label: "可分析数据完整度", value: "94.8", unit: "%", note: "达到方案阈值" },
      chain: [
        ["协议", "定义任务窗与终点"], ["采集", "设备、传感器与 ePRO"], ["质控", "信号质量与偏差"],
        ["派生", "锁定算法与参数"], ["复现", "独立重算与核对"], ["交付", "原始数据、派生表与审计记录"]
      ],
      ladder: [
        ["Verification", "算法按规格实现", "单元测试、边界条件与版本控制"],
        ["Analytical validation", "传感器与算法测得准确", "参考设备、数据集与误差分析"],
        ["Clinical validation", "指标与预期临床/研究用途相关", "目标人群、终点与研究方案"]
      ],
      metrics: [
        metric("Analyzable Data Completeness", "可分析完整度", "94.8%", "计划采集时间中通过质量门控且可用于预设终点计算的比例。", "fdaDht", "计划时长、质量标签、任务窗", "可分析时长/计划时长，按信号和受试者分层。", "阈值由研究方案预先定义。", "C"),
        metric("Maximum Synchronization Deviation", "最大同步偏差", "0.4 min", "ECG、扩展传感器与 ePRO 在统一时间轴上的最大实测时间差。", "fdaDht", "设备时钟、服务器戳、事件日志", "多源时间戳核对后的最大绝对偏差。", "用于判断多模态任务窗能否联合分析。", "C"),
        metric("Endpoint Reproducibility", "终点复现率", "100%", "锁定输入、规则与版本后，独立重算结果与交付终点一致的比例。", "v3", "输入哈希、参数、算法版本、终点表", "一致终点数/独立重算终点数。", "体现研究交付可复查、可复算。", "C"),
        metric("Subject Data-package Completeness", "受试者包完整率", "93.3%", "具备原始数据、质量标签、派生表、事件表和审计记录的受试者比例。", "fdaDht", "预设交付清单", "完整数据包人数/入组人数。", "支持中心、设备与受试者三级下钻。", "C")
      ],
      deployment: ["按方案配置周期", "ECG + 多传感器 + ePRO / API", "中心、设备、受试者三级质控", "原始数据 + 派生表 + 数据字典 + 审计链"],
      reportTitle: "研究队列质量与数字终点交付报告",
      reportLine: "先读方案完成度和 V3 验证状态，再下钻中心质量、终点复现与原始信号。"
    }
  };

  window.MetaScenarioEvidence = Object.freeze(sources);
  window.MetaScenarioBrochure = Object.freeze(brochure);
})();
