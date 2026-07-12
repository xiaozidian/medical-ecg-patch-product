(() => {
  "use strict";

  const sceneOrder = ["sleep", "stress", "sport", "shift", "altitude", "heat", "lifestyle", "research"];
  const localSceneMeta = {
    sleep: { number: "01", name: "睡眠与昼夜节律", accent: "#58c8d0" },
    stress: { number: "02", name: "压力与自主神经", accent: "#d69a2b" },
    sport: { number: "03", name: "运动训练与恢复", accent: "#e66852" },
    shift: { number: "04", name: "工作与轮班适应", accent: "#3f75bd" },
    altitude: { number: "05", name: "高原与低氧适应", accent: "#82b6b0" },
    heat: { number: "06", name: "高温与热负荷", accent: "#d06d3c" },
    lifestyle: { number: "07", name: "生活方式与康养", accent: "#8aa849" },
    research: { number: "08", name: "科研与真实世界", accent: "#6e72b6" }
  };
  const sceneMeta = { ...localSceneMeta, ...(window.MetaVisuals?.sceneMeta || {}) };
  const reportProfiles = window.MetaReportProfiles || {};
  const medicalConsultProfiles = {
    "门诊症状与事件捕获": { code: "M01", config: "连续 ECG 贴片 + 症状事件标记 + 云端波形复核", pilot: "20–30 人 / 2–4 周", output: "症状—节律关联、全天负荷、代表性 ECG 与专业审核摘要" },
    "区域人群心律筛查": { code: "M02", config: "批量 ECG 贴片 + 项目工作台 + 优先队列 + 专家复核", pilot: "1–2 个基层点 / 100–300 人", output: "项目完成率、高价值事件清单、分层转诊与随访闭环" },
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
        <div><span id="medicalConsultCode">MEDICAL SOLUTION</span><h2 id="medicalConsultTitle">医疗方案咨询</h2></div>
        <form method="dialog"><button class="medical-consult-close" value="close" aria-label="关闭医疗方案咨询">×</button></form>
      </header>
      <p class="medical-consult-summary" id="medicalConsultSummary"></p>
      <div class="medical-consult-grid">
        <dl>
          <div><dt>适用科室 / 周期</dt><dd id="medicalConsultAudience"></dd></div>
          <div><dt>建议产品配置</dt><dd id="medicalConsultConfig"></dd></div>
          <div><dt>建议首期试点</dt><dd id="medicalConsultPilot"></dd></div>
          <div><dt>核心交付</dt><dd id="medicalConsultOutput"></dd></div>
        </dl>
        <section aria-labelledby="medicalConsultStepsTitle">
          <span>STARTER PATH</span><h3 id="medicalConsultStepsTitle">三步形成可执行方案</h3>
          <ol><li><b>01</b>确认目标人群、观察问题与纳排标准</li><li><b>02</b>锁定设备、佩戴周期、事件与审核配置</li><li><b>03</b>以样例报告和试点 KPI 对齐验收口径</li></ol>
        </section>
      </div>
      <footer class="medical-consult-actions">
        <button type="button" data-medical-consult-close>继续浏览资料</button>
        <a href="index.html#contact">前往申请演示（主产品册） →</a>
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
      const title = card?.querySelector(":scope > b")?.textContent?.trim() || "医疗方案咨询";
      const profile = medicalConsultProfiles[title] || { code: "MED", config: "连续 ECG + 场景扩展模块 + 专业复核", pilot: "按目标人群与任务周期确定", output: "场景报告、原始波形与审核记录" };
      consultTitle.textContent = title;
      consultCode.textContent = `${profile.code} · MEDICAL SOLUTION`;
      consultSummary.textContent = card?.querySelector(":scope > p")?.textContent?.trim() || "围绕明确医疗任务配置连续心电方案。";
      consultAudience.textContent = card?.querySelector(":scope > span")?.textContent?.trim() || "按项目确定";
      consultConfig.textContent = profile.config;
      consultPilot.textContent = profile.pilot;
      consultOutput.textContent = profile.output;
      if (typeof medicalConsultDialog.showModal === "function") medicalConsultDialog.showModal();
      else medicalConsultDialog.setAttribute("open", "");
      if (materialStatus) materialStatus.textContent = `已打开${title}咨询方案`;
    });
  });

  medicalConsultDialog.querySelector("[data-medical-consult-close]")?.addEventListener("click", () => medicalConsultDialog.close());
  medicalConsultDialog.addEventListener("click", (event) => {
    if (event.target === medicalConsultDialog) medicalConsultDialog.close();
  });

  const fallbackProfile = (scene) => {
    const meta = sceneMeta[scene] || localSceneMeta[scene];
    return {
      title: `${meta.name}场景分析`,
      subtitle: "动态心电核心指标与任务时间窗联合分析",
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
            ["LF / HF", "1.54", "频域趋势"],
            ["QTc / ST", "418 ms / 稳定", "重点窗口复核"]
          ]
        }
      ],
      analysis: {
        title: `${meta.name}任务窗口算法`,
        summary: "在动态心电质量门控和节律分析基础上，将任务事件、活动与扩展传感器对齐到统一时间轴。",
        pipeline: ["信号质量门控", "逐搏心电分析", "任务事件对齐", "个人基线比较", "报告与波形复核"],
        points: ["先校正体动和时段，再解释心率与 HRV 变化。", "场景指标与 PAC/PVC、AF/AFL、长 RR 等心电事件同时呈现。", "所有重点事件均保留原始波形和时间位置。"],
        highlights: [["有效任务窗", "92%"], ["重点事件", "2 个"]]
      },
      windows: {
        title: "代表性任务窗口",
        columns: ["阶段", "任务上下文", "心率 / HRV", "节律事件", "场景解读"],
        rows: [
          ["基线", "日常参考窗口", "HR 68 / RMSSD 41", "散发 PAC", "建立个人范围"],
          ["任务", "目标事件窗口", "HR 84 / RMSSD 29", "无持续快速节律", "负荷相对升高"],
          ["恢复", "事件后 30 min", "HR 71 / RMSSD 38", "无新增事件", "接近个人基线"]
        ]
      },
      evidence: { title: "代表性窦性节律片段", time: "任务窗口 10:24:16", lead: "单导联 ECG", rate: "72 bpm", rr: "0.84 s", qt: "QTc 418 ms", pattern: "sinus" },
      trace: { config: "连续 ECG / 单导联", modules: "按场景配置启用" }
    };
  };

  const profileFor = (scene) => {
    const fallback = fallbackProfile(scene);
    const external = reportProfiles[scene] || {};
    return {
      ...fallback,
      ...external,
      analysis: { ...fallback.analysis, ...(external.analysis || {}) },
      windows: { ...fallback.windows, ...(external.windows || {}) },
      evidence: { ...fallback.evidence, ...(external.evidence || {}) },
      trace: { ...fallback.trace, ...(external.trace || {}) }
    };
  };

  const renderMetricGroups = (groups = []) => groups.map((group) => `
    <article class="ecg-metric-group">
      <header><span>${group.tag}</span><h4>${group.title}</h4></header>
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

  const renderEvidenceStrip = (scene, evidence) => {
    const gridId = `ecg-grid-${scene}`;
    return `
      <figure class="ecg-evidence">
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
            <path d="M505 18V144" stroke="var(--visual-accent, #e66852)" stroke-width="2" stroke-dasharray="6 6"/>
            <rect x="482" y="8" width="47" height="22" rx="3" fill="var(--visual-accent, #e66852)"/><text x="505.5" y="23.5" fill="#fff" font-size="11" font-weight="800" text-anchor="middle">EVENT</text>
          </svg>
        </div>
        <figcaption><span>25 mm/s</span><span>10 mm/mV</span><span>质量门控：通过</span><span>审核状态：已复核（演示）</span></figcaption>
      </figure>
    `;
  };

  const renderMetricsPage = (scene, profile, reportCode) => {
    const section = document.createElement("section");
    section.className = "report-page report-metrics-page";
    section.dataset.generated = "ecg-metrics";
    section.innerHTML = `
      <header class="report-head"><div><h2>动态心电核心指标</h2><p>${profile.title}</p></div><div class="report-code"><b>PAGE 02</b><span>${reportCode}</span></div></header>
      <div class="ecg-analysis-heading"><div><span>HOLTER METRICS</span><h3>从记录质量到可回放证据</h3></div><p>按动态心电报告结构呈现心率与 RR、房室性事件、HRV 时域/频域及 QTc/ST；场景相关指标优先展示。</p></div>
      <div class="ecg-metric-groups">${renderMetricGroups(profile.groups)}</div>
      <p class="report-scope">指标口径：动态心电核心指标 + 场景专项指标。全部数值为产品资料演示数据。</p>
    `;
    section.style.setProperty("--visual-accent", sceneMeta[scene]?.accent || "var(--teal)");
    return section;
  };

  const renderAnalysisPage = (scene, profile, reportCode) => {
    const section = document.createElement("section");
    section.className = "report-page report-specialty-page";
    section.dataset.generated = "scene-analysis";
    section.innerHTML = `
      <header class="report-head"><div><h2>${profile.title}</h2><p>${profile.subtitle}</p></div><div class="report-code"><b>PAGE 03</b><span>${reportCode}</span></div></header>
      <section class="scenario-algorithm" aria-label="${profile.analysis.title}">
        <div class="scenario-algorithm-copy"><span>SCENE ALGORITHM</span><h3>${profile.analysis.title}</h3><p>${profile.analysis.summary}</p><ol class="algorithm-pipeline">${(profile.analysis.pipeline || []).map((step, index) => `<li><b>${String(index + 1).padStart(2, "0")}</b><span>${step}</span></li>`).join("")}</ol></div>
        <div class="scenario-algorithm-result"><h4>场景化算法解读</h4><ul>${(profile.analysis.points || []).map((point) => `<li>${point}</li>`).join("")}</ul><dl class="analysis-highlights">${(profile.analysis.highlights || []).map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join("")}</dl></div>
      </section>
      <section class="ecg-window-section"><div class="ecg-window-heading"><span>TIME WINDOW</span><h3>${profile.windows.title}</h3></div><div class="ecg-window-table-wrap" tabindex="0" role="region" aria-label="${profile.windows.title}，可横向滑动查看完整表格"><table class="ecg-window-table"><caption class="sr-only">${profile.windows.title}</caption><thead><tr>${(profile.windows.columns || []).map((column) => `<th scope="col">${column}</th>`).join("")}</tr></thead><tbody>${(profile.windows.rows || []).map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`).join("")}</tbody></table></div></section>
      ${renderEvidenceStrip(scene, profile.evidence)}
      <p class="report-scope">场景算法将动态心电核心指标、任务节点和代表性原始波形组织为可审核、可比较、可下钻的产品报告。</p>
    `;
    section.style.setProperty("--visual-accent", sceneMeta[scene]?.accent || "var(--teal)");
    return section;
  };

  const enrichSampleReports = () => {
    views.filter((view) => view.id.endsWith("-report")).forEach((view) => {
      const scene = view.dataset.scene;
      const reportDocument = view.querySelector(".report-document");
      const pages = reportDocument ? [...reportDocument.querySelectorAll(":scope > .report-page")] : [];
      if (!sceneOrder.includes(scene) || !reportDocument || pages.length < 2 || reportDocument.querySelector("[data-generated='ecg-metrics']")) return;
      const profile = profileFor(scene);
      const reportCode = pages[0].querySelector(".report-code b")?.textContent?.trim() || `DEMO-${scene.toUpperCase()}`;
      pages[0].insertAdjacentElement("afterend", renderAnalysisPage(scene, profile, reportCode));
      pages[0].insertAdjacentElement("afterend", renderMetricsPage(scene, profile, reportCode));
      [...reportDocument.querySelectorAll(":scope > .report-page")].slice(1).forEach((page, index) => {
        const pageCode = page.querySelector(".report-code b");
        if (pageCode) pageCode.textContent = `PAGE ${String(index + 2).padStart(2, "0")}`;
      });
      const finalScope = reportDocument.querySelector(":scope > .report-page:last-child .report-scope");
      if (finalScope) {
        finalScope.insertAdjacentHTML("beforebegin", `
          <dl class="report-trace" aria-label="报告交付追溯信息">
            <div><dt>报告编号</dt><dd>${reportCode}</dd></div>
            <div><dt>设备 / 导联</dt><dd>${profile.trace.config}</dd></div>
            <div><dt>模块状态</dt><dd>${profile.trace.modules}</dd></div>
            <div><dt>分析版本</dt><dd>META ECG DEMO 3.0</dd></div>
            <div><dt>审核 / 签发</dt><dd>专业人员已审核 · 2026-07-12（演示）</dd></div>
            <div><dt>原始证据</dt><dd>重点事件支持波形回放 · 25 mm/s · 10 mm/mV</dd></div>
          </dl>
        `);
      }
    });
  };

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
