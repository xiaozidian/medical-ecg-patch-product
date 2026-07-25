(() => {
  "use strict";

  const sceneOrder = ["sleep", "stress", "sport", "shift", "altitude", "heat", "lifestyle", "research"];
  const localSceneMeta = {
    sleep: { number: "01", name: "睡眠与昼夜节律", accent: "#58c8d0" },
    stress: { number: "02", name: "压力与自主神经", accent: "#d69a2b" },
    sport: { number: "03", name: "运动训练与恢复", accent: "#c34e3a" },
    shift: { number: "04", name: "工作与轮班适应", accent: "#3f75bd" },
    altitude: { number: "05", name: "高原与低氧适应", accent: "#82b6b0" },
    heat: { number: "06", name: "高温与热负荷", accent: "#d06d3c" },
    lifestyle: { number: "07", name: "生活方式与康养", accent: "#8aa849" },
    research: { number: "08", name: "科研与真实世界", accent: "#6e72b6" }
  };
  const sceneMeta = { ...localSceneMeta, ...(window.MetaVisuals?.sceneMeta || {}) };
  const reportProfiles = window.MetaReportProfiles || {};
  const evidenceLibrary = window.MetaEvidenceLibrary || {};
  const brochureProfiles = window.MetaScenarioBrochure || {};
  const scenarioEvidence = window.MetaScenarioEvidence || {};
  const indicatorMetricMap = {
    sleep: [1, 0, 2, 3],
    stress: [1, 2, 3, 0],
    sport: [0, 1, 2, 3],
    shift: [3, 0, 1, 2],
    altitude: [0, 1, 2, 3],
    heat: [1, 0, 3, 2],
    lifestyle: [0, 1, 4, 2],
    research: [0, 1, 2, 3]
  };
  const medicalConsultProfiles = {
    "门诊症状与事件捕获": { code: "M01", config: "连续 ECG 贴片 + 症状事件标记 + 云端波形复核", pilot: "20–30 人 / 2–4 周", output: "症状与节律关联、全天负荷、代表性 ECG 与专业审核摘要" },
    "区域人群心律筛查": { code: "M02", config: "批量 ECG 贴片 + 项目工作台 + 优先队列 + 专家复核", pilot: "1–2 个基层点 / 100–300 人", output: "项目完成率、高价值事件清单、分层转诊路径与随访记录" },
    "出院后恢复观察": { code: "M03", config: "连续 ECG + 体动 + 症状 / 用药日志 + 远程随访", pilot: "30 人 / 14–30 天", output: "院外活动与节律负荷、症状窗口、恢复趋势和复诊摘要" },
    "用药调整与心电安全": { code: "M04", config: "连续 ECG + 用药事件 + QT/QTc、ST 与节律模块", pilot: "20–30 人 / 至少 2 个用药节点", output: "调整前后心率、节律负荷、QT/QTc 趋势与重点波形" },
    "远程心脏康复": { code: "M05", config: "连续 ECG + 体动 / GPS + 训练任务 + 康复工作台", pilot: "20 人 / 4–6 周", output: "训练区间、HRR、运动相关事件、周期完成度与复核记录" },
    "透析周期管理": { code: "M06", config: "连续 ECG + 治疗阶段标记 + 血压 / 症状记录", pilot: "20 人 / 3–6 个治疗周期", output: "透析前中后心率、HRV、PAC/PVC、AF/AFL 与症状对齐" },
    "肿瘤治疗期心脏安全": { code: "M07", config: "连续 ECG + QT/QTc + 治疗 / 用药事件 + 专业复核", pilot: "20 人 / 2–3 个治疗周期", output: "周期性心率、复极与节律趋势、重点窗口及审核结论" },
    "孕产与老年事件观察": { code: "M08", config: "连续 ECG + 事件标记 + 体动 / 跌倒上下文", pilot: "20–30 人 / 7–14 天", output: "事件前后节律、心率、活动状态、代表波形与事后复盘摘要" }
  };
  const views = [...document.querySelectorAll(".material-view[id]")];
  const sceneLinks = [...document.querySelectorAll("[data-scene-link]")];
  const materialsHeader = document.querySelector(".materials-header");
  const materialsMain = document.querySelector("#materialsMain");
  const printButton = document.querySelector("#printMaterial");
  const skipLink = document.querySelector(".skip-link");
  const materialStatus = document.querySelector("#materialStatus");
  const headerTitleDetail = document.querySelector(".header-title span");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const defaultView = "hub";
  let activeView = null;
  let progressFrame = 0;

  const medicalConsultDialog = document.createElement("dialog");
  medicalConsultDialog.className = "medical-consult-dialog";
  medicalConsultDialog.id = "medicalConsultDialog";
  medicalConsultDialog.setAttribute("aria-labelledby", "medicalConsultTitle");
  medicalConsultDialog.innerHTML = `
    <div class="medical-consult-shell">
      <header class="medical-consult-head">
        <div><span id="medicalConsultCode">MEDICAL SOLUTION</span><h2 id="medicalConsultTitle">医疗方案配置</h2></div>
        <form method="dialog"><button class="medical-consult-close" value="close" aria-label="关闭医疗方案配置">×</button></form>
      </header>
      <p class="medical-consult-summary" id="medicalConsultSummary"></p>
      <div class="medical-consult-grid">
        <dl>
          <div><dt>适用科室 / 周期</dt><dd id="medicalConsultAudience"></dd></div>
          <div><dt>推荐产品配置</dt><dd id="medicalConsultConfig"></dd></div>
          <div><dt>首期试点规模</dt><dd id="medicalConsultPilot"></dd></div>
          <div><dt>核心交付</dt><dd id="medicalConsultOutput"></dd></div>
        </dl>
        <section aria-labelledby="medicalConsultStepsTitle">
          <span>STARTER PATH</span><h3 id="medicalConsultStepsTitle">首期试点路径</h3>
          <ol><li><b>01</b>目标人群、观察任务与纳排标准</li><li><b>02</b>设备组合、佩戴周期、事件与审核配置</li><li><b>03</b>样例报告、试点 KPI 与验收口径</li></ol>
        </section>
      </div>
      <footer class="medical-consult-actions">
        <button type="button" data-medical-consult-close>返回方案库</button>
        <a href="index.html#contact">申请方案演示 →</a>
      </footer>
    </div>`;
  document.body.append(medicalConsultDialog);

  const consultTitle = medicalConsultDialog.querySelector("#medicalConsultTitle");
  const consultCode = medicalConsultDialog.querySelector("#medicalConsultCode");
  const consultSummary = medicalConsultDialog.querySelector("#medicalConsultSummary");
  const consultAudience = medicalConsultDialog.querySelector("#medicalConsultAudience");
  const consultConfig = medicalConsultDialog.querySelector("#medicalConsultConfig");
  const consultPilot = medicalConsultDialog.querySelector("#medicalConsultPilot");
  const consultOutput = medicalConsultDialog.querySelector("#medicalConsultOutput");
  const medicalConsultTriggers = [...document.querySelectorAll('.medical-solution-list a[href="index.html#contact"]')];

  medicalConsultTriggers.forEach((trigger) => {
    trigger.setAttribute("href", "#medical-hub");
    trigger.setAttribute("aria-haspopup", "dialog");
    trigger.setAttribute("aria-controls", medicalConsultDialog.id);
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      const card = trigger.closest("article");
      const title = card?.querySelector(":scope > b")?.textContent?.trim() || "医疗方案配置";
      const profile = medicalConsultProfiles[title] || { code: "MED", config: "连续 ECG + 场景扩展模块 + 专业复核", pilot: "按目标人群与任务周期确定", output: "场景报告、原始波形与审核记录" };
      consultTitle.textContent = title;
      consultCode.textContent = `${profile.code} · MEDICAL SOLUTION`;
      consultSummary.textContent = card?.querySelector(":scope > p")?.textContent?.trim() || "连续心电方案覆盖采集、分析、复核与报告交付。";
      consultAudience.textContent = card?.querySelector(":scope > span")?.textContent?.trim() || "按项目确定";
      consultConfig.textContent = profile.config;
      consultPilot.textContent = profile.pilot;
      consultOutput.textContent = profile.output;
      if (typeof medicalConsultDialog.showModal === "function") medicalConsultDialog.showModal();
      else medicalConsultDialog.setAttribute("open", "");
      if (materialStatus) materialStatus.textContent = `已打开${title}方案配置`;
    });
  });

  medicalConsultDialog.querySelector("[data-medical-consult-close]")?.addEventListener("click", () => medicalConsultDialog.close());
  medicalConsultDialog.addEventListener("click", (event) => {
    if (event.target === medicalConsultDialog) medicalConsultDialog.close();
  });

  const fallbackProfile = (scene) => {
    const meta = sceneMeta[scene] || localSceneMeta[scene];
    return {
      title: `${meta.name}专项分析`,
      subtitle: "动态心电核心指标、任务窗口与原始波形",
      overview: {
        label: "场景观察指数",
        value: "78",
        unit: "/100",
        level: "状态稳定",
        tone: "good",
        comparison: "接近个人近期基线",
        description: "由本次任务完成度、连续心率、HRV 与事件恢复共同构成。",
        factors: [["有效数据", "95.2%"], ["平均心率", "72 bpm"], ["RMSSD", "39 ms"], ["重点事件", "2 个"]]
      },
      indicators: [],
      references: ["ishne", "hrv"],
      appendix: [],
      groups: [
        {
          tag: "SIGNAL / RATE",
          title: "记录质量与心率",
          metrics: [
            ["有效记录", "95.2%", "质量门控后"],
            ["分析心搏", "658,420", "演示数据"],
            ["平均心率", "72 bpm", "全程"],
            ["最低 / 最高心率", "46 / 142 bpm", "含时间定位"],
            ["最长 RR", "1.82 s", "支持波形回放"]
          ]
        },
        {
          tag: "RHYTHM EVENTS",
          title: "节律事件",
          metrics: [
            ["PAC 负荷", "0.42%", "单发与成对"],
            ["PVC 负荷", "0.18%", "单发与成对"],
            ["AF/AFL 负荷", "0%", "未见持续事件"],
            ["长 RR / 停搏", "0 次", "阈值按方案"],
            ["症状关联", "2 个窗口", "原始条带已复核"]
          ]
        },
        {
          tag: "HRV / INTERVAL",
          title: "HRV 与间期",
          metrics: [
            ["SDNN", "118 ms", "全程时域"],
            ["RMSSD", "39 ms", "阶段比较"],
            ["pNN50", "13.6%", "逐搏计算"],
            ["LF / HF 频域组成", "1.54", "频域趋势"],
            ["QTc / ST", "418 ms / 稳定", "重点窗口复核"]
          ]
        }
      ],
      analysis: {
        title: `${meta.name}任务窗口专项分析`,
        summary: "任务事件、活动、扩展传感器与动态心电数据在统一时间轴呈现。",
        pipeline: ["信号质量门控", "逐搏心电分析", "任务事件对齐", "个人基线比较", "报告与波形复核"],
        points: ["心率与 HRV 按活动强度和时段完成校正。", "PAC/PVC、AF/AFL、长 RR 与场景指标同轴呈现。", "重点事件保留原始波形、事件时间和审核状态。"],
        highlights: [["有效任务窗", "92%"], ["重点事件", "2 个"]]
      },
      windows: {
        title: "代表性任务窗口",
        columns: ["阶段", "任务上下文", "心率 / HRV", "节律事件", "专项分析结果"],
        rows: [
          ["基线", "日常参考窗口", "HR 68 / RMSSD 41", "散发 PAC", "建立个人范围"],
          ["任务", "目标事件窗口", "HR 84 / RMSSD 29", "无持续快速节律", "负荷相对升高"],
          ["恢复", "事件后 30 min", "HR 71 / RMSSD 38", "无新增事件", "接近个人基线"]
        ]
      },
      evidence: { title: "代表性窦性节律片段", time: "任务窗口 10:24:16", lead: "单导联 ECG", rate: "72 bpm", rr: "0.84 s", qt: "QTc 418 ms", pattern: "sinus" },
      trace: { config: "连续 ECG / 单导联", modules: "场景模块已配置" }
    };
  };

  const profileFor = (scene) => {
    const fallback = fallbackProfile(scene);
    const external = reportProfiles[scene] || {};
    const brochure = brochureProfiles[scene] || {};
    const baseIndicators = external.indicators || fallback.indicators;
    const enrichedIndicators = baseIndicators.map((indicator, index) => {
      const mappedIndex = indicatorMetricMap[scene]?.[index];
      const brochureMetric = brochure.metrics?.[Number.isInteger(mappedIndex) ? mappedIndex : index] || {};
      const source = scenarioEvidence[brochureMetric.source] || {};
      return {
        ...indicator,
        formalName: brochureMetric.formalName || indicator.formalName || indicator.name,
        displayName: brochureMetric.displayName || indicator.displayName || indicator.name,
        evidenceLevel: brochureMetric.evidenceLevel || source.level || indicator.evidenceLevel || "C",
        expertSource: source.title || indicator.expertSource || "",
        expertOrganization: source.organization || indicator.expertOrganization || "",
        expertUrl: source.url || indicator.expertUrl || "",
        requiredInputs: brochureMetric.inputs || indicator.requiredInputs || "",
        calculation: brochureMetric.calculation || indicator.calculation || indicator.method,
        interpretation: brochureMetric.interpretation || indicator.interpretation || indicator.meaning
      };
    });
    return {
      ...fallback,
      ...external,
      overview: { ...fallback.overview, ...(external.overview || {}) },
      analysis: { ...fallback.analysis, ...(external.analysis || {}) },
      windows: { ...fallback.windows, ...(external.windows || {}) },
      evidence: { ...fallback.evidence, ...(external.evidence || {}) },
      trace: { ...fallback.trace, ...(external.trace || {}) },
      indicators: enrichedIndicators,
      references: external.references || fallback.references,
      appendix: external.appendix?.length ? external.appendix : [external.evidence || fallback.evidence]
    };
  };

  const sourceLabels = {
    E: "连续 ECG",
    A: "派生指标",
    M: "组合传感器",
    Q: "量表 / 数字任务",
    R: "风险模型 / 健康资料"
  };

  const inferredIndicatorSource = (indicator = {}) => {
    const text = `${indicator.name || ""} ${indicator.method || ""}`;
    if (/PSS|KSS|PVT|NASA|Lake Louise|量表|问卷|ePRO/i.test(text)) return { code: "Q", label: "量表 / 数字任务" };
    if (/SpO|血氧|WBGT|核心温度|海拔|体动|GPS/i.test(text)) return { code: "M", label: "组合传感器" };
    if (/风险年龄|China-PAR|Life's Essential|健康资料/i.test(text)) return { code: "R", label: "风险模型 / 健康资料" };
    if (/指数|完成度|可信度|规律性|回归幅度|保持率|同步误差|复现率|V3|验证/i.test(text)) return { code: "A", label: "派生指标" };
    return { code: "E", label: "连续 ECG" };
  };

  const indicatorSources = (indicator = {}) => {
    const declared = Array.isArray(indicator.sources) ? indicator.sources : [];
    const codes = declared.length ? [...new Set(declared)] : [inferredIndicatorSource(indicator).code];
    return codes.filter((code) => sourceLabels[code]).map((code) => ({ code, label: sourceLabels[code] }));
  };

  const renderSourceTags = (indicator) => indicatorSources(indicator)
    .map((source) => `<span class="data-source-tag"><b>${source.code}</b>${source.label}</span>`)
    .join("");

  const evidenceLevelLabels = {
    A: "指南 / 标准 / 正式模型",
    B: "同行评议验证",
    C: "透明产品指标"
  };

  const indicatorBlock = (indicator, modifier = "") => {
    const basis = evidenceFor(indicator.basis);
    const sourceUrl = indicator.expertUrl || basis.url;
    const sourceTitle = indicator.expertSource || basis.short;
    const sourceOrganization = indicator.expertOrganization || basis.kind;
    return `<article class="intermediate-indicator tone-${indicator.tone || "neutral"} ${modifier}">
      <header><span class="data-source-tags">${renderSourceTags(indicator)}</span><em>${indicator.status}</em></header>
      <p class="indicator-formal-name">${indicator.formalName || indicator.name}</p>
      <h3>${indicator.displayName || indicator.name}</h3><strong>${indicator.value}</strong>
      <dl>
        <div><dt>一句话读懂</dt><dd>${indicator.meaning}</dd></div>
        <div><dt>数据输入</dt><dd>${indicator.requiredInputs || "按场景配置采集"}</dd></div>
        <div><dt>计算口径</dt><dd>${indicator.calculation || indicator.method}</dd></div>
        <div><dt>结果怎么用</dt><dd>${indicator.interpretation || indicator.meaning}</dd></div>
      </dl>
      <a href="${sourceUrl}" target="_blank" rel="noreferrer"><span>证据 ${indicator.evidenceLevel || "C"} · ${evidenceLevelLabels[indicator.evidenceLevel] || "产品方法"}</span>${sourceOrganization} · ${sourceTitle} ↗</a>
    </article>`;
  };

  const renderIndicatorCollection = (scene, indicators = []) => {
    if (!indicators.length) return "";
    if (scene === "sleep") {
      return `<div class="report-indicator-layout report-layout-sleep">
        ${indicatorBlock(indicators[0], "indicator-lead")}
        <div class="sleep-report-ribbon"><span>MON</span><i></i><span>TUE</span><i></i><span>WED</span><i></i><span>THU</span><i></i><span>FRI</span><i></i><span>SAT</span><i></i><span>SUN</span></div>
        <div class="indicator-ledger">${indicators.slice(1).map((indicator) => indicatorBlock(indicator, "indicator-row")).join("")}</div>
      </div>`;
    }
    if (scene === "stress") {
      return `<div class="report-indicator-layout report-layout-stress">
        <div class="stress-report-axis"><span>主观感受</span><b>PSS-10</b><i>×</i><b>ECG / HRV</b><span>生理响应</span></div>
        ${indicatorBlock(indicators[0], "indicator-subjective")}
        <div class="stress-physiology-stack">${indicators.slice(1).map((indicator, index) => indicatorBlock(indicator, `indicator-physiology indicator-${index + 1}`)).join("")}</div>
      </div>`;
    }
    if (scene === "sport") {
      return `<div class="report-indicator-layout report-layout-sport">
        <div class="sport-report-rail">${indicators.map((indicator, index) => `<span><b>${String(index + 1).padStart(2, "0")}</b>${indicator.displayName || indicator.name}</span>`).join("")}</div>
        <div class="sport-indicator-sequence">${indicators.map((indicator, index) => indicatorBlock(indicator, `indicator-stage indicator-stage-${index + 1}`)).join("")}</div>
      </div>`;
    }
    if (scene === "shift") {
      return `<div class="report-indicator-layout report-layout-shift">
        <div class="shift-report-clock"><span>班前</span><b>KSS</b><span>班中</span><b>PVT</b><span>班后</span><b>TLX</b><span>睡眠</span><b>HRV</b></div>
        <div class="shift-indicator-bands">${indicators.map((indicator, index) => indicatorBlock(indicator, `indicator-band indicator-band-${index + 1}`)).join("")}</div>
      </div>`;
    }
    if (scene === "altitude") {
      return `<div class="report-indicator-layout report-layout-altitude">
        <div class="altitude-report-profile"><span>平原</span><i></i><span>抵达</span><i></i><span>首夜</span><i></i><span>48 h</span><i></i><span>72 h</span></div>
        <div class="altitude-indicator-steps">${indicators.map((indicator, index) => indicatorBlock(indicator, `indicator-altitude indicator-altitude-${index + 1}`)).join("")}</div>
      </div>`;
    }
    if (scene === "heat") {
      return `<div class="report-indicator-layout report-layout-heat">
        <div class="heat-report-formula"><span>PROFESSIONAL CONFIGURATION</span><b>PSI = 5.9</b><code>5 × ΔTcore + 5 × ΔHR</code><small>基础版：WBGT + ECG + 体动<br>专业版：增加核心温度后输出 PSI</small></div>
        <div class="heat-indicator-ledger">${indicators.map((indicator, index) => indicatorBlock(indicator, `indicator-heat indicator-heat-${index + 1}`)).join("")}</div>
      </div>`;
    }
    if (scene === "lifestyle") {
      return `<div class="report-indicator-layout report-layout-lifestyle">
        <div class="lifestyle-report-age"><span>实际年龄</span><b>39</b><i></i><span>风险年龄</span><strong>43</strong><small>相差 +4 岁</small></div>
        ${indicatorBlock(indicators[0], "indicator-age")}
        <div class="lifestyle-indicator-dossier">${indicators.slice(1).map((indicator) => indicatorBlock(indicator, "indicator-dossier")).join("")}</div>
      </div>`;
    }
    return `<div class="report-indicator-layout report-layout-research">
      <div class="research-report-ladder"><span>Verification</span><i></i><span>Analytical validation</span><i></i><span>Clinical validation</span></div>
      <div class="research-indicator-register">${indicators.map((indicator, index) => indicatorBlock(indicator, `indicator-register indicator-register-${index + 1}`)).join("")}</div>
    </div>`;
  };

  const evidenceFor = (key) => evidenceLibrary[key] || {
    short: "产品方法说明",
    title: "指标定义与采集方法以项目方案为准",
    kind: "方法说明",
    url: "report-indicator-evidence.md"
  };

  const actionsByScene = {
    sleep: [["夜间事件", "回放仰卧低氧事件簇，核对体动、血氧与同期心率。"], ["连续观察", "保持 3–7 夜相同配置，建立稳定的作息和夜间恢复基线。"], ["下次比较", "在作息、体位或干预调整后复测 SRI、夜间心率下降和 RMSSD。"]],
    stress: [["高反应事件", "复核高反应事件及用药后 QTc 窗口，区分活动与情境响应。"], ["日程优化", "为连续高强度任务预留恢复间隔，保留 PSS-10 和事件标记。"], ["效果复测", "在相同任务下比较心率响应、半恢复时间和夜间补偿。"]],
    sport: [["运动期节律", "复核运动期成对室早条带及对应训练强度。"], ["训练安排", "保持 HRR 测量姿势和冷身流程一致，持续观察目标区间完成度。"], ["恢复跟踪", "结合次日静息心率与 RMSSD，形成 7–28 天个人基线。"]],
    shift: [["当班提示", "KSS 与 PVT 同时升高时，按组织疲劳风险流程安排休息。"], ["恢复安排", "优先补足班间睡眠，并跟踪 24–48 小时心率与 RMSSD 回归。"], ["组织交付", "团队端呈现匿名趋势，个人结果纳入健康支持流程。"]],
    altitude: [["首夜重点窗口", "结合 Lake Louise 评分、SpO₂ 和症状节点复核首夜重点窗口。"], ["适应跟踪", "连续比较抵达、首夜、48 小时和 72 小时的静息心率与 RMSSD。"], ["现场处置", "出现静息呼吸困难、共济失调或意识改变时立即进入医疗评估。"]],
    heat: [["高热工段", "核对 WBGT 峰值、核心温度、心率漂移与休息恢复是否同步。"], ["工作休息", "根据工段、服装和工作量调整休息点与补水节奏。"], ["配置确认", "核心温度与心率齐备时输出 PSI；基础配置呈现环境与生理联合趋势。"]],
    lifestyle: [["目标管理", "优先改善 Life's Essential 8 中得分最低的可干预项目。"], ["风险复核", "补齐血压、血脂、血糖与吸烟信息，定期更新风险年龄和 China-PAR。"], ["效果跟踪", "在基线、干预和随访阶段使用相同夜间窗口比较心率与 RMSSD。"]],
    research: [["数据冻结", "确认缺失原因、同步偏差、算法版本和人工审核状态。"], ["终点复现", "使用锁定输入、规则和版本执行独立重算并留存结果。"], ["交付归档", "同步交付原始信号、派生表、数据字典、事件表和审计记录。"]]
  };

  const renderMetricGroups = (groups = []) => groups.map((group) => `
    <article class="ecg-metric-group">
      <header><span>${group.tag}</span><h4>${group.title}</h4></header>
      ${group.insight ? `<div class="metric-group-insight"><b>${group.insight.status}</b><p>${group.insight.summary}</p><small>${group.insight.focus}</small></div>` : ""}
      <dl class="ecg-metric-list">
        ${(group.metrics || []).map(([label, value, note]) => `
          <div><dt>${label}</dt><dd><b>${value}</b><small>${note}</small></dd></div>
        `).join("")}
      </dl>
    </article>
  `).join("");

  const buildEcgPath = (pattern = "sinus") => {
    const presets = {
      sinus: { centers: [70, 200, 330, 460, 590, 720, 850], abnormal: [] },
      tachy: { centers: [55, 155, 255, 355, 455, 555, 655, 755, 855, 945], abnormal: [] },
      pvc: { centers: [65, 195, 325, 455, 595, 725, 855], abnormal: [4] },
      couplet: { centers: [60, 190, 320, 455, 535, 665, 795, 925], abnormal: [3, 4] },
      af: { centers: [55, 148, 266, 354, 486, 594, 731, 827, 942], abnormal: [], irregular: true },
      qtc: { centers: [80, 245, 410, 575, 740, 905], abnormal: [], longT: true }
    };
    const preset = presets[pattern] || presets.sinus;
    let path = "M0 88";
    preset.centers.forEach((center, index) => {
      const abnormal = preset.abnormal.includes(index);
      path += ` L${center - 40} 88`;
      if (preset.irregular) path += " l5 -2 5 3 5 -4 5 4 5 -3 5 2";
      else if (!abnormal) path += ` Q${center - 31} 80 ${center - 22} 88 L${center - 12} 88`;
      if (abnormal) path += ` L${center - 8} 100 L${center + 2} 34 L${center + 16} 126 L${center + 28} 70 L${center + 36} 88`;
      else {
        path += ` L${center - 7} 96 L${center} 32 L${center + 7} 116 L${center + 16} 88 L${center + 31} 88`;
        path += preset.longT ? ` Q${center + 57} 62 ${center + 83} 88` : ` Q${center + 43} 72 ${center + 56} 88`;
      }
    });
    return `${path} L960 88`;
  };

  const renderEvidenceStrip = (scene, evidence, index = 0) => {
    const gridId = `ecg-grid-${scene}-${index}`;
    return `
      <figure class="ecg-evidence" id="${scene}-waveform-${index + 1}">
        <div class="ecg-evidence-head">
          <div><span>REPRESENTATIVE ECG</span><h3>${evidence.title}</h3></div>
          <dl>
            <div><dt>事件时间</dt><dd>${evidence.time}</dd></div>
            <div><dt>导联</dt><dd>${evidence.lead}</dd></div>
            <div><dt>心率</dt><dd>${evidence.rate}</dd></div>
            <div><dt>RR / 专项值</dt><dd>${evidence.rr} · ${evidence.qt}</dd></div>
          </dl>
        </div>
        <div class="ecg-paper">
          <svg viewBox="0 0 960 160" role="img" aria-label="${evidence.title}，${evidence.time}，${evidence.lead}">
            <defs>
              <pattern id="${gridId}-small" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M10 0H0V10" fill="none" stroke="#dcebea" stroke-width=".7"/></pattern>
              <pattern id="${gridId}" width="50" height="50" patternUnits="userSpaceOnUse"><rect width="50" height="50" fill="url(#${gridId}-small)"/><path d="M50 0H0V50" fill="none" stroke="#b9d4d2" stroke-width="1"/></pattern>
            </defs>
            <rect width="960" height="160" fill="#f8fcfb"/><rect width="960" height="160" fill="url(#${gridId})"/>
            <path d="${buildEcgPath(evidence.pattern)}" fill="none" stroke="#075e64" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
            <path d="M505 18V144" stroke="var(--visual-accent, #c34e3a)" stroke-width="2" stroke-dasharray="6 6"/>
            <rect x="482" y="8" width="47" height="22" rx="3" fill="var(--visual-accent, #c34e3a)"/><text x="505.5" y="23.5" fill="#fff" font-size="11" font-weight="800" text-anchor="middle">EVENT</text>
          </svg>
        </div>
        <figcaption><span>25 mm/s</span><span>10 mm/mV</span><span>信号质量：合格</span><span>审核状态：已复核（样例）</span></figcaption>
      </figure>
    `;
  };

  const renderReportHeader = (title, subtitle, page, reportCode) => `
    <header class="report-head"><div><h2>${title}</h2><p>${subtitle}</p></div><div class="report-code"><b>PAGE ${String(page).padStart(2, "0")}</b><span>${reportCode}</span></div></header>
  `;

  const summarySignature = (scene, profile) => {
    const signatures = {
      sleep: `<div class="summary-signature signature-sleep"><span>23:18</span><i></i><b>02:14 事件簇</b><i></i><span>06:54</span></div>`,
      stress: `<div class="summary-signature signature-stress"><span>71</span><i></i><b>108</b><i></i><strong>18 min</strong><i></i><span>62</span></div>`,
      sport: `<div class="summary-signature signature-sport"><span>WARM UP</span><i></i><b>LOAD 158</b><i></i><strong>HRR1 19</strong><i></i><span>NEXT DAY</span></div>`,
      shift: `<div class="summary-signature signature-shift"><span>班前</span><i></i><b>02:00 KSS 7</b><i></i><strong>班间睡眠 5 h 18</strong><i></i><span>恢复夜</span></div>`,
      altitude: `<div class="summary-signature signature-altitude"><span>平原 97%</span><i></i><b>首夜 88%</b><i></i><strong>48 h 90%</strong><i></i><span>72 h 92%</span></div>`,
      heat: `<div class="summary-signature signature-heat"><span>WBGT 24.8</span><i></i><b>PSI 5.9</b><i></i><strong>HRR3 46</strong><i></i><span>班后 78 bpm</span></div>`,
      lifestyle: `<div class="summary-signature signature-lifestyle"><span>实龄 39</span><i></i><b>风险年龄 43</b><i></i><strong>LE8 76</strong><i></i><span>随访保持 75%</span></div>`,
      research: `<div class="summary-signature signature-research"><span>协议</span><i></i><b>质控 94.8%</b><i></i><strong>复现 100%</strong><i></i><span>数据包 56 / 60</span></div>`
    };
    return signatures[scene] || `<div class="summary-signature"><span>${profile.overview.label}</span><b>${profile.overview.value}${profile.overview.unit || ""}</b></div>`;
  };

  const hydrateSummaryPage = (scene, profile, reportCode, page) => {
    page.dataset.generated = "result-summary";
    page.classList.add("report-summary-page", `report-${scene}-summary`);
    page.style.setProperty("--visual-accent", sceneMeta[scene]?.accent || "var(--teal)");
    const meta = sceneMeta[scene] || localSceneMeta[scene];
    const head = page.querySelector(".report-head");
    if (head) head.outerHTML = renderReportHeader(`${meta.name}专项报告`, "结果摘要 · 核心指标 · 行动建议", 1, reportCode);
    const reportMeta = page.querySelector(".report-meta");
    if (reportMeta) reportMeta.innerHTML = `
      <div><dt>报告对象</dt><dd>${profile.reportMeta?.subject || `演示对象 ${meta.number}`}</dd></div>
      <div><dt>监测配置</dt><dd>${profile.trace.config}</dd></div>
      <div><dt>数据质量</dt><dd>${profile.reportMeta?.quality || profile.groups?.[0]?.metrics?.at(-1)?.[1] || "已通过"}</dd></div>
      <div><dt>审核状态</dt><dd>算法完成 · 专业复核</dd></div>`;
    const summary = page.querySelector(".report-summary");
    if (summary) {
      summary.className = "report-overview";
      summary.innerHTML = `
        <section class="overview-primary tone-${profile.overview.tone || "neutral"}">
          <span>PRIMARY INDEX</span><h3>${profile.overview.label}</h3>
          <div class="overview-value"><b>${profile.overview.value}</b><small>${profile.overview.unit || ""}</small></div>
          <strong>${profile.overview.level}</strong><p>${profile.overview.comparison}</p>
        </section>
        <section class="overview-explanation"><span>本次结果</span><h3>${profile.overview.description}</h3><dl>${(profile.overview.factors || []).map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join("")}</dl></section>`;
      summary.insertAdjacentHTML("afterend", summarySignature(scene, profile));
    }
    const grid = page.querySelector(".report-grid");
    if (grid) {
      grid.className = "summary-reading-grid";
      grid.innerHTML = `
        <section class="summary-findings"><span>KEY FINDINGS</span><h3>本次重点</h3><ol>${(profile.analysis.points || []).map((point) => `<li>${point}</li>`).join("")}</ol></section>
        <aside class="summary-reading"><span>HOW TO READ</span><h3>报告阅读顺序</h3><ol><li><b>02</b>了解场景指标及计算依据</li><li><b>03</b>查看传统动态心电指标</li><li><b>04</b>核对任务窗口和变化过程</li><li><b>06</b>回放原始 ECG 与审核记录</li></ol></aside>`;
    }
  };

  const renderInterpretationPage = (scene, profile, reportCode) => {
    const section = document.createElement("section");
    section.className = `report-page report-interpretation-page report-${scene}-interpretation`;
    section.dataset.generated = "indicator-interpretation";
    section.innerHTML = `
      ${renderReportHeader("场景指标解读", `${profile.overview.label}：定义、数据输入、计算口径与专家依据`, 2, reportCode)}
      <div class="indicator-page-intro"><div><span>SCENARIO INDICATORS</span><h3>${brochureProfiles[scene]?.reportTitle || profile.title}</h3></div><p>${brochureProfiles[scene]?.reportLine || "先理解中间指标，再进入传统心电和原始波形。"}</p></div>
      ${renderIndicatorCollection(scene, profile.indicators || [])}
      <div class="data-source-legend"><span><b>E</b>连续 ECG</span><span><b>A</b>派生指标</span><span><b>M</b>组合传感器</span><span><b>Q</b>量表 / 任务</span><span><b>R</b>风险模型 / 健康资料</span></div>
      <p class="report-scope">A 为指南、标准或正式模型；B 为同行评议验证指标；C 为公开输入与公式的产品展示指标。所有结果同时保留数据来源和计算窗口。</p>`;
    section.style.setProperty("--visual-accent", sceneMeta[scene]?.accent || "var(--teal)");
    return section;
  };

  const renderMetricsPage = (scene, profile, reportCode) => {
    const section = document.createElement("section");
    section.className = `report-page report-metrics-page report-${scene}-metrics`;
    section.dataset.generated = "ecg-metrics";
    section.innerHTML = `
      ${renderReportHeader("动态心电指标详解", profile.title, 3, reportCode)}
      <div class="ecg-analysis-heading"><div><span>HOLTER METRICS</span><h3>心率、节律、HRV 与间期</h3></div><p>汇总各组指标结论、逐项数值、统计口径与重点窗口。</p></div>
      <div class="ecg-metric-groups">${renderMetricGroups(profile.groups)}</div>
      <p class="report-scope">SDNN 用于观察记录期总体变异；RMSSD 更适合比较稳定短窗与个人连续基线；频域指标按记录时长、体位和呼吸背景解读。</p>
    `;
    section.style.setProperty("--visual-accent", sceneMeta[scene]?.accent || "var(--teal)");
    return section;
  };

  const analysisSignature = (scene) => {
    const labels = {
      sleep: ["入睡", "稳定睡眠", "低氧事件簇", "觉醒", "跨夜趋势"],
      stress: ["个人基线", "任务事件", "峰值响应", "半恢复", "夜间补偿"],
      sport: ["热身", "目标区间", "峰值", "HRR", "次日恢复"],
      shift: ["班前", "值勤前段", "后半夜", "班后睡眠", "再上岗"],
      altitude: ["平原", "抵达", "首夜", "48 h", "72 h"],
      heat: ["班前", "工段 A", "工段 B", "休息", "班后"],
      lifestyle: ["基线", "目标设定", "干预", "后测", "随访"],
      research: ["协议", "采集", "质量门控", "终点复算", "数据交付"]
    }[scene] || [];
    return `<div class="analysis-signature analysis-signature-${scene}" aria-label="${labels.join("、")}">${labels.map((label, index) => `<span><b>${String(index + 1).padStart(2, "0")}</b>${label}</span>${index < labels.length - 1 ? "<i></i>" : ""}`).join("")}</div>`;
  };

  const renderAnalysisPage = (scene, profile, reportCode) => {
    const section = document.createElement("section");
    section.className = `report-page report-specialty-page report-${scene}-analysis`;
    section.dataset.generated = "scene-analysis";
    section.innerHTML = `
      ${renderReportHeader(profile.title, profile.subtitle, 4, reportCode)}
      ${analysisSignature(scene)}
      <section class="scenario-algorithm" aria-label="${profile.analysis.title}">
        <div class="scenario-algorithm-copy"><span>SPECIALTY ANALYSIS</span><h3>${profile.analysis.title}</h3><p>${profile.analysis.summary}</p><ol class="algorithm-pipeline">${(profile.analysis.pipeline || []).map((step, index) => `<li><b>${String(index + 1).padStart(2, "0")}</b><span>${step}</span></li>`).join("")}</ol></div>
        <div class="scenario-algorithm-result"><h4>专项分析结论</h4><ul>${(profile.analysis.points || []).map((point) => `<li>${point}</li>`).join("")}</ul><dl class="analysis-highlights">${(profile.analysis.highlights || []).map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join("")}</dl></div>
      </section>
      <section class="ecg-window-section"><div class="ecg-window-heading"><span>TIME WINDOW</span><h3>${profile.windows.title}</h3></div><div class="ecg-window-table-wrap" tabindex="0" role="region" aria-label="${profile.windows.title}，可横向滑动查看完整表格"><table class="ecg-window-table"><caption class="sr-only">${profile.windows.title}</caption><thead><tr>${(profile.windows.columns || []).map((column) => `<th scope="col">${column}</th>`).join("")}</tr></thead><tbody>${(profile.windows.rows || []).map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`).join("")}</tbody></table></div></section>
      <p class="report-scope">ECG、体动、扩展传感器、量表与任务事件已按同一时间轴对齐；原始波形见附录。</p>
    `;
    section.style.setProperty("--visual-accent", sceneMeta[scene]?.accent || "var(--teal)");
    return section;
  };

  const hydrateDeliveryPage = (scene, profile, reportCode, page) => {
    page.dataset.generated = "decision-delivery";
    page.classList.add("report-decision-page", `report-${scene}-decision`);
    page.style.setProperty("--visual-accent", sceneMeta[scene]?.accent || "var(--teal)");
    const head = page.querySelector(".report-head");
    if (head) head.outerHTML = renderReportHeader("结论与行动建议", `${profile.overview.label}与专业心电结果联合解读`, 5, reportCode);
    page.querySelector(".event-table")?.closest(".table-scroll")?.remove();
    page.querySelector(".event-table")?.remove();
    const conclusion = page.querySelector(".conclusion-box");
    if (conclusion) {
      conclusion.querySelector("h3").textContent = "本次结论";
      conclusion.querySelector("p").textContent = profile.analysis.summary;
      conclusion.insertAdjacentHTML("beforebegin", `<section class="decision-review"><span>DECISION REVIEW</span><h3>三项重点判断</h3><div>${(profile.groups || []).map((group) => `<article><b>${group.insight?.status || group.title}</b><p>${group.insight?.summary || "本组指标已完成质量审核。"}</p><small>${group.insight?.focus || "结合个人基线连续观察。"}</small></article>`).join("")}</div></section>`);
    }
    const recommendations = page.querySelector(".recommendations");
    if (recommendations) recommendations.innerHTML = (actionsByScene[scene] || []).map(([title, body]) => `<div class="recommendation"><b>${title}</b><p>${body}</p></div>`).join("");
    const scope = page.querySelector(".report-scope");
    if (scope) scope.textContent = "行动建议依据本次观察结果形成；重点节律、间期与原始波形已完成专业复核（样例）。";
  };

  const renderAppendixPage = (scene, profile, reportCode) => {
    const section = document.createElement("section");
    const references = (profile.references || []).map((key) => evidenceFor(key));
    section.className = `report-page report-appendix-page report-${scene}-appendix`;
    section.dataset.generated = "waveform-appendix";
    section.innerHTML = `
      ${renderReportHeader("数据与波形附录", "代表性 ECG · 采集配置 · 审核轨迹 · 指标依据", 6, reportCode)}
      <div class="appendix-intro"><span>APPENDIX</span><h3>指标、事件与原始波形全程对应</h3><p>代表性 ECG 按时间、导联、标尺、同步参数与审核状态统一归档。本样例使用演示数据。</p></div>
      <div class="appendix-waveforms">${(profile.appendix || [profile.evidence]).slice(0, 3).map((item, index) => renderEvidenceStrip(scene, item, index)).join("")}</div>
      <div class="appendix-bottom">
        <dl class="report-trace" aria-label="报告交付追溯信息">
          <div><dt>报告编号</dt><dd>${reportCode}</dd></div><div><dt>设备 / 导联</dt><dd>${profile.trace.config}</dd></div><div><dt>模块状态</dt><dd>${profile.trace.modules}</dd></div>
          <div><dt>分析 / 参数版本</dt><dd>META ECG 4.0 · ${scene.toUpperCase()}-METHOD 1.0</dd></div><div><dt>审核角色 / 状态</dt><dd>心电分析人员 · 已完成（样例）</dd></div><div><dt>生成时间 / 波形规格</dt><dd>2026-07-20 10:30 CST · 25 mm/s · 10 mm/mV</dd></div>
        </dl>
        <section class="evidence-reference-list"><h3>指标依据</h3><ol>${references.map((item, index) => `<li><b>${String(index + 1).padStart(2, "0")}</b><a href="${item.url}" target="_blank" rel="noreferrer"><span>${item.kind}</span>${item.title}</a></li>`).join("")}</ol></section>
      </div>
      <p class="report-scope">所有指标均绑定数据来源、计算窗口、分析版本与审核状态。</p>`;
    section.style.setProperty("--visual-accent", sceneMeta[scene]?.accent || "var(--teal)");
    return section;
  };

  const rebuildReportIndex = (view) => {
    const index = view.querySelector(".report-page-index");
    if (!index) return;
    const scene = view.dataset.scene;
    const labelsByScene = {
      sleep: ["睡眠结论", "睡眠指标", "夜间心电", "整夜时间轴", "改善建议", "波形附录"],
      stress: ["恢复结论", "压力指标", "昼夜心电", "事件响应", "恢复建议", "波形附录"],
      sport: ["训练结论", "负荷指标", "运动心电", "训练周期", "教练建议", "波形附录"],
      shift: ["班次结论", "警觉指标", "班次心电", "时段分析", "分级建议", "波形附录"],
      altitude: ["首夜结论", "高原指标", "低氧心电", "72 h 轨迹", "现场建议", "波形附录"],
      heat: ["热负荷结论", "热应变指标", "班次心电", "工段分析", "休息建议", "波形附录"],
      lifestyle: ["健康结论", "年龄与风险", "连续心电", "干预随访", "行动目标", "波形附录"],
      research: ["队列结论", "质量指标", "心电终点", "审计链", "交付清单", "波形附录"]
    };
    const labels = labelsByScene[scene] || ["摘要", "指标解读", "心电详解", "场景分析", "建议", "波形附录"];
    index.innerHTML = labels.map((label, itemIndex) => `<button type="button" data-report-page="${itemIndex + 1}">${String(itemIndex + 1).padStart(2, "0")} ${label}</button>`).join("");
  };

  const renderPlanSignature = (scene, brochure, profile) => {
    const visualByScene = {
      sleep: `<div class="plan-signature-visual plan-visual-sleep">${(brochure.rhythm || []).map(([day, start, end, score]) => `<p><b>${day}</b><span>${start}–${end}</span><i style="--score:${score}%"></i><strong>${score}</strong></p>`).join("")}</div>`,
      stress: `<div class="plan-signature-visual plan-visual-stress"><span>BASE</span><i></i><b>EVENT<br>108 bpm</b><i></i><strong>T½<br>18 min</strong><i></i><span>NIGHT<br>38 ms</span></div>`,
      sport: `<div class="plan-signature-visual plan-visual-sport">${(brochure.session || []).map(([name, minutes, hr]) => `<p style="--span:${Math.max(1, minutes)}"><b>${name}</b><span>${hr} bpm</span></p>`).join("")}</div>`,
      shift: `<div class="plan-signature-visual plan-visual-shift">${(brochure.clock || []).map(([time, task, kss]) => `<p><b>${time}</b><span>${task}</span><strong>KSS ${kss}</strong></p>`).join("")}</div>`,
      altitude: `<div class="plan-signature-visual plan-visual-altitude">${(brochure.stages || []).map(([stage, elevation, spo2]) => `<p style="--alt:${Math.max(1, elevation)}"><b>${stage}</b><span>${elevation} m</span><strong>SpO₂ ${spo2}%</strong></p>`).join("")}</div>`,
      heat: `<div class="plan-signature-visual plan-visual-heat">${(brochure.workrest || []).map(([stage, wbgt, hr]) => `<p><b>${stage}</b><span>WBGT ${wbgt}</span><strong>HR ${hr}</strong></p>`).join("")}</div>`,
      lifestyle: `<div class="plan-signature-visual plan-visual-lifestyle"><span>实际年龄 <b>39</b></span><i></i><span>风险年龄 <strong>43</strong></span><i></i><span>阶段目标 <b>40</b></span></div>`,
      research: `<div class="plan-signature-visual plan-visual-research">${(brochure.chain || []).map(([title], index) => `<span><b>${String(index + 1).padStart(2, "0")}</b>${title}</span>`).join("")}</div>`
    };
    return `<section class="content-section plan-scene-signature plan-signature-${scene}" data-generated="scene-plan-signature">
      <div class="plan-signature-copy"><span>PRODUCT CHAPTER</span><h3>${brochure.slogan || profile.title}</h3><p>${brochure.promise || profile.subtitle}</p><dl><div><dt>${profile.overview.label}</dt><dd>${profile.overview.value}${profile.overview.unit || ""}</dd></div>${(profile.indicators || []).slice(0, 3).map((indicator) => `<div><dt>${indicator.displayName || indicator.name}</dt><dd>${indicator.value}</dd></div>`).join("")}</dl></div>
      ${visualByScene[scene] || ""}
    </section>`;
  };

  const enrichPlanPages = () => {
    views.filter((view) => view.id.endsWith("-plan")).forEach((view) => {
      const scene = view.dataset.scene;
      if (!sceneOrder.includes(scene) || view.querySelector("[data-generated='report-product-preview']")) return;
      const profile = profileFor(scene);
      const brochure = brochureProfiles[scene] || {};
      const footer = view.querySelector(".material-footer");
      if (!footer) return;
      const hero = view.querySelector(".material-hero");
      if (hero && !view.querySelector("[data-generated='scene-plan-signature']")) hero.insertAdjacentHTML("afterend", renderPlanSignature(scene, brochure, profile));
      const section = document.createElement("section");
      section.className = "content-section plan-report-output";
      section.dataset.generated = "report-product-preview";
      section.innerHTML = `
        <div class="section-title"><span>报告</span><div><h3>${brochure.reportTitle || "六页专项报告"}</h3><p>${brochure.reportLine || "摘要、指标解读、动态心电、场景分析、行动建议与波形附录。"}</p></div></div>
        <div class="plan-report-grid">
          <article class="plan-primary-index"><span>PRIMARY INDEX</span><h4>${profile.overview.label}</h4><div><b>${profile.overview.value}</b><small>${profile.overview.unit || ""}</small></div><strong>${profile.overview.level}</strong><p>${profile.overview.description}</p></article>
          <div class="plan-indicator-list">${(profile.indicators || []).map((indicator) => `<article><div class="data-source-tags plan-source-tags">${renderSourceTags(indicator)}</div><span class="plan-evidence-level">证据 ${indicator.evidenceLevel} · ${evidenceLevelLabels[indicator.evidenceLevel] || "产品方法"}</span><h4>${indicator.displayName || indicator.name}</h4><strong>${indicator.value}</strong><p>${indicator.meaning}</p></article>`).join("")}</div>
        </div>
        <div class="plan-report-actions"><p>组合配置：${profile.trace.config}</p><a href="#${scene}-report">查看完整样例报告 →</a></div>`;
      footer.insertAdjacentElement("beforebegin", section);
    });
  };

  const enrichSampleReports = () => {
    views.filter((view) => view.id.endsWith("-report")).forEach((view) => {
      const scene = view.dataset.scene;
      const reportDocument = view.querySelector(".report-document");
      const pages = reportDocument ? [...reportDocument.querySelectorAll(":scope > .report-page")] : [];
      if (!sceneOrder.includes(scene) || !reportDocument || pages.length < 2 || reportDocument.querySelector("[data-generated='indicator-interpretation']")) return;
      const profile = profileFor(scene);
      const reportCode = pages[0].querySelector(".report-code b")?.textContent?.trim() || `DEMO-${scene.toUpperCase()}`;
      hydrateSummaryPage(scene, profile, reportCode, pages[0]);
      hydrateDeliveryPage(scene, profile, reportCode, pages.at(-1));
      pages[0].insertAdjacentElement("afterend", renderAnalysisPage(scene, profile, reportCode));
      pages[0].insertAdjacentElement("afterend", renderMetricsPage(scene, profile, reportCode));
      pages[0].insertAdjacentElement("afterend", renderInterpretationPage(scene, profile, reportCode));
      reportDocument.append(renderAppendixPage(scene, profile, reportCode));
      rebuildReportIndex(view);
    });
  };

  enrichPlanPages();
  enrichSampleReports();
  window.MetaVisuals?.decorateMaterials?.(views);

  views.forEach((view) => {
    const heading = view.querySelector(".hub-hero h2, .material-hero h2, .medical-hero h2, .report-page h2");
    if (!heading) return;
    if (!heading.id) heading.id = `${view.id}-title`;
    view.setAttribute("aria-labelledby", heading.id);
  });

  const readProgress = document.createElement("div");
  readProgress.className = "material-read-progress";
  readProgress.setAttribute("aria-hidden", "true");
  readProgress.innerHTML = "<i></i>";
  materialsHeader?.append(readProgress);

  const mobileNav = document.createElement("nav");
  mobileNav.className = "mobile-material-nav";
  mobileNav.setAttribute("aria-label", "移动端资料导航");
  mobileNav.innerHTML = `
    <label class="mobile-material-select"><span class="sr-only">选择产品场景</span><select id="mobileSceneSelect" aria-label="选择产品场景"><option value="hub">资料总览</option>${sceneOrder.map((scene) => `<option value="${scene}">${sceneMeta[scene]?.number || ""} ${sceneMeta[scene]?.name || scene}</option>`).join("")}<option value="medical">医疗解决方案库</option></select></label>
    <span class="mobile-view-switch" id="mobileViewSwitch"><a id="mobilePlanLink" href="#hub">方案</a><a id="mobileReportLink" href="#hub">报告</a></span>
    <button class="mobile-print" id="mobilePrint" type="button" aria-label="打印或导出当前资料">打印</button>
    <span class="mobile-read-progress" aria-hidden="true"><i></i></span>
  `;
  materialsHeader?.insertAdjacentElement("afterend", mobileNav);

  const mobileSceneSelect = mobileNav.querySelector("#mobileSceneSelect");
  const mobileViewSwitch = mobileNav.querySelector("#mobileViewSwitch");
  const mobilePlanLink = mobileNav.querySelector("#mobilePlanLink");
  const mobileReportLink = mobileNav.querySelector("#mobileReportLink");
  const mobilePrint = mobileNav.querySelector("#mobilePrint");
  const readProgressBars = [readProgress.querySelector("i"), mobileNav.querySelector(".mobile-read-progress i")].filter(Boolean);

  const getRequestedId = () => {
    const raw = window.location.hash.slice(1);
    return views.some((view) => view.id === raw) ? raw : null;
  };

  const normalizeHash = () => {
    const requested = getRequestedId();
    if (requested) return requested;
    window.history.replaceState(null, "", `#${defaultView}`);
    return defaultView;
  };

  const centerActiveSceneLink = (link) => {
    const scroller = link?.closest(".materials-sidebar");
    if (!link || !scroller || scroller.scrollHeight <= scroller.clientHeight) return;
    const top = link.offsetTop - (scroller.clientHeight - link.clientHeight) / 2;
    scroller.scrollTo({ top, behavior: reduceMotion.matches ? "auto" : "smooth" });
  };

  const updateMobileNavigation = (scene, id) => {
    if (mobileSceneSelect) mobileSceneSelect.value = scene;
    const hasPair = sceneOrder.includes(scene);
    if (mobileViewSwitch) mobileViewSwitch.hidden = !hasPair;
    if (!hasPair) {
      mobilePlanLink?.removeAttribute("aria-current");
      mobileReportLink?.removeAttribute("aria-current");
      return;
    }
    mobilePlanLink.href = `#${scene}-plan`;
    mobileReportLink.href = `#${scene}-report`;
    const planActive = id.endsWith("-plan");
    mobilePlanLink.toggleAttribute("aria-current", planActive);
    if (planActive) mobilePlanLink.setAttribute("aria-current", "page");
    mobileReportLink.toggleAttribute("aria-current", !planActive);
    if (!planActive) mobileReportLink.setAttribute("aria-current", "page");
  };

  const updateReadProgress = () => {
    progressFrame = 0;
    const scrollable = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.max(0, Math.min(1, window.scrollY / scrollable));
    readProgressBars.forEach((bar) => { bar.style.transform = `scaleX(${progress})`; });
    if (activeView?.id.endsWith("-report")) {
      const pages = [...activeView.querySelectorAll(".report-document > .report-page")];
      const threshold = Math.min(window.innerHeight * .28, 240);
      let current = 0;
      pages.forEach((page, index) => { if (page.getBoundingClientRect().top <= threshold) current = index; });
      activeView.querySelectorAll("[data-report-page]").forEach((control) => {
        const selected = Number(control.dataset.reportPage) === current + 1;
        control.toggleAttribute("aria-current", selected);
        if (selected) control.setAttribute("aria-current", "step");
      });
    }
  };

  const requestProgressUpdate = () => {
    if (progressFrame) return;
    progressFrame = window.requestAnimationFrame(updateReadProgress);
  };

  const setActiveView = (focus = false) => {
    const id = normalizeHash();
    activeView = views.find((view) => view.id === id) || views[0];
    const activeScene = activeView.dataset.scene || "hub";
    views.forEach((view) => {
      const active = view === activeView;
      view.classList.toggle("is-active", active);
      view.setAttribute("aria-hidden", String(!active));
    });
    let activeSceneLink = null;
    sceneLinks.forEach((link) => {
      const active = link.dataset.sceneLink === activeScene;
      link.classList.toggle("is-active", active);
      if (active) { link.setAttribute("aria-current", "location"); activeSceneLink = link; }
      else link.removeAttribute("aria-current");
    });
    centerActiveSceneLink(activeSceneLink);
    updateMobileNavigation(activeScene, id);
    const title = activeView.dataset.title || "产品资料中心";
    document.title = `元心电｜${title}`;
    if (headerTitleDetail) headerTitleDetail.textContent = title;
    if (materialStatus && focus) materialStatus.textContent = title;
    window.scrollTo({ top: 0, behavior: "auto" });
    if (focus) activeView.focus({ preventScroll: true });
    window.requestAnimationFrame(updateReadProgress);
  };

  document.addEventListener("click", (event) => {
    const pageControl = event.target.closest("[data-report-page]");
    if (!pageControl || !activeView?.id.endsWith("-report")) return;
    const pageNumber = Number(pageControl.dataset.reportPage);
    const page = activeView.querySelectorAll(".report-document > .report-page")[pageNumber - 1];
    if (!page) return;
    event.preventDefault();
    page.scrollIntoView({ block: "start", behavior: reduceMotion.matches ? "auto" : "smooth" });
    page.setAttribute("tabindex", "-1");
    page.focus({ preventScroll: true });
  });

  window.addEventListener("hashchange", () => setActiveView(true));
  window.addEventListener("scroll", requestProgressUpdate, { passive: true });
  window.addEventListener("resize", requestProgressUpdate, { passive: true });
  printButton?.addEventListener("click", () => window.print());
  mobilePrint?.addEventListener("click", () => window.print());
  mobileSceneSelect?.addEventListener("change", () => {
    const scene = mobileSceneSelect.value;
    window.location.hash = scene === "hub" ? "hub" : scene === "medical" ? "medical-hub" : `${scene}-plan`;
  });
  skipLink?.addEventListener("click", (event) => {
    event.preventDefault();
    activeView?.scrollIntoView({ block: "start", behavior: reduceMotion.matches ? "auto" : "smooth" });
    activeView?.focus({ preventScroll: true });
  });

  setActiveView(false);
  window.addEventListener("load", () => {
    window.requestAnimationFrame(() => { window.scrollTo({ top: 0, left: 0, behavior: "auto" }); updateReadProgress(); });
  }, { once: true });
  materialsMain?.addEventListener("focus", () => activeView?.focus({ preventScroll: true }));
})();
