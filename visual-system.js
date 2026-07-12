(() => {
  const scenes = ["outpatient", "screening", "followup", "sleep", "mental", "altitude", "rehab", "dialysis"];

  const sceneMeta = {
    outpatient: {
      number: "01",
      name: "门诊症状捕捉",
      accent: "#58c8d0",
      caption: "症状事件与连续 ECG 的关联窗口",
      unit: "心率 bpm · 症状事件",
      legends: ["连续 ECG", "症状标记", "关联窗口"]
    },
    screening: {
      number: "02",
      name: "区域心律筛查",
      accent: "#08777c",
      caption: "基层采集、专家复核与转诊闭环",
      unit: "完成率 % · 人群数量",
      legends: ["基层节点", "专家复核", "转诊路径"]
    },
    followup: {
      number: "03",
      name: "术后与用药随访",
      accent: "#e66852",
      caption: "治疗节点与节律负荷的纵向比较",
      unit: "AF/AFL 负荷 % · 随访节点",
      legends: ["随访节点", "节律负荷", "治疗事件"]
    },
    sleep: {
      number: "04",
      name: "睡眠质量监测",
      accent: "#3f75bd",
      caption: "夜间 ECG、SpO₂、体动与体位同步轨道",
      unit: "SpO₂ % · 心率 bpm · 夜间时刻",
      legends: ["心率", "血氧", "体动 / 体位"]
    },
    mental: {
      number: "05",
      name: "精神心理辅助评估",
      accent: "#8ca33e",
      caption: "昼夜节律、个人基线与压力恢复窗口",
      unit: "RMSSD ms · 压力事件 · 昼夜节律",
      legends: ["个人基线", "压力事件", "恢复区间"]
    },
    altitude: {
      number: "06",
      name: "高原适应早筛",
      accent: "#d69a2b",
      caption: "平原基线至抵达后 72 小时适应轨迹",
      unit: "SpO₂ % · 静息心率 bpm · 海拔阶段",
      legends: ["海拔阶段", "SpO₂", "静息心率"]
    },
    rehab: {
      number: "07",
      name: "运动与心脏康复",
      accent: "#76953a",
      caption: "热身、目标训练与运动后恢复区间",
      unit: "心率 bpm · 目标区间 · 恢复斜率",
      legends: ["训练心率", "目标区间", "恢复阶段"]
    },
    dialysis: {
      number: "08",
      name: "透析与高危慢病",
      accent: "#6577aa",
      caption: "治疗前、中、后节律事件同步窗口",
      unit: "PVC events/h · 治疗阶段",
      legends: ["治疗窗口", "节律事件", "症状标记"]
    }
  };

  const sceneBodies = {
    outpatient: `
      <path class="meta-grid" d="M14 36H146M14 80H146M14 124H146"/>
      <path class="meta-primary meta-draw" pathLength="1" d="M12 101h23l5-3 5 3h14l6-12 7 26 9-42 8 37 7-10h19l6-4 6 4h27"/>
      <path class="meta-event" d="M91 23v113"/><path class="meta-risk" d="m91 19 7 7-7 7-7-7z"/>
      <path class="meta-secondary" d="M57 57v-9c0-8 6-14 14-14h54c8 0 14 6 14 14v20"/>
      <path class="meta-accent meta-draw" pathLength="1" d="M68 58h11l4-7 5 15 7-26 7 23 5-6h20"/>
      <path class="meta-secondary" d="M74 72h48"/><circle class="meta-node" cx="91" cy="101" r="4"/>
    `,
    screening: `
      <path class="meta-grid" d="M20 28H140M20 80H140M20 132H140"/>
      <path class="meta-secondary meta-draw" pathLength="1" d="M39 42 69 67M121 42 91 67M39 118 69 93M121 118 91 93"/>
      <g class="meta-fill-soft"><rect x="20" y="25" width="38" height="30" rx="7"/><rect x="102" y="25" width="38" height="30" rx="7"/><rect x="20" y="105" width="38" height="30" rx="7"/><rect x="102" y="105" width="38" height="30" rx="7"/></g>
      <g class="meta-secondary"><rect x="20" y="25" width="38" height="30" rx="7"/><rect x="102" y="25" width="38" height="30" rx="7"/><rect x="20" y="105" width="38" height="30" rx="7"/><rect x="102" y="105" width="38" height="30" rx="7"/></g>
      <circle class="meta-fill-accent" cx="80" cy="80" r="25"/><path class="meta-primary" d="M65 81h9l4-6 5 14 7-24 7 20 5-5h8"/>
      <g class="meta-node"><circle cx="39" cy="40" r="4"/><circle cx="121" cy="40" r="4"/><circle cx="39" cy="120" r="4"/><circle cx="121" cy="120" r="4"/></g>
    `,
    followup: `
      <path class="meta-grid" d="M18 35H142M18 80H142M18 125H142"/>
      <path class="meta-secondary meta-draw" pathLength="1" d="M20 111H140"/>
      <path class="meta-accent meta-draw" pathLength="1" d="M20 84c18-8 27-4 40-17s26-21 40-12 20-10 40-25"/>
      <path class="meta-fill-accent" d="M20 84c18-8 27-4 40-17s26-21 40-12 20-10 40-25v81H20z"/>
      <g class="meta-node"><circle cx="30" cy="111" r="6"/><circle cx="80" cy="111" r="6"/><circle cx="130" cy="111" r="6"/></g>
      <g class="meta-secondary"><path d="M30 103V91M80 103V75M130 103V54"/><path d="M24 126h12M74 126h12M124 126h12"/></g>
      <path class="meta-risk" d="m99 44 7 7-7 7-7-7z"/>
    `,
    sleep: `
      <path class="meta-grid" d="M22 28V136M58 28V136M94 28V136M130 28V136"/>
      <path class="meta-primary meta-draw" pathLength="1" d="M14 47h18l4-3 4 3h10l5-10 6 22 7-34 7 30 5-8h20l5-3 5 3h11l5-10 6 22 7-34 7 30 5-8h8"/>
      <path class="meta-accent meta-draw" pathLength="1" d="M14 77c20 0 25 2 42 2s13 20 27 20 11-21 26-21 15 8 25 8 9-8 12-8"/>
      <path class="meta-secondary meta-draw" pathLength="1" d="M14 112h18l5-15 7 15h35l6-10 6 10h31l6-19 7 19h11"/>
      <path class="meta-event" d="M79 28v108"/><circle class="meta-risk" cx="79" cy="78" r="5"/>
      <path class="meta-fill-soft" d="M22 28h36v108H22zM94 28h36v108H94z"/>
    `,
    mental: `
      <circle class="meta-secondary" cx="80" cy="80" r="47"/><circle class="meta-grid" cx="80" cy="80" r="30"/>
      <path class="meta-fill-accent" d="M80 33a47 47 0 0 1 0 94V33z"/><path class="meta-primary meta-draw" pathLength="1" d="M80 33a47 47 0 1 0 0 94"/>
      <path class="meta-accent meta-draw" pathLength="1" d="M42 91c10-5 15-18 23-13s12 19 22 7 13-27 26-17 13 22 22 16"/>
      <g class="meta-risk"><path d="M51 47v15M108 104v15"/><circle cx="51" cy="44" r="4"/><circle cx="108" cy="101" r="4"/></g>
      <path class="meta-secondary" d="M80 22v10M80 128v10M22 80h10M128 80h10"/>
    `,
    altitude: `
      <path class="meta-grid" d="M16 38H144M16 80H144M16 122H144"/>
      <path class="meta-secondary" d="M16 126 48 94l18 17 29-53 18 23 31-45v90z"/>
      <path class="meta-accent meta-draw" pathLength="1" d="M16 52h28v16h30v17h34v16h36"/>
      <path class="meta-primary meta-draw" pathLength="1" d="M16 70c22 2 28 17 45 19s20-7 33 2 17 14 27 4 13-5 23-1"/>
      <path class="meta-risk meta-draw" pathLength="1" d="M16 104c20-1 29-10 43-7s24 13 37 8 18-12 29-10 13 7 19 8"/>
      <g class="meta-node"><circle cx="44" cy="68" r="4"/><circle cx="74" cy="85" r="4"/><circle cx="108" cy="101" r="4"/><circle cx="144" cy="101" r="4"/></g>
    `,
    rehab: `
      <path class="meta-grid" d="M16 38H144M16 80H144M16 122H144"/>
      <path class="meta-fill-accent" d="M16 54h128v38H16z"/><path class="meta-secondary" d="M16 54h128M16 92h128"/>
      <path class="meta-primary meta-draw" pathLength="1" d="M16 117c13-15 21-38 35-41s21 8 32-5 22-12 33 7 16 32 28 36"/>
      <path class="meta-accent meta-draw" pathLength="1" d="M100 78c7 7 12 27 18 31s12 4 26 5"/>
      <g class="meta-node"><circle cx="51" cy="76" r="5"/><circle cx="83" cy="71" r="5"/><circle cx="116" cy="109" r="5"/></g>
      <path class="meta-risk" d="m83 60 6 6-6 6-6-6z"/>
    `,
    dialysis: `
      <path class="meta-grid" d="M16 34H144M16 80H144M16 126H144"/>
      <path class="meta-fill-soft" d="M18 38h30v88H18zM52 38h58v88H52zM114 38h28v88h-28z"/>
      <path class="meta-secondary" d="M48 30v104M110 30v104"/>
      <path class="meta-primary meta-draw" pathLength="1" d="M18 101h20l5-4 5 4h12l6-12 7 27 9-43 8 38 7-10h13l6-4 6 4h10l6-12 7 27 9-43 8 38 7-10h3"/>
      <g class="meta-accent"><rect x="27" y="84" width="8" height="17" rx="2"/><rect x="65" y="70" width="8" height="31" rx="2"/><rect x="80" y="58" width="8" height="43" rx="2"/><rect x="95" y="76" width="8" height="25" rx="2"/><rect x="122" y="66" width="8" height="35" rx="2"/></g>
      <g class="meta-risk"><circle cx="79" cy="47" r="5"/><circle cx="126" cy="47" r="5"/></g>
    `
  };

  const genericBodies = {
    cover: `<path class="meta-secondary" d="M20 80c0-36 27-60 60-60s60 24 60 60-27 60-60 60-60-24-60-60z"/><path class="meta-grid" d="M80 20c18 15 30 36 30 60s-12 45-30 60M80 20C62 35 50 56 50 80s12 45 30 60"/><rect class="meta-fill-soft" x="49" y="59" width="62" height="42" rx="20"/><path class="meta-primary" d="M49 80h12l5-4 5 4h7l5-12 6 26 8-40 7 35 6-9h11"/><circle class="meta-node" cx="80" cy="80" r="6"/>`,
    architecture: `<path class="meta-primary meta-draw" pathLength="1" d="M14 82h20l5-5 5 5h13l6-13 7 27 9-43 8 38 7-10h16l7-4 7 4h27"/><g class="meta-fill-soft"><rect x="14" y="25" width="36" height="26" rx="6"/><rect x="62" y="25" width="36" height="26" rx="6"/><rect x="110" y="25" width="36" height="26" rx="6"/></g><g class="meta-secondary"><rect x="14" y="25" width="36" height="26" rx="6"/><rect x="62" y="25" width="36" height="26" rx="6"/><rect x="110" y="25" width="36" height="26" rx="6"/><path d="M50 38h12M98 38h12M32 51v18M80 51v2M128 51v30"/></g><path class="meta-accent" d="M22 123h116M32 113v20M80 107v26M128 115v18"/>`,
    map: `<path class="meta-primary meta-draw" pathLength="1" d="M14 80h17l5-4 5 4h12l5-12 6 24 8-38 8 34 6-8h19l5-4 5 4h31"/><path class="meta-secondary" d="M24 38v84M40 30v100M56 38v84M72 30v100M88 38v84M104 30v100M120 38v84M136 30v100"/><g class="meta-node"><circle cx="24" cy="80" r="5"/><circle cx="40" cy="80" r="5"/><circle cx="56" cy="80" r="5"/><circle cx="72" cy="80" r="5"/><circle cx="88" cy="80" r="5"/><circle cx="104" cy="80" r="5"/><circle cx="120" cy="80" r="5"/><circle cx="136" cy="80" r="5"/></g>`,
    algorithm: `<path class="meta-grid" d="M18 30H142M18 60H142M18 90H142M18 120H142"/><path class="meta-primary meta-draw" pathLength="1" d="M18 42h22l5-4 5 4h12l6-13 7 27 9-43 8 38 7-10h43"/><path class="meta-accent meta-draw" pathLength="1" d="M18 75c18-2 25 6 39 1s20-18 34-8 21-9 33-2 14 8 18 7"/><path class="meta-secondary meta-draw" pathLength="1" d="M18 106h18l5-9 6 18 8-29 8 25 7-5h72"/><path class="meta-risk" d="M102 24v102M95 30h14"/>`,
    af: `<path class="meta-grid" d="M16 38H144M16 80H144M16 122H144"/><path class="meta-fill-soft" d="M49 24h27v112H49zM105 24h19v112h-19z"/><path class="meta-primary meta-draw" pathLength="1" d="M14 84c8-8 14 11 22-1s15-18 23 2 15-7 23-1 13 16 21-3 14-1 22 3 12-14 21-2"/><path class="meta-risk" d="M62 25v110M114 25v110"/>`,
    premature: `<path class="meta-grid" d="M16 38H144M16 80H144M16 122H144"/><path class="meta-primary meta-draw" pathLength="1" d="M14 82h20l5-4 5 4h9l5-12 7 26 8-41 8 37 6-10h21l4-3 4 3h8l6-19 9 36 10-47 9 43 7-13h2"/><path class="meta-risk" d="M117 28v108"/><circle class="meta-risk" cx="117" cy="29" r="5"/>`,
    rhythm: `<path class="meta-grid" d="M18 35H142M18 67H142M18 99H142M18 131H142"/><path class="meta-primary" d="M18 35h15l4-4 4 4h10l5-11 6 22 7-34 7 30 5-7h61M18 67h30l4-4 4 4h21l5-11 6 22 7-34 7 30 5-7h35M18 99h24l5-4 5 4h59l5-12 7 24 8-38 8 34 5-8h8M18 131h18l5-4 5 4h17l6-12 7 25 9-40 8 36 6-9h43"/><g class="meta-risk"><circle cx="64" cy="35" r="4"/><circle cx="88" cy="67" r="4"/><circle cx="116" cy="99" r="4"/><circle cx="78" cy="131" r="4"/></g>`,
    qt: `<path class="meta-grid" d="M16 40H144M16 80H144M16 120H144"/><path class="meta-primary meta-draw" pathLength="1" d="M16 93h21l5-4 5 4h10l6-13 7 27 9-44 9 39 6-10h12c12 0 15-18 28-18 6 0 9 4 10 9"/><path class="meta-accent" d="M58 39v85M134 39v85M53 47h10M129 47h10M58 47h76"/><circle class="meta-node" cx="58" cy="93" r="4"/><circle class="meta-node" cx="134" cy="83" r="4"/>`,
    hrv: `<ellipse class="meta-secondary" cx="80" cy="80" rx="50" ry="24" transform="rotate(-32 80 80)"/><ellipse class="meta-grid" cx="80" cy="80" rx="34" ry="14" transform="rotate(-32 80 80)"/><g class="meta-node"><circle cx="49" cy="104" r="4"/><circle cx="60" cy="96" r="3"/><circle cx="72" cy="87" r="4"/><circle cx="83" cy="78" r="3"/><circle cx="94" cy="72" r="4"/><circle cx="107" cy="62" r="3"/><circle cx="118" cy="53" r="4"/></g><path class="meta-accent meta-draw" pathLength="1" d="M20 130c20-8 28-23 45-18s24 13 38 2 21-22 37-18"/>`,
    fusion: `<path class="meta-grid" d="M18 34H142M18 66H142M18 98H142M18 130H142"/><path class="meta-primary" d="M18 34h18l5-4 5 4h10l6-12 7 25 8-40 8 36 6-9h51M18 66c18 0 21 12 35 12s17-22 32-22 17 13 31 13 16-10 26-10M18 98h25l6-16 7 16h35l7-10 8 10h36M18 130h124"/><path class="meta-risk" d="M92 18v126"/><circle class="meta-risk" cx="92" cy="130" r="5"/>`,
    validation: `<path class="meta-secondary meta-draw" pathLength="1" d="M80 20 139 122H21z"/><g class="meta-fill-soft"><circle cx="80" cy="31" r="18"/><circle cx="127" cy="113" r="18"/><circle cx="33" cy="113" r="18"/></g><g class="meta-node"><circle cx="80" cy="31" r="7"/><circle cx="127" cy="113" r="7"/><circle cx="33" cy="113" r="7"/></g><path class="meta-accent" d="m66 82 10 10 22-27"/><circle class="meta-secondary" cx="80" cy="80" r="25"/>`,
    product: `<rect class="meta-fill-soft" x="18" y="57" width="54" height="32" rx="16"/><rect class="meta-secondary" x="18" y="57" width="54" height="32" rx="16"/><circle class="meta-node" cx="45" cy="73" r="6"/><rect class="meta-fill-soft" x="90" y="34" width="49" height="75" rx="8"/><rect class="meta-secondary" x="90" y="34" width="49" height="75" rx="8"/><path class="meta-primary" d="M97 73h9l4-5 5 13 7-22 7 19 5-5h5"/><path class="meta-accent meta-draw" pathLength="1" d="M45 89v29h70v-9M72 73h18"/><path class="meta-secondary" d="M35 126h90"/>`,
    workflow: `<path class="meta-primary meta-draw" pathLength="1" d="M12 85h16l4-4 4 4h10l5-11 6 23 7-37 7 33 5-8h72"/><path class="meta-secondary" d="M20 47v76M44 47v76M68 47v76M92 47v76M116 47v76M140 47v76"/><g class="meta-node"><circle cx="20" cy="85" r="5"/><circle cx="44" cy="85" r="5"/><circle cx="68" cy="85" r="5"/><circle cx="92" cy="85" r="5"/><circle cx="116" cy="85" r="5"/><circle cx="140" cy="85" r="5"/></g>`,
    deployment: `<path class="meta-secondary meta-draw" pathLength="1" d="M34 80h38M88 80h38M80 34v38M80 88v38M50 50l22 22M110 50 88 72M50 110l22-22M110 110 88 88"/><circle class="meta-fill-accent" cx="80" cy="80" r="19"/><g class="meta-fill-soft"><circle cx="34" cy="80" r="13"/><circle cx="126" cy="80" r="13"/><circle cx="80" cy="34" r="13"/><circle cx="80" cy="126" r="13"/><circle cx="47" cy="47" r="9"/><circle cx="113" cy="47" r="9"/><circle cx="47" cy="113" r="9"/><circle cx="113" cy="113" r="9"/></g><circle class="meta-node" cx="80" cy="80" r="6"/>`,
    safety: `<path class="meta-fill-soft" d="M80 18 129 37v35c0 32-19 55-49 70-30-15-49-38-49-70V37z"/><path class="meta-primary meta-draw" pathLength="1" d="M80 18 129 37v35c0 32-19 55-49 70-30-15-49-38-49-70V37z"/><rect class="meta-secondary" x="57" y="70" width="46" height="37" rx="7"/><path class="meta-accent" d="M66 70V59c0-9 6-16 14-16s14 7 14 16v11M73 88l6 6 10-14"/>`,
    contact: `<path class="meta-fill-soft" d="M31 35h72v91H31zM46 24h72v91H46zM60 14h72v91H60z"/><path class="meta-secondary" d="M31 35h72v91H31zM46 24h72v91H46zM60 14h72v91H60z"/><path class="meta-accent" d="M73 41h46M73 55h36M73 69h42"/><path class="meta-primary meta-draw" pathLength="1" d="M51 103h31l6-6 6 6h16l6-13 7 27 9-43"/>`,
    sources: `<path class="meta-fill-soft" d="M28 29h40c10 0 18 5 22 13v86c-4-8-12-13-22-13H28zM132 29H92c-10 0-18 5-22 13v86c4-8 12-13 22-13h40z"/><path class="meta-secondary" d="M28 29h40c10 0 18 5 22 13v86c-4-8-12-13-22-13H28zM132 29H92c-10 0-18 5-22 13v86c4-8 12-13 22-13h40zM80 42v86"/><path class="meta-accent" d="M41 52h28M41 65h20M41 78h25M92 52h27M92 65h22M92 78h26"/><circle class="meta-node" cx="80" cy="128" r="5"/>`
  };

  const genericForId = {
    cover: "cover",
    architecture: "architecture",
    "scene-map": "map",
    "algorithm-base": "algorithm",
    af: "af",
    premature: "premature",
    rhythm: "rhythm",
    qt: "qt",
    hrv: "hrv",
    fusion: "fusion",
    validation: "validation",
    product: "product",
    workflow: "workflow",
    deployment: "deployment",
    safety: "safety",
    contact: "contact",
    sources: "sources"
  };

  const svgShell = (body, className = "meta-glyph", label = "", decorative = true) => {
    const accessibility = decorative
      ? `aria-hidden="true" focusable="false"`
      : `role="img" aria-label="${label}" focusable="false"`;
    return `<svg class="${className}" viewBox="0 0 160 160" ${accessibility}>${body}</svg>`;
  };

  const sceneGlyph = (scene, options = {}) => {
    const meta = sceneMeta[scene] || sceneMeta.outpatient;
    const body = sceneBodies[scene] || sceneBodies.outpatient;
    const framed = options.framed
      ? `<path class="meta-secondary" d="M18 12h102l22 22v114H18zM120 12v22h22"/><g transform="translate(28 31) scale(.65)">${body}</g>`
      : body;
    return svgShell(framed, options.className || "meta-glyph", options.label || meta.caption, options.decorative !== false);
  };

  const genericGlyph = (type, options = {}) => {
    const body = genericBodies[type] || genericBodies.algorithm;
    return svgShell(body, options.className || "meta-glyph", options.label || "产品能力矢量图", options.decorative !== false);
  };

  const sceneFromHash = (href = "") => {
    const match = href.match(/#scene-([a-z]+)/) || href.match(/#([a-z]+)-(?:plan|report)/);
    return match && scenes.includes(match[1]) ? match[1] : null;
  };

  const enhanceSvgAccessibility = (root = document) => {
    root.querySelectorAll("svg").forEach((svg, index) => {
      if (svg.closest('[aria-hidden="true"]') || svg.getAttribute("aria-hidden") === "true") return;
      svg.setAttribute("focusable", "false");
      if (!svg.hasAttribute("role")) svg.setAttribute("role", "img");
      if (svg.querySelector(":scope > title")) return;

      const parentLabel = svg.closest("[aria-label]")?.getAttribute("aria-label");
      const heading = svg.closest("figure, .panel, .report-preview, .scene-art")?.querySelector("h2, h3, strong");
      const titleText = svg.getAttribute("aria-label") || parentLabel || heading?.textContent?.trim() || `心电数据可视化 ${index + 1}`;
      const title = document.createElementNS("http://www.w3.org/2000/svg", "title");
      const description = document.createElementNS("http://www.w3.org/2000/svg", "desc");
      const titleId = `vector-title-${index + 1}`;
      const descriptionId = `vector-description-${index + 1}`;
      title.id = titleId;
      title.textContent = titleText;
      description.id = descriptionId;
      description.textContent = `用于呈现${titleText}中的时间趋势、事件位置或场景关系。`;
      svg.insertBefore(title, svg.firstChild);
      svg.insertBefore(description, title.nextSibling);
      svg.setAttribute("aria-labelledby", `${titleId} ${descriptionId}`);
      svg.removeAttribute("aria-label");
    });
  };

  const catalogMotif = (section) => {
    const scene = section.dataset.scene;
    if (scene && sceneMeta[scene]) {
      return sceneGlyph(scene, {
        framed: section.id.endsWith("-report"),
        className: "meta-glyph page-motif-glyph"
      });
    }
    const type = genericForId[section.id] || (section.dataset.group === "algorithms" ? "algorithm" : "architecture");
    return genericGlyph(type, { className: "meta-glyph page-motif-glyph" });
  };

  const decorateCatalog = (sections) => {
    sections.forEach((section) => {
      const scene = section.dataset.scene;
      if (sceneMeta[scene]) section.style.setProperty("--visual-accent", sceneMeta[scene].accent);
      if (!section.querySelector(".page-motif")) {
        const motif = document.createElement("div");
        motif.className = "page-motif";
        motif.setAttribute("aria-hidden", "true");
        motif.innerHTML = catalogMotif(section);
        section.append(motif);
      }
    });

    document.querySelectorAll(".scene-tile").forEach((tile) => {
      const scene = sceneFromHash(tile.getAttribute("href"));
      if (!scene || tile.querySelector(".scene-tile-glyph")) return;
      tile.style.setProperty("--visual-accent", sceneMeta[scene].accent);
      const glyph = document.createElement("span");
      glyph.className = "scene-tile-glyph";
      glyph.innerHTML = sceneGlyph(scene, { className: "meta-glyph" });
      tile.append(glyph);
    });

    document.querySelectorAll(".scene-art > svg").forEach((svg) => {
      const stage = svg.parentElement;
      if (!stage || stage.querySelector(":scope > .scene-art-scroll")) return;
      const scroller = document.createElement("div");
      scroller.className = "scene-art-scroll";
      scroller.tabIndex = -1;
      scroller.setAttribute("role", "region");
      scroller.setAttribute("aria-label", "场景矢量图，窄屏可横向滑动查看完整内容");
      stage.insertBefore(scroller, svg);
      scroller.append(svg);
      const hint = document.createElement("span");
      hint.className = "scene-art-hint";
      hint.setAttribute("aria-hidden", "true");
      hint.hidden = true;
      hint.textContent = "左右滑动查看完整图 →";
      stage.append(hint);
    });

    document.querySelectorAll(".scene-index-grid [data-scene-link]").forEach((link) => {
      const scene = link.dataset.sceneLink;
      if (!sceneMeta[scene] || link.querySelector(".scene-index-glyph")) return;
      link.style.setProperty("--visual-accent", sceneMeta[scene].accent);
      const glyph = document.createElement("span");
      glyph.className = "scene-index-glyph";
      glyph.innerHTML = sceneGlyph(scene, { className: "meta-glyph" });
      link.append(glyph);
    });

    const architectureIconSets = {
      architecture: ["product", "algorithm", "contact"],
      validation: ["algorithm", "safety", "validation"],
      deployment: ["product", "deployment", "map"]
    };
    Object.entries(architectureIconSets).forEach(([sectionId, iconTypes]) => {
      document.querySelectorAll(`#${sectionId} .arch-col`).forEach((column, index) => {
        if (column.querySelector(".arch-vector")) return;
        const visual = document.createElement("span");
        visual.className = "arch-vector";
        visual.setAttribute("aria-hidden", "true");
        visual.innerHTML = genericGlyph(iconTypes[index] || "architecture", { className: "meta-glyph" });
        column.insertBefore(visual, column.querySelector("h3"));
      });
    });

    const algorithmVisualTypes = ["algorithm", "premature", "rhythm", "af", "contact"];
    document.querySelectorAll("#algorithm-base .algorithm-step").forEach((step, index) => {
      const label = step.querySelector(":scope > span");
      if (!label || label.querySelector(".algorithm-step-visual")) return;
      const text = label.textContent.trim();
      label.innerHTML = `<i class="algorithm-step-visual" aria-hidden="true">${genericGlyph(algorithmVisualTypes[index], { className: "meta-glyph" })}</i><em>${text}</em>`;
    });

    const productTable = document.querySelector("#product .table-wrap");
    if (productTable && !document.querySelector("#product .product-vector-strip")) {
      const strip = document.createElement("div");
      strip.className = "product-vector-strip";
      strip.innerHTML = [
        ["product", "ECG 贴片"],
        ["fusion", "多模态扩展"],
        ["algorithm", "研究接口"],
        ["contact", "云端工作台"]
      ].map(([type, label]) => `<span>${genericGlyph(type, { className: "meta-glyph" })}<b>${label}</b></span>`).join("");
      productTable.insertAdjacentElement("beforebegin", strip);
    }

    const safetyTypes = ["validation", "product", "workflow", "safety", "deployment", "sources"];
    document.querySelectorAll("#safety .card").forEach((card, index) => {
      if (card.querySelector(".card-vector")) return;
      const visual = document.createElement("span");
      visual.className = "card-vector";
      visual.setAttribute("aria-hidden", "true");
      visual.innerHTML = genericGlyph(safetyTypes[index] || "safety", { className: "meta-glyph" });
      card.prepend(visual);
    });

    const contactDocument = document.querySelector("#contact .materials-document-icon");
    if (contactDocument && !contactDocument.querySelector(".document-scene-stack")) {
      const stack = document.createElement("span");
      stack.className = "document-scene-stack";
      stack.setAttribute("aria-hidden", "true");
      stack.innerHTML = scenes.map((scene) => sceneGlyph(scene, { className: "meta-glyph" })).join("");
      contactDocument.append(stack);
    }

    const referenceTypes = ["algorithm", "sleep", "mental", "altitude", "followup", "dialysis"];
    document.querySelectorAll("#sources .card").forEach((card, index) => {
      if (card.querySelector(".reference-glyph")) return;
      const type = referenceTypes[index];
      const visual = document.createElement("span");
      visual.className = "reference-glyph";
      visual.setAttribute("aria-hidden", "true");
      visual.innerHTML = sceneMeta[type]
        ? sceneGlyph(type, { className: "meta-glyph" })
        : genericGlyph(type, { className: "meta-glyph" });
      card.append(visual);
    });

    const chartUnits = {
      "scene-screening-report": ["项目完成率 % · 近 12 周"],
      "scene-altitude-report": ["SpO₂ % · 静息心率 bpm · 72 h"],
      af: ["AF/AFL 负荷 % · 24 h"],
      qt: ["相对 ST 趋势 · 24 h", "QTc · ms · 随访节点"],
      hrv: ["HRV · ms · 个人基线"]
    };
    Object.entries(chartUnits).forEach(([sectionId, units]) => {
      document.querySelectorAll(`#${sectionId} .chart`).forEach((chart, index) => {
        if (chart.querySelector(".chart-unit")) return;
        const unit = document.createElement("span");
        unit.className = "chart-unit";
        unit.textContent = units[index] || units[0];
        chart.append(unit);
      });
    });

    const prematureHeading = document.querySelector("#premature .panel h3");
    if (prematureHeading && !prematureHeading.querySelector(".panel-unit")) {
      prematureHeading.insertAdjacentHTML("beforeend", '<span class="panel-unit">events / h · 24 h</span>');
    }

    document.querySelectorAll(".table-wrap").forEach((scroller) => {
      if (scroller.querySelector(":scope > .table-scroll-hint")) return;
      const hint = document.createElement("span");
      hint.className = "table-scroll-hint";
      hint.setAttribute("aria-hidden", "true");
      hint.hidden = true;
      hint.textContent = "左右滑动查看完整表格 →";
      scroller.prepend(hint);
    });

    const overflowRegions = [
      ...[...document.querySelectorAll(".scene-art-scroll")].map((scroller) => ({ scroller, hint: scroller.parentElement?.querySelector(":scope > .scene-art-hint"), label: "场景矢量图" })),
      ...[...document.querySelectorAll(".table-wrap")].map((scroller) => ({ scroller, hint: scroller.querySelector(":scope > .table-scroll-hint"), label: "产品配置表格" }))
    ];
    let overflowFrame = 0;
    const syncOverflowRegions = () => {
      if (overflowFrame) return;
      overflowFrame = window.requestAnimationFrame(() => {
        overflowFrame = 0;
        overflowRegions.forEach(({ scroller, hint, label }) => {
          const scrollable = scroller.scrollWidth > scroller.clientWidth + 1;
          scroller.tabIndex = scrollable ? 0 : -1;
          if (scrollable) {
            scroller.setAttribute("role", "region");
            scroller.setAttribute("aria-label", `${label}，可横向滑动查看完整内容`);
          } else {
            scroller.removeAttribute("role");
            scroller.removeAttribute("aria-label");
          }
          if (hint) hint.hidden = !scrollable;
        });
      });
    };
    if ("ResizeObserver" in window) {
      const overflowObserver = new ResizeObserver(syncOverflowRegions);
      overflowRegions.forEach(({ scroller }) => {
        overflowObserver.observe(scroller);
        if (scroller.firstElementChild) overflowObserver.observe(scroller.firstElementChild);
      });
    }
    window.addEventListener("resize", syncOverflowRegions, { passive: true });
    syncOverflowRegions();

    document.querySelectorAll(".scene-art svg, .chart svg, .ecg-strip svg, .signal-track svg, .report-preview svg").forEach((svg) => {
      svg.classList.add("vector-asset");
      svg.querySelectorAll('path:not([stroke-dasharray])').forEach((path, index) => {
        if (index > 2 || path.getAttribute("fill") && path.getAttribute("fill") !== "none") return;
        path.setAttribute("pathLength", "1");
        path.classList.add("vector-trace");
        path.style.setProperty("--trace-delay", `${Math.min(index * 90, 180)}ms`);
      });
    });

    enhanceSvgAccessibility(document);
  };

  const hubSystemMap = () => `
    <figure class="hub-system-map">
      <div class="hub-system-signal" aria-hidden="true">
        <svg viewBox="0 -4 640 70"><path class="meta-primary meta-draw" pathLength="1" d="M0 32h56l8-4 8 4h24l9-14 11 34 14-54 13 49 10-15h72l8-4 8 4h24l9-14 11 34 14-54 13 49 10-15h74l8-4 8 4h24l9-14 11 34 14-54 13 49 10-15h71"/></svg>
      </div>
      <div class="hub-system-windows">
        ${scenes.map((scene) => `<span class="hub-system-window" style="--visual-accent:${sceneMeta[scene].accent}">${sceneGlyph(scene, { className: "meta-glyph" })}<b>${sceneMeta[scene].number}</b><small>${sceneMeta[scene].name}</small></span>`).join("")}
      </div>
      <figcaption>一条连续信号轴，按任务进入八个监测窗口</figcaption>
    </figure>
  `;

  const decorateMaterials = (views) => {
    document.querySelectorAll(".scene-nav [data-scene-link]").forEach((link) => {
      const scene = link.dataset.sceneLink;
      if ((scene !== "hub" && !sceneMeta[scene]) || link.querySelector(".scene-nav-icon")) return;
      if (sceneMeta[scene]) link.style.setProperty("--visual-accent", sceneMeta[scene].accent);
      const icon = document.createElement("span");
      icon.className = "scene-nav-icon";
      icon.innerHTML = scene === "hub"
        ? genericGlyph("map", { className: "meta-glyph" })
        : sceneGlyph(scene, { className: "meta-glyph" });
      link.insertBefore(icon, link.firstChild);
    });

    const hubHero = document.querySelector(".hub-hero");
    if (hubHero && !hubHero.querySelector(".hub-system-map")) {
      const visualColumn = document.createElement("div");
      visualColumn.className = "hub-visual-column";
      visualColumn.innerHTML = hubSystemMap();
      const intro = hubHero.querySelector(":scope > p");
      if (intro) visualColumn.append(intro);
      hubHero.append(visualColumn);
    }

    document.querySelectorAll(".hub-item").forEach((item, index) => {
      const scene = scenes[index];
      if (!scene || item.querySelector(".hub-item-glyph")) return;
      item.style.setProperty("--visual-accent", sceneMeta[scene].accent);
      const glyph = document.createElement("span");
      glyph.className = "hub-item-glyph";
      glyph.innerHTML = sceneGlyph(scene, { className: "meta-glyph" });
      item.append(glyph);
    });

    views.forEach((view) => {
      const scene = view.dataset.scene;
      if (!sceneMeta[scene]) return;
      view.style.setProperty("--visual-accent", sceneMeta[scene].accent);

      const hero = view.querySelector(".material-hero");
      if (hero && !hero.querySelector(".scene-figure")) {
        const copy = hero.firstElementChild;
        copy?.classList.add("hero-copy");
        const figure = document.createElement("figure");
        figure.className = "scene-figure";
        figure.innerHTML = `${sceneGlyph(scene, { className: "meta-glyph", decorative: false, label: sceneMeta[scene].caption })}<figcaption>${sceneMeta[scene].caption}</figcaption>`;
        const config = hero.querySelector(".hero-config");
        hero.insertBefore(figure, config || null);
      }

      view.querySelectorAll(".report-page .report-head").forEach((head) => {
        if (head.querySelector(".report-scene-mark")) return;
        const mark = document.createElement("span");
        mark.className = "report-scene-mark";
        mark.setAttribute("aria-hidden", "true");
        mark.innerHTML = sceneGlyph(scene, { className: "meta-glyph" });
        head.insertBefore(mark, head.querySelector(".report-code") || null);
      });

      view.querySelectorAll(".report-figure").forEach((figure) => {
        const heading = figure.querySelector("h3");
        if (heading && !figure.querySelector(".figure-meta")) {
          const meta = document.createElement("div");
          meta.className = "figure-meta";
          meta.innerHTML = `<span>${sceneMeta[scene].unit}</span><span class="figure-legend">${sceneMeta[scene].legends.map((legend, index) => `<i data-legend="${index}">${legend}</i>`).join("")}</span>`;
          heading.insertAdjacentElement("afterend", meta);
        }
        figure.querySelector("svg")?.classList.add("report-chart");
      });
    });

    document.querySelectorAll(".event-table").forEach((table) => {
      if (table.parentElement?.classList.contains("table-scroll")) return;
      const wrapper = document.createElement("div");
      wrapper.className = "table-scroll";
      table.parentNode.insertBefore(wrapper, table);
      wrapper.append(table);
    });

    enhanceSvgAccessibility(document);
  };

  window.MetaVisuals = Object.freeze({
    scenes,
    sceneMeta,
    sceneGlyph,
    genericGlyph,
    sceneFromHash,
    decorateCatalog,
    decorateMaterials,
    enhanceSvgAccessibility
  });
})();
