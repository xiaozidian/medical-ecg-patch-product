import fs from "node:fs";
import vm from "node:vm";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const read = (name) => fs.readFileSync(path.join(root, name), "utf8");
const failures = [];
const checks = [];

const check = (condition, label, detail = "") => {
  checks.push({ condition: Boolean(condition), label, detail });
  if (!condition) failures.push(`${label}${detail ? `：${detail}` : ""}`);
};

const idsIn = (html) => [...html.matchAll(/\bid=["']([^"']+)["']/g)].map((match) => match[1]);
const hashLinksIn = (html) => [...html.matchAll(/\bhref=["']#([^"']+)["']/g)].map((match) => match[1]);
const crossLinksIn = (html, file) => {
  const escaped = file.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return [...html.matchAll(new RegExp(`\\bhref=["']${escaped}#([^"']+)["']`, "g"))].map((match) => match[1]);
};
const duplicates = (values) => [...new Set(values.filter((value, index) => values.indexOf(value) !== index))];

const dataContext = vm.createContext({ window: {} });
vm.runInContext(read("scenario-brochure.js"), dataContext, { filename: "scenario-brochure.js" });
vm.runInContext(read("report-profiles.js"), dataContext, { filename: "report-profiles.js" });

const brochures = dataContext.window.MetaScenarioBrochure;
const evidence = dataContext.window.MetaScenarioEvidence;
const reports = dataContext.window.MetaReportProfiles;
const sceneKeys = ["sleep", "stress", "sport", "shift", "altitude", "heat", "lifestyle", "research"];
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

const catalogSource = read("catalog.js");
const catalogCut = catalogSource.indexOf("  const catalogMain =");
check(catalogCut > 0, "可提取产品册静态结构");
const catalogContext = vm.createContext({
  window: {
    MetaScenarioBrochure: brochures,
    MetaScenarioEvidence: evidence,
    MetaReportProfiles: reports
  }
});
const catalogInstrumented = `${catalogSource.slice(0, catalogCut)}
  globalThis.__catalogHtml = renderOverview()
    + scenes.map((scene, index) => renderSceneChapter(scene, 5 + index * 6)).join("")
    + renderMedical()
    + renderAlgorithms()
    + renderDelivery()
    + renderSources();
})();`;
vm.runInContext(catalogInstrumented, catalogContext, { filename: "catalog-static-check.js" });
const catalogHtml = catalogContext.__catalogHtml;

const indexHtml = read("index.html");
const materialsHtml = read("materials.html");
const catalogIds = idsIn(catalogHtml);
const indexIds = idsIn(indexHtml);
const materialsIds = idsIn(materialsHtml);
const allCatalogIds = [...indexIds, ...catalogIds];

const mainSheets = [...catalogHtml.matchAll(/<section class="[^"]*\bsheet\b[^"]*"[^>]*\bid="([^"]+)"[^>]*>/g)]
  .map((match) => match[1])
  .filter((id) => id !== "sources");
const sceneSheets = [...catalogHtml.matchAll(/<section class="[^"]*\bsheet\b[^"]*"[^>]*\bid="([^"]+)"[^>]*\bdata-group="scenes"[^>]*>/g)]
  .map((match) => match[1]);
const planIds = materialsIds.filter((id) => sceneKeys.some((scene) => id === `${scene}-plan`));
const reportIds = materialsIds.filter((id) => sceneKeys.some((scene) => id === `${scene}-report`));

check(mainSheets.length === 66, "主产品册共 66 页", `实际 ${mainSheets.length}`);
check(sceneSheets.length === 48, "八个场景各六页", `实际 ${sceneSheets.length} 个场景页面`);
check(duplicates(allCatalogIds).length === 0, "产品册 ID 唯一", duplicates(allCatalogIds).join(", "));
check(duplicates(materialsIds).length === 0, "资料中心 ID 唯一", duplicates(materialsIds).join(", "));
check(planIds.length === 8, "八套场景详细方案", `实际 ${planIds.length}`);
check(reportIds.length === 8, "八份场景样例报告", `实际 ${reportIds.length}`);

const missingIndexHashLinks = hashLinksIn(indexHtml).filter((id) => !allCatalogIds.includes(id));
const missingCatalogHashLinks = hashLinksIn(catalogHtml).filter((id) => !allCatalogIds.includes(id));
const missingMaterialsHashLinks = hashLinksIn(materialsHtml).filter((id) => !materialsIds.includes(id));
const missingCatalogToMaterials = crossLinksIn(catalogHtml, "materials.html").filter((id) => !materialsIds.includes(id));
const missingMaterialsToCatalog = crossLinksIn(materialsHtml, "index.html").filter((id) => !allCatalogIds.includes(id));
check(missingIndexHashLinks.length === 0, "产品册静态入口深链接有效", missingIndexHashLinks.join(", "));
check(missingCatalogHashLinks.length === 0, "产品册动态深链接有效", missingCatalogHashLinks.join(", "));
check(missingMaterialsHashLinks.length === 0, "资料中心内部深链接有效", missingMaterialsHashLinks.join(", "));
check(missingCatalogToMaterials.length === 0, "产品册到资料中心入口有效", missingCatalogToMaterials.join(", "));
check(missingMaterialsToCatalog.length === 0, "资料中心返回产品册入口有效", missingMaterialsToCatalog.join(", "));

const indexScripts = [...indexHtml.matchAll(/<script src="([^"]+)"/g)].map((match) => match[1]);
const materialsScripts = [...materialsHtml.matchAll(/<script src="([^"]+)"/g)].map((match) => match[1]);
const requiredIndexOrder = ["visual-system.js", "scenario-brochure.js", "report-profiles.js", "catalog.js"];
const requiredMaterialsOrder = ["visual-system.js", "scenario-brochure.js", "report-profiles.js", "materials.js"];
check(JSON.stringify(indexScripts) === JSON.stringify(requiredIndexOrder), "产品册脚本加载顺序正确", indexScripts.join(" → "));
check(JSON.stringify(materialsScripts) === JSON.stringify(requiredMaterialsOrder), "资料中心脚本加载顺序正确", materialsScripts.join(" → "));

check(sceneKeys.every((scene) => brochures[scene]), "八个场景产品档案完整");
check(sceneKeys.every((scene) => reports[scene]), "八个场景报告档案完整");
check(new Set(sceneKeys.map((scene) => brochures[scene].slogan)).size === 8, "八个场景传播主张不重复");

for (const scene of sceneKeys) {
  const brochure = brochures[scene];
  const report = reports[scene];
  check(brochure.metrics.length >= 4, `${scene} 至少四个场景中间指标`, `实际 ${brochure.metrics.length}`);
  check(report.indicators.length === 4, `${scene} 报告四项重点指标`, `实际 ${report.indicators.length}`);
  check((report.groups || []).length >= 3, `${scene} 报告含完整传统心电分组`, `实际 ${(report.groups || []).length}`);
  check((report.appendix || []).length >= 2, `${scene} 报告含代表性波形附录`, `实际 ${(report.appendix || []).length}`);
  report.indicators.forEach((indicator, index) => {
    const brochureMetric = brochure.metrics[indicatorMetricMap[scene][index]];
    const normalizeValue = (value) => String(value).replace(/[−–—]/g, "-").replace(/\s+/g, "").replace(/良好/g, "");
    check(
      normalizeValue(indicator.value) === normalizeValue(brochureMetric.value),
      `${scene} · ${indicator.name} 在产品册与报告中数值一致`,
      `${indicator.value} / ${brochureMetric.value}`
    );
  });
  for (const metric of brochure.metrics) {
    const source = evidence[metric.source];
    check(Boolean(source), `${scene} · ${metric.formalName} 有专业来源`, metric.source);
    check(["A", "B", "C"].includes(metric.evidenceLevel), `${scene} · ${metric.formalName} 有 A/B/C 分级`, metric.evidenceLevel);
    check(Boolean(metric.inputs && metric.calculation && metric.interpretation), `${scene} · ${metric.formalName} 可解释、可复算`);
    check(Boolean(source?.url?.startsWith("https://")), `${scene} · ${metric.formalName} 来源链接完整`, source?.url || "");
  }
}

const materialsSource = read("materials.js");
const reportRenderers = ["renderInterpretationPage", "renderMetricsPage", "renderAnalysisPage", "renderAppendixPage"];
check(reportRenderers.every((name) => materialsSource.includes(`const ${name}`)), "报告具备四个动态专业页面渲染器");
for (const scene of sceneKeys) {
  const start = materialsHtml.indexOf(`id="${scene}-report"`);
  const next = materialsHtml.indexOf('<article class="material-view"', start + 1);
  const fragment = materialsHtml.slice(start, next > start ? next : materialsHtml.length);
  const basePages = (fragment.match(/<section class="report-page">/g) || []).length;
  check(basePages === 2, `${scene} 报告基础摘要与结论页完整`, `实际 ${basePages}`);
}

const userFacing = [indexHtml, materialsHtml, catalogHtml, read("materials.js")].join("\n");
const bannedPatterns = [
  [/不是[^。\n]{0,40}而是/g, "“不是…而是…”句式"],
  [/并非[^。\n]{0,40}而是/g, "“并非…而是…”句式"],
  [/(400-[xX]|example\.com|待填写)/g, "联系信息占位符"]
];
for (const [pattern, label] of bannedPatterns) {
  const matches = userFacing.match(pattern) || [];
  check(matches.length === 0, `用户页面无${label}`, matches.slice(0, 3).join(" | "));
}

for (const cssName of ["catalog.css", "materials.css", "visual-system.css"]) {
  const css = read(cssName);
  const open = (css.match(/\{/g) || []).length;
  const close = (css.match(/\}/g) || []).length;
  check(open === close, `${cssName} 结构完整`, `${open}/${close}`);
}
const catalogCss = read("catalog.css");
const materialsCss = read("materials.css");
for (const width of ["1180", "760", "480"]) {
  check(catalogCss.includes(`max-width: ${width}px`), `主产品册包含 ${width}px 响应式断点`);
}
check(/@media[^{]*max-width\s*:\s*[\d.]+(?:px|rem)/.test(materialsCss), "资料中心包含响应式断点");
check(catalogCss.includes("@media print") && materialsCss.includes("@media print"), "产品册与报告均支持打印样式");
check(catalogCss.includes("prefers-reduced-motion") && materialsCss.includes("prefers-reduced-motion"), "产品册与报告尊重减少动态效果设置");

const luminance = (hex) => {
  let value = hex.replace("#", "");
  if (value.length === 3) value = [...value].map((digit) => `${digit}${digit}`).join("");
  const channels = [0, 2, 4].map((index) => Number.parseInt(value.slice(index, index + 2), 16) / 255)
    .map((channel) => channel <= .04045 ? channel / 12.92 : ((channel + .055) / 1.055) ** 2.4);
  return .2126 * channels[0] + .7152 * channels[1] + .0722 * channels[2];
};
const contrast = (foreground, background) => {
  const light = Math.max(luminance(foreground), luminance(background));
  const dark = Math.min(luminance(foreground), luminance(background));
  return (light + .05) / (dark + .05);
};
const contrastPairs = [
  ["深色正文 / 浅色阅读面", "#183f44", "#f8faf7"],
  ["次级正文 / 浅色阅读面", "#4d6b6f", "#f8faf7"],
  ["白色正文 / 深青品牌面", "#ffffff", "#082f35"],
  ["青色强调 / 深青品牌面", "#58c8d0", "#082f35"],
  ["青柠强调 / 深青品牌面", "#c8dd83", "#082f35"],
  ["白色正文 / 运动珊瑚色", "#ffffff", "#c34e3a"],
  ["白色正文 / 热负荷棕红色", "#ffffff", "#a95030"],
  ["白色正文 / 轮班蓝色", "#ffffff", "#3f75bd"],
  ["浅色正文 / 深色数据带", "#c5d8d9", "#0d3b40"]
];
for (const [label, foreground, background] of contrastPairs) {
  const ratio = contrast(foreground, background);
  check(ratio >= 4.5, `${label} 达到 WCAG AA`, `${ratio.toFixed(2)}:1`);
}

for (const result of checks) {
  console.log(`${result.condition ? "PASS" : "FAIL"}  ${result.label}${result.detail ? ` · ${result.detail}` : ""}`);
}
console.log(`\n${checks.length - failures.length}/${checks.length} checks passed`);
if (failures.length) {
  console.error("\nVerification failures:");
  failures.forEach((failure) => console.error(`- ${failure}`));
  process.exitCode = 1;
}
