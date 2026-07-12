(() => {
  "use strict";

  const TOTAL_PAGES = 34;
  const scenes = [
    {
      id: "sleep", no: "01", tone: "sheet-blue", en: "Sleep & Circadian Recovery",
      name: "睡眠与昼夜节律恢复", short: "看见一夜如何恢复",
      strap: "一夜不只看睡了多久，更要看心率、呼吸、血氧与自主神经如何共同恢复。",
      audience: "睡眠中心、运动队、企业健康、康养与体检机构", period: "连续 3–7 夜",
      sensors: "ECG + 体动；增强版叠加 SpO₂、呼吸与体位",
      deliverable: "睡眠窗口、觉醒事件、夜间恢复与跨夜趋势",
      value: "把零散的睡眠感受，变成可比较的整夜生理时间轴。",
      stages: [["DAY 0", "建立日间基线"], ["22:30", "识别入睡窗口"], ["02:10", "定位觉醒与低氧"], ["06:40", "计算夜间恢复"], ["NIGHT 7", "形成跨夜趋势"]],
      algorithm: [["睡眠窗口", "融合体动、心率下降与体位"], ["事件建窗", "对齐觉醒、血氧与呼吸变化"], ["恢复计算", "提取最低心率、RMSSD 与 HF"], ["跨夜比较", "按个人基线识别稳定性与趋势"]],
      metrics: [["夜间最低心率", "49 bpm"], ["夜间 RMSSD", "42 ms"], ["觉醒关联事件", "6 次"], ["恢复完整度", "良好"]],
      report: "夜间恢复与睡眠连续性报告",
      note: "示例：血氧下降事件主要集中于仰卧阶段；多数事件伴随短时心率加速，晨间自主神经指标回到个人基线。",
      art: "sleep"
    },
    {
      id: "stress", no: "02", tone: "sheet-lime", en: "Stress Response & Autonomic Recovery",
      name: "压力反应与自主神经恢复", short: "测量反应，也测量恢复",
      strap: "不是给情绪贴标签，而是连续观察真实任务中的生理激活、恢复速度与夜间补偿。",
      audience: "企业健康、心理服务、职业保障与科研机构", period: "连续 5–7 天",
      sensors: "ECG + 体动 + 事件标记；可叠加呼吸或 EDA",
      deliverable: "事件响应、恢复半衰期、工作日/休息日差异",
      value: "把“压力很大”拆成何时发生、反应多强、多久恢复。",
      stages: [["BASE", "建立静息基线"], ["EVENT", "标记任务事件"], ["+15 min", "观察即时反应"], ["+90 min", "计算恢复半衰期"], ["NIGHT", "评估夜间补偿"]],
      algorithm: [["活动校正", "剔除步行和运动造成的心率变化"], ["事件对齐", "提取事件前后 RR 与 HRV 窗口"], ["恢复建模", "计算反应幅度和恢复半衰期"], ["节律比较", "区分工作日、休息日与睡眠窗口"]],
      metrics: [["事件峰值增量", "+24 bpm"], ["恢复半衰期", "31 min"], ["夜间 RMSSD", "38 ms"], ["回归个人基线", "是"]],
      report: "压力事件与自主神经恢复报告",
      note: "示例：高激活集中于两次会议窗口，体动校正后仍见明显反应；晚间呼吸训练后恢复速度较工作日基线提升。",
      art: "stress"
    },
    {
      id: "sport", no: "03", tone: "sheet-coral", en: "Training Load & Recovery Readiness",
      name: "运动训练与恢复准备度", short: "把训练和恢复接成闭环",
      strap: "从一次训练的心脏负荷，到数小时后的心率恢复，再到当夜的自主神经恢复。",
      audience: "运动队、体育院校、户外机构与运动康复项目", period: "连续 7–28 天",
      sensors: "ECG + 体动/GPS；可叠加呼吸与 SpO₂",
      deliverable: "训练区间、HRR、节律事件与负荷—恢复匹配",
      value: "不只记录训练量，更解释身体是否完成了恢复。",
      stages: [["WARM UP", "确认起始状态"], ["LOAD", "识别训练区间"], ["PEAK", "检查峰值响应"], ["HRR", "跟踪 1/2/5 分钟"], ["NIGHT", "验证当夜恢复"]],
      algorithm: [["训练分段", "依据体动、GPS 与心率自动分段"], ["负荷积分", "计算心率区间与累计心脏负荷"], ["恢复评估", "输出 HRR1/2/5 与节律稳定性"], ["次日校验", "结合夜间静息心率和 RMSSD"]],
      metrics: [["目标区间占比", "82%"], ["HRR 2 min", "24 bpm"], ["训练期 PVC", "0.3%"], ["次日恢复", "充足"]],
      report: "训练负荷与恢复准备度报告",
      note: "示例：主要训练阶段保持在目标心率区间，2 分钟心率恢复良好；未见持续性快速节律，夜间恢复达到个人常态。",
      art: "sport"
    },
    {
      id: "shift", no: "04", tone: "sheet-dark", en: "Shift Work & Duty-cycle Adaptation",
      name: "工作节律与轮班适应", short: "看清一班之后如何恢复",
      strap: "覆盖工作、通勤、睡眠与再上岗的完整周期，识别连续夜班造成的节律偏移与恢复债。",
      audience: "医院、制造、交通、能源、安保与连续值守团队", period: "连续 36–72 小时",
      sensors: "ECG + 体动 + 班次/睡眠日志；可叠加光照",
      deliverable: "班次负荷、睡眠恢复、恢复债与回归基线时间",
      value: "把一张排班表，升级为有生理上下文的工作节律画像。",
      stages: [["班前", "记录准备状态"], ["在岗", "跟踪任务负荷"], ["通勤", "识别负荷延续"], ["睡眠", "判断恢复深度"], ["再上岗", "确认回归程度"]],
      algorithm: [["班次切片", "按日志与体动划分任务窗口"], ["昼夜相位", "跟踪最低心率与 HRV 相位"], ["恢复债", "累计未回归基线的时长与幅度"], ["班次比较", "比较白班、夜班和连续值守"]],
      metrics: [["任务期心率", "84 bpm"], ["班后恢复", "96 min"], ["睡眠 RMSSD", "-18%"], ["恢复债", "中等"]],
      report: "轮班负荷与节律适应报告",
      note: "示例：第二个夜班任务期心率偏高，班后 96 分钟才回到个人静息区间；补眠后 HRV 仍低于白班基线。",
      art: "shift"
    },
    {
      id: "altitude", no: "05", tone: "sheet-blue", en: "Altitude & Hypoxic Adaptation",
      name: "高原旅行与低氧适应", short: "从平原基线到 72 小时适应",
      strap: "把海拔、血氧、活动、症状和心电放到同一条时间轴，连续观察抵达后的个人适应轨迹。",
      audience: "高原驻地、科考、旅行、户外与职业保障团队", period: "平原 24–48 h + 高原 72 h",
      sensors: "ECG + SpO₂ + 体动 + 海拔 + 症状记录",
      deliverable: "首夜负荷、低氧—心率联动与 72 小时回归轨迹",
      value: "不只看一次血氧，而是看个人如何逐步适应环境变化。",
      stages: [["平原", "建立个人基线"], ["抵达", "记录急性偏离"], ["首夜", "观察低氧负荷"], ["48 h", "评估适应速度"], ["72 h", "确认回归趋势"]],
      algorithm: [["个人基线", "建立平原心率、HRV 与血氧区间"], ["活动校正", "比较同等活动量下的生理偏离"], ["低氧联动", "对齐 SpO₂ 下降与心率反应"], ["阶段轨迹", "量化抵达、首夜、48 h、72 h 变化"]],
      metrics: [["首夜 SpO₂", "88%"], ["静息心率偏离", "+17%"], ["RMSSD 偏离", "-26%"], ["72 h 趋势", "持续恢复"]],
      report: "高原低氧适应与恢复轨迹报告",
      note: "示例：首夜血氧下降伴随心率升高与 RMSSD 降低；48 小时后同等活动量下的心率偏离开始收窄。",
      art: "altitude"
    },
    {
      id: "heat", no: "06", tone: "sheet-coral", en: "Heat Load & Work-rest Recovery",
      name: "高温作业与热负荷恢复", short: "让工作—休息安排有生理依据",
      strap: "融合环境温湿度、活动与连续心率，识别同等工作量下的心率漂移和休息后的恢复程度。",
      audience: "建筑、矿山、冶金、消防、户外赛事与职业健康", period: "完整班次 + 休息周期",
      sensors: "ECG + 体动 + 皮温/核心温度 + 环境温湿度",
      deliverable: "工段热负荷、恢复心率、休息充分度与班组趋势",
      value: "把环境热负荷与个人真实响应放在同一张作业时间轴上。",
      stages: [["班前", "记录环境与基线"], ["工段 A", "跟踪心率漂移"], ["休息", "计算 P1/P3 恢复"], ["工段 B", "比较再次暴露"], ["班后", "形成个体与班组报告"]],
      algorithm: [["工段分段", "按位置、任务和体动标记工作窗口"], ["热负荷校正", "融合温湿度与活动强度"], ["恢复心率", "计算休息后 P1/P3 下降幅度"], ["群体视图", "输出匿名班组分布与工段趋势"]],
      metrics: [["环境峰值", "36.8°C"], ["心率储备峰值", "68%"], ["P3 恢复", "-29 bpm"], ["休息充分度", "达标"]],
      report: "热负荷与工作—休息恢复报告",
      note: "示例：高温工段后心率漂移明显，进入休息区 3 分钟后下降 29 bpm；第二次暴露前已回到个体安全工作区间。",
      art: "heat"
    },
    {
      id: "lifestyle", no: "07", tone: "sheet-lime", en: "Lifestyle Intervention & Wellbeing",
      name: "生活方式干预与康养效果", short: "让干预效果可比较、可随访",
      strap: "围绕呼吸训练、正念、运动、作息与康养项目，连续比较干预前、中、后和随访阶段。",
      audience: "康养机构、企业健康、度假疗愈与健康管理项目", period: "干预前/中/后 + 随访",
      sensors: "ECG + 体动 + 睡眠/干预日志",
      deliverable: "个人响应分型、恢复变化、依从性与保持效果",
      value: "从一次体验反馈，升级为有基线、有对照、有随访的干预成果。",
      stages: [["BEFORE", "建立前测基线"], ["WEEK 1", "记录即时响应"], ["WEEK 4", "观察持续变化"], ["AFTER", "完成配对比较"], ["FOLLOW", "验证保持效果"]],
      algorithm: [["配对比较", "按相同时段比较干预前后"], ["依从性校正", "融合实际完成记录与活动量"], ["响应分型", "识别持续、短期与不明显响应"], ["保持评估", "随访变化是否保持在个人改善区间"]],
      metrics: [["夜间 RMSSD", "+16%"], ["静息心率", "-5 bpm"], ["干预完成度", "91%"], ["响应类型", "持续应答"]],
      report: "生活方式干预与个人响应报告",
      note: "示例：干预后夜间 RMSSD 较前测提升，静息心率下降；随访阶段仍保持主要变化，属于持续应答型。",
      art: "lifestyle"
    },
    {
      id: "research", no: "08", tone: "sheet-dark", en: "Clinical Research & Real-world Data",
      name: "科研试验与真实世界数据", short: "从设备采集到可审计数字终点",
      strap: "为去中心化试验、多中心队列与数字生物标志物研究提供可配置采集、质量控制与数据交付。",
      audience: "药企、CRO、高校、医院与多中心研究项目", period: "按方案配置",
      sensors: "模块化 ECG + 多传感器 + ePRO/API",
      deliverable: "原始数据、质量标签、数字终点、依从性与审计链",
      value: "让真实世界连续数据从“能采到”，走向“能解释、能追溯、能交付”。",
      stages: [["PROTOCOL", "配置任务和终点"], ["SITE", "设备与中心管理"], ["PARTICIPANT", "连续采集与 ePRO"], ["QC", "质量门控与查询"], ["DELIVERY", "锁库与数据交付"]],
      algorithm: [["协议事件", "按研究方案配置观察窗口"], ["质量门控", "逐段标记信号质量与有效时长"], ["终点计算", "生成版本化数字终点和特征表"], ["审计交付", "输出数据字典、日志和去标识化数据包"]],
      metrics: [["有效记录率", "96.4%"], ["依从性", "92%"], ["协议事件", "1,248"], ["数据追溯", "完整"]],
      report: "研究队列质量与数字终点报告",
      note: "示例：按中心、设备和参与者追踪依从性；所有衍生指标绑定算法版本、原始信号时间窗与审核记录。",
      art: "research"
    }
  ];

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

  const renderSceneFirst = (scene, page) => `
    <section class="sheet ${scene.tone}" id="scene-${scene.id}" data-group="scenes" data-scene="${scene.id}">
      ${folio(page)}${sectionHead(`Scene ${scene.no} · ${scene.en}`)}
      <div class="scene-entry"><div><span>产品场景 ${scene.no} / 08 · 场景首页</span><strong>${esc(scene.name)}</strong></div>${sceneActions(scene)}</div>
      <div class="scene-grid scene-product-page">
        ${sceneArt(scene)}
        <div class="copy-stack">
          <span class="kicker ${scene.tone === "sheet-dark" ? "cyan" : ""}">${esc(scene.short)}</span>
          <h2 class="headline-sm">${esc(scene.strap)}</h2>
          <div class="scene-facts" aria-label="场景产品信息">
            <div><span>面向客户</span><strong>${esc(scene.audience)}</strong></div>
            <div><span>推荐周期</span><strong>${esc(scene.period)}</strong></div>
            <div><span>产品组合</span><strong>${esc(scene.sensors)}</strong></div>
            <div><span>核心交付</span><strong>${esc(scene.deliverable)}</strong></div>
          </div>
          <div class="benefit">${esc(scene.value)}</div>
        </div>
      </div>
    </section>`;

  const renderSceneDetail = (scene, page) => `
    <section class="sheet ${scene.tone === "sheet-dark" ? "sheet-dark" : ""} scenario-workflow-page" id="scene-${scene.id}-detail" data-group="scenes" data-scene="${scene.id}" data-nav-parent="scene-${scene.id}">
      ${folio(page)}${sectionHead(`${scene.en} · Workflow & Report`)}
      <div class="scene-entry scene-entry-continuation"><div><span>产品场景 ${scene.no} / 08 · 工作流与成果</span><strong>${esc(scene.name)}：从佩戴任务到场景报告</strong></div>${sceneActions(scene, true)}</div>
      <div class="workflow-title"><div><h2 class="headline-sm">一条时间轴，回答场景中最关键的问题</h2><p class="lede">连续采集不是终点。系统按任务阶段切分数据，完成活动校正、场景事件对齐和个人基线比较。</p></div><span class="workflow-code">${scene.no}<small>SCENARIO</small></span></div>
      <ol class="mission-timeline">
        ${scene.stages.map(([time, label], index) => `<li><b>${String(index + 1).padStart(2, "0")}</b><time>${esc(time)}</time><span>${esc(label)}</span></li>`).join("")}
      </ol>
      <div class="scenario-output-grid">
        <div class="scenario-algorithm">
          <h3>场景化分析路径</h3>
          <ol>${scene.algorithm.map(([title, body], index) => `<li><b>${String(index + 1).padStart(2, "0")}</b><div><strong>${esc(title)}</strong><span>${esc(body)}</span></div></li>`).join("")}</ol>
        </div>
        <a class="report-preview report-preview-link" href="materials.html#${scene.id}-report" aria-label="打开${esc(scene.report)}">
          <div class="report-head"><strong>${esc(scene.report)}</strong><small>DEMO / ${scene.no}</small></div>
          <div class="report-metrics">${scene.metrics.map(([label, value]) => `<div class="mini-metric"><b>${esc(value)}</b><span>${esc(label)}</span></div>`).join("")}</div>
          <div class="report-signal">${signalPath(Number(scene.no) % 3)}</div>
          <p class="report-note">${esc(scene.note)}</p>
          <span class="report-open">打开四页样例报告 <b>→</b></span>
        </a>
      </div>
      <div class="scope-note">页面展示为产品方案示例；传感器配置与报告字段可按项目型号、注册用途和研究方案调整。</div>
    </section>`;

  const renderOverview = () => `
    <section class="sheet sheet-dark" id="cover" data-group="overview">
      ${folio(1)}${sectionHead("Meta ECG · Continuous Physiology Platform")}
      <div class="hero-grid">
        <div class="hero-copy">
          <span class="kicker cyan">一个连续信号底座 · 八个真实使用场景</span>
          <h1 class="display">把连续心电，<br>放回<em>真实任务</em></h1>
          <p class="lede">医疗级连续 ECG × 多模态感知 × 场景化分析 × 专业审核报告</p>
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
      ${folio(2)}${sectionHead("From Diagnosis Labels to Real-world Tasks")}
      <div class="positioning-grid">
        <div><span class="kicker">产品定位</span><h2 class="headline">先回答“在什么情境下使用”，<br>再回答“发现了什么异常”</h2><p class="lede">疾病和异常类型属于专业算法能力；睡眠、训练、轮班和环境适应，才是客户真正启动项目的场景入口。</p></div>
        <div class="three-layer-model" aria-label="产品三层结构">
          <div><span>01</span><strong>真实使用场景</strong><p>睡眠、任务、训练、环境与干预</p></div>
          <div><span>02</span><strong>场景评估任务</strong><p>基线、负荷、反应、恢复与阶段比较</p></div>
          <div><span>03</span><strong>专业心电能力</strong><p>节律、异位搏动、HRV、QT/ST 与波形审核</p></div>
        </div>
      </div>
      <div class="positioning-callout"><b>统一产品逻辑</b><span>使用场景 → 评估任务 → 推荐传感器 → 场景报告 → 心电算法底座</span></div>
    </section>

    <section class="sheet sheet-cyan" id="architecture" data-group="overview">
      ${folio(3)}${sectionHead("Product Architecture")}
      <h2 class="headline">一套基础设施，<br>按任务组合成不同产品</h2>
      <p class="lede">以连续 ECG 为统一时间轴，按场景叠加血氧、体动、体位、呼吸、环境与电子患者报告。</p>
      <div class="architecture architecture-four">
        <article class="arch-col" data-index="01 · SENSE"><h3>连续采集</h3><p>覆盖日常生活、睡眠、任务与环境变化。</p><div class="chip-stack"><span class="chip">ECG</span><span class="chip">SpO₂</span><span class="chip">体动</span><span class="chip">体位</span><span class="chip">呼吸</span></div></article>
        <article class="arch-col featured" data-index="02 · CONTEXT"><h3>场景上下文</h3><p>把时间、任务、症状、干预和环境与信号对齐。</p><div class="chip-stack"><span class="chip">事件</span><span class="chip">日志</span><span class="chip">班次</span><span class="chip">海拔</span><span class="chip">温湿度</span></div></article>
        <article class="arch-col" data-index="03 · UNDERSTAND"><h3>智能分析</h3><p>自动完成质量控制、场景切片与个人基线比较。</p><div class="chip-stack"><span class="chip">节律</span><span class="chip">HRV</span><span class="chip">响应</span><span class="chip">恢复</span><span class="chip">趋势</span></div></article>
        <article class="arch-col" data-index="04 · DELIVER"><h3>专业交付</h3><p>形成个人报告、项目驾驶舱与可追溯研究数据。</p><div class="chip-stack"><span class="chip">报告</span><span class="chip">医生审核</span><span class="chip">队列</span><span class="chip">API</span><span class="chip">审计链</span></div></article>
      </div>
      <div class="benefit">标准化设备底座，场景化软件与报告；一次部署，持续扩展。</div>
    </section>

    <section class="sheet" id="scene-map" data-group="overview">
      ${folio(4)}${sectionHead("Eight Real-world Scenarios")}
      <div class="map-heading"><div><h2 class="headline">八个场景，覆盖恢复、表现、环境与研究</h2><p class="lede">每个入口都对应明确的人群、佩戴任务、传感器组合和产品资料。</p></div><a href="materials.html#hub">打开资料中心 <b>→</b></a></div>
      <div class="scene-map">${scenes.map((scene) => `<a class="scene-tile" href="#scene-${scene.id}"><span class="num">SCENE ${scene.no}</span><h3>${esc(scene.name)}</h3><p>${esc(scene.short)}</p><i>${scene.no}</i></a>`).join("")}</div>
    </section>`;

  const renderMedical = () => `
    <section class="sheet sheet-dark" id="medical-hub" data-group="medical">
      ${folio(21)}${sectionHead("Medical Solution Library")}
      <div class="medical-hero"><div><span class="kicker cyan">医疗能力不消失，只回到正确层级</span><h2 class="display">专科问题，<br>进入<em>医疗方案库</em></h2><p class="lede">围绕症状、筛查、出院恢复、用药安全及治疗周期，组合连续 ECG、专业算法与医生审核。</p></div><div class="medical-radar"><span>门诊症状</span><span>区域筛查</span><span>出院恢复</span><span>用药安全</span><span>治疗周期</span><span>重点人群</span><b>ECG<br>REVIEW</b></div></div>
      <a class="wide-material-link" href="materials.html#medical-hub"><span>MEDICAL MATERIALS</span><strong>进入医疗解决方案资料库</strong><b>→</b></a>
    </section>

    <section class="sheet sheet-cyan" id="medical-screening" data-group="medical">
      ${folio(22)}${sectionHead("Symptoms & Population Screening")}
      <h2 class="headline">从一次症状，到一条区域管理路径</h2><p class="lede">同一套长时程心电能力，既服务个体症状与节律关联，也服务基层采集、专家复核和分层转诊。</p>
      <div class="medical-dual">
        <article><span>门诊症状捕获</span><h3>让偶发心悸、胸闷、头晕有迹可循</h3><p>连续 24 小时至 14 天；患者事件标记自动关联前后波形、体动与心率趋势。</p><ul><li>症状—节律关联</li><li>全天心率与异位搏动负荷</li><li>代表性 ECG 片段与医生结论</li></ul></article>
        <article><span>区域心律筛查</span><h3>基层采集，云端初筛，上级集中复核</h3><p>面向高风险人群建立批量入组、质量监控、优先队列、转诊和随访闭环。</p><ul><li>项目与机构驾驶舱</li><li>疑似 AF/AFL 与高价值事件队列</li><li>分层转诊和随访追踪</li></ul></article>
      </div>
      <a class="inline-material-link" href="materials.html#medical-hub">查看门诊与筛查详细方案 <b>→</b></a>
    </section>

    <section class="sheet" id="medical-recovery" data-group="medical">
      ${folio(23)}${sectionHead("Discharge, Medication & Rehabilitation")}
      <h2 class="headline">把出院、用药与康复，连接成连续观察窗口</h2>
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
      ${folio(24)}${sectionHead("Specialty & Treatment-cycle Solutions")}
      <div class="specialty-heading"><div><h2 class="headline">围绕治疗周期与重点人群，建立专项观察方案</h2><p class="lede">专项方案以明确时间窗和临床问题为中心，不把专病名称当作横向产品场景。</p></div><a href="materials.html#medical-hub">医疗资料库 <b>→</b></a></div>
      <div class="specialty-list">
        <article><b>透析周期</b><span>透析前—中—后节律负荷、血压波动与症状对齐</span></article>
        <article><b>肿瘤治疗</b><span>治疗周期的心率、QT/QTc、节律事件与用药节点</span></article>
        <article><b>孕产阶段</b><span>围产期症状事件、心率趋势与院外连续观察</span></article>
        <article><b>老年事件</b><span>晕厥、跌倒和不适事件前后的节律与活动上下文</span></article>
      </div>
      <div class="scope-note">具体医疗用途、目标人群、监测周期和报告结论须依据产品注册、临床路径及医生审核要求确定。</div>
    </section>`;

  const renderAlgorithms = () => `
    <section class="sheet" id="algorithm-base" data-group="algorithms">
      ${folio(25)}${sectionHead("ECG Algorithm Foundation")}
      <div class="algorithm-intro"><div><span class="kicker">同一底座支撑所有场景</span><h2 class="headline">从原始波形，到可回看的指标、事件与证据</h2><p class="lede">场景算法从不脱离 ECG 底座：每一个趋势都能追溯到质量标签、时间窗、原始波形和审核状态。</p></div><div class="algorithm-orbit"><b>RAW<br>ECG</b><span>质量</span><span>心搏</span><span>节律</span><span>间期</span><span>HRV</span><span>融合</span></div></div>
      <div class="algorithm-foundation"><span>信号质量门控</span><i>→</i><span>R 峰与心搏分类</span><i>→</i><span>事件和负荷统计</span><i>→</i><span>场景窗口分析</span><i>→</i><span>原始波形复核</span></div>
    </section>

    <section class="sheet sheet-cyan" id="rhythm" data-group="algorithms">
      ${folio(26)}${sectionHead("Tachyarrhythmia & Ectopy")}
      <h2 class="headline">快速节律与异位搏动，既看事件，也看全天负荷</h2>
      <div class="rhythm-layout"><div class="rhythm-signal"><span>AF / AFL BURDEN</span>${signalPath(0)}<div class="rhythm-markers"><b>AF 18:42</b><b>PVC RUN 21:06</b><b>PAC 02:17</b></div></div><div class="rhythm-capabilities"><article><b>AF / AFL</b><p>发作次数、持续时间、最长发作、总负荷与心室率分布。</p></article><article><b>PAC / PVC</b><p>单发、成对、二/三联律、连发、负荷与昼夜分布。</p></article><article><b>SVT / VT</b><p>连续快速节律、峰值心率、持续时间和典型片段。</p></article></div></div>
      <div class="benefit">事件自动定位，负荷按时段统计，原始波形保留给专业审核。</div>
    </section>

    <section class="sheet sheet-coral" id="brady" data-group="algorithms">
      ${folio(27)}${sectionHead("Bradycardia, Long RR & Conduction")}
      <div class="split-grid"><div><h2 class="headline">慢、停与传导事件，重点看发生时段与上下文</h2><p class="lede">自动定位显著心动过缓、长 RR、停搏和可疑传导事件，并关联睡眠、体动、症状与用药节点。</p><div class="brady-scale"><span>40 bpm</span><i style="--w:72%"></i><span>3.2 s</span><i style="--w:45%"></i><span>夜间 02:16</span><i style="--w:58%"></i></div></div><div class="event-window"><span>EVENT WINDOW · 02:16:38</span>${signalPath(0, "#e66852")}<dl><div><dt>最长 RR</dt><dd>3.2 s</dd></div><div><dt>活动状态</dt><dd>睡眠</dd></div><div><dt>关联症状</dt><dd>无</dd></div><div><dt>审核状态</dt><dd>待复核</dd></div></dl></div></div>
    </section>

    <section class="sheet sheet-lime" id="hrv" data-group="algorithms">
      ${folio(28)}${sectionHead("HRV & Circadian Autonomic Profile")}
      <h2 class="headline">HRV 不是一个分数，而是一组有时间语境的恢复指标</h2><p class="lede">分别计算全程、清醒、睡眠和场景窗口，结合个人基线呈现自主神经变化。</p>
      <div class="hrv-domains"><article><span>时域</span><b>SDNN · SDANN · SDNN index</b><b>RMSSD · NN50 · pNN50</b><b>三角指数</b></article><article><span>频域</span><b>Total Power · ULF · VLF</b><b>LF · HF · LF/HF</b><b>清醒 / 睡眠分层</b></article><article class="hrv-plot"><span>非线性与节律</span><div class="poincare">${Array.from({length:24}, (_, i) => `<i style="--x:${20 + (i * 17) % 68}%;--y:${20 + (i * 29) % 61}%"></i>`).join("")}</div><b>Poincaré · 昼夜相位 · 个人基线</b></article></div>
      <div class="scope-note">HRV 解释需结合节律状态、年龄、活动、呼吸、睡眠和记录质量；场景报告优先呈现同一人的阶段变化。</div>
    </section>

    <section class="sheet" id="qt" data-group="algorithms">
      ${folio(29)}${sectionHead("Intervals, QT/QTc & ST Trend")}
      <div class="interval-layout"><div><span class="kicker coral">心电间期与波形趋势</span><h2 class="headline">把 QT、QRS、PR 与 ST 放回用药和时间节点</h2><p class="lede">输出最大、最小、平均与离散度；结合心率校正、趋势变化和原始片段，支持专业复核。</p></div><div class="interval-diagram"><div class="interval-wave">${signalPath(0)}</div><div class="interval-labels" aria-label="PR、QRS 与 QT 间期示意"><span style="--x:8%;--w:18%">PR</span><span style="--x:29%;--w:24%">QRS</span><span style="--x:29%;--w:58%">QT</span></div><dl><div><dt>QTc avg</dt><dd>418 ms</dd></div><div><dt>QTcd</dt><dd>37 ms</dd></div><div><dt>ST trend</dt><dd>II / V1 / V5</dd></div></dl></div></div>
      <div class="benefit">自动测量用于趋势与优先级整理；最终解释结合导联配置、信号质量和医生审核。</div>
    </section>

    <section class="sheet sheet-blue" id="fusion" data-group="algorithms">
      ${folio(30)}${sectionHead("Context Fusion & Explainable Reporting")}
      <h2 class="headline">同一个心率变化，因场景不同而意义不同</h2><p class="lede">平台将 ECG 与血氧、呼吸、体动、体位、环境、日志和电子患者报告同步，形成可解释的事件上下文。</p>
      <div class="fusion-axis"><div class="fusion-inputs"><span>ECG</span><span>SpO₂</span><span>呼吸</span><span>体动</span><span>体位</span><span>环境</span><span>日志/ePRO</span></div><div class="fusion-core"><b>统一时间轴</b><small>质量门控 · 活动校正 · 事件建窗 · 基线比较</small></div><div class="fusion-outputs"><span>场景结论</span><span>代表波形</span><span>阶段趋势</span><span>审核记录</span></div></div>
      <div class="benefit">每个结论都说明使用了哪些信号、哪个时间窗、如何与个人基线比较。</div>
    </section>`;

  const renderDelivery = () => `
    <section class="sheet sheet-cyan" id="product" data-group="delivery">
      ${folio(31)}${sectionHead("Product Portfolio")}
      <div class="portfolio-heading"><div><h2 class="headline">从单贴片到多模态研究套件，按任务选择</h2><p class="lede">核心平台保持一致，硬件和传感器随场景扩展，避免为每个项目重新建设系统。</p></div><a href="materials.html#hub">查看选型资料 <b>→</b></a></div>
      <div class="portfolio-rail"><article><span>CORE</span><h3>连续 ECG 贴片</h3><p>节律、异位搏动、HRV、间期、事件与原始波形。</p><b>多数场景的统一底座</b></article><article><span>MOTION</span><h3>ECG + 体动/体位</h3><p>识别睡眠、活动、训练和任务阶段，完成活动校正。</p><b>睡眠 · 压力 · 运动 · 轮班</b></article><article><span>HYPOXIA</span><h3>ECG + SpO₂/呼吸</h3><p>对齐低氧、呼吸与心率响应，形成夜间或环境联动。</p><b>睡眠 · 高原</b></article><article><span>RESEARCH</span><h3>多模态 + ePRO/API</h3><p>加入环境、皮温、海拔、事件和研究数据管理。</p><b>高温 · 康养 · 科研</b></article></div>
    </section>

    <section class="sheet" id="workflow" data-group="delivery">
      ${folio(32)}${sectionHead("Delivery Workflow")}
      <h2 class="headline">从一个场景试点，到可复制的项目交付</h2><p class="lede">方案不止交付设备，还包括任务设计、配置、平台、报告、审核、培训和复盘。</p>
      <div class="delivery-process"><div><b>01</b><strong>定义场景</strong><span>对象、问题、周期和成果</span></div><i>→</i><div><b>02</b><strong>配置方案</strong><span>设备、传感器和事件</span></div><i>→</i><div><b>03</b><strong>启动试点</strong><span>建档、培训和质量监控</span></div><i>→</i><div><b>04</b><strong>审核交付</strong><span>报告、数据和专业复核</span></div><i>→</i><div><b>05</b><strong>项目扩展</strong><span>模板、多中心和 API</span></div></div>
      <div class="delivery-kit"><span>设备与耗材</span><span>场景实施手册</span><span>云端工作台</span><span>样例报告模板</span><span>培训与质控</span><span>项目复盘</span></div>
    </section>

    <section class="sheet sheet-lime" id="safety" data-group="delivery">
      ${folio(33)}${sectionHead("Data, Safety & Product Boundaries")}
      <div class="safety-grid"><div><h2 class="headline">专业，不靠夸大承诺</h2><p class="lede">准确说明直接能力、扩展能力和审核边界，让每个场景都能被可靠部署。</p><div class="safety-principles"><span>数据最小化与分级权限</span><span>全链路时间戳和版本追溯</span><span>原始波形保留与专业审核</span><span>个人报告与组织视图隔离</span></div></div><div class="boundary-table"><div><b>ECG 直接能力</b><span>心率、RR、节律、异位搏动、HRV、间期和原始波形</span></div><div><b>扩展传感能力</b><span>血氧、呼吸、体动、体位、温湿度、海拔和事件日志</span></div><div><b>产品边界</b><span>场景评估不替代 PSG、12 导联 ECG、临床诊断或适岗决策</span></div><div><b>最终定义</b><span>适用人群、性能、配置和用途以具体型号与验证文件为准</span></div></div></div>
    </section>

    <section class="sheet sheet-dark" id="contact" data-group="delivery">
      ${folio(34)}${sectionHead("Start With One Real-world Scenario")}
      <div class="contact-grid"><div><span class="kicker cyan">一个场景 · 一套任务 · 一份看得懂的成果</span><h2 class="display">选择一个真实场景，<br>开始连续观察</h2><p class="lede">在线阅读八套场景方案、八份四页样例报告与医疗解决方案，也可申请科室或机构试点。</p><div class="contact-list"><div class="contact-item"><span>SCENARIOS</span><b>8 套横向场景方案</b></div><div class="contact-item"><span>REPORTS</span><b>8 份场景样例报告</b></div><div class="contact-item"><span>MEDICAL</span><b>医疗解决方案资料库</b></div></div></div><a class="materials-entry-link" href="materials.html#hub"><div class="materials-document-icon" aria-hidden="true"><b>8</b><span>REAL-WORLD SCENARIOS</span><i></i><i></i><i></i></div><strong>进入产品资料中心</strong><span>详细方案 · 样例报告 · 试点交付 →</span></a></div>
      <div class="footer-line"><span>连续 ECG · 多模态感知 · 场景化分析</span><span>END / 34</span></div>
    </section>`;

  const renderSources = () => `
    <section class="sheet" id="sources" data-group="delivery" data-nav-parent="contact">
      <span class="folio">A1</span>${sectionHead("Research & Product References")}
      <h2 class="headline-sm">场景调研与产品方案依据</h2>
      <div class="reference-list">
        <a href="https://pubmed.ncbi.nlm.nih.gov/31863111/"><b>睡眠</b><span>ECG 与呼吸信号的自动睡眠分期研究</span></a>
        <a href="https://pubmed.ncbi.nlm.nih.gov/27484470/"><b>压力恢复</b><span>连续逐搏 RR 的工作日压力—恢复画像</span></a>
        <a href="https://pubmed.ncbi.nlm.nih.gov/37754967/"><b>运动训练</b><span>运动心脏负荷与 24 小时自主神经恢复</span></a>
        <a href="https://pubmed.ncbi.nlm.nih.gov/35916933/"><b>轮班</b><span>连续夜班与睡眠期自主神经恢复</span></a>
        <a href="https://pubmed.ncbi.nlm.nih.gov/29713290/"><b>高原</b><span>贴片式 ECG 的夜间高原 HRV 可行性</span></a>
        <a href="https://www.cdc.gov/niosh/docs/2016-106/default.html"><b>高温</b><span>NIOSH 高温作业生理监测标准</span></a>
        <a href="https://pubmed.ncbi.nlm.nih.gov/32850982/"><b>康养干预</b><span>健康人群连续 ECG 与个体化 HRV 响应</span></a>
        <a href="https://www.fda.gov/regulatory-information/search-fda-guidance-documents/digital-health-technologies-remote-data-acquisition-clinical-investigations"><b>临床研究</b><span>FDA 数字健康技术远程数据采集指南</span></a>
      </div>
      <div class="scope-note">本页用于产品方案溯源。产品页面中的数值为界面演示，不代表具体型号性能、临床结论或已注册用途。</div>
    </section>`;

  const catalogMain = document.querySelector("#catalogMain");
  const scenePages = scenes.map((scene, index) => `${renderSceneFirst(scene, 5 + index * 2)}${renderSceneDetail(scene, 6 + index * 2)}`).join("");
  catalogMain.innerHTML = `${renderOverview()}${scenePages}${renderMedical()}${renderAlgorithms()}${renderDelivery()}${renderSources()}`;

  const sceneIndexGrid = document.querySelector("#sceneIndexGrid");
  sceneIndexGrid.innerHTML = scenes.map((scene) => `<a href="#scene-${scene.id}" data-scene-link="${scene.id}"><b>${scene.no}</b><span><strong>${esc(scene.name)}</strong><small>${esc(scene.short)}</small></span></a>`).join("");

  const navConfig = {
    overview: [["cover", "封面"], ["positioning", "产品定位"], ["architecture", "产品架构"], ["scene-map", "场景地图"]],
    scenes: scenes.map((scene) => [`scene-${scene.id}`, `${scene.no} ${scene.name}`]),
    medical: [["medical-hub", "医疗方案库"], ["medical-screening", "门诊与筛查"], ["medical-recovery", "出院/用药/康复"], ["medical-specialty", "治疗周期与重点人群"]],
    algorithms: [["algorithm-base", "算法底座"], ["rhythm", "快速节律/异位搏动"], ["brady", "过缓/长 RR"], ["hrv", "HRV/昼夜节律"], ["qt", "QT/ST"], ["fusion", "多模态融合"]],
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
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let currentSectionIndex = 0;
  let programmaticTarget = null;
  let lastDialogOpener = null;
  let suppressDialogFocusRestore = false;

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
    scenes: ["02", "应用场景", "八个真实使用场景，每个场景两页"],
    medical: ["03", "医疗方案", "专科问题与治疗周期解决方案"],
    algorithms: ["04", "算法能力", "可追溯的连续心电与场景分析"],
    delivery: ["05", "产品交付", "组合、实施、合规与合作入口"]
  };
  const catalogDialog = document.createElement("dialog");
  catalogDialog.className = "catalog-index-dialog";
  catalogDialog.id = "catalogIndexDialog";
  catalogDialog.setAttribute("aria-labelledby", "catalogIndexTitle");
  catalogDialog.innerHTML = `<div class="dialog-head"><div><span>FULL CATALOG</span><h2 id="catalogIndexTitle">全册目录</h2></div><button class="dialog-close" type="button" data-close-catalog aria-label="关闭全册目录">×</button></div><p class="dialog-intro">34 页产品册按“场景 → 医疗方案 → 算法 → 交付”组织；所有页面均可复制深链接。</p><div class="catalog-index-body">${Object.entries(groupMeta).map(([group, [code, name, description]]) => `<section class="catalog-index-group"><header><b>${code}</b><h3>${name}</h3><p>${description}</p></header><nav class="catalog-index-links" aria-label="${name}">${sections.filter((section) => section.dataset.group === group && section.id !== "sources").map((section) => `<a href="#${section.id}" data-catalog-link="${section.id}"><b>${getSectionFolio(section)}</b><span>${esc(getSectionTitle(section))}${section.id.endsWith("-detail") ? "<small>场景第 2 页</small>" : ""}</span></a>`).join("")}</nav></section>`).join("")}</div><div class="catalog-index-shortcuts"><span>场景主页、样例报告和资料中心均保留稳定入口。</span><span><kbd>Esc</kbd> 关闭目录</span></div>`;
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
    section.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: "start" });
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
    sections[0]?.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: "start" });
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
  window.addEventListener("load", () => initialSection.scrollIntoView({ behavior: "auto", block: "start" }), { once: true });
})();
