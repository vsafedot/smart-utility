import pptxgen from "pptxgenjs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const img = (name) => path.join(__dirname, "images", name);

const pres = new pptxgen();
pres.layout = "LAYOUT_16x9";
pres.author = "SmartUtility AI";
pres.title = "Smart Public Utility Billing System Using AI";

/* ───── Color Palette ───── */
const C = {
  navyDark: "060918",
  navy: "0c1027",
  navyMid: "111633",
  navyLight: "1a2050",
  slate: "2a3060",
  white: "FFFFFF",
  offWhite: "F0F2FF",
  textLight: "EEF0FF",
  textMuted: "7B84B3",
  textDark: "0c1027",
  blue: "4F8AFF",
  cyan: "22D3EE",
  violet: "A78BFA",
  green: "34D399",
  amber: "FBBF24",
  red: "F87171",
  pink: "F472B6",
};

/* ───── Helpers ───── */
const addGradientBar = (s, y = "95.5%") => {
  s.addShape(pres.ShapeType.rect, { x: 0, y, w: "100%", h: 0.06, fill: { color: C.blue } });
};

const addSlideNum = (s, num, total = 11) => {
  s.addText(`${num} / ${total}`, { x: 8.8, y: "93%", w: 1, fontSize: 9, color: C.textMuted, fontFace: "Segoe UI", align: "right" });
};

const addDarkBg = (s) => { s.background = { color: C.navyDark }; };
const addLightBg = (s) => { s.background = { color: C.offWhite }; };

const darkTitle = (s, title, subtitle, num) => {
  addDarkBg(s);
  s.addShape(pres.ShapeType.rect, { x: 0, y: 0, w: "100%", h: 1.15, fill: { color: C.navy } });
  s.addShape(pres.ShapeType.rect, { x: 0, y: 1.15, w: "100%", h: 0.03, fill: { color: C.blue } });
  s.addText(title, { x: 0.7, y: 0.18, w: 8, fontSize: 26, bold: true, color: C.textLight, fontFace: "Segoe UI" });
  if (subtitle) s.addText(subtitle, { x: 0.7, y: 0.65, w: 8, fontSize: 13, color: C.textMuted, fontFace: "Segoe UI" });
  addGradientBar(s);
  addSlideNum(s, num);
};

const lightTitle = (s, title, subtitle, num, accentColor = C.blue) => {
  addLightBg(s);
  s.addShape(pres.ShapeType.rect, { x: 0, y: 0, w: 0.12, h: "100%", fill: { color: accentColor } });
  s.addShape(pres.ShapeType.rect, { x: 0.12, y: 0, w: "100%", h: 1.1, fill: { color: C.white } });
  s.addText(title, { x: 0.55, y: 0.15, w: 8.5, fontSize: 26, bold: true, color: C.textDark, fontFace: "Segoe UI" });
  if (subtitle) s.addText(subtitle, { x: 0.55, y: 0.6, w: 8.5, fontSize: 13, color: C.textMuted, fontFace: "Segoe UI" });
  s.addShape(pres.ShapeType.rect, { x: 0.55, y: 0.95, w: 2, h: 0.035, fill: { color: accentColor } });
  addSlideNum(s, num);
};

const darkCard = (s, x, y, w, h, title, body, accent = C.blue) => {
  s.addShape(pres.ShapeType.roundRect, { x, y, w, h, fill: { color: C.navyMid }, shadow: { type: "outer", blur: 8, offset: 2, color: "000000", opacity: 0.3 }, rectRadius: 0.12 });
  s.addShape(pres.ShapeType.rect, { x, y, w: 0.06, h, fill: { color: accent } });
  s.addText(title, { x: x + 0.22, y: y + 0.12, w: w - 0.4, fontSize: 13, bold: true, color: C.textLight, fontFace: "Segoe UI" });
  s.addText(body, { x: x + 0.22, y: y + 0.5, w: w - 0.4, fontSize: 10.5, color: C.textMuted, fontFace: "Segoe UI", lineSpacing: 16 });
};

const lightCard = (s, x, y, w, h, title, body, accent = C.blue) => {
  s.addShape(pres.ShapeType.roundRect, { x, y, w, h, fill: { color: C.white }, shadow: { type: "outer", blur: 6, offset: 2, color: "CCCCDD", opacity: 0.25 }, rectRadius: 0.12 });
  s.addShape(pres.ShapeType.rect, { x, y, w, h: 0.04, fill: { color: accent }, rectRadius: 0.12 });
  s.addText(title, { x: x + 0.2, y: y + 0.18, w: w - 0.4, fontSize: 13, bold: true, color: C.textDark, fontFace: "Segoe UI" });
  s.addText(body, { x: x + 0.2, y: y + 0.55, w: w - 0.4, fontSize: 10.5, color: C.textMuted, fontFace: "Segoe UI", lineSpacing: 16 });
};

/* ═══════════════════════════════════════════════════════
   SLIDE 1 — TITLE
   ═══════════════════════════════════════════════════════ */
const s1 = pres.addSlide();
s1.addImage({ path: img("title_bg.png"), x: 0, y: 0, w: "100%", h: "100%" });
s1.addShape(pres.ShapeType.rect, { x: 0, y: 0, w: "100%", h: "100%", fill: { color: "000000", transparency: 40 } });
// Center card
s1.addShape(pres.ShapeType.roundRect, { x: 1.2, y: 1.5, w: 7.6, h: 4, fill: { color: "0c1027", transparency: 25 }, rectRadius: 0.2, shadow: { type: "outer", blur: 30, color: "000000", opacity: 0.5 } });
s1.addShape(pres.ShapeType.rect, { x: 3.5, y: 1.9, w: 3, h: 0.04, fill: { color: C.blue } });
s1.addText("SMART PUBLIC UTILITY\nBILLING SYSTEM", { x: 1.5, y: 2.1, w: 7, fontSize: 38, bold: true, color: C.white, fontFace: "Segoe UI", align: "center", lineSpacing: 48 });
s1.addText("USING ARTIFICIAL INTELLIGENCE", { x: 1.5, y: 3.6, w: 7, fontSize: 18, color: C.blue, fontFace: "Segoe UI", align: "center", charSpacing: 4 });
s1.addShape(pres.ShapeType.rect, { x: 3.5, y: 4.2, w: 3, h: 0.04, fill: { color: C.violet } });
s1.addText("Automating Billing  •  Analyzing Patterns  •  Forecasting Demand", { x: 1.5, y: 4.5, w: 7, fontSize: 11, color: C.textMuted, fontFace: "Segoe UI", align: "center" });
addSlideNum(s1, 1);

/* ═══════════════════════════════════════════════════════
   SLIDE 2 — ABSTRACT
   ═══════════════════════════════════════════════════════ */
const s2 = pres.addSlide();
lightTitle(s2, "Abstract", "Research Overview & Motivation", 2, C.violet);
s2.addText(
  "The high rate of urbanization and increased pressure on public utilities have strained traditional billing systems that are manual, error-prone, and reactive. Current smart metering systems collect data but lack intelligent decision-making and transparency for consumers.\n\nThis paper proposes a Smart Public Utility Billing System based on Artificial Intelligence that automates billing, analyzes consumption patterns, identifies uncharacteristic utilization, and forecasts future demand — all within one unified system.",
  { x: 0.55, y: 1.35, w: 5.5, fontSize: 13, color: "3a3f5c", fontFace: "Segoe UI", lineSpacing: 20, align: "justify" }
);
s2.addText("The system combines instantaneous and past utility consumption with modern ML paradigms including LSTM networks, Isolation Forests, Autoencoders, and Explainable AI (XAI) to produce clear and understandable billing information.",
  { x: 0.55, y: 3.6, w: 5.5, fontSize: 12, color: C.textMuted, fontFace: "Segoe UI", italic: true, lineSpacing: 18 }
);
// Key points sidebar
s2.addShape(pres.ShapeType.roundRect, { x: 6.5, y: 1.35, w: 3, h: 3.8, fill: { color: C.white }, shadow: { type: "outer", blur: 8, offset: 2, color: "CCCCDD", opacity: 0.2 }, rectRadius: 0.12 });
s2.addText("Key Technologies", { x: 6.7, y: 1.5, w: 2.6, fontSize: 12, bold: true, color: C.textDark, fontFace: "Segoe UI" });
const techItems = ["LSTM Networks", "Isolation Forests", "Autoencoders", "Explainable AI", "Time-Series Analysis", "Anomaly Detection"];
techItems.forEach((t, i) => {
  s2.addShape(pres.ShapeType.rect, { x: 6.7, y: 1.95 + i * 0.5, w: 0.06, h: 0.28, fill: { color: [C.blue, C.amber, C.violet, C.green, C.cyan, C.red][i] }, rectRadius: 0.03 });
  s2.addText(t, { x: 6.9, y: 1.92 + i * 0.5, w: 2.4, fontSize: 11, color: "3a3f5c", fontFace: "Segoe UI" });
});

/* ═══════════════════════════════════════════════════════
   SLIDE 3 — PROBLEM STATEMENT
   ═══════════════════════════════════════════════════════ */
const s3 = pres.addSlide();
lightTitle(s3, "Problem Statement", "The Challenge of Traditional Utility Management", 3, C.red);
s3.addImage({ path: img("problem_vs_solution.png"), x: 6, y: 1.3, w: 3.7, h: 3.7 });
const problems = [
  ["Rapid Urbanization", "Growing demand overwhelms existing utility infrastructure."],
  ["Manual & Error-Prone", "Traditional billing is reactive and cannot scale."],
  ["Data Without Intelligence", "Smart meters collect data but provide no actionable insights."],
  ["Zero Transparency", "Consumers have no visibility into how their bills are computed."],
];
problems.forEach((p, i) => {
  const yy = 1.4 + i * 0.85;
  s3.addShape(pres.ShapeType.rect, { x: 0.55, y: yy + 0.05, w: 0.06, h: 0.45, fill: { color: [C.red, C.amber, C.blue, C.violet][i] }, rectRadius: 0.03 });
  s3.addText(p[0], { x: 0.75, y: yy, w: 4.8, fontSize: 13, bold: true, color: C.textDark, fontFace: "Segoe UI" });
  s3.addText(p[1], { x: 0.75, y: yy + 0.35, w: 4.8, fontSize: 11, color: C.textMuted, fontFace: "Segoe UI" });
});

/* ═══════════════════════════════════════════════════════
   SLIDE 4 — PROPOSED SOLUTION
   ═══════════════════════════════════════════════════════ */
const s4 = pres.addSlide();
darkTitle(s4, "Proposed Solution", "An AI-Driven Utility Management Paradigm", 4);
darkCard(s4, 0.4, 1.5, 2.8, 2.0, "⚡ Unified Platform", "One system to automate billing, analyze consumption, detect anomalies, and forecast demand.", C.blue);
darkCard(s4, 3.6, 1.5, 2.8, 2.0, "📊 Behavioral Analysis", "Merges instantaneous and historical data using ML for deep behavioral consumption profiling.", C.violet);
darkCard(s4, 6.8, 1.5, 2.8, 2.0, "🔮 Proactive Management", "Shifts from reactive operations to proactive using context-dependent forecasting.", C.green);
s4.addShape(pres.ShapeType.roundRect, { x: 0.4, y: 3.9, w: 9.2, h: 1.0, fill: { color: C.navyMid }, rectRadius: 0.1 });
s4.addText("Key Paradigm Shift:  Data Collection  →  Intelligent Insights  →  Proactive Action", { x: 0.6, y: 4.0, w: 8.8, fontSize: 14, color: C.blue, fontFace: "Segoe UI", align: "center", bold: true });

/* ═══════════════════════════════════════════════════════
   SLIDE 5 — CORE AI COMPONENTS
   ═══════════════════════════════════════════════════════ */
const s5 = pres.addSlide();
darkTitle(s5, "Core AI Components", "Machine Learning Models Powering the System", 5);
s5.addImage({ path: img("ai_components.png"), x: 5.6, y: 1.35, w: 4.2, h: 3.8 });
darkCard(s5, 0.4, 1.4, 4.9, 1.15, "⚡ LSTM — Time-Series Forecasting", "Long Short-Term Memory networks predict short-term and long-term utility demand with high accuracy.", C.blue);
darkCard(s5, 0.4, 2.75, 4.9, 1.15, "🌲 Isolation Forests — Anomaly Detection", "Efficiently detects leakage, meter tampering, and energy theft by isolating outliers in consumption data.", C.amber);
darkCard(s5, 0.4, 4.1, 4.9, 1.15, "🧠 Autoencoders — Deep Anomaly Detection", "Neural network reconstructs normal patterns; deviations are flagged as anomalies in real-time.", C.violet);

/* ═══════════════════════════════════════════════════════
   SLIDE 6 — KEY FEATURES
   ═══════════════════════════════════════════════════════ */
const s6 = pres.addSlide();
lightTitle(s6, "Key Features & Capabilities", "What the System Delivers", 6, C.blue);
lightCard(s6, 0.5, 1.35, 4.3, 1.5, "🔄 Automated Billing", "End-to-end automation eliminates manual errors, streamlines invoicing, and provides instant billing updates.", C.blue);
lightCard(s6, 5.2, 1.35, 4.3, 1.5, "🔍 Hierarchical Anomaly Detection", "Multi-level detection pinpoints where and when abnormal consumption occurs across the entire network.", C.red);
lightCard(s6, 0.5, 3.15, 4.3, 1.5, "📈 Context-Dependent Forecasting", "Uses weather, calendar, and behavioral data to anticipate peak loads and optimize resource distribution.", C.green);
lightCard(s6, 5.2, 3.15, 4.3, 1.5, "🧠 Explainable AI (XAI)", "Makes every billing decision transparent so consumers understand exactly what drives their costs.", C.violet);

/* ═══════════════════════════════════════════════════════
   SLIDE 7 — XAI DEEP DIVE
   ═══════════════════════════════════════════════════════ */
const s7 = pres.addSlide();
lightTitle(s7, "Explainable AI (XAI)", "Building Trust Through Transparent Billing", 7, C.violet);
s7.addImage({ path: img("xai_transparency.png"), x: 6, y: 1.3, w: 3.7, h: 3.7 });
const xaiPoints = [
  ["Clear Insights", "Transforms opaque AI decisions into plain-language billing components."],
  ["Consumer Empowerment", "Users see exactly which factors influenced their bill amount."],
  ["Reduced Disputes", "Transparent billing drastically reduces complaints and support calls."],
  ["Data-Driven Conservation", "Empowers consumers to change behavior based on clear usage insights."],
];
xaiPoints.forEach((p, i) => {
  const yy = 1.4 + i * 0.85;
  s7.addShape(pres.ShapeType.rect, { x: 0.55, y: yy + 0.05, w: 0.06, h: 0.45, fill: { color: [C.violet, C.blue, C.green, C.cyan][i] }, rectRadius: 0.03 });
  s7.addText(p[0], { x: 0.75, y: yy, w: 4.8, fontSize: 13, bold: true, color: C.textDark, fontFace: "Segoe UI" });
  s7.addText(p[1], { x: 0.75, y: yy + 0.35, w: 4.8, fontSize: 11, color: C.textMuted, fontFace: "Segoe UI" });
});

/* ═══════════════════════════════════════════════════════
   SLIDE 8 — SYSTEM ARCHITECTURE
   ═══════════════════════════════════════════════════════ */
const s8 = pres.addSlide();
darkTitle(s8, "System Architecture", "End-to-End Data Pipeline", 8);
s8.addImage({ path: img("architecture_flow.png"), x: 0.4, y: 1.35, w: 9.2, h: 3.9, shadow: { type: "outer", blur: 12, color: "000000", opacity: 0.4 } });

/* ═══════════════════════════════════════════════════════
   SLIDE 9 — LIVE DASHBOARD
   ═══════════════════════════════════════════════════════ */
const s9 = pres.addSlide();
darkTitle(s9, "Live Dashboard Demo", "AI-Powered Smart Utility Dashboard (React + Recharts)", 9);
s9.addShape(pres.ShapeType.roundRect, { x: 0.35, y: 1.3, w: 9.3, h: 4.15, fill: { color: C.navyMid }, rectRadius: 0.15 });
s9.addImage({ path: img("dashboard_screenshot.png"), x: 0.45, y: 1.4, w: 9.1, h: 3.95, rounding: true, shadow: { type: "outer", blur: 15, color: "000000", opacity: 0.5 } });

/* ═══════════════════════════════════════════════════════
   SLIDE 10 — CONCLUSION
   ═══════════════════════════════════════════════════════ */
const s10 = pres.addSlide();
s10.addImage({ path: img("conclusion.png"), x: 0, y: 0, w: "100%", h: "100%" });
s10.addShape(pres.ShapeType.rect, { x: 0, y: 0, w: "100%", h: "100%", fill: { color: "000000", transparency: 45 } });
s10.addText("Conclusion & Future Scope", { x: 0.8, y: 0.5, w: 8.4, fontSize: 30, bold: true, color: C.white, fontFace: "Segoe UI" });
s10.addShape(pres.ShapeType.rect, { x: 0.8, y: 1.15, w: 2.5, h: 0.04, fill: { color: C.green } });
const conclusions = [
  "Moves beyond mere data collection to intelligent, actionable insights.",
  "Protects resources — reducing theft and leaks while ensuring fair billing.",
  "Lays the foundation for sustainable, smart-city infrastructure.",
  "Future: Real-time IoT integration, federated learning, and multi-utility convergence.",
];
conclusions.forEach((c, i) => {
  s10.addShape(pres.ShapeType.ellipse, { x: 0.8, y: 1.58 + i * 0.72, w: 0.14, h: 0.14, fill: { color: [C.blue, C.green, C.violet, C.cyan][i] } });
  s10.addText(c, { x: 1.1, y: 1.5 + i * 0.72, w: 8, fontSize: 16, color: C.white, fontFace: "Segoe UI", lineSpacing: 22 });
});
addSlideNum(s10, 10);

/* ═══════════════════════════════════════════════════════
   SLIDE 11 — THANK YOU
   ═══════════════════════════════════════════════════════ */
const s11 = pres.addSlide();
addDarkBg(s11);
// Decorative circles
s11.addShape(pres.ShapeType.ellipse, { x: -1, y: -1, w: 4, h: 4, fill: { color: C.blue, transparency: 92 } });
s11.addShape(pres.ShapeType.ellipse, { x: 7, y: 3, w: 5, h: 5, fill: { color: C.violet, transparency: 92 } });
// Center card
s11.addShape(pres.ShapeType.roundRect, { x: 2.2, y: 1.2, w: 5.6, h: 4, fill: { color: C.navyMid }, shadow: { type: "outer", blur: 30, color: "000000", opacity: 0.5 }, rectRadius: 0.2 });
s11.addShape(pres.ShapeType.rect, { x: 3.8, y: 1.7, w: 2.4, h: 0.04, fill: { color: C.blue } });
s11.addText("Thank You!", { x: 2.2, y: 1.9, w: 5.6, fontSize: 46, bold: true, color: C.white, fontFace: "Segoe UI", align: "center" });
s11.addShape(pres.ShapeType.rect, { x: 4.2, y: 3.2, w: 1.6, h: 0.04, fill: { color: C.violet } });
s11.addText("Questions & Discussion", { x: 2.2, y: 3.5, w: 5.6, fontSize: 18, color: C.textMuted, fontFace: "Segoe UI", align: "center" });
s11.addText("Smart Public Utility Billing System Using AI", { x: 2.2, y: 4.2, w: 5.6, fontSize: 11, color: C.textMuted, fontFace: "Segoe UI", align: "center" });
addSlideNum(s11, 11);

/* ═══════════════════════════════════════════════════════ */
pres.writeFile({ fileName: "Smart_Utility_Billing_System.pptx" })
  .then(() => console.log("Created Smart_Utility_Billing_System.pptx"))
  .catch(err => console.error("Error:", err));
