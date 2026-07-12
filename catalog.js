(() => {
  const sections = [...document.querySelectorAll(".sheet[id]")];
  const primarySections = sections.filter((section) => section.id !== "sources");
  const navLinks = [...document.querySelectorAll(".nav-link[data-nav-group]")];
  const tabs = [...document.querySelectorAll(".chapter-tab")];
  const subnav = document.querySelector(".subnav");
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
  const catalogMain = document.querySelector("#catalogMain");
  const skipLink = document.querySelector(".skip-link");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let currentSectionIndex = 0;
  let programmaticTarget = null;
  let lastDialogOpener = null;
  let suppressDialogFocusRestore = false;

  window.MetaVisuals?.decorateCatalog(sections);

  const getSectionTitle = (section) => {
    if (!section) return "产品册";
    const sceneTitle = section.querySelector(".scene-entry strong")?.textContent.trim();
    if (sceneTitle) return sceneTitle;
    const navTitle = navLinks.find((link) => link.hash === `#${section.id}`)?.textContent.trim();
    if (navTitle) return navTitle.replace(/^\d+\s*/, "");
    return section.querySelector("h1, h2")?.textContent.replace(/\s+/g, " ").trim() || section.id;
  };

  const getSectionFolio = (section) => section?.querySelector(".folio")?.textContent.trim().split("/")[0].trim() || "";

  const getSectionFromHash = (hash = window.location.hash) => {
    if (!hash || hash === "#") return null;
    try {
      const id = decodeURIComponent(hash.slice(1));
      const candidate = document.getElementById(id);
      return candidate?.classList.contains("sheet") ? candidate : null;
    } catch {
      return null;
    }
  };

  sections.forEach((section) => {
    section.tabIndex = -1;
    const heading = section.querySelector("h1, h2");
    if (heading) {
      if (!heading.id) heading.id = `${section.id}-title`;
      section.setAttribute("aria-labelledby", heading.id);
    }
  });

  const catalogGroups = [
    { id: "overview", code: "01", name: "产品总览", description: "产品架构与八场景入口", sections: sections.filter((section) => section.dataset.group === "overview") },
    { id: "scenes", code: "02", name: "应用场景", description: "八类产品化使用路径", sections: sections.filter((section) => section.dataset.group === "scenes") },
    { id: "algorithms", code: "03", name: "算法能力", description: "长时程诊断与融合分析", sections: sections.filter((section) => section.dataset.group === "algorithms") },
    { id: "delivery", code: "04", name: "产品交付", description: "组合、流程、部署与合规", sections: sections.filter((section) => section.dataset.group === "delivery" && section.id !== "sources") },
    { id: "appendix", code: "A1", name: "参考附录", description: "调研来源与方案依据", sections: sections.filter((section) => section.id === "sources") }
  ];

  const catalogDialog = document.createElement("dialog");
  catalogDialog.className = "catalog-index-dialog";
  catalogDialog.id = "catalogIndexDialog";
  catalogDialog.setAttribute("aria-labelledby", "catalogIndexTitle");
  catalogDialog.innerHTML = `
    <div class="dialog-head">
      <div><span>FULL CATALOG</span><h2 id="catalogIndexTitle">全册目录</h2></div>
      <button class="dialog-close" type="button" data-close-catalog aria-label="关闭全册目录">×</button>
    </div>
    <p class="dialog-intro">从任意章节直接进入目标页面；八大场景的主入口与专项报告分别列出。</p>
    <div class="catalog-index-body">
      ${catalogGroups.map((group) => `
        <section class="catalog-index-group" data-index-group="${group.id}">
          <header><b>${group.code}</b><h3>${group.name}</h3><p>${group.description}</p></header>
          <nav class="catalog-index-links" aria-label="${group.name}">
            ${group.sections.map((section) => {
              const detail = section.id.endsWith("-report") ? "专项第 2 页" : section.id === "sources" ? "附录" : "";
              return `<a href="#${section.id}" data-catalog-link="${section.id}"><b>${getSectionFolio(section) || "·"}</b><span>${getSectionTitle(section)}${detail ? `<small>${detail}</small>` : ""}</span></a>`;
            }).join("")}
          </nav>
        </section>
      `).join("")}
    </div>
    <div class="catalog-index-shortcuts"><span>页码、章节和场景入口均保留可复制深链接。</span><span><kbd>Esc</kbd> 关闭目录</span></div>
  `;
  document.body.append(catalogDialog);

  const catalogDialogLinks = [...catalogDialog.querySelectorAll("[data-catalog-link]")];
  const catalogDialogClose = catalogDialog.querySelector("[data-close-catalog]");

  const setDialogExpanded = (opener, expanded) => {
    opener?.setAttribute("aria-expanded", String(expanded));
  };

  const openDialog = (dialog, opener, activeSelector) => {
    if (!dialog || dialog.open) return;
    lastDialogOpener = opener;
    suppressDialogFocusRestore = false;
    setDialogExpanded(opener, true);
    dialog.showModal();
    const active = dialog.querySelector(activeSelector);
    (active || dialog.querySelector(".dialog-close"))?.focus();
  };

  const closeDialog = (dialog, restoreFocus = true) => {
    if (!dialog?.open) return;
    suppressDialogFocusRestore = !restoreFocus;
    dialog.close();
  };

  [sceneDialog, catalogDialog].forEach((dialog) => {
    dialog?.addEventListener("click", (event) => {
      if (event.target === dialog) closeDialog(dialog);
    });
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
    const method = mode === "push" ? "pushState" : "replaceState";
    window.history[method](null, "", nextHash);
  };

  const setActive = (section, options = {}) => {
    if (!section) return;
    const { dataset } = section;
    const group = dataset.group;
    const navTarget = dataset.navParent || section.id;
    currentSectionIndex = Math.max(0, sections.indexOf(section));

    sections.forEach((candidate) => candidate.classList.toggle("is-active-section", candidate === section));

    navLinks.forEach((link) => {
      const sameGroup = link.dataset.navGroup === group;
      const active = link.hash === `#${navTarget}`;
      link.hidden = !sameGroup;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });

    tabs.forEach((tab) => {
      const active = tab.dataset.group === group;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-pressed", String(active));
    });

    sceneDialogLinks.forEach((link) => {
      const active = Boolean(dataset.scene) && link.dataset.sceneLink === dataset.scene;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });

    catalogDialogLinks.forEach((link) => {
      const active = link.dataset.catalogLink === section.id;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });

    const folio = getSectionFolio(section) || String(currentSectionIndex + 1).padStart(2, "0");
    const title = getSectionTitle(section);
    const appendix = section.id === "sources";
    if (currentPage) currentPage.textContent = folio;
    if (pageDivider) pageDivider.textContent = appendix ? "·" : "/";
    if (pageTotal) pageTotal.textContent = appendix ? "附录" : String(primarySections.length);
    if (currentPageTitle) currentPageTitle.textContent = title;
    if (pageIndexButton) pageIndexButton.setAttribute("aria-label", `打开全册目录，当前${appendix ? "附录" : `第 ${folio} 页`}：${title}`);

    if (prevButton) {
      prevButton.disabled = currentSectionIndex === 0;
      const previous = sections[currentSectionIndex - 1];
      prevButton.setAttribute("aria-label", previous ? `上一页：${getSectionTitle(previous)}` : "已经是第一页");
    }
    if (nextButton) {
      nextButton.disabled = currentSectionIndex === sections.length - 1;
      const next = sections[currentSectionIndex + 1];
      nextButton.setAttribute("aria-label", next ? `下一页：${getSectionTitle(next)}` : "已经是最后一页");
    }

    const primaryIndex = primarySections.indexOf(section);
    const progress = appendix ? 1 : Math.max(0, (primaryIndex + 1) / primarySections.length);
    if (readingProgress) readingProgress.style.transform = `scaleX(${progress})`;

    const activeLink = navLinks.find((link) => !link.hidden && link.classList.contains("is-active"));
    if (activeLink && subnav) {
      const left = activeLink.offsetLeft - subnav.clientWidth / 2 + activeLink.clientWidth / 2;
      subnav.scrollTo({ left, behavior: reduceMotion.matches ? "auto" : "smooth" });
    }

    document.title = `元心电｜${title}`;
    if (options.syncHash) syncHash(section, "replace");
    if (options.announce && pageStatus) pageStatus.textContent = `${appendix ? "附录" : `第 ${folio} 页`}，${title}`;
  };

  const navigateToSection = (section, options = {}) => {
    if (!section) return;
    const historyMode = options.historyMode || "push";
    programmaticTarget = section;
    syncHash(section, historyMode);
    setActive(section, { announce: options.focus !== false });
    section.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: "start" });
    if (options.focus !== false) section.focus({ preventScroll: true });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      if (programmaticTarget && visible.target !== programmaticTarget) return;
      if (visible.target === programmaticTarget) programmaticTarget = null;
      setActive(visible.target, { syncHash: true });
    },
    { rootMargin: "-22% 0px -58% 0px", threshold: [0, .15, .35, .6] }
  );

  sections.forEach((section) => observer.observe(section));
  ["wheel", "touchstart"].forEach((eventName) => window.addEventListener(eventName, () => { programmaticTarget = null; }, { passive: true }));

  tabs.forEach((tab) => {
    tab.setAttribute("aria-pressed", String(tab.classList.contains("is-active")));
    tab.addEventListener("click", () => {
      const target = sections.find((section) => section.dataset.group === tab.dataset.group);
      navigateToSection(target);
    });
  });

  skipLink?.addEventListener("click", (event) => {
    event.preventDefault();
    catalogMain?.focus({ preventScroll: true });
    sections[0]?.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: "start" });
  });

  document.querySelectorAll('a[href^="#"]:not(.skip-link)').forEach((link) => {
    link.addEventListener("click", (event) => {
      const target = getSectionFromHash(link.getAttribute("href"));
      if (!target) return;
      event.preventDefault();
      if (sceneDialog?.open) closeDialog(sceneDialog, false);
      if (catalogDialog.open) closeDialog(catalogDialog, false);
      navigateToSection(target);
    });
  });

  prevButton?.addEventListener("click", () => navigateToSection(sections[currentSectionIndex - 1]));
  nextButton?.addEventListener("click", () => navigateToSection(sections[currentSectionIndex + 1]));

  window.addEventListener("popstate", () => {
    const target = getSectionFromHash() || sections[0];
    navigateToSection(target, { historyMode: "replace", focus: true });
  });

  const setupSignalCursor = (stack) => {
    stack.classList.add("is-interactive");
    stack.tabIndex = 0;
    stack.setAttribute("role", "slider");
    stack.setAttribute("aria-valuemin", "0");
    stack.setAttribute("aria-valuemax", "100");
    stack.setAttribute("aria-label", stack.closest("#scene-sleep-report") ? "夜间多信号同步游标" : "多模态信号同步游标");
    const cursor = document.createElement("div");
    cursor.className = "signal-cursor";
    cursor.innerHTML = "<span></span>";
    stack.append(cursor);
    const firstTrack = stack.querySelector(".signal-track");
    let value = 50;

    const valueText = () => {
      if (stack.closest("#scene-sleep-report")) {
        const totalMinutes = Math.round(480 * value / 100);
        const hours = Math.floor(totalMinutes / 60);
        const minutes = totalMinutes % 60;
        return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
      }
      return `同步位置 ${Math.round(value)}%`;
    };

    const render = () => {
      value = Math.max(2, Math.min(98, value));
      const stackBounds = stack.getBoundingClientRect();
      const trackBounds = firstTrack?.getBoundingClientRect();
      const cursorPosition = trackBounds
        ? trackBounds.left - stackBounds.left + trackBounds.width * value / 100
        : stackBounds.width * value / 100;
      stack.style.setProperty("--cursor-position", `${cursorPosition}px`);
      cursor.querySelector("span").textContent = valueText();
      stack.setAttribute("aria-valuenow", String(Math.round(value)));
      stack.setAttribute("aria-valuetext", valueText());
    };

    const updateFromPointer = (event) => {
      const bounds = firstTrack?.getBoundingClientRect() || stack.getBoundingClientRect();
      value = (event.clientX - bounds.left) / bounds.width * 100;
      render();
    };

    stack.addEventListener("pointerdown", (event) => {
      stack.setPointerCapture?.(event.pointerId);
      updateFromPointer(event);
      stack.focus({ preventScroll: true });
    });
    stack.addEventListener("pointermove", (event) => {
      if (event.pointerType === "mouse" || stack.hasPointerCapture?.(event.pointerId)) updateFromPointer(event);
    });
    stack.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      value += event.key === "ArrowRight" ? 2 : -2;
      render();
    });
    window.addEventListener("resize", render, { passive: true });
    render();
  };

  document.querySelectorAll(".signal-stack").forEach(setupSignalCursor);

  const rhythmSection = document.querySelector("#rhythm");
  const rhythmEvents = [...(rhythmSection?.querySelectorAll(".event") || [])];
  const rhythmPath = rhythmSection?.querySelector(".ecg-strip path");
  const rhythmPatterns = [
    "M0 48h90l9-4 9 4h52l10-16 12 39 15-64 14 59 11-18h260l10-16 12 39 15-64 14 59 11-18h188",
    "M0 48h105l10-4 10 4h58l11-16 13 39 16-64 15 59 12-18h205l10-4 10 4h58l11-16 13 39 16-64 15 59 12-18h133",
    "M0 48h28l6-3 6 3h15l7-14 9 35 11-57 11 52 8-16h32l6-3 6 3h15l7-14 9 35 11-57 11 52 8-16h32l6-3 6 3h15l7-14 9 35 11-57 11 52 8-16h32l6-3 6 3h15l7-14 9 35 11-57 11 52 8-16h32l6-3 6 3h15l7-14 9 35 11-57 11 52 8-16h65",
    "M0 48h74l8-4 8 4h28l9-15 11 36 14-58 13 53 10-16h70l8-4 8 4h23l9-22 13 44 16-64 15 59 11-17h78l8-4 8 4h28l9-15 11 36 14-58 13 53 10-16h122"
  ];

  const selectRhythmEvent = (index) => {
    rhythmEvents.forEach((event, eventIndex) => {
      const selected = eventIndex === index;
      event.classList.toggle("is-selected", selected);
      event.setAttribute("aria-pressed", String(selected));
    });
    if (rhythmPath) rhythmPath.setAttribute("d", rhythmPatterns[index] || rhythmPatterns[0]);
    const label = rhythmEvents[index]?.querySelector("b")?.textContent.trim();
    rhythmSection?.querySelector(".ecg-strip")?.setAttribute("aria-label", label ? `当前显示：${label}` : "节律事件心电片段");
  };

  rhythmEvents.forEach((event, index) => {
    event.tabIndex = 0;
    event.setAttribute("role", "button");
    event.addEventListener("click", () => selectRhythmEvent(index));
    event.addEventListener("keydown", (keyboardEvent) => {
      if (keyboardEvent.key !== "Enter" && keyboardEvent.key !== " ") return;
      keyboardEvent.preventDefault();
      selectRhythmEvent(index);
    });
  });
  if (rhythmEvents.length) selectRhythmEvent(0);

  const initialSection = getSectionFromHash() || sections[0];
  if (!getSectionFromHash()) window.history.replaceState(null, "", `#${initialSection.id}`);
  setActive(initialSection);
  window.addEventListener("load", () => {
    initialSection.scrollIntoView({ behavior: "auto", block: "start" });
  }, { once: true });
})();
