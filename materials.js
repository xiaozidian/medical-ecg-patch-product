(() => {
  const views = [...document.querySelectorAll(".material-view[id]")];
  const sceneLinks = [...document.querySelectorAll("[data-scene-link]")];
  const printButton = document.querySelector("#printMaterial");
  const materialsHeader = document.querySelector(".materials-header");
  const materialsMain = document.querySelector("#materialsMain");
  const skipLink = document.querySelector(".skip-link");
  const materialStatus = document.querySelector("#materialStatus");
  const headerTitleDetail = document.querySelector(".header-title span");
  const defaultView = "hub";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const sceneOrder = window.MetaVisuals?.scenes || ["outpatient", "screening", "followup", "sleep", "mental", "altitude", "rehab", "dialysis"];
  const sceneMeta = window.MetaVisuals?.sceneMeta || {};
  const reportProfiles = window.MetaReportProfiles || {};
  let activeView = null;
  let progressFrame = 0;

  const renderMetricGroups = (groups) => groups.map((group) => `
    <article class="ecg-metric-group">
      <header><span>${group.tag}</span><h4>${group.title}</h4></header>
      <dl class="ecg-metric-list">
        ${group.metrics.map(([label, value, note]) => `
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
      if (preset.irregular) {
        path += ` l5 -2 5 3 5 -4 5 4 5 -3 5 2`;
      } else if (!abnormal) {
        path += ` Q${center - 31} 80 ${center - 22} 88 L${center - 12} 88`;
      }

      if (abnormal) {
        path += ` L${center - 8} 100 L${center + 2} 34 L${center + 16} 126 L${center + 28} 70 L${center + 36} 88`;
      } else {
        path += ` L${center - 7} 96 L${center} 32 L${center + 7} 116 L${center + 16} 88 L${center + 31} 88`;
        if (preset.longT) path += ` Q${center + 57} 62 ${center + 83} 88`;
        else path += ` Q${center + 43} 72 ${center + 56} 88`;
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
              <pattern id="${gridId}-small" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M10 0H0V10" fill="none" stroke="#dcebea" stroke-width=".7"/>
              </pattern>
              <pattern id="${gridId}" width="50" height="50" patternUnits="userSpaceOnUse">
                <rect width="50" height="50" fill="url(#${gridId}-small)"/>
                <path d="M50 0H0V50" fill="none" stroke="#b9d4d2" stroke-width="1"/>
              </pattern>
            </defs>
            <rect width="960" height="160" fill="#f8fcfb"/>
            <rect width="960" height="160" fill="url(#${gridId})"/>
            <path d="${buildEcgPath(evidence.pattern)}" fill="none" stroke="#075e64" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
            <path d="M505 18V144" stroke="var(--visual-accent, #e66852)" stroke-width="2" stroke-dasharray="6 6"/>
            <rect x="482" y="8" width="47" height="22" rx="3" fill="var(--visual-accent, #e66852)"/>
            <text x="505.5" y="23.5" fill="#fff" font-size="11" font-weight="800" text-anchor="middle">EVENT</text>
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
      <header class="report-head">
        <div><h2>动态心电核心指标</h2><p>${profile.title}</p></div>
        <div class="report-code"><b>PAGE 02</b><span>${reportCode}</span></div>
      </header>
      <div class="ecg-analysis-heading">
        <div><span>HOLTER METRICS</span><h3>从记录质量到可回放证据</h3></div>
        <p>按动态心电报告常用结构呈现心率与 RR、房室性事件、HRV 时域 / 频域及 QTc/ST；场景最相关指标优先展示。</p>
      </div>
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
      <header class="report-head">
        <div><h2>${profile.title}</h2><p>${profile.subtitle}</p></div>
        <div class="report-code"><b>PAGE 03</b><span>${reportCode}</span></div>
      </header>

      <section class="scenario-algorithm" aria-label="${profile.analysis.title}">
        <div class="scenario-algorithm-copy">
          <span>SCENE ALGORITHM</span>
          <h3>${profile.analysis.title}</h3>
          <p>${profile.analysis.summary}</p>
          <ol class="algorithm-pipeline">
            ${profile.analysis.pipeline.map((step, index) => `<li><b>${String(index + 1).padStart(2, "0")}</b><span>${step}</span></li>`).join("")}
          </ol>
        </div>
        <div class="scenario-algorithm-result">
          <h4>场景化算法解读</h4>
          <ul>${profile.analysis.points.map((point) => `<li>${point}</li>`).join("")}</ul>
          <dl class="analysis-highlights">
            ${profile.analysis.highlights.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join("")}
          </dl>
        </div>
      </section>

      <section class="ecg-window-section">
        <div class="ecg-window-heading"><span>TIME WINDOW</span><h3>${profile.windows.title}</h3></div>
        <div class="ecg-window-table-wrap" tabindex="0" role="region" aria-label="${profile.windows.title}，可横向滑动查看完整表格">
          <table class="ecg-window-table">
            <caption class="sr-only">${profile.windows.title}</caption>
            <thead><tr>${profile.windows.columns.map((column) => `<th scope="col">${column}</th>`).join("")}</tr></thead>
            <tbody>${profile.windows.rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`).join("")}</tbody>
          </table>
        </div>
      </section>
      ${renderEvidenceStrip(scene, profile.evidence)}
      <p class="report-scope">场景算法将动态心电核心指标、任务节点和代表性原始波形组织为可审核、可比较、可下钻的产品报告。</p>
    `;
    section.style.setProperty("--visual-accent", sceneMeta[scene]?.accent || "var(--teal)");
    return section;
  };

  const enrichSampleReports = () => {
    views.filter((view) => view.id.endsWith("-report")).forEach((view) => {
      const scene = view.dataset.scene;
      const profile = reportProfiles[scene];
      const reportDocument = view.querySelector(".report-document");
      const pages = reportDocument ? [...reportDocument.querySelectorAll(":scope > .report-page")] : [];
      if (!profile || !reportDocument || pages.length < 2 || reportDocument.querySelector("[data-generated='ecg-metrics']")) return;

      const reportCode = pages[0].querySelector(".report-code b")?.textContent?.trim() || `DEMO-${scene.toUpperCase()}`;
      const metricsPage = renderMetricsPage(scene, profile, reportCode);
      const analysisPage = renderAnalysisPage(scene, profile, reportCode);
      pages[0].insertAdjacentElement("afterend", analysisPage);
      pages[0].insertAdjacentElement("afterend", metricsPage);

      [...reportDocument.querySelectorAll(":scope > .report-page")].slice(1).forEach((page, index) => {
        const pageCode = page.querySelector(".report-code b");
        if (pageCode) pageCode.textContent = `PAGE ${String(index + 2).padStart(2, "0")}`;
      });
    });
  };

  enrichSampleReports();

  const reportCopyCorrections = [
    ["#sleep-report .report-meta div:nth-child(2) dt", "整夜记录窗口"],
    ["#altitude-report .event-table tbody tr:nth-child(1) td:nth-child(2)", "平均 97%"],
    ["#altitude-report .event-table tbody tr:nth-child(1) td:nth-child(3)", "66 bpm / 基线 100%"],
    ["#altitude-report .event-table tbody tr:nth-child(3) td:nth-child(2)", "平均 92%"],
    ["#rehab-report .finding-panel li:nth-child(4)", "记录 1 次需医生复核的室早成对事件。"],
    ["#rehab-report .event-table tbody tr:nth-child(2) td:nth-child(4)", "记录室早成对事件，已复核"]
  ];
  reportCopyCorrections.forEach(([selector, copy]) => {
    const element = document.querySelector(selector);
    if (element) element.textContent = copy;
  });

  document.querySelectorAll(".report-document").forEach((reportDocument) => {
    const view = reportDocument.closest(".material-view");
    const scene = view?.dataset.scene;
    const profile = reportProfiles[scene];
    const reportCode = reportDocument.querySelector(":scope > .report-page .report-code b")?.textContent || "DEMO";
    const scope = reportDocument.querySelector(":scope > .report-page:last-child .report-scope");
    if (!scope || scope.previousElementSibling?.classList.contains("report-trace")) return;
    scope.insertAdjacentHTML("beforebegin", `
      <dl class="report-trace" aria-label="报告交付追溯信息">
        <div><dt>报告编号</dt><dd>${reportCode}</dd></div>
        <div><dt>设备 / 导联</dt><dd>${profile?.trace?.config || "按场景任务配置"}</dd></div>
        <div><dt>模块状态</dt><dd>${profile?.trace?.modules || "按项目配置启用"}</dd></div>
        <div><dt>分析版本</dt><dd>META ECG DEMO 2.1</dd></div>
        <div><dt>审核 / 签发</dt><dd>专业人员已审核 · 2026-07-12（演示）</dd></div>
        <div><dt>原始证据</dt><dd>重点事件支持波形回放 · 25 mm/s · 10 mm/mV</dd></div>
      </dl>
    `);
  });

  window.MetaVisuals?.decorateMaterials(views);

  views.forEach((view) => {
    const heading = view.querySelector(".hub-hero h2, .material-hero h2, .report-page h2");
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
    <label class="mobile-material-select">
      <span class="sr-only">选择产品场景</span>
      <select id="mobileSceneSelect" aria-label="选择产品场景">
        <option value="hub">资料总览</option>
        ${sceneOrder.map((scene) => `<option value="${scene}">${sceneMeta[scene]?.number || ""} ${sceneMeta[scene]?.name || scene}</option>`).join("")}
      </select>
    </label>
    <span class="mobile-view-switch" id="mobileViewSwitch">
      <a id="mobilePlanLink" href="#hub">方案</a>
      <a id="mobileReportLink" href="#hub">报告</a>
    </span>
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
    const hub = scene === "hub";
    if (mobileSceneSelect) mobileSceneSelect.value = scene;
    if (mobileViewSwitch) mobileViewSwitch.hidden = hub;
    if (!hub) {
      mobilePlanLink.href = `#${scene}-plan`;
      mobileReportLink.href = `#${scene}-report`;
      const planActive = id.endsWith("-plan");
      if (planActive) mobilePlanLink.setAttribute("aria-current", "page");
      else mobilePlanLink.removeAttribute("aria-current");
      if (!planActive) mobileReportLink.setAttribute("aria-current", "page");
      else mobileReportLink.removeAttribute("aria-current");
    } else {
      mobilePlanLink.removeAttribute("aria-current");
      mobileReportLink.removeAttribute("aria-current");
    }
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
      if (active) {
        link.setAttribute("aria-current", "location");
        activeSceneLink = link;
      } else {
        link.removeAttribute("aria-current");
      }
    });
    centerActiveSceneLink(activeSceneLink);
    updateMobileNavigation(activeScene, id);

    const title = activeView.dataset.title || "场景方案与样例报告";
    document.title = `元心电｜${title}`;
    if (headerTitleDetail) headerTitleDetail.textContent = title;
    if (materialStatus && focus) materialStatus.textContent = title;

    window.scrollTo({ top: 0, behavior: "auto" });
    if (focus) activeView.focus({ preventScroll: true });
    window.requestAnimationFrame(updateReadProgress);
  };

  window.addEventListener("hashchange", () => setActiveView(true));
  window.addEventListener("scroll", requestProgressUpdate, { passive: true });
  window.addEventListener("resize", requestProgressUpdate, { passive: true });
  printButton?.addEventListener("click", () => window.print());
  mobilePrint?.addEventListener("click", () => window.print());
  mobileSceneSelect?.addEventListener("change", () => {
    const scene = mobileSceneSelect.value;
    window.location.hash = scene === "hub" ? "hub" : `${scene}-plan`;
  });
  skipLink?.addEventListener("click", (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: reduceMotion.matches ? "auto" : "smooth" });
    activeView?.focus({ preventScroll: true });
  });

  setActiveView(false);
  window.addEventListener("load", () => {
    window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      updateReadProgress();
    });
  }, { once: true });

  materialsMain?.addEventListener("focus", () => {
    if (!activeView) return;
    activeView.focus({ preventScroll: true });
  });
})();
