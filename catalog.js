(() => {
  "use strict";

  const TOTAL_PAGES = 66;
  const reportProfiles = window.MetaReportProfiles || {};
  const brochureProfiles = window.MetaScenarioBrochure || {};
  const scenarioEvidence = window.MetaScenarioEvidence || {};
  const scenes = [
    {
      id: "sleep", no: "01", tone: "sheet-blue", en: "Sleep & Circadian Recovery",
      name: "睡眠与昼夜节律恢复", short: "整夜恢复轨迹",
      strap: "整夜记录心率、呼吸、血氧、体位与 HRV 变化。",
      audience: "睡眠中心、运动队、企业健康、康养与体检机构", period: "连续 3–7 夜",
      sensors: "ECG + 体动；增强版叠加 SpO₂、呼吸与体位",
      deliverable: "睡眠窗口、觉醒事件、夜间恢复与跨夜趋势",
      value: "提供单夜结果与连续多夜趋势。",
      stages: [["DAY 0", "建立日间基线"], ["22:30", "识别入睡窗口"], ["02:10", "定位觉醒与低氧"], ["06:40", "计算夜间恢复"], ["NIGHT 7", "形成跨夜趋势"]],
      algorithm: [["睡眠窗口", "融合体动、心率下降与体位"], ["事件建窗", "对齐觉醒、血氧与呼吸变化"], ["恢复计算", "提取最低心率、RMSSD 与 HF"], ["跨夜比较", "按个人基线识别稳定性与趋势"]],
      metrics: [["夜间最低心率", "49 bpm"], ["夜间 RMSSD", "42 ms"], ["觉醒关联事件", "6 次"], ["恢复完整度", "良好"]],
      report: "夜间恢复与睡眠连续性报告",
      note: "血氧下降事件主要集中于仰卧阶段；多数事件伴随短时心率加速，晨间 RMSSD 回到个人基线。",
      art: "sleep"
    },
    {
      id: "stress", no: "02", tone: "sheet-lime", en: "Stress Response & Autonomic Recovery",
      name: "压力反应与自主神经恢复", short: "记录反应，跟踪恢复",
      strap: "连续观察真实任务中的生理激活、恢复速度与夜间补偿。",
      audience: "企业健康、心理服务、职业保障与科研机构", period: "连续 5–7 天",
      sensors: "ECG + 体动 + 事件标记；可叠加呼吸或 EDA",
      deliverable: "事件响应、心率半恢复时间、工作日/休息日差异",
      value: "记录压力事件的发生时间、反应强度与恢复时长。",
      stages: [["BASE", "建立静息基线"], ["EVENT", "标记任务事件"], ["+15 min", "观察即时反应"], ["+90 min", "计算心率半恢复时间"], ["NIGHT", "评估夜间补偿"]],
      algorithm: [["活动校正", "剔除步行和运动造成的心率变化"], ["事件对齐", "提取事件前后 RR 与 HRV 窗口"], ["恢复建模", "计算心率升幅和半恢复时间"], ["节律比较", "区分工作日、休息日与睡眠窗口"]],
      metrics: [["事件峰值增量", "+24 bpm"], ["半恢复时间", "31 min"], ["夜间 RMSSD", "38 ms"], ["回归个人基线", "是"]],
      report: "压力事件与自主神经恢复报告",
      note: "高激活集中于两次会议窗口，体动校正后仍见明显反应；晚间呼吸训练后恢复速度较工作日基线提升。",
      art: "stress"
    },
    {
      id: "sport", no: "03", tone: "sheet-coral", en: "Training Load & Recovery Readiness",
      name: "运动训练与恢复准备度", short: "训练负荷与恢复状态",
      strap: "连续呈现训练心脏负荷、运动后心率恢复与当夜 HRV 变化。",
      audience: "运动队、体育院校、户外机构与运动康复项目", period: "连续 7–28 天",
      sensors: "ECG + 体动/GPS；可叠加呼吸与 SpO₂",
      deliverable: "训练区间、HRR、节律事件与负荷恢复匹配度",
      value: "训练负荷、即时恢复与当夜恢复一页对照。",
      stages: [["WARM UP", "确认起始状态"], ["LOAD", "识别训练区间"], ["PEAK", "检查峰值响应"], ["HRR", "跟踪 1/2/5 分钟"], ["NIGHT", "验证当夜恢复"]],
      algorithm: [["训练分段", "依据体动、GPS 与心率自动分段"], ["负荷积分", "计算心率区间与累计心脏负荷"], ["恢复评估", "输出 HRR1/2/5 与节律稳定性"], ["次日校验", "结合夜间静息心率和 RMSSD"]],
      metrics: [["目标区间占比", "82%"], ["HRR 2 min", "24 bpm"], ["训练期 PVC", "0.3%"], ["次日恢复", "充足"]],
      report: "训练负荷与恢复准备度报告",
      note: "主要训练阶段保持在目标心率区间，2 分钟心率恢复良好；未见持续性快速节律，夜间恢复达到个人常态。",
      art: "sport"
    },
    {
      id: "shift", no: "04", tone: "sheet-dark", en: "Shift Work & Duty-cycle Adaptation",
      name: "工作节律与轮班适应", short: "班次负荷与恢复周期",
      strap: "覆盖工作、通勤、睡眠与再上岗的完整周期，识别连续夜班造成的节律偏移与恢复缺口。",
      audience: "医院、制造、交通、能源、安保与连续值守团队", period: "连续 36–72 小时",
      sensors: "ECG + 体动 + 班次/睡眠日志；可叠加光照",
      deliverable: "班次负荷、睡眠恢复、恢复缺口与回归基线时间",
      value: "报告工作、休息与睡眠周期的心率和 HRV 变化。",
      stages: [["班前", "记录准备状态"], ["在岗", "跟踪任务负荷"], ["通勤", "识别负荷延续"], ["睡眠", "判断恢复深度"], ["再上岗", "确认回归程度"]],
      algorithm: [["班次分段", "按日志与体动划分任务窗口"], ["昼夜相位", "跟踪最低心率与 HRV 相位"], ["恢复缺口", "累计未回归基线的时长与幅度"], ["班次比较", "比较白班、夜班和连续值守"]],
      metrics: [["任务期心率", "84 bpm"], ["班后恢复", "96 min"], ["睡眠 RMSSD", "-18%"], ["恢复缺口", "中等"]],
      report: "轮班负荷与节律适应报告",
      note: "第二个夜班任务期心率偏高，班后 96 分钟回到个人静息区间；补眠后 HRV 仍低于白班基线。",
      art: "shift"
    },
    {
      id: "altitude", no: "05", tone: "sheet-blue", en: "Altitude & Hypoxic Adaptation",
      name: "高原旅行与低氧适应", short: "平原基线与 72 小时适应轨迹",
      strap: "同步记录海拔、血氧、活动、症状与心电，连续观察抵达后的个体适应轨迹。",
      audience: "高原驻地、科考、旅行、户外与职业保障团队", period: "平原 24–48 h + 高原 72 h",
      sensors: "ECG + SpO₂ + 体动 + 海拔 + 症状记录",
      deliverable: "首夜负荷、低氧与心率联动及 72 小时回归轨迹",
      value: "连续呈现抵达高原后的个体低氧反应与适应进程。",
      stages: [["平原", "建立个人基线"], ["抵达", "记录急性偏离"], ["首夜", "观察低氧负荷"], ["48 h", "评估适应速度"], ["72 h", "确认回归趋势"]],
      algorithm: [["个人基线", "建立平原心率、HRV 与血氧区间"], ["活动校正", "比较同等活动量下的生理偏离"], ["低氧联动", "对齐 SpO₂ 下降与心率反应"], ["阶段轨迹", "量化抵达、首夜、48 h、72 h 变化"]],
      metrics: [["首夜 SpO₂", "88%"], ["静息心率偏离", "+17%"], ["RMSSD 偏离", "-26%"], ["72 h 趋势", "持续恢复"]],
      report: "高原低氧适应与恢复轨迹报告",
      note: "首夜血氧下降伴随心率升高与 RMSSD 降低；48 小时后同等活动量下的心率偏离开始收窄。",
      art: "altitude"
    },
    {
      id: "heat", no: "06", tone: "sheet-coral", en: "Heat Load & Work-rest Recovery",
      name: "高温作业与热负荷恢复", short: "优化工作与休息安排",
      strap: "融合环境温湿度、活动与连续心率，识别同等工作量下的心率漂移和休息后的恢复程度。",
      audience: "建筑、矿山、冶金、消防、户外赛事与职业健康", period: "完整班次 + 休息周期",
      sensors: "ECG + 体动 + 环境温湿度/WBGT；PSI 选配核心温度",
      deliverable: "工段热负荷、恢复心率、休息充分度与班组趋势",
      value: "同步呈现环境热负荷、作业强度与个体生理响应。",
      stages: [["班前", "记录环境与基线"], ["工段 A", "跟踪心率漂移"], ["休息", "计算 P1/P3 恢复"], ["工段 B", "比较再次暴露"], ["班后", "形成个体与班组报告"]],
      algorithm: [["工段分段", "按位置、任务和体动标记工作窗口"], ["热负荷校正", "融合温湿度与活动强度"], ["恢复心率", "计算休息后 P1/P3 下降幅度"], ["群体视图", "输出匿名班组分布与工段趋势"]],
      metrics: [["环境峰值", "36.8°C"], ["心率储备峰值", "68%"], ["P3 恢复", "-29 bpm"], ["休息充分度", "达标"]],
      report: "高温作业负荷与休息恢复报告",
      note: "高温工段后心率漂移明显，进入休息区 3 分钟后下降 29 bpm；第二次暴露前已回到个体工作区间。",
      art: "heat"
    },
    {
      id: "lifestyle", no: "07", tone: "sheet-lime", en: "Lifestyle Intervention & Wellbeing",
      name: "生活方式干预与康养效果", short: "干预效果可比较、可随访",
      strap: "围绕呼吸训练、正念、运动、作息与康养项目，连续比较干预前、中、后和随访阶段。",
      audience: "康养机构、企业健康、度假疗愈与健康管理项目", period: "干预前/中/后 + 随访",
      sensors: "ECG + 体动 + 睡眠/干预日志",
      deliverable: "个人响应分型、恢复变化、依从性与保持效果",
      value: "提供覆盖基线、干预与随访阶段的配对评估成果。",
      stages: [["BEFORE", "建立前测基线"], ["WEEK 1", "记录即时响应"], ["WEEK 4", "观察持续变化"], ["AFTER", "完成配对比较"], ["FOLLOW", "验证保持效果"]],
      algorithm: [["配对比较", "按相同时段比较干预前后"], ["依从性校正", "融合实际完成记录与活动量"], ["响应分型", "识别持续、短期与不明显响应"], ["保持评估", "随访变化是否保持在个人改善区间"]],
      metrics: [["夜间 RMSSD", "+16%"], ["静息心率", "-5 bpm"], ["干预完成度", "91%"], ["响应类型", "持续应答"]],
      report: "生活方式干预与个人响应报告",
      note: "干预后夜间 RMSSD 较前测提升，静息心率下降；随访阶段仍保持主要变化，属于持续应答型。",
      art: "lifestyle"
    },
    {
      id: "research", no: "08", tone: "sheet-dark", en: "Clinical Research & Real-world Data",
      name: "科研试验与真实世界数据", short: "可审计数字终点与研究数据",
      strap: "为去中心化试验、多中心队列与数字生物标志物研究提供可配置采集、质量控制与数据交付。",
      audience: "药企、CRO、高校、医院与多中心研究项目", period: "按方案配置",
      sensors: "模块化 ECG + 多传感器 + ePRO/API",
      deliverable: "原始数据、质量标签、数字终点、依从性与审计链",
      value: "交付带有原始时间窗、质量标签和版本记录的真实世界连续数据。",
      stages: [["PROTOCOL", "配置任务和终点"], ["SITE", "设备与中心管理"], ["PARTICIPANT", "连续采集与 ePRO"], ["QC", "质量门控与查询"], ["DELIVERY", "锁库与数据交付"]],
      algorithm: [["协议事件", "按研究方案配置观察窗口"], ["质量门控", "逐段标记信号质量与有效时长"], ["终点计算", "生成版本化数字终点和特征表"], ["审计交付", "输出数据字典、日志和去标识化数据包"]],
      metrics: [["有效记录率", "96.4%"], ["依从性", "92%"], ["协议事件", "1,248"], ["数据追溯", "完整"]],
      report: "研究队列质量与数字终点报告",
      note: "按中心、设备和参与者追踪依从性；所有衍生指标绑定算法版本、原始信号时间窗与审核记录。",
      art: "research"
    }
  ].map((scene) => ({ ...scene, brochure: brochureProfiles[scene.id] || {} }));

  const esc = (value) => String(value).replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character]));
  const folio = (page) => `<span class="folio">${String(page).padStart(2, "0")} / ${TOTAL_PAGES}</span>`;
  const sectionHead = (label) => `<div class="section-head">${label}</div>`;
  const sceneActions = (scene, detail = false) => `
    <div class="scene-entry-actions">
      ${detail ? `<a href="#scene-${scene.id}">返回场景首页</a>` : `<button type="button" data-open-scene-index>查看全部场景</button>`}
      <a href="materials.html#${scene.id}-plan">详细方案</a>
      <a class="scene-material-link" href="materials.html#${scene.id}-report">样例报告</a>
    </div>`;

  const signalPath = (variant, color = "#08777c") => {
    const paths = [
      "M0 43h52l8-4 9 4h31l8-13 10 31 12-53 12 48 9-13h55l8-4 9 4h31l8-13 10 31 12-53 12 48 9-13h78",
      "M0 50C38 44 55 21 92 31s53 49 91 35 58-57 101-43 58 50 100 31 63-43 112-33 65 28 104 16",
      "M0 58C45 58 49 21 92 21s47 54 92 54 49-36 94-36 53 22 96 22 56-12 106-12 61 7 120 7"
    ];
    return `<svg viewBox="0 0 600 84" preserveAspectRatio="none" aria-hidden="true"><path d="${paths[variant % paths.length]}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  };

  const sceneArt = (scene) => {
    const common = `<text x="32" y="45" class="viz-label">${scene.en.toUpperCase()}</text>`;
    const arts = {
      sleep: `${common}<path d="M85 175h450M85 255h450M85 335h450M85 415h450" class="viz-grid"/><path d="M84 138c76 0 93 42 149 42s82-58 143-58 83 44 159 44" class="viz-main"/><path d="M85 238c55-18 96-19 147 2s85 20 133-7 101-32 170 6" class="viz-secondary"/><path d="M85 321h70l18-42 20 75 25-104 26 80 18-9h83l18-36 20 63 22-84 23 69 17-12h44" class="viz-main"/><rect x="84" y="380" width="450" height="42" rx="6" class="viz-band"/><path d="M180 380v42M270 380v42M395 380v42" class="viz-grid"/><circle cx="443" cy="111" r="48" class="viz-outline"/><circle cx="465" cy="91" r="48" fill="var(--paper-cool)"/><text x="85" y="465" class="viz-caption">ECG / HRV</text><text x="255" y="465" class="viz-caption">SpO₂ / RESP</text><text x="430" y="465" class="viz-caption">ACTIVITY</text>`,
      stress: `${common}<path d="M72 355h475" class="viz-grid"/><path d="M75 338c61-2 77-5 113-9 28-4 39-99 69-163 23-51 54-21 76 22 31 60 47 109 91 121 39 10 63 11 122 12" class="viz-main"/><path d="M255 113v274" class="viz-event"/><path d="M333 147v240" class="viz-dash"/><path d="M424 235v152" class="viz-dash"/><rect x="70" y="390" width="475" height="48" rx="8" class="viz-band"/><rect x="244" y="390" width="102" height="48" rx="8" class="viz-hot"/><text x="228" y="98" class="viz-caption">EVENT</text><text x="315" y="129" class="viz-caption">RESPONSE</text><text x="408" y="216" class="viz-caption">RECOVERY</text>`,
      sport: `${common}<path d="M83 382C126 322 146 158 232 151s98 204 173 197 83-131 130-178" class="viz-main"/><path d="M86 382h449" class="viz-grid"/><path d="M86 312h449M86 240h449M86 168h449" class="viz-grid"/><rect x="85" y="240" width="450" height="72" class="viz-zone"/><circle cx="232" cy="151" r="9" class="viz-hot"/><path d="M233 145l44-51" class="viz-event"/><text x="285" y="96" class="viz-caption">PEAK LOAD</text><text x="93" y="433" class="viz-caption">WARM-UP</text><text x="252" y="433" class="viz-caption">TRAINING</text><text x="450" y="433" class="viz-caption">RECOVERY</text>`,
      shift: `${common}<path d="M75 140h470M75 230h470M75 320h470M75 410h470" class="viz-grid"/><rect x="76" y="165" width="104" height="42" rx="6" class="viz-band"/><rect x="180" y="165" width="166" height="42" rx="6" class="viz-hot"/><rect x="346" y="165" width="66" height="42" rx="6" class="viz-band"/><rect x="412" y="165" width="132" height="42" rx="6" class="viz-zone"/><path d="M76 294c57 0 70-8 105-8 41 0 55-60 97-45 37 14 56 53 100 52s77-26 166-15" class="viz-main"/><path d="M76 385c58-1 80-6 106-15 38-13 67 25 100 21 47-6 62-51 105-35 42 15 69 24 157 11" class="viz-secondary"/><text x="94" y="151" class="viz-caption">PRE</text><text x="233" y="151" class="viz-caption">DUTY</text><text x="351" y="151" class="viz-caption">COMMUTE</text><text x="454" y="151" class="viz-caption">SLEEP</text>`,
      altitude: `${common}<path d="M49 405l135-174 73 72 118-192 192 294z" class="viz-mountain"/><path d="M58 405h506" class="viz-grid"/><path d="M74 355c80-4 100-11 147-46s75-92 116-98 58 59 103 54 65-47 108-61" class="viz-main"/><path d="M75 333c74 0 112 22 169 48s89 2 143-29 92-19 160-7" class="viz-secondary"/><circle cx="338" cy="211" r="9" class="viz-hot"/><path d="M338 201V94" class="viz-event"/><text x="298" y="80" class="viz-caption">ARRIVAL</text><text x="80" y="450" class="viz-caption">PLAIN</text><text x="275" y="450" class="viz-caption">FIRST NIGHT</text><text x="475" y="450" class="viz-caption">72 H</text>`,
      heat: `${common}<path d="M73 397h474" class="viz-grid"/><rect x="73" y="125" width="474" height="58" rx="8" class="viz-zone"/><rect x="190" y="125" width="122" height="58" rx="8" class="viz-hot"/><rect x="418" y="125" width="129" height="58" rx="8" class="viz-hot"/><path d="M75 363c47-2 72-9 113-36 46-30 58-142 103-124 50 21 49 141 99 136 53-5 53-119 96-111 31 6 39 86 61 107" class="viz-main"/><path d="M312 203v178M418 228v153" class="viz-dash"/><text x="84" y="112" class="viz-caption">PRE-SHIFT</text><text x="217" y="112" class="viz-caption">WORK</text><text x="337" y="112" class="viz-caption">REST</text><text x="447" y="112" class="viz-caption">WORK</text><circle cx="522" cy="264" r="46" class="viz-outline"/><path d="M522 264l18-22" class="viz-event"/><circle cx="522" cy="264" r="6" class="viz-hot"/>`,
      lifestyle: `${common}<path d="M78 403h469" class="viz-grid"/><path d="M93 378v-72M143 378V276M193 378v-90" class="viz-secondary"/><path d="M265 378v-116M315 378V232M365 378V214" class="viz-main"/><path d="M437 378V219M487 378V203M537 378V187" class="viz-main"/><path d="M75 190h475" class="viz-dash"/><circle cx="143" cy="276" r="8" class="viz-band"/><circle cx="315" cy="232" r="8" class="viz-zone"/><circle cx="487" cy="203" r="8" class="viz-hot"/><text x="99" y="437" class="viz-caption">BEFORE</text><text x="280" y="437" class="viz-caption">AFTER</text><text x="450" y="437" class="viz-caption">FOLLOW-UP</text><text x="78" y="176" class="viz-caption">PERSONAL IMPROVEMENT RANGE</text>`,
      research: `${common}<path d="M109 260h83M254 260h83M399 260h83" class="viz-main"/><path d="M179 250l13 10-13 10M324 250l13 10-13 10M469 250l13 10-13 10" class="viz-main"/><rect x="39" y="196" width="70" height="128" rx="14" class="viz-outline"/><rect x="192" y="205" width="62" height="110" rx="10" class="viz-outline"/><rect x="337" y="205" width="62" height="110" rx="10" class="viz-outline"/><rect x="482" y="184" width="96" height="152" rx="10" class="viz-outline"/><path d="M53 260h12l6-11 9 29 11-43 9 36 9-11" class="viz-main"/><path d="M208 239h30M208 260h30M208 281h20M353 237h30M353 258h30M353 279h30M500 218h60M500 240h60M500 262h60M500 284h42" class="viz-grid"/><text x="42" y="355" class="viz-caption">DEVICE</text><text x="187" y="355" class="viz-caption">QUALITY</text><text x="330" y="355" class="viz-caption">ENDPOINT</text><text x="485" y="355" class="viz-caption">DELIVERY</text>`
    };
    return `<div class="scene-art scene-art-${scene.art}" aria-label="${esc(scene.name)}连续信号时间轴示意图"><svg viewBox="0 0 620 500" role="img">${arts[scene.art]}</svg><div class="art-legend"><span>连续信号</span><span>场景窗口</span><span>关键事件</span></div></div>`;
  };

  const reportSnapshot = (scene) => {
    const profile = reportProfiles[scene.id];
    if (!profile?.overview) return { title: scene.report, metrics: scene.metrics, note: scene.note };
    return {
      title: `${scene.name} · 专业报告`,
      metrics: [[profile.overview.label, `${profile.overview.value}${profile.overview.unit || ""}`], ...(profile.overview.factors || []).slice(0, 3)],
      note: `${profile.overview.description} ${profile.overview.comparison}。`
    };
  };

  const evidenceLevelLabel = { A: "指南 / 标准", B: "同行评议验证", C: "透明产品指标" };
  const brochureOf = (scene) => scene.brochure || {};
  const metricSource = (item) => scenarioEvidence[item.source] || {};
  const metricCard = (item, compact = false) => {
    const source = metricSource(item);
    return `<article class="scene-metric-definition${compact ? " is-compact" : ""}">
      <header><span>证据 ${esc(item.evidenceLevel || source.level || "C")}</span><b>${esc(evidenceLevelLabel[item.evidenceLevel || source.level] || "产品方法")}</b></header>
      <p class="metric-formal">${esc(item.formalName)}</p>
      <h3>${esc(item.displayName)}</h3><strong>${esc(item.value)}</strong>
      <p>${esc(item.explanation)}</p>
      <dl><div><dt>数据输入</dt><dd>${esc(item.inputs)}</dd></div><div><dt>计算口径</dt><dd>${esc(item.calculation)}</dd></div><div><dt>报告解读</dt><dd>${esc(item.interpretation)}</dd></div></dl>
      ${source.url ? `<a href="${source.url}" target="_blank" rel="noreferrer"><span>${esc(source.organization)}</span>${esc(source.title)} ↗</a>` : ""}
    </article>`;
  };
  const scenePage = (scene, page, slug, label, title, content, options = {}) => {
    const id = slug ? `scene-${scene.id}-${slug}` : `scene-${scene.id}`;
    const pageLabel = options.pageLabel || label;
    return `<section class="sheet scene-brochure-sheet scene-${scene.id} ${options.dark ? "sheet-dark scene-report-sheet" : "scene-reading-sheet"}" id="${id}" data-group="scenes" data-scene="${scene.id}" ${slug ? `data-nav-parent="scene-${scene.id}"` : ""} data-scene-page="${esc(slug || "cover")}">
      ${folio(page)}${sectionHead(`Scene ${scene.no} · ${label}`)}
      <div class="scene-entry ${slug ? "scene-entry-continuation" : ""}"><div><span>应用场景 ${scene.no} / 08 · ${esc(pageLabel)}</span><strong>${esc(title)}</strong></div>${sceneActions(scene, Boolean(slug))}</div>
      ${content}
    </section>`;
  };
  const primaryIndex = (scene) => {
    const item = brochureOf(scene).primary || { label: scene.short, value: "—", unit: "", note: scene.value };
    return `<div class="scene-primary-index"><span>核心结果</span><strong>${esc(item.value)}<small>${esc(item.unit)}</small></strong><h3>${esc(item.label)}</h3><p>${esc(item.note)}</p></div>`;
  };
  const reportPage = (scene, page) => {
    const report = reportSnapshot(scene);
    const brochure = brochureOf(scene);
    return scenePage(scene, page, "report", "Report Product", brochure.reportTitle || report.title, `
      <div class="scene-report-layout">
        <div class="scene-report-copy">
          <span class="report-sequence">阅读顺序</span>
          <h2 class="headline-sm">${esc(brochure.reportLine || report.note)}</h2>
          <ol><li><b>01</b><span>结论摘要与核心中间指标</span></li><li><b>02</b><span>指标定义、计算口径与权威来源</span></li><li><b>03</b><span>传统动态心电指标与场景算法</span></li><li><b>04</b><span>原始波形、时间戳与审核轨迹附录</span></li></ol>
          <a class="scene-report-cta" href="materials.html#${scene.id}-report">打开完整样例报告 <b>→</b></a>
        </div>
        <a class="scene-report-document" href="materials.html#${scene.id}-report" aria-label="打开${esc(brochure.reportTitle || report.title)}">
          <header><span>META ECG / DEMO ${scene.no}</span><b>${esc(brochure.reportTitle || report.title)}</b></header>
          <div class="scene-report-index">${primaryIndex(scene)}<div>${report.metrics.slice(1, 4).map(([label, value]) => `<p><span>${esc(label)}</span><b>${esc(value)}</b></p>`).join("")}</div></div>
          <div class="scene-report-wave">${signalPath(Number(scene.no) % 3, "#58c8d0")}</div>
          <footer><span>指标 → 解释 → 心电详解 → 场景分析 → 行动 → 波形附录</span><b>6 PAGES</b></footer>
        </a>
      </div>`, { dark: true, pageLabel: "报告产品" });
  };

  const renderSleepChapter = (scene, start) => {
    const b = brochureOf(scene);
    return [
      scenePage(scene, start, "", "Sleep & Circadian Recovery", b.slogan, `<div class="scene-chapter-cover sleep-cover">${sceneArt(scene)}<div class="chapter-copy"><span class="scene-promise">${esc(scene.short)}</span><h2 class="display">${esc(b.slogan)}</h2><p class="lede">${esc(b.promise)}</p>${primaryIndex(scene)}<dl class="chapter-brief"><div><dt>推荐周期</dt><dd>${esc(scene.period)}</dd></div><div><dt>传感组合</dt><dd>${esc(scene.sensors)}</dd></div><div><dt>交付</dt><dd>${esc(scene.deliverable)}</dd></div></dl></div></div>`),
      scenePage(scene, start + 1, "rhythm", "Seven-night Rhythm", "七夜作息规律：先看每天，再看规律", `<div class="sleep-rhythm-layout"><div><h2 class="headline-sm">七夜睡眠日历</h2><p class="lede">入睡、起床、时长和规律度放在同一行，快速识别工作日与周末偏移。</p><div class="sleep-calendar">${b.rhythm.map(([day, sleep, wake, score]) => `<div><b>${esc(day)}</b><time>${esc(sleep)}</time><span style="--sleep:${Math.max(6, 24 - Number(sleep.split(":")[0]) + Number(sleep.split(":")[1]) / 60)};--wake:${Number(wake.split(":")[0]) + Number(wake.split(":")[1]) / 60}"></span><time>${esc(wake)}</time><strong>${esc(score)}</strong></div>`).join("")}</div></div>${metricCard(b.metrics[0])}</div>`, { pageLabel: "七夜规律" }),
      scenePage(scene, start + 2, "health", "Multidimensional Sleep Health", "六个维度，说清睡眠健康", `<div class="sleep-health-layout"><div class="sleep-dimension-wheel"><b>RU-SATED</b>${b.dimensions.map(([name, value], index) => `<span style="--n:${index}"><strong>${esc(value)}</strong><small>${esc(name)}</small></span>`).join("")}</div><div class="sleep-dimension-copy"><h2 class="headline-sm">从“睡了多久”扩展到整体睡眠健康</h2><p class="lede">六维结果各自保留数据来源，便于找到最需要改善的环节。</p><div class="dimension-ledger">${b.dimensions.map(([name, value, note]) => `<p><b>${esc(name)}</b><strong>${esc(value)}</strong><span>${esc(note)}</span></p>`).join("")}</div></div></div>`, { pageLabel: "六维睡眠" }),
      scenePage(scene, start + 3, "night", "Nocturnal Evidence", "夜间恢复与事件，回到同一条时间轴", `<div class="night-evidence-layout"><div><h2 class="headline-sm">ECG、HRV、血氧、体位同步查看</h2><div class="night-axis"><span>22:30 入睡前</span><span>02:14 低氧事件簇</span><span>06:54 觉醒</span>${signalPath(0)}${signalPath(1, "#3f75bd")}${signalPath(2, "#c34e3a")}</div><dl class="night-findings"><div><dt>血氧下降事件</dt><dd>18 次</dd></div><div><dt>同期心率响应</dt><dd>11 次</dd></div><div><dt>仰卧关联</dt><dd>7 次</dd></div><div><dt>夜间 RMSSD</dt><dd>42 ms</dd></div></dl></div><div class="metric-stack">${metricCard(b.metrics[2], true)}${metricCard(b.metrics[3], true)}</div></div>`, { pageLabel: "夜间证据" }),
      scenePage(scene, start + 4, "delivery", "Sleep Product Delivery", "从佩戴到报告，按夜组织交付", `<div class="scene-delivery sleep-delivery"><div class="delivery-copy"><h2 class="headline-sm">连续 3–7 夜，形成单夜结果和跨夜趋势</h2><ol>${scene.stages.map(([time, label]) => `<li><time>${esc(time)}</time><span>${esc(label)}</span></li>`).join("")}</ol></div><div class="delivery-config"><h3>产品配置</h3>${b.deployment.map((item) => `<p>${esc(item)}</p>`).join("")}<a href="materials.html#sleep-plan">查看睡眠场景完整方案 →</a></div></div>`, { pageLabel: "产品交付" }),
      reportPage(scene, start + 5)
    ].join("");
  };

  const renderStressChapter = (scene, start) => {
    const b = brochureOf(scene);
    return [
      scenePage(scene, start, "", "Stress Response & Recovery", b.slogan, `<div class="scene-chapter-cover stress-cover"><div class="chapter-copy"><span class="scene-promise">压力事件 · 恢复速度 · 夜间补偿</span><h2 class="display">${esc(b.slogan)}</h2><p class="lede">${esc(b.promise)}</p>${primaryIndex(scene)}</div><div class="stress-cover-curve"><span>BASELINE</span><span>RESPONSE</span><span>RECOVERY</span><span>NIGHT</span><svg viewBox="0 0 660 420" aria-hidden="true"><path d="M40 330C145 330 155 320 210 312C260 305 260 86 328 82C400 78 386 242 455 258C526 275 555 281 624 278"/><path d="M40 350H624"/><circle cx="328" cy="82" r="10"/><circle cx="455" cy="258" r="8"/></svg></div></div>`),
      scenePage(scene, start + 1, "response", "Event Response Curve", "一次事件，从反应到恢复", `<div class="stress-response-layout"><div class="stress-response-chart"><h2 class="headline-sm">事件前后 90 分钟</h2><svg viewBox="0 0 760 360" role="img" aria-label="压力事件心率与 RMSSD 恢复曲线"><path d="M42 298C140 298 162 291 215 285C255 280 263 70 330 64C393 59 394 226 463 241C530 255 598 265 714 267" class="response-hr"/><path d="M42 168C165 170 196 175 252 186C305 196 351 250 411 228C478 204 512 151 714 142" class="response-hrv"/><line x1="330" y1="34" x2="330" y2="320"/><line x1="463" y1="34" x2="463" y2="320"/><text x="304" y="24">EVENT</text><text x="438" y="24">T½ 18 MIN</text></svg><div class="stress-event-labels">${b.events.map(([name, hr, rmssd, note]) => `<p><b>${esc(name)}</b><span>HR ${esc(hr)}</span><span>RMSSD ${esc(rmssd)}</span><small>${esc(note)}</small></p>`).join("")}</div></div>${metricCard(b.metrics[3])}</div>`, { pageLabel: "事件曲线" }),
      scenePage(scene, start + 2, "matrix", "Perception × Physiology", "主观感受与生理响应，交叉解读", `<div class="stress-matrix-layout"><div><h2 class="headline-sm">PSS × 连续生理响应</h2><p class="lede">主观压力和生理激活分开测量，在同一报告中交叉定位。</p><div class="stress-matrix">${b.matrix.map(([title, label, action], index) => `<article class="cell-${index + 1}"><b>${esc(title)}</b><strong>${esc(label)}</strong><span>${esc(action)}</span></article>`).join("")}<i class="axis-x">生理响应 →</i><i class="axis-y">主观压力 →</i></div></div>${metricCard(b.metrics[0])}</div>`, { pageLabel: "双轴解读" }),
      scenePage(scene, start + 3, "recovery", "Recovery Kinetics", "恢复速度比单次峰值更有信息", `<div class="stress-recovery-layout"><div class="recovery-number"><span>事件峰值</span><b>108</b><small>bpm</small><i>→</i><span>半恢复</span><b>18</b><small>min</small><i>→</i><span>当夜 RMSSD</span><b>38</b><small>ms</small></div><div class="metric-stack">${metricCard(b.metrics[1], true)}${metricCard(b.metrics[2], true)}</div></div>`, { pageLabel: "恢复动力学" }),
      scenePage(scene, start + 4, "program", "Program Delivery", "一周观察，形成可复测的恢复方案", `<div class="stress-program-layout"><div><h2 class="headline-sm">连续记录基线、事件、恢复与夜间补偿</h2><ol>${scene.algorithm.map(([title, body], index) => `<li><b>${String(index + 1).padStart(2, "0")}</b><strong>${esc(title)}</strong><span>${esc(body)}</span></li>`).join("")}</ol></div><aside><h3>推荐产品组合</h3>${b.deployment.map((item) => `<p>${esc(item)}</p>`).join("")}<a href="materials.html#stress-plan">查看压力恢复完整方案 →</a></aside></div>`, { pageLabel: "项目方案" }),
      reportPage(scene, start + 5)
    ].join("");
  };

  const renderSportChapter = (scene, start) => {
    const b = brochureOf(scene);
    return [
      scenePage(scene, start, "", "Training Load & Recovery", b.slogan, `<div class="scene-chapter-cover sport-cover"><div class="chapter-copy"><span class="scene-promise">训练负荷 · HRR · 次日准备度</span><h2 class="display">${esc(b.slogan)}</h2><p class="lede">${esc(b.promise)}</p>${primaryIndex(scene)}</div><div class="sport-route"><svg viewBox="0 0 620 430" aria-hidden="true"><path d="M54 338C130 314 154 126 236 126S342 322 412 288S493 116 565 82"/><circle cx="54" cy="338" r="12"/><circle cx="236" cy="126" r="12"/><circle cx="412" cy="288" r="12"/><circle cx="565" cy="82" r="12"/></svg><span>WARM UP</span><span>LOAD</span><span>RECOVERY</span><span>NEXT DAY</span></div></div>`),
      scenePage(scene, start + 1, "session", "Training Session", "一场训练，五个关键阶段", `<div class="sport-session-layout"><h2 class="headline-sm">从热身到恢复，训练负荷完整分段</h2><div class="sport-lanes">${b.session.map(([name, minutes, hr, note], index) => `<article style="--span:${Math.max(1, minutes)}" class="lane-${index + 1}"><b>${esc(name)}</b><strong>${esc(hr)}<small>bpm</small></strong><span>${esc(minutes)} min · ${esc(note)}</span></article>`).join("")}</div><div class="sport-session-note"><b>目标区间 82%</b><span>训练阶段支持回看 PVC、PAC 与代表 ECG 片段。</span></div></div>`, { pageLabel: "单次训练" }),
      scenePage(scene, start + 2, "hrr", "Heart Rate Recovery", "停止之后，恢复曲线开始说话", `<div class="sport-hrr-layout"><div><h2 class="headline-sm">HRR1 与 HRR2</h2><div class="hrr-stair"><span><b>158</b>峰值</span><i></i><span><b>139</b>1 min</span><i></i><span><b>127</b>2 min</span><i></i><span><b>104</b>5 min</span></div><p>跨次比较保持相同的停止方式、冷身流程和恢复姿势。</p></div>${metricCard(b.metrics[2])}</div>`, { pageLabel: "运动后恢复" }),
      scenePage(scene, start + 3, "week", "Load × Recovery Week", "训练负荷与次日恢复，一周对照", `<div class="sport-week-layout"><div class="week-chart"><div class="week-legend"><span>TRIMP</span><span>次日 RMSSD</span></div>${b.week.map(([day, load, rmssd]) => `<p><b>${esc(day)}</b><i style="--load:${load}"></i><em>${esc(load)}</em><span style="--recovery:${rmssd}"></span><strong>${esc(rmssd)} ms</strong></p>`).join("")}</div><div class="metric-stack">${metricCard(b.metrics[0], true)}${metricCard(b.metrics[3], true)}</div></div>`, { pageLabel: "周期负荷" }),
      scenePage(scene, start + 4, "coach", "Coach Delivery", "运动员看状态，教练看周期", `<div class="sport-coach-layout"><section><span>运动员报告</span><h2>今日结果</h2><dl><div><dt>训练区间</dt><dd>82%</dd></div><div><dt>HRR1</dt><dd>19 bpm</dd></div><div><dt>次日 RMSSD</dt><dd>33 ms</dd></div></dl></section><section><span>教练视图</span><h2>周期趋势</h2><p>计划完成度、训练冲量、恢复偏离、运动相关节律事件和缺失任务统一呈现。</p><ol>${b.deployment.map((item) => `<li>${esc(item)}</li>`).join("")}</ol><a href="materials.html#sport-plan">查看运动训练完整方案 →</a></section></div>`, { pageLabel: "教练交付" }),
      reportPage(scene, start + 5)
    ].join("");
  };

  const renderShiftChapter = (scene, start) => {
    const b = brochureOf(scene);
    return [
      scenePage(scene, start, "", "Shift Work & Alertness", b.slogan, `<div class="scene-chapter-cover shift-cover"><div class="chapter-copy"><span class="scene-promise">班次 · 警觉性 · 恢复缺口</span><h2 class="display">${esc(b.slogan)}</h2><p class="lede">${esc(b.promise)}</p>${primaryIndex(scene)}</div><div class="duty-dial">${b.clock.map(([time, task], index) => `<span style="--n:${index}"><b>${esc(time)}</b><small>${esc(task)}</small></span>`).join("")}<strong>24 h<br>DUTY CYCLE</strong></div></div>`),
      scenePage(scene, start + 1, "clock", "Duty Clock", "一个班次，按时段识别风险", `<div class="shift-clock-layout"><div class="shift-clock"><i></i>${b.clock.map(([time, task, kss, hr], index) => `<p style="--n:${index}"><b>${esc(time)}</b><span>${esc(task)}</span><strong>KSS ${esc(kss)}</strong><small>HR ${esc(hr)}</small></p>`).join("")}</div><div><h2 class="headline-sm">后半夜是本次重点窗口</h2><p class="lede">KSS、PVT、连续心率与任务阶段同步，定位需要优先保护的时段。</p><div class="shift-clock-callout"><b>02:00–07:30</b><span>困倦评分升高、反应迟缓增加、同活动量下心率偏高。</span></div></div></div>`, { pageLabel: "班次时钟" }),
      scenePage(scene, start + 2, "alertness", "Alertness Measures", "困倦、注意力和任务负荷，三条线一起看", `<div class="shift-alert-layout"><div class="alert-strips"><h2 class="headline-sm">固定节点测量</h2><p><span>KSS</span><i style="--a:28%;--b:48%;--c:78%"></i><b>3 → 5 → 7</b></p><p><span>PVT 迟缓</span><i style="--a:16%;--b:36%;--c:66%"></i><b>1 → 3 → 6 次</b></p><p><span>Raw TLX</span><i style="--a:25%;--b:55%;--c:70%"></i><b>42 → 58 → 64</b></p><small>班前 · 班中 · 班后</small></div><div class="metric-stack">${metricCard(b.metrics[0], true)}${metricCard(b.metrics[1], true)}${metricCard(b.metrics[2], true)}</div></div>`, { pageLabel: "警觉性" }),
      scenePage(scene, start + 3, "recovery", "Recovery Debt", "班后睡眠补了多久，恢复还差多少", `<div class="shift-debt-layout"><div class="sleep-gap"><span>个人常态</span><b>7 h 02</b><i></i><span>班间睡眠</span><b>5 h 18</b><i class="gap"></i><strong>缺口 1 h 44</strong></div><div><h2 class="headline-sm">恢复债同时看时长与生理回归</h2><p class="lede">睡眠时长、班后 RMSSD、静息心率与再上岗前状态构成完整恢复轨迹。</p>${metricCard(b.metrics[3], true)}</div></div>`, { pageLabel: "恢复缺口" }),
      scenePage(scene, start + 4, "privacy", "Privacy-aware Delivery", "个人结果分级授权，组织端只看匿名趋势", `<div class="shift-privacy-layout"><h2 class="headline-sm">四类角色，四种视图</h2><div>${b.privacy.map(([role, content], index) => `<article><b>${String(index + 1).padStart(2, "0")}</b><h3>${esc(role)}</h3><p>${esc(content)}</p></article>`).join("")}</div><aside>${b.deployment.map((item) => `<span>${esc(item)}</span>`).join("")}<a href="materials.html#shift-plan">查看轮班适应完整方案 →</a></aside></div>`, { pageLabel: "隐私与交付" }),
      reportPage(scene, start + 5)
    ].join("");
  };

  const renderAltitudeChapter = (scene, start) => {
    const b = brochureOf(scene);
    return [
      scenePage(scene, start, "", "Altitude & Hypoxic Adaptation", b.slogan, `<div class="scene-chapter-cover altitude-cover"><div class="chapter-copy"><span class="scene-promise">平原基线 · 首夜 · 72 h</span><h2 class="display">${esc(b.slogan)}</h2><p class="lede">${esc(b.promise)}</p>${primaryIndex(scene)}</div><div class="altitude-mountain"><svg viewBox="0 0 660 430" aria-hidden="true"><path d="M40 370L180 245L275 305L423 92L620 370Z"/><path d="M40 330C140 330 190 300 245 278S340 204 423 188S520 248 620 202"/><circle cx="423" cy="188" r="10"/></svg><span>PLAIN</span><span>ARRIVAL</span><span>FIRST NIGHT</span><span>72 H</span></div></div>`),
      scenePage(scene, start + 1, "ascent", "Adaptation Profile", "从平原到 72 小时，四条曲线同时变化", `<div class="altitude-profile-layout"><h2 class="headline-sm">海拔、SpO₂、静息心率与 RMSSD</h2><div class="altitude-profile">${b.stages.map(([stage, elevation, spo2, hr, rmssd], index) => `<article class="stage-${index + 1}"><span>${esc(stage)}</span><b>${esc(elevation)}<small>m</small></b><dl><div><dt>SpO₂</dt><dd>${esc(spo2)}%</dd></div><div><dt>静息 HR</dt><dd>${esc(hr)}</dd></div><div><dt>RMSSD</dt><dd>${esc(rmssd)}</dd></div></dl></article>`).join("")}</div></div>`, { pageLabel: "适应剖面" }),
      scenePage(scene, start + 2, "score", "Lake Louise Score", "症状评分居首，传感数据负责解释", `<div class="altitude-score-layout">${metricCard(b.metrics[0])}<div class="lake-score"><h2>Lake Louise 4 / 12</h2><p><span>头痛</span><b>2</b></p><p><span>胃肠症状</span><b>0</b></p><p><span>疲劳 / 乏力</span><b>1</b></p><p><span>头晕</span><b>1</b></p><strong>伴头痛 · 首夜重点观察</strong></div></div>`, { pageLabel: "症状评分" }),
      scenePage(scene, start + 3, "trajectory", "72-hour Trajectory", "适应方向，用三个变化讲清楚", `<div class="altitude-trajectory-layout"><div><h2 class="headline-sm">首夜负荷最高，48–72 小时逐步改善</h2><div class="trajectory-lines"><p><span>SpO₂</span><i style="--p1:97;--p2:88;--p3:90;--p4:92"></i><b>97 → 88 → 90 → 92%</b></p><p><span>静息 HR</span><i style="--p1:66;--p2:82;--p3:77;--p4:74"></i><b>66 → 82 → 77 → 74</b></p><p><span>RMSSD</span><i style="--p1:34;--p2:25;--p3:28;--p4:30"></i><b>34 → 25 → 28 → 30 ms</b></p></div></div><div class="metric-stack">${metricCard(b.metrics[1], true)}${metricCard(b.metrics[2], true)}${metricCard(b.metrics[3], true)}</div></div>`, { pageLabel: "72 小时轨迹" }),
      scenePage(scene, start + 4, "field", "Field Delivery", "现场看到重点人员，个人看到适应过程", `<div class="altitude-field-layout"><div><h2 class="headline-sm">现场四个工作面</h2>${b.field.map(([title, note], index) => `<article><b>${String(index + 1).padStart(2, "0")}</b><h3>${esc(title)}</h3><p>${esc(note)}</p></article>`).join("")}</div><aside><h3>推荐配置</h3>${b.deployment.map((item) => `<p>${esc(item)}</p>`).join("")}<a href="materials.html#altitude-plan">查看高原适应完整方案 →</a></aside></div>`, { pageLabel: "现场交付" }),
      reportPage(scene, start + 5)
    ].join("");
  };

  const renderHeatChapter = (scene, start) => {
    const b = brochureOf(scene);
    return [
      scenePage(scene, start, "", "Heat Load & Work-rest Recovery", b.slogan, `<div class="scene-chapter-cover heat-cover"><div class="chapter-copy"><span class="scene-promise">WBGT · PSI · 心率漂移 · 休息恢复</span><h2 class="display">${esc(b.slogan)}</h2><p class="lede">${esc(b.promise)}</p>${primaryIndex(scene)}</div><div class="heat-bands"><span>班前</span><span>工作 A</span><span>工作 B</span><span>休息</span><span>班后</span><svg viewBox="0 0 660 330" aria-hidden="true"><path d="M30 270C122 270 122 235 210 212S300 80 368 86S454 248 518 226S580 180 630 188"/><path d="M30 290H630"/></svg></div></div>`),
      scenePage(scene, start + 1, "exposure", "Work-rest Exposure", "环境、工段和生理响应同步记录", `<div class="heat-exposure-layout"><h2 class="headline-sm">一条班次轴，读懂热暴露与休息</h2><div class="heat-workrest">${b.workrest.map(([stage, wbgt, hr, temp, note], index) => `<article class="heat-stage-${index + 1}"><b>${esc(stage)}</b><dl><div><dt>WBGT</dt><dd>${esc(wbgt)}°C</dd></div><div><dt>HR</dt><dd>${esc(hr)}</dd></div><div><dt>核心温度</dt><dd>${esc(temp)}°C</dd></div></dl><span>${esc(note)}</span></article>`).join("")}</div></div>`, { pageLabel: "工段暴露" }),
      scenePage(scene, start + 2, "psi", "PSI & WBGT", "环境热负荷与生理应变，分开测量", `<div class="heat-formula-layout"><div class="psi-formula"><span>PHYSIOLOGICAL STRAIN INDEX</span><strong>5.9<small>/10</small></strong><p>5 × (38.3−37.0)/(39.5−37.0)<br>+ 5 × (142−68)/(180−68)</p><b>核心温度与心率同步可靠时输出</b></div><div class="metric-stack">${metricCard(b.metrics[0], true)}${metricCard(b.metrics[1], true)}</div></div>`, { pageLabel: "WBGT 与 PSI" }),
      scenePage(scene, start + 3, "drift", "Cardiovascular Drift", "同活动量下，多出的 17 次心跳", `<div class="heat-drift-layout"><div><span class="drift-number">+17<small>bpm</small></span><h2 class="headline-sm">活动校正心率漂移</h2><p class="lede">匹配体动和工段后比较早期与后期稳定窗，呈现热暴露带来的额外心率负荷。</p><div class="drift-compare"><p><b>常规工段</b><span>118 bpm</span></p><p><b>同等工作量 / 高热后段</b><span>135 bpm</span></p></div></div><div class="metric-stack">${metricCard(b.metrics[2], true)}${metricCard(b.metrics[3], true)}</div></div>`, { pageLabel: "心率漂移" }),
      scenePage(scene, start + 4, "tiers", "Tiered Configuration", "基础版看趋势，专业版计算 PSI", `<div class="heat-tier-layout"><h2 class="headline-sm">三档配置按现场条件部署</h2><div>${b.tiers.map(([name, config, output], index) => `<article><span>0${index + 1}</span><h3>${esc(name)}</h3><b>${esc(config)}</b><p>${esc(output)}</p></article>`).join("")}</div><footer>${b.deployment.map((item) => `<span>${esc(item)}</span>`).join("")}<a href="materials.html#heat-plan">查看高温场景完整方案 →</a></footer></div>`, { pageLabel: "分级配置" }),
      reportPage(scene, start + 5)
    ].join("");
  };

  const renderLifestyleChapter = (scene, start) => {
    const b = brochureOf(scene);
    return [
      scenePage(scene, start, "", "Lifestyle & Cardiovascular Health", b.slogan, `<div class="scene-chapter-cover lifestyle-cover"><div class="chapter-copy"><span class="scene-promise">风险年龄 · 八维健康 · 干预保持度</span><h2 class="display">${esc(b.slogan)}</h2><p class="lede">${esc(b.promise)}</p>${primaryIndex(scene)}</div><div class="age-ruler"><span>30</span><span>35</span><span class="actual">39<small>实龄</small></span><span class="target">40<small>目标</small></span><span class="risk">43<small>风险年龄</small></span><span>45</span><span>50</span></div></div>`),
      scenePage(scene, start + 1, "age", "Risk Age", "风险年龄，让综合风险更直观", `<div class="lifestyle-age-layout"><div class="age-comparison">${b.ages.map(([label, value, note]) => `<p style="--age:${value}"><span>${esc(label)}</span><b>${esc(value)}<small>岁</small></b><i></i><em>${esc(note)}</em></p>`).join("")}</div>${metricCard(b.metrics[0])}</div>`, { pageLabel: "风险年龄" }),
      scenePage(scene, start + 2, "lifes8", "Life's Essential 8", "八个维度，找到下一步最值得改善的地方", `<div class="lifes8-layout"><div class="lifes8-radar"><svg viewBox="0 0 520 520" aria-hidden="true"><polygon points="260,46 411,109 474,260 411,411 260,474 109,411 46,260 109,109"/><polygon points="260,106 372,148 408,260 352,352 260,380 164,356 86,260 160,160"/></svg>${b.lifes8.map(([name, score], index) => `<span style="--n:${index}"><b>${esc(score)}</b><small>${esc(name)}</small></span>`).join("")}<strong>76<small>/100</small></strong></div><div><h2 class="headline-sm">Life’s Essential 8</h2><p class="lede">睡眠、血压与血糖是本阶段优先改善方向。</p><div class="life-eight-list">${b.lifes8.map(([name, score]) => `<p><span>${esc(name)}</span><i style="--score:${score}%"></i><b>${esc(score)}</b></p>`).join("")}</div></div></div>`, { pageLabel: "八维健康" }),
      scenePage(scene, start + 3, "risk", "Risk & Recovery", "临床风险与连续恢复，各用各的口径", `<div class="lifestyle-risk-layout"><div class="risk-dossier"><h2>风险档案</h2><p><span>China-PAR 10 年 ASCVD 风险</span><b>3.8%</b></p><p><span>夜间 RMSSD 改善</span><b>+29%</b></p><p><span>静息心率变化</span><b>−4 bpm</b></p><p><span>睡眠时长变化</span><b>+50 min</b></p></div><div class="metric-stack">${metricCard(b.metrics[2], true)}${metricCard(b.metrics[1], true)}</div></div>`, { pageLabel: "风险与恢复" }),
      scenePage(scene, start + 4, "journey", "Intervention Journey", "改善能否保持，要看到随访阶段", `<div class="lifestyle-journey-layout"><div><h2 class="headline-sm">基线—干预—随访</h2><div class="journey-axis"><p><b>BEFORE</b><span>RMSSD 28 ms</span><span>静息 HR 65</span></p><i></i><p><b>AFTER</b><span>RMSSD 36 ms</span><span>静息 HR 61</span></p><i></i><p><b>FOLLOW-UP</b><span>RMSSD 34 ms</span><span>保持度 75%</span></p></div></div><aside>${metricCard(b.metrics[3], true)}<div class="deployment-chips">${b.deployment.map((item) => `<span>${esc(item)}</span>`).join("")}</div><a href="materials.html#lifestyle-plan">查看生活方式完整方案 →</a></aside></div>`, { pageLabel: "干预随访" }),
      reportPage(scene, start + 5)
    ].join("");
  };

  const renderResearchChapter = (scene, start) => {
    const b = brochureOf(scene);
    return [
      scenePage(scene, start, "", "Clinical Research & Real-world Data", b.slogan, `<div class="scene-chapter-cover research-cover"><div class="chapter-copy"><span class="scene-promise">协议 · 质控 · 终点 · 审计</span><h2 class="display">${esc(b.slogan)}</h2><p class="lede">${esc(b.promise)}</p>${primaryIndex(scene)}</div><div class="research-provenance">${b.chain.map(([title], index) => `<span><b>${String(index + 1).padStart(2, "0")}</b>${esc(title)}</span>`).join("")}<svg viewBox="0 0 660 150" aria-hidden="true"><path d="M34 76H626"/><circle cx="54" cy="76" r="12"/><circle cx="164" cy="76" r="12"/><circle cx="274" cy="76" r="12"/><circle cx="384" cy="76" r="12"/><circle cx="494" cy="76" r="12"/><circle cx="604" cy="76" r="12"/></svg></div></div>`),
      scenePage(scene, start + 1, "chain", "Data Supply Chain", "从方案到交付，六段链路不丢证据", `<div class="research-chain-layout"><h2 class="headline-sm">研究数据供应链</h2><ol>${b.chain.map(([title, note], index) => `<li><b>${String(index + 1).padStart(2, "0")}</b><h3>${esc(title)}</h3><p>${esc(note)}</p></li>`).join("")}</ol><p class="chain-output">原始信号、质量标签、事件表、派生表、数据字典和审计日志统一交付。</p></div>`, { pageLabel: "数据链路" }),
      scenePage(scene, start + 2, "v3", "V3 Validation", "验证、分析验证、临床验证，三层分开", `<div class="research-v3-layout"><h2 class="headline-sm">V3 验证阶梯</h2><div>${b.ladder.map(([title, purpose, evidence], index) => `<article><span>LEVEL ${index + 1}</span><h3>${esc(title)}</h3><strong>${esc(purpose)}</strong><p>${esc(evidence)}</p></article>`).join("")}</div><a href="${scenarioEvidence.v3.url}" target="_blank" rel="noreferrer">查看 V3 同行评议框架 ↗</a></div>`, { pageLabel: "V3 验证" }),
      scenePage(scene, start + 3, "quality", "Quality Matrix", "中心、设备、受试者三级质控", `<div class="research-quality-layout"><div class="quality-matrix"><span></span><b>中心 A</b><b>中心 B</b><b>中心 C</b><strong>有效信号</strong>${[96,94,91].map((value) => `<i style="--q:${value}">${value}%</i>`).join("")}<strong>任务完成</strong>${[97,93,95].map((value) => `<i style="--q:${value}">${value}%</i>`).join("")}<strong>同步合格</strong>${[92,89,94].map((value) => `<i style="--q:${value}">${value}%</i>`).join("")}</div><div class="metric-stack">${metricCard(b.metrics[0], true)}${metricCard(b.metrics[1], true)}</div></div>`, { pageLabel: "三级质控" }),
      scenePage(scene, start + 4, "endpoint", "Reproducible Endpoints", "终点可复现，数据包可验收", `<div class="research-endpoint-layout"><div><h2 class="headline-sm">锁定输入、规则与版本</h2><div class="endpoint-proof"><p><span>输入哈希</span><b>一致</b></p><p><span>算法版本</span><b>锁定</b></p><p><span>独立重算</span><b>100%</b></p><p><span>完整数据包</span><b>56 / 60</b></p></div><div class="deployment-chips">${b.deployment.map((item) => `<span>${esc(item)}</span>`).join("")}</div><a href="materials.html#research-plan">查看科研数据完整方案 →</a></div><div class="metric-stack">${metricCard(b.metrics[2], true)}${metricCard(b.metrics[3], true)}</div></div>`, { pageLabel: "终点复现" }),
      reportPage(scene, start + 5)
    ].join("");
  };

  const chapterRenderers = {
    sleep: renderSleepChapter,
    stress: renderStressChapter,
    sport: renderSportChapter,
    shift: renderShiftChapter,
    altitude: renderAltitudeChapter,
    heat: renderHeatChapter,
    lifestyle: renderLifestyleChapter,
    research: renderResearchChapter
  };
  const renderSceneChapter = (scene, start) => (chapterRenderers[scene.id] || renderSleepChapter)(scene, start);

  const renderOverview = () => `
    <section class="sheet sheet-dark" id="cover" data-group="overview">
      ${folio(1)}${sectionHead("Meta ECG · Continuous Physiology Platform")}
      <div class="hero-grid">
        <div class="hero-copy">
          <span class="kicker cyan">连续 ECG 平台 · 八类应用场景</span>
          <h1 class="display">连续心电，<br>连接<em>真实任务</em></h1>
          <p class="lede">医疗级连续 ECG × 多模态感知 × 任务窗口分析 × 专业审核报告</p>
          <div class="hero-meta"><span class="pill">睡眠恢复</span><span class="pill">压力反应</span><span class="pill">训练准备度</span><span class="pill">轮班适应</span><span class="pill">环境负荷</span><span class="pill">真实世界研究</span></div>
        </div>
        <div class="cover-system" aria-label="连续心电连接八大应用场景的产品系统图">
          <div class="cover-device"><span></span><b>ECG</b></div>
          ${scenes.map((scene, index) => `<a href="#scene-${scene.id}" style="--i:${index}" aria-label="进入${esc(scene.name)}"><b>${scene.no}</b><span>${esc(scene.name.replace("与", " / "))}</span></a>`).join("")}
          <svg viewBox="0 0 620 70" aria-hidden="true"><path d="M0 39h102l13-5 12 5h45l9-16 12 35 14-52 14 52 12-19h43l13-6 12 6h71l14-4 12 4h146" fill="none" stroke="currentColor" stroke-width="3"/></svg>
        </div>
      </div>
      <div class="footer-line"><span>元心电连续生理数据平台</span><span>PRODUCT CATALOG · 2026</span></div>
    </section>

    <section class="sheet" id="positioning" data-group="overview">
      ${folio(2)}${sectionHead("Real-world Scenario Portfolio")}
      <div class="positioning-grid">
        <div><span class="kicker">产品定位</span><h2 class="headline">面向真实任务的<br>连续生理评估平台</h2><p class="lede">覆盖睡眠、训练、轮班、环境适应与科研等应用场景，完整配置佩戴任务、分析流程与专业报告。</p></div>
        <div class="three-layer-model" aria-label="产品三层结构">
          <div><span>01</span><strong>真实使用场景</strong><p>睡眠、任务、训练、环境与干预</p></div>
          <div><span>02</span><strong>场景评估任务</strong><p>基线、负荷、反应、恢复与阶段比较</p></div>
          <div><span>03</span><strong>专业心电能力</strong><p>节律、异位搏动、HRV、QT/ST 与波形审核</p></div>
        </div>
      </div>
      <div class="positioning-callout"><b>产品路径</b><span>使用场景 → 评估任务 → 推荐传感器 → 场景报告 → 心电算法能力</span></div>
    </section>

    <section class="sheet sheet-cyan" id="architecture" data-group="overview">
      ${folio(3)}${sectionHead("Product Architecture")}
      <h2 class="headline">一套基础设施，<br>按任务组合成不同产品</h2>
      <p class="lede">以连续 ECG 为统一时间轴，按场景叠加血氧、体动、体位、呼吸、环境与电子患者报告。</p>
      <div class="architecture architecture-four">
        <article class="arch-col" data-index="01 · SENSE"><h3>连续采集</h3><p>覆盖日常生活、睡眠、任务与环境变化。</p><div class="chip-stack"><span class="chip">ECG</span><span class="chip">SpO₂</span><span class="chip">体动</span><span class="chip">体位</span><span class="chip">呼吸</span></div></article>
        <article class="arch-col featured" data-index="02 · CONTEXT"><h3>场景上下文</h3><p>时间、任务、症状、干预和环境与连续信号同步。</p><div class="chip-stack"><span class="chip">事件</span><span class="chip">日志</span><span class="chip">班次</span><span class="chip">海拔</span><span class="chip">温湿度</span></div></article>
        <article class="arch-col" data-index="03 · UNDERSTAND"><h3>场景分析</h3><p>自动完成质量审核、任务分段与个人基线比较。</p><div class="chip-stack"><span class="chip">节律</span><span class="chip">HRV</span><span class="chip">响应</span><span class="chip">恢复</span><span class="chip">趋势</span></div></article>
        <article class="arch-col" data-index="04 · DELIVER"><h3>审核交付</h3><p>形成个人报告、项目看板与可追溯研究数据。</p><div class="chip-stack"><span class="chip">报告</span><span class="chip">医生审核</span><span class="chip">队列</span><span class="chip">API</span><span class="chip">审计链</span></div></article>
      </div>
      <div class="benefit">统一设备平台，按场景扩展传感器、软件与报告。</div>
    </section>

    <section class="sheet" id="scene-map" data-group="overview">
      ${folio(4)}${sectionHead("Eight Real-world Scenarios")}
      <div class="map-heading"><div><h2 class="headline">八个场景，覆盖恢复、表现、环境与研究</h2><p class="lede">各场景均提供适用人群、佩戴任务、传感器组合和完整产品资料。</p></div><a href="materials.html#hub">打开资料中心 <b>→</b></a></div>
      <div class="scene-map">${scenes.map((scene) => `<a class="scene-tile" href="#scene-${scene.id}"><span class="num">SCENE ${scene.no}</span><h3>${esc(scene.name)}</h3><p>${esc(scene.short)}</p><i>${scene.no}</i></a>`).join("")}</div>
    </section>`;

  const renderMedical = () => `
    <section class="sheet sheet-dark" id="medical-hub" data-group="medical">
      ${folio(53)}${sectionHead("Medical Solution Library")}
      <div class="medical-hero"><div><span class="kicker cyan">面向专科诊疗流程的连续心电方案</span><h2 class="display">专科场景，<br>进入<em>医疗方案库</em></h2><p class="lede">覆盖症状观察、区域筛查、出院恢复、用药安全及治疗周期，组合连续 ECG、专业算法与医生审核。</p></div><div class="medical-radar"><span>门诊症状</span><span>区域筛查</span><span>出院恢复</span><span>用药安全</span><span>治疗周期</span><span>重点人群</span><b>ECG<br>REVIEW</b></div></div>
      <a class="wide-material-link" href="materials.html#medical-hub"><span>MEDICAL MATERIALS</span><strong>进入医疗解决方案资料库</strong><b>→</b></a>
    </section>

    <section class="sheet sheet-cyan" id="medical-screening" data-group="medical">
      ${folio(54)}${sectionHead("Symptoms & Population Screening")}
      <h2 class="headline">症状观察与区域心律管理</h2><p class="lede">长时程心电连接个体症状观察、基层采集、专家复核与分层转诊。</p>
      <div class="medical-dual">
        <article><span>门诊症状捕获</span><h3>连续捕获偶发心悸、胸闷与头晕</h3><p>连续 24 小时至 14 天；患者事件标记自动关联前后波形、体动与心率趋势。</p><ul><li>症状与节律关联</li><li>全天心率与异位搏动负荷</li><li>代表性 ECG 片段与医生结论</li></ul></article>
        <article><span>区域心律筛查</span><h3>基层采集，云端初筛，上级集中复核</h3><p>面向高风险人群建立批量入组、质量监控、优先队列、转诊和随访工作流。</p><ul><li>项目与机构驾驶舱</li><li>疑似 AF/AFL 与高价值事件队列</li><li>分层转诊和随访追踪</li></ul></article>
      </div>
      <a class="inline-material-link" href="materials.html#medical-hub">查看门诊与筛查详细方案 <b>→</b></a>
    </section>

    <section class="sheet" id="medical-recovery" data-group="medical">
      ${folio(55)}${sectionHead("Discharge, Medication & Rehabilitation")}
      <h2 class="headline">出院、用药与康复连续观察</h2>
      <div class="care-pathway">
        <div><b>01</b><span>出院建档</span><strong>建立术后或治疗后的院外基线</strong></div>
        <div><b>02</b><span>用药节点</span><strong>比较调整前后的心率、节律与 QT 趋势</strong></div>
        <div><b>03</b><span>活动恢复</span><strong>跟踪日常活动与训练中的心脏响应</strong></div>
        <div><b>04</b><span>复诊决策</span><strong>用趋势、事件和原始波形支撑复核</strong></div>
      </div>
      <div class="medical-outcomes"><span>AF/AFL 负荷与复发时间轴</span><span>症状、用药和节律事件关联</span><span>训练区间与 HRR</span><span>医生审核与复诊摘要</span></div>
      <a class="inline-material-link" href="materials.html#medical-hub">查看出院恢复与用药随访方案 <b>→</b></a>
    </section>

    <section class="sheet sheet-lime" id="medical-specialty" data-group="medical">
      ${folio(56)}${sectionHead("Specialty & Treatment-cycle Solutions")}
      <div class="specialty-heading"><div><h2 class="headline">围绕治疗周期与重点人群，建立专项观察方案</h2><p class="lede">以治疗节点和临床问题组织监测任务、指标组合与专业报告。</p></div><a href="materials.html#medical-hub">医疗资料库 <b>→</b></a></div>
      <div class="specialty-list">
        <article><b>透析周期</b><span>透析前、中、后节律负荷、血压波动与症状对齐</span></article>
        <article><b>肿瘤治疗</b><span>治疗周期的心率、QT/QTc、节律事件与用药节点</span></article>
        <article><b>孕产阶段</b><span>围产期症状事件、心率趋势与院外连续观察</span></article>
        <article><b>老年事件</b><span>晕厥、跌倒和不适事件前后的节律与活动上下文</span></article>
      </div>
      <div class="scope-note">具体医疗用途、目标人群、监测周期和报告结论须依据产品注册、临床路径及医生审核要求确定。</div>
    </section>`;

  const renderAlgorithms = () => `
    <section class="sheet" id="algorithm-base" data-group="algorithms">
      ${folio(57)}${sectionHead("ECG Algorithm Foundation")}
      <div class="algorithm-intro"><div><span class="kicker">统一心电算法平台</span><h2 class="headline">原始波形、指标与事件全程可回看</h2><p class="lede">每项趋势均关联质量标签、分析时间窗、原始波形和审核状态，支持全程追溯。</p></div><div class="algorithm-orbit"><b>RAW<br>ECG</b><span>质量</span><span>心搏</span><span>节律</span><span>间期</span><span>HRV</span><span>融合</span></div></div>
      <div class="algorithm-foundation"><span>信号质量门控</span><i>→</i><span>R 峰与心搏分类</span><i>→</i><span>事件和负荷统计</span><i>→</i><span>场景窗口分析</span><i>→</i><span>原始波形复核</span></div>
    </section>

    <section class="sheet sheet-cyan" id="rhythm" data-group="algorithms">
      ${folio(58)}${sectionHead("Tachyarrhythmia & Ectopy")}
      <h2 class="headline">快速节律与异位搏动：事件定位与全天负荷统计</h2>
      <div class="rhythm-layout"><div class="rhythm-signal"><span>AF / AFL BURDEN</span>${signalPath(0)}<div class="rhythm-markers"><b>AF 18:42</b><b>PVC RUN 21:06</b><b>PAC 02:17</b></div></div><div class="rhythm-capabilities"><article><b>AF / AFL</b><p>发作次数、持续时间、最长发作、总负荷与心室率分布。</p></article><article><b>PAC / PVC</b><p>单发、成对、二/三联律、连发、负荷与昼夜分布。</p></article><article><b>SVT / VT</b><p>连续快速节律、峰值心率、持续时间和典型片段。</p></article></div></div>
      <div class="benefit">事件自动定位，负荷按时段统计，原始波形保留给专业审核。</div>
    </section>

    <section class="sheet sheet-coral" id="brady" data-group="algorithms">
      ${folio(59)}${sectionHead("Bradycardia, Long RR & Conduction")}
      <div class="split-grid"><div><h2 class="headline">慢、停与传导事件，重点看发生时段与上下文</h2><p class="lede">自动定位显著心动过缓、长 RR、停搏和可疑传导事件，并关联睡眠、体动、症状与用药节点。</p><div class="brady-scale"><span>40 bpm</span><i style="--w:72%"></i><span>3.2 s</span><i style="--w:45%"></i><span>夜间 02:16</span><i style="--w:58%"></i></div></div><div class="event-window"><span>EVENT WINDOW · 02:16:38</span>${signalPath(0, "#c34e3a")}<dl><div><dt>最长 RR</dt><dd>3.2 s</dd></div><div><dt>活动状态</dt><dd>睡眠</dd></div><div><dt>关联症状</dt><dd>无</dd></div><div><dt>审核状态</dt><dd>待复核</dd></div></dl></div></div>
    </section>

    <section class="sheet sheet-lime" id="hrv" data-group="algorithms">
      ${folio(60)}${sectionHead("HRV & Circadian Autonomic Profile")}
      <h2 class="headline">HRV 多维指标，呈现不同时间窗口的恢复变化</h2><p class="lede">分别计算全程、清醒、睡眠和任务窗口，并与个人连续基线比较。</p>
      <div class="hrv-domains"><article><span>时域</span><b>SDNN · SDANN · SDNN index</b><b>RMSSD · NN50 · pNN50</b><b>三角指数</b></article><article><span>频域</span><b>Total Power · ULF · VLF</b><b>LF · HF · 频域组成</b><b>清醒 / 睡眠分层</b></article><article class="hrv-plot"><span>非线性与节律</span><div class="poincare">${Array.from({length:24}, (_, i) => `<i style="--x:${20 + (i * 17) % 68}%;--y:${20 + (i * 29) % 61}%"></i>`).join("")}</div><b>Poincaré · 昼夜相位 · 个人基线</b></article></div>
      <div class="scope-note">HRV 按节律状态、年龄、活动、呼吸、睡眠和记录质量分层，重点呈现个人阶段变化。</div>
    </section>

    <section class="sheet" id="qt" data-group="algorithms">
      ${folio(61)}${sectionHead("Intervals, QT/QTc & ST Trend")}
      <div class="interval-layout"><div><span class="kicker coral">心电间期与波形趋势</span><h2 class="headline">QT、QRS、PR 与 ST 的节点趋势</h2><p class="lede">输出最大、最小、平均与离散度；结合心率校正、用药时间、趋势变化和原始片段，支持专业复核。</p></div><div class="interval-diagram"><div class="interval-wave">${signalPath(0)}</div><div class="interval-labels" aria-label="PR、QRS 与 QT 间期示意"><span style="--x:8%;--w:18%">PR</span><span style="--x:29%;--w:24%">QRS</span><span style="--x:29%;--w:58%">QT</span></div><dl><div><dt>QTc avg</dt><dd>418 ms</dd></div><div><dt>QTcd</dt><dd>37 ms</dd></div><div><dt>ST trend</dt><dd>II / V1 / V5</dd></div></dl></div></div>
      <div class="benefit">自动测量输出趋势与复核优先级；结合导联配置、信号质量与医生审核形成结论。</div>
    </section>

    <section class="sheet sheet-blue" id="fusion" data-group="algorithms">
      ${folio(62)}${sectionHead("Context Fusion & Explainable Reporting")}
      <h2 class="headline">多模态信号还原心率变化的场景背景</h2><p class="lede">平台同步 ECG、血氧、呼吸、体动、体位、环境、日志和电子患者报告，形成完整的事件关联记录。</p>
      <div class="fusion-axis"><div class="fusion-inputs"><span>ECG</span><span>SpO₂</span><span>呼吸</span><span>体动</span><span>体位</span><span>环境</span><span>日志/ePRO</span></div><div class="fusion-core"><b>统一时间轴</b><small>质量门控 · 活动校正 · 事件建窗 · 基线比较</small></div><div class="fusion-outputs"><span>场景结论</span><span>代表波形</span><span>阶段趋势</span><span>审核记录</span></div></div>
      <div class="benefit">结论同步提供信号来源、分析时间窗与个人基线对照。</div>
    </section>`;

  const renderDelivery = () => `
    <section class="sheet sheet-cyan" id="product" data-group="delivery">
      ${folio(63)}${sectionHead("Product Portfolio")}
      <div class="portfolio-heading"><div><h2 class="headline">按任务配置单贴片或多模态研究套件</h2><p class="lede">统一平台支持按场景扩展硬件、传感器、报告与数据接口。</p></div><a href="materials.html#hub">查看选型资料 <b>→</b></a></div>
      <div class="portfolio-rail"><article><span>CORE</span><h3>连续 ECG 贴片</h3><p>节律、异位搏动、HRV、间期、事件与原始波形。</p><b>连续心电基础配置</b></article><article><span>MOTION</span><h3>ECG + 体动/体位</h3><p>识别睡眠、活动、训练和任务阶段，完成活动校正。</p><b>睡眠 · 压力 · 运动 · 轮班</b></article><article><span>HYPOXIA</span><h3>ECG + SpO₂/呼吸</h3><p>对齐低氧、呼吸与心率响应，形成夜间或环境联动。</p><b>睡眠 · 高原</b></article><article><span>RESEARCH</span><h3>多模态 + ePRO/API</h3><p>加入环境、皮温、海拔、事件和研究数据管理。</p><b>高温 · 康养 · 科研</b></article></div>
    </section>

    <section class="sheet" id="workflow" data-group="delivery">
      ${folio(64)}${sectionHead("Delivery Workflow")}
      <h2 class="headline">场景试点与规模化项目交付</h2><p class="lede">交付范围覆盖设备、任务设计、方案配置、平台、报告、审核、培训与项目复盘。</p>
      <div class="delivery-process"><div><b>01</b><strong>定义场景</strong><span>对象、问题、周期和成果</span></div><i>→</i><div><b>02</b><strong>配置方案</strong><span>设备、传感器和事件</span></div><i>→</i><div><b>03</b><strong>启动试点</strong><span>建档、培训和质量监控</span></div><i>→</i><div><b>04</b><strong>审核交付</strong><span>报告、数据和专业复核</span></div><i>→</i><div><b>05</b><strong>项目扩展</strong><span>模板、多中心和 API</span></div></div>
      <div class="delivery-kit"><span>设备与耗材</span><span>场景实施手册</span><span>云端工作台</span><span>样例报告模板</span><span>培训与质控</span><span>项目复盘</span></div>
    </section>

    <section class="sheet sheet-lime" id="safety" data-group="delivery">
      ${folio(65)}${sectionHead("Data, Safety & Product Boundaries")}
      <div class="safety-grid"><div><h2 class="headline">清晰能力边界，保障可靠交付</h2><p class="lede">各场景均明确直接能力、扩展能力与专业审核要求。</p><div class="safety-principles"><span>数据最小化与分级权限</span><span>采集、分析与审核版本可追溯</span><span>原始波形保留与专业审核</span><span>个人报告与组织视图隔离</span></div></div><div class="boundary-table"><div><b>ECG 直接能力</b><span>心率、RR、节律、异位搏动、HRV、间期和原始波形</span></div><div><b>扩展传感能力</b><span>血氧、呼吸、体动、体位、温湿度、海拔和事件日志</span></div><div><b>产品边界</b><span>场景评估用于连续趋势与事件辅助观察；PSG、12 导联 ECG、临床诊断及适岗决策由相应专业流程完成</span></div><div><b>最终定义</b><span>适用人群、性能、配置和用途以具体型号与验证文件为准</span></div></div></div>
    </section>

    <section class="sheet sheet-dark" id="contact" data-group="delivery">
      ${folio(66)}${sectionHead("Start With One Real-world Scenario")}
      <div class="contact-grid"><div><span class="kicker cyan">场景方案 · 佩戴任务 · 专项报告</span><h2 class="display">选择一个真实场景，<br>开始连续观察</h2><p class="lede">在线阅读八套场景方案、八份六页样例报告与医疗解决方案，也可申请科室或机构试点。</p><div class="contact-list"><div class="contact-item"><span>SCENARIOS</span><b>8 套应用场景方案</b></div><div class="contact-item"><span>REPORTS</span><b>8 份六页报告</b></div><div class="contact-item"><span>MEDICAL</span><b>医疗解决方案资料库</b></div></div></div><a class="materials-entry-link" href="materials.html#hub"><div class="materials-document-icon" aria-hidden="true"><b>8</b><span>REAL-WORLD SCENARIOS</span><i></i><i></i><i></i></div><strong>进入产品资料中心</strong><span>详细方案 · 样例报告 · 试点交付 →</span></a></div>
      <div class="footer-line"><span>连续 ECG · 多模态感知 · 专项分析</span><span>END / 66</span></div>
    </section>`;

  const renderSources = () => `
    <section class="sheet" id="sources" data-group="delivery" data-nav-parent="contact">
      <span class="folio">A1</span>${sectionHead("Research & Product References")}
      <h2 class="headline-sm">场景调研与产品方案依据</h2>
      <div class="reference-list">
        <a href="https://professional.heart.org/en/science-news/multidimensional-sleep-health-definitions-and-implications-for-cardiometabolic-health/top-things-to-know"><b>睡眠</b><span>AHA 多维睡眠健康科学声明</span></a>
        <a href="https://pubmed.ncbi.nlm.nih.gov/37290411/"><b>压力恢复</b><span>HRV 与心理压力响应系统综述</span></a>
        <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5013087/"><b>运动训练</b><span>IOC 运动负荷与健康风险专家共识</span></a>
        <a href="https://www.cdc.gov/niosh/fatigue/about/index.html"><b>轮班</b><span>NIOSH 工作疲劳与监测框架</span></a>
        <a href="https://pubmed.ncbi.nlm.nih.gov/29583031/"><b>高原</b><span>2018 Lake Louise 急性高原反应评分共识</span></a>
        <a href="https://www.iso.org/standard/67188.html"><b>高温</b><span>ISO 7243:2017 WBGT 热环境筛查标准</span></a>
        <a href="https://pubmed.ncbi.nlm.nih.gov/27682885/"><b>康养干预</b><span>China-PAR 中国人群 10 年 ASCVD 风险模型</span></a>
        <a href="https://www.fda.gov/regulatory-information/search-fda-guidance-documents/digital-health-technologies-remote-data-acquisition-clinical-investigations"><b>临床研究</b><span>FDA 数字健康技术远程数据采集指南</span></a>
      </div>
      <div class="scope-note">产品性能、适用人群与临床用途以具体型号、注册证及验证文件为准。</div>
    </section>`;

  const catalogMain = document.querySelector("#catalogMain");
  const scenePages = scenes.map((scene, index) => renderSceneChapter(scene, 5 + index * 6)).join("");
  catalogMain.innerHTML = `${renderOverview()}${scenePages}${renderMedical()}${renderAlgorithms()}${renderDelivery()}${renderSources()}`;

  const sceneIndexGrid = document.querySelector("#sceneIndexGrid");
  sceneIndexGrid.innerHTML = scenes.map((scene) => `<a href="#scene-${scene.id}" data-scene-link="${scene.id}"><b>${scene.no}</b><span><strong>${esc(scene.name)}</strong><small>${esc(scene.short)}</small></span></a>`).join("");

  const navConfig = {
    overview: [["cover", "封面"], ["positioning", "产品定位"], ["architecture", "产品架构"], ["scene-map", "场景地图"]],
    scenes: scenes.map((scene) => [`scene-${scene.id}`, `${scene.no} ${scene.name}`]),
    medical: [["medical-hub", "医疗方案库"], ["medical-screening", "门诊与筛查"], ["medical-recovery", "出院/用药/康复"], ["medical-specialty", "治疗周期与重点人群"]],
    algorithms: [["algorithm-base", "算法能力"], ["rhythm", "快速节律/异位搏动"], ["brady", "过缓/长 RR"], ["hrv", "HRV/昼夜节律"], ["qt", "QT/ST"], ["fusion", "多模态融合"]],
    delivery: [["product", "产品组合"], ["workflow", "交付流程"], ["safety", "安全合规"], ["contact", "联系入口"]]
  };
  const subnav = document.querySelector("#subnav");
  subnav.insertAdjacentHTML("beforeend", Object.entries(navConfig).flatMap(([group, items]) => items.map(([id, label]) => `<a class="nav-link" data-nav-group="${group}" href="#${id}" ${group === "overview" ? "" : "hidden"}>${esc(label)}</a>`)).join(""));

  const sections = [...document.querySelectorAll(".sheet[id]")];
  const primarySections = sections.filter((section) => section.id !== "sources");
  const navLinks = [...document.querySelectorAll(".nav-link[data-nav-group]")];
  const tabs = [...document.querySelectorAll(".chapter-tab")];
  const sceneDialog = document.querySelector("#sceneIndexDialog");
  const sceneDialogLinks = [...document.querySelectorAll("[data-scene-link]")];
  const sceneDialogOpeners = [...document.querySelectorAll("#sceneIndexToggle, [data-open-scene-index]")];
  const sceneDialogClose = document.querySelector("#sceneIndexClose");
  const prevButton = document.querySelector("#prevPage");
  const nextButton = document.querySelector("#nextPage");
  const currentPage = document.querySelector("#currentPage");
  const pageDivider = document.querySelector("#pageDivider");
  const pageTotal = document.querySelector("#pageTotal");
  const currentPageTitle = document.querySelector("#currentPageTitle");
  const pageIndexButton = document.querySelector("#pageIndexButton");
  const readingProgress = document.querySelector("#readingProgress");
  const pageStatus = document.querySelector("#pageStatus");
  const skipLink = document.querySelector(".skip-link");
  const rootElement = document.documentElement;
  const siteHeader = document.querySelector(".site-header");
  const pageControls = document.querySelector(".page-controls");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let currentSectionIndex = 0;
  let programmaticTarget = null;
  let lastDialogOpener = null;
  let suppressDialogFocusRestore = false;
  let viewportMetricsFrame = 0;
  let viewportAlignTimer = 0;

  const applyViewportMetrics = () => {
    const viewportHeight = Math.round(window.visualViewport?.height || window.innerHeight);
    const headerHeight = Math.ceil(siteHeader?.getBoundingClientRect().height || 0);
    const controlsRect = pageControls?.getBoundingClientRect();
    const controlsBottomGap = controlsRect ? Math.max(0, viewportHeight - controlsRect.bottom) : 0;
    const pagerClearance = Math.ceil((controlsRect?.height || 44) + controlsBottomGap + 12);
    rootElement.style.setProperty("--catalog-viewport-height", `${viewportHeight}px`);
    rootElement.style.setProperty("--catalog-header-height", `${headerHeight}px`);
    rootElement.style.setProperty("--catalog-pager-clearance", `${pagerClearance}px`);
  };
  const scheduleViewportMetrics = () => {
    window.cancelAnimationFrame(viewportMetricsFrame);
    viewportMetricsFrame = window.requestAnimationFrame(applyViewportMetrics);
  };
  const cssPixelValue = (name, fallback = 0) => {
    const parsed = Number.parseFloat(window.getComputedStyle(rootElement).getPropertyValue(name));
    return Number.isFinite(parsed) ? parsed : fallback;
  };
  const scrollSectionIntoView = (section, behavior = "auto") => {
    if (!section) return;
    applyViewportMetrics();
    const headerPosition = siteHeader ? window.getComputedStyle(siteHeader).position : "static";
    const headerOffset = ["sticky", "fixed"].includes(headerPosition) ? cssPixelValue("--catalog-header-height") : 0;
    const pageGap = cssPixelValue("--catalog-page-gap", 12);
    const sectionTop = window.scrollY + section.getBoundingClientRect().top;
    window.scrollTo({ top: Math.max(0, Math.round(sectionTop - headerOffset - pageGap)), behavior });
  };

  applyViewportMetrics();
  if ("ResizeObserver" in window) {
    const viewportChromeObserver = new ResizeObserver(scheduleViewportMetrics);
    if (siteHeader) viewportChromeObserver.observe(siteHeader);
    if (pageControls) viewportChromeObserver.observe(pageControls);
  }
  const handleViewportResize = () => {
    scheduleViewportMetrics();
    window.clearTimeout(viewportAlignTimer);
    viewportAlignTimer = window.setTimeout(() => {
      applyViewportMetrics();
      if (window.matchMedia("(min-width: 981px)").matches) scrollSectionIntoView(sections[currentSectionIndex], "auto");
    }, 120);
  };
  window.addEventListener("resize", handleViewportResize, { passive: true });
  window.visualViewport?.addEventListener("resize", handleViewportResize, { passive: true });

  window.MetaVisuals?.decorateCatalog(sections);

  const getSectionTitle = (section) => {
    if (!section) return "产品册";
    return section.querySelector(".scene-entry strong, h1, h2")?.textContent.replace(/\s+/g, " ").trim() || section.id;
  };
  const getSectionFolio = (section) => section?.querySelector(".folio")?.textContent.trim().split("/")[0].trim() || "";
  const getSectionFromHash = (hash = window.location.hash) => {
    if (!hash || hash === "#") return null;
    try {
      const candidate = document.getElementById(decodeURIComponent(hash.slice(1)));
      return candidate?.classList.contains("sheet") ? candidate : null;
    } catch { return null; }
  };

  sections.forEach((section) => {
    section.tabIndex = -1;
    const heading = section.querySelector("h1, h2");
    if (heading) {
      if (!heading.id) heading.id = `${section.id}-title`;
      section.setAttribute("aria-labelledby", heading.id);
    }
  });

  const groupMeta = {
    overview: ["01", "产品总览", "定位、架构与场景入口"],
    scenes: ["02", "应用场景", "八个真实使用场景，每个场景六页独立产品叙事"],
    medical: ["03", "医疗方案", "专科问题与治疗周期解决方案"],
    algorithms: ["04", "算法能力", "可追溯的连续心电与场景分析"],
    delivery: ["05", "产品交付", "组合、实施、合规与合作入口"]
  };
  const catalogDialog = document.createElement("dialog");
  catalogDialog.className = "catalog-index-dialog";
  catalogDialog.id = "catalogIndexDialog";
  catalogDialog.setAttribute("aria-labelledby", "catalogIndexTitle");
  catalogDialog.innerHTML = `<div class="dialog-head"><div><span>FULL CATALOG</span><h2 id="catalogIndexTitle">全册目录</h2></div><button class="dialog-close" type="button" data-close-catalog aria-label="关闭全册目录">×</button></div><p class="dialog-intro">按场景、医疗方案、算法与交付快速浏览 66 页内容。</p><div class="catalog-index-body">${Object.entries(groupMeta).map(([group, [code, name, description]]) => `<section class="catalog-index-group"><header><b>${code}</b><h3>${name}</h3><p>${description}</p></header><nav class="catalog-index-links" aria-label="${name}">${sections.filter((section) => section.dataset.group === group && section.id !== "sources").map((section) => `<a href="#${section.id}" data-catalog-link="${section.id}"><b>${getSectionFolio(section)}</b><span>${esc(getSectionTitle(section))}</span></a>`).join("")}</nav></section>`).join("")}</div><div class="catalog-index-shortcuts"><span>快速进入场景主页、样例报告与资料中心。</span><span><kbd>Esc</kbd> 关闭目录</span></div>`;
  document.body.append(catalogDialog);

  const catalogDialogLinks = [...catalogDialog.querySelectorAll("[data-catalog-link]")];
  const catalogDialogClose = catalogDialog.querySelector("[data-close-catalog]");
  const setDialogExpanded = (opener, expanded) => opener?.setAttribute("aria-expanded", String(expanded));
  const openDialog = (dialog, opener, activeSelector) => {
    if (!dialog || dialog.open) return;
    lastDialogOpener = opener;
    suppressDialogFocusRestore = false;
    setDialogExpanded(opener, true);
    dialog.showModal();
    (dialog.querySelector(activeSelector) || dialog.querySelector(".dialog-close"))?.focus();
  };
  const closeDialog = (dialog, restoreFocus = true) => {
    if (!dialog?.open) return;
    suppressDialogFocusRestore = !restoreFocus;
    dialog.close();
  };
  [sceneDialog, catalogDialog].forEach((dialog) => {
    dialog?.addEventListener("click", (event) => { if (event.target === dialog) closeDialog(dialog); });
    dialog?.addEventListener("close", () => {
      setDialogExpanded(lastDialogOpener, false);
      if (!suppressDialogFocusRestore) lastDialogOpener?.focus();
      lastDialogOpener = null;
      suppressDialogFocusRestore = false;
    });
  });
  sceneDialogOpeners.forEach((opener) => {
    opener.setAttribute("aria-haspopup", "dialog");
    opener.setAttribute("aria-expanded", "false");
    opener.addEventListener("click", () => openDialog(sceneDialog, opener, "a.is-active"));
  });
  sceneDialogClose?.addEventListener("click", () => closeDialog(sceneDialog));
  pageIndexButton?.addEventListener("click", () => openDialog(catalogDialog, pageIndexButton, "a.is-active"));
  catalogDialogClose?.addEventListener("click", () => closeDialog(catalogDialog));

  const syncHash = (section, mode = "replace") => {
    if (!section) return;
    const nextHash = `#${section.id}`;
    if (window.location.hash === nextHash) return;
    window.history[mode === "push" ? "pushState" : "replaceState"](null, "", nextHash);
  };
  const setActive = (section, options = {}) => {
    if (!section) return;
    const group = section.dataset.group;
    const navTarget = section.dataset.navParent || section.id;
    currentSectionIndex = Math.max(0, sections.indexOf(section));
    sections.forEach((candidate) => candidate.classList.toggle("is-active-section", candidate === section));
    navLinks.forEach((link) => {
      const active = link.hash === `#${navTarget}`;
      link.hidden = link.dataset.navGroup !== group;
      link.classList.toggle("is-active", active);
      active ? link.setAttribute("aria-current", "page") : link.removeAttribute("aria-current");
    });
    tabs.forEach((tab) => {
      const active = tab.dataset.group === group;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-pressed", String(active));
    });
    sceneDialogLinks.forEach((link) => {
      const active = Boolean(section.dataset.scene) && link.dataset.sceneLink === section.dataset.scene;
      link.classList.toggle("is-active", active);
      active ? link.setAttribute("aria-current", "location") : link.removeAttribute("aria-current");
    });
    catalogDialogLinks.forEach((link) => {
      const active = link.dataset.catalogLink === section.id;
      link.classList.toggle("is-active", active);
      active ? link.setAttribute("aria-current", "page") : link.removeAttribute("aria-current");
    });
    const folioValue = getSectionFolio(section) || String(currentSectionIndex + 1).padStart(2, "0");
    const title = getSectionTitle(section);
    const appendix = section.id === "sources";
    currentPage.textContent = folioValue;
    pageDivider.textContent = appendix ? "·" : "/";
    pageTotal.textContent = appendix ? "附录" : String(TOTAL_PAGES);
    currentPageTitle.textContent = title;
    pageIndexButton.setAttribute("aria-label", `打开全册目录，当前${appendix ? "附录" : `第 ${folioValue} 页`}：${title}`);
    prevButton.disabled = currentSectionIndex === 0;
    nextButton.disabled = currentSectionIndex === sections.length - 1;
    prevButton.setAttribute("aria-label", sections[currentSectionIndex - 1] ? `上一页：${getSectionTitle(sections[currentSectionIndex - 1])}` : "已经是第一页");
    nextButton.setAttribute("aria-label", sections[currentSectionIndex + 1] ? `下一页：${getSectionTitle(sections[currentSectionIndex + 1])}` : "已经是最后一页");
    const primaryIndex = primarySections.indexOf(section);
    readingProgress.style.transform = `scaleX(${appendix ? 1 : Math.max(0, (primaryIndex + 1) / primarySections.length)})`;
    const activeLink = navLinks.find((link) => !link.hidden && link.classList.contains("is-active"));
    if (activeLink) subnav.scrollTo({ left: activeLink.offsetLeft - subnav.clientWidth / 2 + activeLink.clientWidth / 2, behavior: reduceMotion.matches ? "auto" : "smooth" });
    document.title = `元心电｜${title}`;
    if (options.syncHash) syncHash(section);
    if (options.announce) pageStatus.textContent = `${appendix ? "附录" : `第 ${folioValue} 页`}，${title}`;
  };
  const navigateToSection = (section, options = {}) => {
    if (!section) return;
    programmaticTarget = section;
    syncHash(section, options.historyMode || "push");
    setActive(section, { announce: options.focus !== false });
    scrollSectionIntoView(section, reduceMotion.matches ? "auto" : "smooth");
    if (options.focus !== false) section.focus({ preventScroll: true });
  };

  const observer = new IntersectionObserver((entries) => {
    const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    if (programmaticTarget && visible.target !== programmaticTarget) return;
    if (visible.target === programmaticTarget) programmaticTarget = null;
    setActive(visible.target, { syncHash: true });
  }, { rootMargin: "-22% 0px -58% 0px", threshold: [0, .15, .35, .6] });
  sections.forEach((section) => observer.observe(section));
  ["wheel", "touchstart"].forEach((eventName) => window.addEventListener(eventName, () => { programmaticTarget = null; }, { passive: true }));
  tabs.forEach((tab) => tab.addEventListener("click", () => navigateToSection(sections.find((section) => section.dataset.group === tab.dataset.group))));
  document.querySelectorAll('a[href^="#"]:not(.skip-link)').forEach((link) => link.addEventListener("click", (event) => {
    const target = getSectionFromHash(link.getAttribute("href"));
    if (!target) return;
    event.preventDefault();
    if (sceneDialog?.open) closeDialog(sceneDialog, false);
    if (catalogDialog.open) closeDialog(catalogDialog, false);
    navigateToSection(target);
  }));
  skipLink?.addEventListener("click", (event) => {
    event.preventDefault();
    catalogMain.focus({ preventScroll: true });
    scrollSectionIntoView(sections[0], reduceMotion.matches ? "auto" : "smooth");
  });
  prevButton?.addEventListener("click", () => navigateToSection(sections[currentSectionIndex - 1]));
  nextButton?.addEventListener("click", () => navigateToSection(sections[currentSectionIndex + 1]));
  window.addEventListener("keydown", (event) => {
    if (event.altKey || event.metaKey || event.ctrlKey || event.shiftKey || sceneDialog.open || catalogDialog.open) return;
    if (["INPUT", "TEXTAREA", "SELECT", "BUTTON", "A"].includes(document.activeElement?.tagName)) return;
    if (event.key === "PageDown") { event.preventDefault(); navigateToSection(sections[currentSectionIndex + 1]); }
    if (event.key === "PageUp") { event.preventDefault(); navigateToSection(sections[currentSectionIndex - 1]); }
  });
  window.addEventListener("popstate", () => navigateToSection(getSectionFromHash() || sections[0], { historyMode: "replace", focus: true }));

  const initialSection = getSectionFromHash() || sections[0];
  if (!getSectionFromHash()) window.history.replaceState(null, "", `#${initialSection.id}`);
  setActive(initialSection);
  const alignInitialSection = () => window.requestAnimationFrame(() => scrollSectionIntoView(initialSection, "auto"));
  if (document.readyState === "complete") alignInitialSection();
  else window.addEventListener("load", alignInitialSection, { once: true });
  document.fonts?.ready.then(() => {
    applyViewportMetrics();
    scrollSectionIntoView(sections[currentSectionIndex], "auto");
  });
})();
