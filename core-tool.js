/* IvaBot CORE TOOL (core-tool.js) v277 - v277 - the "not found" label follows how deep the server checked (keyword_positions returns depth): "100+" or "30+". v276 - v276 - "What your page is built for" positions come from the live Google SERP, which since 2026-12-16 stops at 30 results (Google asks for sign-in from page 4). A keyword not found there now shows "30+" instead of "100+". v275 - v275 - supabase-js pinned to 2.120.1 with an integrity check. v274 - removed addresses of switched-off Make scenarios (old checkout, audit and chat hooks); nothing called them. v273 - a run started from the dashboard is charged there, before any paid call, and arrives with the charge as iva_charge; the tool uses that charge instead of taking a second credit. Every Claude and DataForSEO call is now checked against the credits actually taken on the server. Earlier, v272 - faster audit, same data. The page analysis asks core-gpt for effort low (A/B on 3 pages Dec 15: 20-35% faster, same fields and keywords, and no cut-off answers). The backlinks, robots.txt and sitemap checks start as soon as the page is read; the market lookup runs beside the page analysis; the live positions of the page keywords start together with the competitor and volume calls instead of after them. Earlier, v271 - three fixes after a November audit came back half empty. The meta description is read from inside one meta tag, so a page that writes content before name no longer reports a chunk of HTML as a description that is too long. When the page analysis (core-gpt) gives no answer, the tool asks once more and then stops the run and returns the credit, instead of showing a report with topic Unknown and no keywords. Search results that DataForSEO returns with a google.com domain or a google.com/goto link are no longer listed as competitors. Earlier, v270 - v270 - the Buy credits slider sends the Revshare partner code (ref_code, program_id) with the checkout request, so Make can put it into the Stripe session metadata. Empty strings when there is no partner. Earlier, v269 - v269 - a page opened with ?report= shows that report even after a reload; before, the reload restored the last audit kept in the browser, so the PDF and the screen showed another page. The PDF footer names the tool AI Readiness instead of the retired Content Coverage and links to the home page instead of /app. v268 - v268 - a PDF exported from a saved report is attached to that report's run. The saved report opened by ?report= carries its report id, the upload sends it, and upload-pdf v23 finds the run through the report row of the same account; a fresh audit sends no id and upload-pdf matches the newest run of the same page and flow instead of the newest run of any page. v267 - v267 - the charge call names the page it is for, so the wallet works the price out from the keywords stored for that page instead of trusting the number this file sends. The number is still sent and is still used when the wallet cannot price the run itself. v266 - a run that stops after the credit was taken now gives it back. charge_credit returns the id of its ledger row, the tool keeps it, and the error branch asks the credit-refund function to return that exact charge. The refund reads the account from the token, accepts one charge once and refuses a charge that belongs to someone else or is older than an hour. v265 - the sandbox reaches this tool. The flag set on the dashboard was known only to the dashboard, so a run started with iva_sandbox=1 still took a credit, still paid DataForSEO and still wrote a run row, a snapshot and a report into the live tables. The tool now reads the same key from localStorage, marks every DataForSEO call as sandbox, takes no credit and writes nothing, and it says so in the console. v264 - a page with no links records zero rather than nothing. The inner-page count already worked out zero links and zero referring domains from the page's own lists, and then wrote null into the snapshot, so the card showed a dash and read as not measured next to keywords and traffic that showed a plain zero. A missing value on an inner page is now stored as zero, which is what was counted; the home page keeps null, where an absent domain summary really does mean the number is unknown. v263 - the page itself is asked which market it serves. air-gpt v12 answers with a country code, a language and a confidence, read only from what the page shows, and returns ww when the page belongs to no single country; that answer is passed to detectLocale, which has taken it since it was written and still ranks a country-code domain and hreflang above it and ignores a low confidence. A site on a .com with no hreflang, which is most of them, therefore stops defaulting to the United States when its own text says otherwise. Nothing overrides a market already stored: the lookup returns it before any of this runs. v262 - the market belongs to the page. The lookup asks for the address of the page first and falls back to the site, so a page given its own market in the dashboard is checked in that market while its neighbours keep theirs. A page with no market anywhere keeps the one worked out from the page itself, written back under its address, and a market already stored, chosen by hand or detected on an earlier run, is never overwritten later, so positions stay comparable between runs. Aruba, Curacao and Caribbean Netherlands join the country table with the codes DataForSEO returns for them, 2533, 2531 and 2535. v261 - an inner page showed the backlinks of the whole domain. The summary endpoint answers for the domain even when the target is a page, while the itemized list and the referring domains answer for the page, which is why one run reported 12,094 links and 58 domains next to an empty list of both. An inner page now counts its own links from its own lists, so a landing page with no links of its own reads zero instead of borrowing the domain total. The home page is unchanged. v260 - the audit used to go ahead whenever the charge call failed for any reason other than an explicit refusal, so a network error or a timeout produced a free run that still cost money at DataForSEO. The run now starts only on a confirmed ok from the wallet, and says which of the two happened: not enough credits, or the charge could not be taken. v259 - a saved report opened from the dashboard now says which day it belongs to. The page carried no date at all, so an old report and a fresh one looked the same and the only way to tell them apart was the hint on the link that opened it. The date comes from the report row itself; if it cannot be read the old wording is used unchanged. v258 - the keywords the page is built for now take their position from a live SERP check through the existing keyword_positions mode, instead of being looked up in the DataForSEO Labs ranked list, where a keyword missing from the set showed a dash even when the page ranked. The fuzzy fallback in buildReportData is gone: it matched on a substring and then on word overlap above 0.5, so one keyword could carry another keyword's position and it read as fact. v257 - the audit-ready announcement now also fires on the two paths that put an existing report on screen, a page reload that restores the saved report and a stored report opened by ?report=, so the Dashboard link breathes whenever a finished audit is visible rather than only after a fresh run. The three call sites share one helper, ivaAuditReadySignal. v256 - when the finished report goes on screen the tool now announces it, by setting window.__ivaAuditReady and firing an iva-audit-ready event, which is what makes the Dashboard link in the shell nav start breathing. The announcement sits at the moment the report renders, before the snapshot and report writes, so a database failure cannot suppress it. v255 — each saved checklist item now also carries a short what-to-do line, taken from the eval suggestion or reason where the audit has one and falling back to a plain sentence, so the dashboard table can match the AI Readiness one column for column. v254 — the Core snapshot now also saves the audit checklist in p_coverage (bad: title + priority), built from the plain status fields so it cannot throw, and logged to the console. The dashboard reads it to list what to fix on the page. v253 — referring domains are now fetched in parallel with the itemized backlinks list and written into the same snapshot field, marked kind:"domain", so the dashboard can show a links tab and a domains tab. The on-screen report and the PDF are unchanged. v252 — PDF section order now matches the on-screen report exactly: SEO Score, How Your Page Ranks, What Your Page Is Built For, PR & Backlink Opportunities, Top Competitors, Page Context Summary, What's Working, Needs Improvement, Final Recommendations (previously Page Context sat near the top and Backlinks/Top Competitors sat after Needs Improvement). Pure reordering of content.push blocks; no content or logic changes. v251 — PDF now surfaces the page-level counts that the on-screen report already shows: Backlinks, Referring Domains and Ranked Keywords (the PDF block was gated behind if(false) until the real DataForSEO endpoints went live post 2026-07-01; that gate is removed so the PDF matches the screen). v250 — align PR & outreach opportunities header flush-left under Backlinks/Referring domains via new Fold headerPad prop (PR fold passes headerPad="14px 0"). v211 — AIR-style pass: rankings shown before 'built for'; data sections use AI-Readiness card style (title + Dashboard link with chart icon, metric rows value+period); backlinks page-level with collapsible PR opportunities; Export PDF/CSV removed (downloads live in dashboard). v210 — standalone tool registered as window.CoreTool, mirrors window.AIReadinessTool; whitelist-gated; embedded by the /app hub, renders only the Core tool body (no nav/select). Base v202 — CLOSED PREVIEW, whitelist-gated copy of seo-tools.js. Core report rebuilt to mirror AI Readiness order: collapsible Page Context Summary, What your page is built for, Positions (+ dashboard link), Backlink opportunities with counts (+ dashboard link), Top Competitors, then What is working / Needs improvement. Tracking over time lives in the dashboard. Live seo-tools.js untouched. Gate: window.__CORE_OPEN===true or user_id in CORE_WHITELIST. */
(function() {
const { useState, useRef, useEffect, useCallback } = React;
console.log("[IvaBot] core-tool.js v267 loaded (standalone window.CoreTool)");

/* v257: one place that announces a finished report to the shell nav, so the Dashboard link
   breathes in all three cases where a report reaches the screen: a fresh run, a page reload that
   restores the saved report, and a stored report opened by ?report=. Before this only the fresh
   run announced itself, so a reload left the link still. */
function ivaAuditReadySignal(){
  try { window.__ivaAuditReady = Date.now(); window.dispatchEvent(new Event("iva-audit-ready")); console.log("[IvaBot] audit ready signal sent"); }
  catch(e) { console.warn("[IvaBot] audit ready signal failed", e); }
}

/* Phase 3: persist the finished Core report so a page reload restores it (no re-run, no credit charge). */
var _CORE_REPORT_TTL = 24 * 60 * 60 * 1000;
function _coreReportKey(mid){ return "iva_core_report_" + (mid || "anon"); }
function saveCoreReport(mid, data){ try { localStorage.setItem(_coreReportKey(mid), JSON.stringify({ savedAt: Date.now(), data: data })); } catch(e){ console.warn("[IvaBot] saveCoreReport failed", e); } }
function loadCoreReport(mid){ try { var raw = localStorage.getItem(_coreReportKey(mid)); if(!raw) return null; var o = JSON.parse(raw); if(!o || !o.data) return null; if(Date.now() - (o.savedAt||0) > _CORE_REPORT_TTL){ localStorage.removeItem(_coreReportKey(mid)); return null; } return o.data; } catch(e){ return null; } }
function clearCoreReport(mid){ try { localStorage.removeItem(_coreReportKey(mid)); } catch(e){} }
function _hasFreshSaved(tool, mid){ try { var raw = localStorage.getItem("iva_" + tool + "_report_" + (mid || "anon")); if(!raw) return false; var o = JSON.parse(raw); return !!(o && o.data && (Date.now() - (o.savedAt||0) <= _CORE_REPORT_TTL)); } catch(e){ return false; } }
function _shellIsReload(){ try { var nav = (performance.getEntriesByType && performance.getEntriesByType("navigation")) || []; if (nav[0] && nav[0].type) return nav[0].type === "reload"; } catch(e){} try { return !!(performance.navigation && performance.navigation.type === 1); } catch(e){} return false; }

const C = {
  bg: "#FBF5FF", surface: "#ffffff", accent: "#6E2BFF", accentLight: "#f3f0fd",
  dark: "#151415", muted: "#928E95", border: "rgba(21,20,21,0.08)",
  borderMid: "rgba(21,20,21,0.12)", green: "#22C55E", red: "#EF4444",
  card: "#F0EAFF", cardBorder: "rgba(110,43,255,0.08)", numBg: "#6E2BFF",
  hoverBorder: "rgba(110,43,255,0.2)", hoverShadow: "0 0 0 1px rgba(110,43,255,0.2), 0 8px 32px rgba(110,43,255,0.1)",
};
const IVA_SLIDER_HOOK = "https://empuzslozakbicmenxfo.supabase.co/functions/v1/slider-checkout";
const PRICES = {
  core_mini: "price_1TRW63CSobSUMDpsb9WZX43S", core_starter: "price_1TRW64CSobSUMDpsj0fv4qcF",
  core_medium: "price_1TRW65CSobSUMDps9FLZFeWr", core_large: "price_1TRW66CSobSUMDpssplRetEW",
  builder_mini: "price_1TRW66CSobSUMDpsz0UdNHJe", builder_starter: "price_1TRW67CSobSUMDpsKzxfLS0Q",
  builder_medium: "price_1TRW68CSobSUMDpsj0xSLn8V", builder_large: "price_1TRW69CSobSUMDpsciUhcixl",
  coverage_mini: "price_1TRW69CSobSUMDpsiguRv6up", coverage_starter: "price_1TRW6ACSobSUMDpsJEm6EIIt",
  coverage_medium: "price_1TRW6BCSobSUMDpsXHmnRn30", coverage_large: "price_1TRW6CCSobSUMDps7Nr1kYXp"
};
const SESSIONS_MAP = { mini: 5, starter: 15, medium: 30, large: 60 };
const PACKS_NEW = [
  { instrument: "core", label: "Core Audit", packs: [
    { n: "Mini", p: "5", sessions: 5, tier: "mini" },
    { n: "Starter", p: "12", sessions: 15, tier: "starter", popular: true, save: "20%" },
    { n: "Medium", p: "21", sessions: 30, tier: "medium", save: "30%" },
    { n: "Large", p: "34", sessions: 60, tier: "large", save: "43%" }
  ]},
  { instrument: "coverage", label: "Coverage & AI Readiness", packs: [
    { n: "Mini", p: "5", sessions: 5, tier: "mini" },
    { n: "Starter", p: "12", sessions: 15, tier: "starter", popular: true, save: "20%" },
    { n: "Medium", p: "21", sessions: 30, tier: "medium", save: "30%" },
    { n: "Large", p: "34", sessions: 60, tier: "large", save: "43%" }
  ]},
  { instrument: "builder", label: "Content Builder", packs: [
    { n: "Mini", p: "5", sessions: 5, tier: "mini" },
    { n: "Starter", p: "12", sessions: 15, tier: "starter", popular: true, save: "20%" },
    { n: "Medium", p: "21", sessions: 30, tier: "medium", save: "30%" },
    { n: "Large", p: "34", sessions: 60, tier: "large", save: "43%" }
  ]}
];

/* ═══ PRIMITIVES ═══ */
/* Decode HTML entities like &amp; &quot; &#039; &lt; &gt; into plain characters.
   Uses a textarea so the browser does the work natively (covers all named/numeric entities). */
const decodeHTML = (s) => {
  if (typeof s !== "string" || !s) return s;
  if (!s.includes("&")) return s;
  const ta = document.createElement("textarea");
  ta.innerHTML = s;
  return ta.value;
};
const ScoreRing = ({ score, size = 92 }) => { const r = (size - 10) / 2, circ = 2 * Math.PI * r, off = circ - (score / 100) * circ, co = score >= 80 ? "#9B7AE6" : score >= 50 ? "#D4A0E8" : "#E2D4F5", lb = score >= 80 ? "Strong" : score >= 50 ? "Moderate" : "Weak"; return (<div style={{ position: "relative", width: size, height: size, flexShrink: 0 }}><svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}><circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(21,20,21,0.05)" strokeWidth="6" /><circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={co} strokeWidth="6" strokeDasharray={circ} strokeDashoffset={off} strokeLinecap="round" style={{ transition: "stroke-dashoffset 1.4s cubic-bezier(0.4,0,0.2,1)" }} /></svg><div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}><span style={{ fontSize: 22, fontWeight: 700, color: C.dark }}>{score}</span><span style={{ fontSize: 9, fontWeight: 700, color: "#9B7AE6", marginTop: 1 }}>{lb}</span></div></div>); };
const Tip = ({ text, children }) => {
  const [s, setS] = useState(false);
  const ref = useRef(null);
  const [coords, setCoords] = useState({ top: 0, left: 0, above: true });
  const updatePos = () => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const tipW = 260, above = rect.top > 160, vw = window.innerWidth;
    let left = rect.left;
    if (left + tipW > vw - 10) left = vw - tipW - 10;
    if (left < 10) left = 10;
    setCoords({ top: above ? rect.top - 8 : rect.bottom + 8, left, above });
  };
  return (<span ref={ref} style={{ position: "relative", display: "inline-flex", alignItems: "center" }}
    onMouseEnter={() => { updatePos(); setS(true); }}
    onMouseLeave={() => setS(false)}>
    {children}
    {s && ReactDOM.createPortal(
      <span style={{
        position: "fixed", top: coords.top, left: coords.left,
        transform: coords.above ? "translateY(-100%)" : "none",
        background: C.surface, color: C.dark, padding: "10px 14px", borderRadius: 10,
        fontSize: 11, lineHeight: 1.5, width: 260, maxWidth: "85vw", zIndex: 99999,
        fontWeight: 400, boxShadow: "0 4px 24px rgba(0,0,0,0.14)",
        border: `1px solid ${C.border}`, pointerEvents: "none",
        whiteSpace: "normal", wordBreak: "break-word", textAlign: "left"
      }}>{text}</span>,
      document.body
    )}
  </span>);
};
const QM = ({ text }) => (<Tip text={text}><span style={{ width: 16, height: 16, borderRadius: "50%", border: `1px solid ${C.borderMid}`, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 9, color: C.muted, cursor: "help", marginLeft: 4, flexShrink: 0, verticalAlign: "top", position: "relative", top: -1 }}>?</span></Tip>);
const CopyBtn = ({ text }) => { const [c, setC] = useState(false); return (<button onClick={() => { navigator.clipboard?.writeText(text); setC(true); setTimeout(() => setC(false), 1500); }} style={{ fontSize: 10, fontWeight: 600, color: c ? "#9B7AE6" : C.accent, background: "none", border: "none", cursor: "pointer", fontFamily: "inherit", padding: "2px 6px" }}>{c ? "Copied!" : "Copy"}</button>); };

/* Hover card wrapper */
const HoverCard = ({ children, style = {} }) => (<div style={{ borderRadius: 10, border: `1px solid ${C.border}`, background: C.surface, transition: "box-shadow 0.3s, border-color 0.3s", cursor: "default", ...style }} onMouseEnter={e => { e.currentTarget.style.borderColor = C.hoverBorder; e.currentTarget.style.boxShadow = C.hoverShadow; }} onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.boxShadow = "none"; }}>{children}</div>);

const Fold = ({ title, children, open: d = false, borderColor, headerBg, titleColor, count, headerExtra, titleSize, headerPad }) => {
  const [o, setO] = useState(d);
  return (<div style={{ borderRadius: 12, border: `1px solid ${borderColor || C.border}`, overflow: "hidden", background: C.surface }}>
    <button onClick={() => setO(!o)} style={{ width: "100%", padding: headerPad || "14px 16px", background: headerBg || "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between", fontFamily: "'DM Sans',sans-serif" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}><span style={{ fontSize: titleSize || 14, fontWeight: 700, color: titleColor || C.dark }}>{title}</span>{count != null && <span style={{ fontSize: 11, fontWeight: 600, color: titleColor ? "rgba(255,255,255,0.7)" : C.muted, background: titleColor ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.5)", padding: "2px 8px", borderRadius: 10 }}>{count}</span>}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>{headerExtra && <span onClick={e => e.stopPropagation()} style={{ cursor: "default" }}>{headerExtra}</span>}<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={titleColor || C.muted} strokeWidth="2" strokeLinecap="round" style={{ transform: o ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.3s ease", flexShrink: 0 }}><polyline points="6 9 12 15 18 9" /></svg></div>
    </button>
    <div style={{ display: "grid", gridTemplateRows: o ? "1fr" : "0fr", opacity: o ? 1 : 0, transition: "grid-template-rows 0.7s cubic-bezier(0.16,1,0.3,1), opacity 0.5s ease" }}>
      <div style={{ overflow: "hidden" }}>
        <div style={{ padding: "0 16px 16px", borderTop: `1px solid ${borderColor || C.border}` }}>{children}</div>
      </div>
    </div>
  </div>);
};

const WorkingItem = ({ title, content }) => { const [o, setO] = useState(false); return (<div style={{ borderRadius: 10, border: `1px solid ${C.cardBorder}`, overflow: "hidden", background: C.surface }}><button onClick={() => setO(!o)} style={{ width: "100%", padding: "11px 14px", background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 8, fontFamily: "'DM Sans',sans-serif" }}><span style={{ color: "#9B7AE6", flexShrink: 0, fontSize: 13, fontWeight: 600 }}>✓</span><span style={{ fontSize: 13, fontWeight: 600, color: C.dark, flex: 1, textAlign: "left" }}>{title}</span><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={C.muted} strokeWidth="2" strokeLinecap="round" style={{ transform: o ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.2s", flexShrink: 0 }}><polyline points="6 9 12 15 18 9" /></svg></button>{o && <div style={{ padding: "0 14px 14px", borderTop: `1px solid ${C.cardBorder}` }}><div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 10 }}>{content}</div></div>}</div>); };

/* Unified block — Current value. borderColor determines green/red/grey */
const InfoBlock = ({ label, value, borderColor }) => {
  const hColorMap = { H1: { color: "#6E2BFF", bg: "rgba(110,43,255,0.08)" }, H2: { color: "#9B7AE6", bg: "rgba(155,122,230,0.08)" }, H3: { color: "#B89CF0", bg: "rgba(184,156,240,0.12)" } };
  const renderLine = (line, i) => {
    const hMatch = line.match(/^(H[1-3]):\s*(.*)/);
    if (hMatch) {
      const lv = hMatch[1], text = hMatch[2];
      const isBroken = text.includes("⚠");
      const hc = hColorMap[lv] || hColorMap.H2;
      return (<div key={i} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12.5, fontWeight: 500, color: isBroken ? C.accent : C.dark, padding: "2px 0" }}>
        <span style={{ fontSize: 9, fontWeight: 600, color: isBroken ? C.accent : hc.color, background: isBroken ? "rgba(110,43,255,0.08)" : hc.bg, padding: "2px 5px", borderRadius: 3, minWidth: 22, textAlign: "center", flexShrink: 0 }}>{lv}</span>
        <span>{text}</span>
      </div>);
    }
    return <div key={i} style={{ padding: "2px 0" }}>{line}</div>;
  };
  return (<div style={{ padding: "10px 14px", borderRadius: 8, background: C.surface, border: `1px solid ${borderColor || C.border}` }}><div style={{ fontSize: 10, fontWeight: 600, color: C.muted, marginBottom: 3 }}>{label}</div><div style={{ fontSize: 13, fontWeight: 500, color: C.dark, lineHeight: 1.5 }}>{typeof value === "string" ? value.split("\n").map(renderLine) : value}</div></div>);
};
/* Unified explanation — sireneviy bg, used for both "why good" and "why bad" */
const ExplainBlock = ({ label, text }) => (<div style={{ padding: "10px 14px", borderRadius: 8, background: C.card, border: `1px solid ${C.cardBorder}` }}><div style={{ fontSize: 10, fontWeight: 600, color: C.muted, marginBottom: 2 }}>{label || "Details"}</div><div style={{ fontSize: 12, color: C.dark, lineHeight: 1.5 }}>{text}</div></div>);
/* Stat card — white bg, colored border */
const StatCard = ({ number, label, desc, borderColor }) => (<div style={{ padding: 14, borderRadius: 10, background: C.surface, border: `1px solid ${borderColor || C.border}`, flex: 1 }}><div style={{ fontSize: typeof number === "string" && number.length > 5 ? 16 : 24, fontWeight: 700, color: C.dark, marginBottom: 2 }}>{number}</div><div style={{ fontSize: 11, fontWeight: 600, color: C.dark, marginBottom: 4 }}>{label}</div><div style={{ fontSize: 11, color: C.muted, lineHeight: 1.4 }}>{desc}</div></div>);
/* Social — white bg, normal text */
const SOCIAL_URLS = { Facebook: "https://facebook.com", Instagram: "https://instagram.com", LinkedIn: "https://linkedin.com", "X (Twitter)": "https://x.com", YouTube: "https://youtube.com", TikTok: "https://tiktok.com", Pinterest: "https://pinterest.com", Threads: "https://threads.net" };
const SocialBadge = ({ name, url }) => (<a href={url || SOCIAL_URLS[name] || "#"} target="_blank" rel="noopener noreferrer" style={{ padding: "8px 14px", borderRadius: 8, background: C.surface, border: `1px solid ${C.border}`, textDecoration: "none", display: "inline-block", transition: "border-color 0.2s, box-shadow 0.2s", cursor: "pointer" }} onMouseEnter={e => { e.currentTarget.style.borderColor = C.hoverBorder; e.currentTarget.style.boxShadow = C.hoverShadow; }} onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.boxShadow = "none"; }}><span style={{ fontSize: 12, fontWeight: 500, color: C.dark }}>{name}</span></a>);
const NumBadge = ({ n }) => { const colors = ["#9B7AE6", "#B89CF0", "#D4A0E8"]; const c = colors[(n - 1) % colors.length]; return (<span style={{ width: 22, height: 22, borderRadius: "50%", background: `${c}18`, color: c, fontSize: 10, fontWeight: 700, display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{n}</span>); };

/* Problem Card — purple accent border, bot explains inside */
const PRIO={critical:{label:"Critical",color:"#6E2BFF",bg:"rgba(110,43,255,0.08)"},important:{label:"Important",color:"#9B7AE6",bg:"rgba(155,122,230,0.08)"},nice:{label:"Nice to have",color:"#B89CF0",bg:"rgba(184,156,240,0.08)"}};
const ProblemCard = ({ title, why, currentLabel, current, suggestions, sugLabel, showCopy = true, links, serpSnippet, soft, priority }) => { const [o, setO] = useState(false); const pr=PRIO[priority]||PRIO.important; return (<div style={{ borderRadius: 12, border: soft?"1px solid rgba(110,43,255,0.12)":"1px solid rgba(110,43,255,0.25)", overflow: "hidden", background: C.surface }}><button onClick={() => setO(!o)} style={{ width: "100%", padding: "13px 16px", background: C.surface, border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 10, fontFamily: "'DM Sans',sans-serif" }}><div style={{ width: 6, height: 6, borderRadius: "50%", background: pr.color, flexShrink: 0 }} /><span style={{ fontSize: 13, fontWeight: 600, color: C.dark, flex: 1, textAlign: "left" }}>{title}</span><span style={{fontSize:9,fontWeight:600,color:pr.color,background:pr.bg,padding:"3px 8px",borderRadius:6,textTransform:"uppercase",letterSpacing:"0.5px",flexShrink:0}}>{pr.label}</span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.muted} strokeWidth="2" strokeLinecap="round" style={{ transform: o ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.2s", flexShrink: 0 }}><polyline points="6 9 12 15 18 9" /></svg></button>{o && (<div style={{ padding: "0 16px 16px", borderTop: `1px solid ${C.cardBorder}` }}><div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 12 }}>
  {serpSnippet && <SerpSnippet url={serpSnippet.url} title={serpSnippet.title} desc={serpSnippet.desc} hideDesc={serpSnippet.hideDesc} />}
  {current && <InfoBlock label={currentLabel || "Current"} value={current} borderColor="rgba(110,43,255,0.15)" />}
  {why && <BotNote inline text={why} />}
  {suggestions?.length > 0 && <div><div style={{ fontSize: 10, fontWeight: 600, color: C.muted, marginBottom: 6 }}>{sugLabel || "Suggested"}</div><div style={{ display: "flex", flexDirection: "column", gap: 5 }}>{suggestions.map((s, i) => showCopy ? (<HoverCard key={i} style={{ padding: "9px 12px" }}><span style={{ fontSize: 12.5, color: C.dark, fontWeight: 500, display: "block", marginBottom: 4 }}>{s}</span><CopyBtn text={s} /></HoverCard>) : (<div key={i} style={{ padding: "9px 12px", borderRadius: 10, border: `1px solid ${C.border}`, background: C.surface, fontSize: 12.5, color: C.dark, fontWeight: 500 }}>{s}</div>))}</div></div>}
  {links?.length > 0 && <div><div style={{ fontSize: 10, fontWeight: 600, color: C.muted, marginBottom: 6 }}>Learn more</div>{links.map((l, i) => (<a key={i} href={l.url} target="_blank" rel="noopener noreferrer" style={{ display: "block", fontSize: 12, color: C.accent, marginBottom: 4, textDecoration: "none" }}>{l.label} →</a>))}</div>}
</div></div>)}</div>); };

const LBar = ({ step, total, text }) => { const p = ((step + 1) / total) * 100; return (<div style={{ padding: "14px 16px", background: C.surface, borderRadius: 10, border: `1px solid ${C.border}` }}><div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}><span style={{ fontSize: 12, fontWeight: 500, color: C.dark }}>{text}</span><span style={{ fontSize: 11, fontWeight: 600, color: C.accent }}>{Math.round(p)}%</span></div><div style={{ height: 4, background: "rgba(110,43,255,0.08)", borderRadius: 100, overflow: "hidden" }}><div style={{ height: "100%", background: C.accent, borderRadius: 100, width: `${p}%`, transition: "width 0.5s ease" }} /></div></div>); };

/* ═══ CHAT BUBBLES (Builder style) ═══ */
const BL = ({s=16}) => (<svg width={s} height={Math.round(s*0.81)} viewBox="0 0 66 58" fill="none" style={{flexShrink:0,opacity:0.35}}><path d="M63 44.4C61 50.8 61 52.7 56.4 54L33.5 58c-.7-4.6 2.3-8.9 6.7-9.6L63 44.4z" fill="#6E2BFF"/><path fillRule="evenodd" d="M46.3.1c1.7-.3 3.5 0 5 .8l9.4 4.8c2.8 1.4 4.5 4.3 4.5 7.5v21.2c0 4.1-2.9 7.6-6.8 8.3L18.9 49.4c-1.7.3-3.4 0-5-.8L4.5 43.8C1.7 42.4 0 39.5 0 36.3V15.1C0 11 2.9 7.5 6.8 6.9L46.3.1zM16.3 16.4c-4.5 0-8.2 3.7-8.2 8.4s3.7 8.4 8.2 8.4 8.2-3.7 8.2-8.4-3.7-8.4-8.2-8.4zm32.6 0c-4.5 0-8.2 3.7-8.2 8.4s3.7 8.4 8.2 8.4 8.2-3.7 8.2-8.4-3.6-8.4-8.2-8.4z" fill="#6E2BFF"/></svg>);
const UA = ({n}) => <div style={{width:20,height:20,borderRadius:"50%",background:C.accent,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><span style={{fontSize:10,fontWeight:700,color:"#fff"}}>{(n||"U")[0].toUpperCase()}</span></div>;
const BB = ({children}) => <div style={{display:"flex",flexDirection:"column",alignItems:"flex-start",maxWidth:"90%",alignSelf:"flex-start"}}><div style={{marginBottom:3,marginLeft:2}}><BL s={16}/></div><div style={{padding:"10px 14px",borderRadius:"4px 12px 12px 12px",background:C.surface,border:`1px solid ${C.border}`,fontSize:13,color:C.dark,lineHeight:1.5}}>{children}</div></div>;
const UB = ({children,n}) => <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",maxWidth:"80%",alignSelf:"flex-end"}}><div style={{marginBottom:3,marginRight:2}}><UA n={n}/></div><div style={{padding:"8px 14px",borderRadius:"12px 4px 12px 12px",background:C.accent,fontSize:13,color:"#fff"}}>{children}</div></div>;

/* ═══ Responsive hook ═══ */
const useIsMobile = () => { const [m,sm] = useState(window.innerWidth < 1024); useEffect(() => { const h = () => sm(window.innerWidth < 1024); window.addEventListener("resize",h); return () => window.removeEventListener("resize",h); },[]); return m; };

/* ═══ Reveal on scroll ═══ */
const RevealBlock = ({children, delay=0}) => { const ref = useRef(null); const [vis, setVis] = useState(false); useEffect(() => { const el = ref.current; if(!el) return; const obs = new IntersectionObserver(([e]) => { if(e.isIntersecting){ setVis(true); obs.unobserve(el); } }, {threshold:0.08}); obs.observe(el); return () => obs.disconnect(); },[]); return <div ref={ref} style={{opacity:vis?1:0,transform:vis?"translateY(0)":"translateY(28px)",transition:`opacity 0.6s cubic-bezier(0.16,1,0.3,1) ${delay}s, transform 0.6s cubic-bezier(0.16,1,0.3,1) ${delay}s`}}>{children}</div>; };

/* ═══ Loading & Placeholder panels ═══ */
const LoadingPanel = ({text}) => <div style={{minHeight:"calc(100vh - 130px)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:40}}><div style={{width:40,height:40,borderRadius:"50%",border:"3px solid rgba(110,43,255,0.1)",borderTopColor:C.accent,animation:"spin 0.8s linear infinite",marginBottom:16}}/><div style={{fontSize:13,fontWeight:500,color:C.dark,marginBottom:4}}>{text||"Analyzing..."}</div><div style={{fontSize:12,color:C.muted}}>This usually takes a few seconds</div><style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style></div>;
const AuditPlaceholder = () => <div style={{minHeight:"calc(100vh - 180px)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:40}}><div style={{width:64,height:64,borderRadius:16,background:"rgba(110,43,255,0.06)",display:"flex",alignItems:"center",justifyContent:"center",marginBottom:20}}><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#6E2BFF" strokeWidth="1.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></div><div style={{fontSize:18,fontWeight:700,color:C.dark,marginBottom:8}}>Your SEO audit will appear here</div><div style={{fontSize:13,color:C.muted,lineHeight:1.6,textAlign:"center",maxWidth:340,marginBottom:24}}>I'll scan your page and show you exactly what to fix — so you rank higher and get more traffic.</div><div style={{display:"flex",flexDirection:"column",gap:10,width:"100%",maxWidth:340}}>{[{n:"1",t:"Paste your URL",d:"I pull your page and analyze it against Google's ranking factors"},{n:"2",t:"SERP & SEO analysis",d:"I check title, meta, headings, links, speed, and how Google sees your page"},{n:"3",t:"Full report + AI fixes",d:"Prioritized issues with specific fixes you can apply right away"}].map((s,i)=><div key={i} style={{display:"flex",alignItems:"flex-start",gap:10,padding:"10px 14px",borderRadius:10,background:"rgba(110,43,255,0.04)",border:"1px solid rgba(110,43,255,0.08)"}}><div style={{width:24,height:24,borderRadius:"50%",background:"rgba(155,122,230,0.12)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginTop:2}}><span style={{fontSize:11,fontWeight:700,color:"#9B7AE6"}}>{s.n}</span></div><div><div style={{fontSize:12,fontWeight:600,color:C.dark}}>{s.t}</div><div style={{fontSize:11,color:C.muted,lineHeight:1.4}}>{s.d}</div></div></div>)}</div></div>;

/* ═══ Mobile Tab Switcher ═══ */
const MobileTab = ({active, onSwitch, hasReport}) => {
  if(!hasReport) return null;
  return <div style={{display:"flex",gap:0,background:"rgba(21,20,21,0.04)",borderRadius:10,padding:3,margin:"0 16px 8px"}}>
    <button onClick={()=>onSwitch("chat")} style={{flex:1,padding:"8px 0",borderRadius:8,border:"none",fontSize:12,fontWeight:600,fontFamily:"'DM Sans',sans-serif",cursor:"pointer",background:active==="chat"?C.surface:"transparent",color:active==="chat"?C.dark:C.muted,boxShadow:active==="chat"?"0 1px 3px rgba(0,0,0,0.06)":"none"}}>Chat</button>
    <button onClick={()=>onSwitch("report")} style={{flex:1,padding:"8px 0",borderRadius:8,border:"none",fontSize:12,fontWeight:600,fontFamily:"'DM Sans',sans-serif",cursor:"pointer",background:active==="report"?C.surface:"transparent",color:active==="report"?C.dark:C.muted,boxShadow:active==="report"?"0 1px 3px rgba(0,0,0,0.06)":"none"}}>Report</button>
  </div>;
};

function valUrl(raw) { let s = raw.trim(); if (!s) return { ok: false, e: "Paste a URL to start." }; const m = s.match(/https?:\/\/[^\s<>"{}|\\^`[\]]+/i); if (m) s = m[0]; else { const d = s.match(/[a-zA-Z0-9][-a-zA-Z0-9]*\.[a-zA-Z]{2,}[^\s]*/); if (d) s = "https://" + d[0]; else return { ok: false, e: "Need a URL like https://example.com" }; } s = s.replace(/\s+/g, ""); if (!s.startsWith("http")) s = "https://" + s; try { const u = new URL(s); if (!u.hostname.includes(".")) return { ok: false, e: "Not valid." }; return { ok: true, url: u.href }; } catch { return { ok: false, e: "Not valid." }; } }
const CompBadge = ({ level }) => { const map = { Low: { color: "#9B7AE6", bg: "rgba(155,122,230,0.08)" }, Medium: { color: "#D4A0E8", bg: "rgba(212,160,232,0.08)" }, High: { color: C.accent, bg: "rgba(110,43,255,0.08)" } }; const s = map[level] || map.Medium; return <span style={{ fontSize: 11, fontWeight: 600, color: s.color, background: s.bg, padding: "3px 10px", borderRadius: 20 }}>{level}</span>; };

/* ═══ CONFIG ═══ */
const USE_MOCK = false;
/* July-1 flip flags — single source of truth. Flip to true on the day; revert to false = rollback. */
window.IVA_FLAGS = window.IVA_FLAGS || { backlinksLive: false, toolsOpen: false };
const CORS_PROXY = "https://empuzslozakbicmenxfo.supabase.co/functions/v1/fetch-page";
const SUPABASE_URL = "https://empuzslozakbicmenxfo.supabase.co";
/* v256: the sandbox reaches the tool. The dashboard sets the flag and keeps it in localStorage under iva_sbx, and
   the tool runs on the same origin, so it reads the same key. In this mode DataForSEO answers from its sandbox,
   no credit is taken and no run, snapshot or report is written. */
async function ivaCoreRefund(ledgerId, reason) { if (!ledgerId) return null; try { const r = await fetch(SUPABASE_URL + "/functions/v1/credit-refund", { method: "POST", headers: { "Content-Type": "application/json", "Authorization": "Bearer " + (await ivaAuthToken()), "apikey": SUPABASE_KEY }, body: JSON.stringify({ ledger_id: ledgerId, reason: reason || "the run produced nothing" }) }); const d = await r.json(); if (d && d.ok) console.log("[IvaBot] credit returned:", d.refunded, "balance", d.balance); else console.warn("[IvaBot] the credit was not returned:", d && d.reason); return d; } catch(e) { console.warn("[IvaBot] refund call failed", e); return null; } }
const IVA_CORE_SBX = (function(){ try { if (/[?&]iva_sandbox=1/.test(location.search)) return true; if (/[?&]iva_sandbox=0/.test(location.search)) return false; return localStorage.getItem("iva_sbx") === "1"; } catch(e) { return false; } })();
if (IVA_CORE_SBX) { console.warn("[IvaBot] SANDBOX mode is on: DataForSEO answers are test data, no credit is charged and no row is written. Open the dashboard with ?iva_sandbox=0 to turn it off.");
  if (typeof window !== "undefined" && !window.__ivaSbxFetch) { window.__ivaSbxFetch = 1; const _ivaLiveFetch = window.fetch.bind(window);
    window.fetch = function(u, o) { try { if (String(u).indexOf("/functions/v1/dataforseo-proxy") >= 0 && o && typeof o.body === "string") { const b = JSON.parse(o.body); if (b && !b.sandbox) { b.sandbox = true; o = Object.assign({}, o, { body: JSON.stringify(b) }); } } } catch(e) { console.warn("[IvaBot] a request could not be marked as sandbox:", e); } return _ivaLiveFetch(u, o); };
    console.warn("[IvaBot] every DataForSEO call from this page now goes to the sandbox"); } }
const CORE_GPT = SUPABASE_URL + "/functions/v1/core-gpt";
const AIR_GPT = SUPABASE_URL + "/functions/v1/air-gpt"; /* migrated from Make (audit + chat hooks, now removed) */
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVtcHV6c2xvemFrYmljbWVueGZvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM4MjM0MDEsImV4cCI6MjA3OTM5OTQwMX0.d89Kk93fqL77Eq6jHGS5TdPzaWsWva632QoS4aPOm9E";

/* IvaBot security step 1: send the logged-in user's session token instead of the anon key.
   Falls back to the anon key if no session, so this change is non-breaking on its own. */
async function ivaAuthToken(){try{if(window.__supabase){const{data:{session}}=await window.__supabase.auth.getSession();if(session&&session.access_token)return session.access_token;}}catch(e){}return SUPABASE_KEY;}


/* Get user info — Supabase Auth (with fallback to window globals set by Dashboard) */
function getMemberInfo() {
  return new Promise(async (resolve) => {
    /* Try window globals first (set by Dashboard Dash 12) */
    if (window.__memberId) {
      resolve({ id: window.__memberId, name: window.__memberFirst || null });
      return;
    }
    /* Load Supabase SDK if not present and check auth session */
    try {
      if (!window.supabase) {
        await new Promise((res, rej) => {
          const s = document.createElement("script");
          s.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.1/dist/umd/supabase.min.js"; s.integrity = "sha384-V+KTTH5qFQ2FKXkwDJbJkd5KhuoOBeWMCGwL6IS/ahG129RyLqS6OGJVfo2DPCyJ"; s.crossOrigin = "anonymous";
          s.onload = res; s.onerror = rej;
          document.head.appendChild(s);
        });
      }
      if (!window.__supabase && window.supabase) {
        window.__supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
      }
      if (window.__supabase) {
        const { data: { session } } = await window.__supabase.auth.getSession();
        if (session?.user) {
          const u = session.user;
          window.__memberId = u.id;
          window.__userId = u.id;
          resolve({ id: u.id, name: u.user_metadata?.first_name || String(u.user_metadata?.full_name || u.user_metadata?.name || "").trim().split(/\s+/)[0] || null });
          return;
        }
      }
    } catch(e) { console.log("[IvaBot] Auth check error:", e); }
    /* Wait for globals to appear (Dashboard may still be loading) */
    let attempts = 0;
    function check() {
      attempts++;
      if (window.__memberId) {
        resolve({ id: window.__memberId, name: window.__memberFirst || null });
      } else if (attempts < 30) {
        setTimeout(check, 200);
      } else {
        resolve({ id: null, name: null });
      }
    }
    check();
  });
}

/* Fetch credits from Supabase — lookup by user_id first, then member_id */
async function fetchCredits(userId) {
  if (!userId) return { core: 0, builder: 0, coverage: 0 };
  try {
    /* Try user_id (UUID from Supabase Auth) */
    let res = await fetch(`${SUPABASE_URL}/rest/v1/usage?user_id=eq.${userId}&select=*`, {
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${await ivaAuthToken()}` }
    });
    let rows = res.ok ? await res.json() : [];
    /* Fallback to member_id for backward compat */
    if (rows.length === 0) {
      res = await fetch(`${SUPABASE_URL}/rest/v1/usage?member_id=eq.${userId}&select=*`, {
        headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${await ivaAuthToken()}` }
      });
      rows = res.ok ? await res.json() : [];
    }
    if (rows.length > 0) {
      const u = rows[0];
      return {
        core: Math.max(0, (u.core_limit || 0) - (u.core_used || 0)),
        builder: Math.max(0, (u.builder_limit || 0) - (u.builder_used || 0)),
        coverage: Math.max(0, (u.coverage_limit || 0) - (u.coverage_used || 0))
      };
    }
  } catch(e) { console.log("Credits fetch error:", e); }
  return { core: 0, builder: 0, coverage: 0 };
}

/* ═══ SEO PARSER ═══ */
/* v91: detectLocale — TLD + html lang → DataForSEO location_code/language_code */
/* v92: + hreflang priority (most precise — site self-declares target region) */
/* ═══ geo signal helpers (currency / phone / script) — non-English locale detection ═══ */
function scanCurrencies(text){ if(!text) return []; var t=(" "+text+" ").toLowerCase().slice(0,8000); var CUR={ "\u20b4":"ua","\u0433\u0440\u043d":"ua","uah":"ua","\u20bd":"ru","\u0440\u0443\u0431":"ru","rub":"ru","\u20b8":"kz","\u0442\u04a3\u0433":"kz","kzt":"kz","byn":"by","z\u0142":"pl","pln":"pl","\u043b\u0432":"bg","bgn":"bg","\u20be":"ge","gel":"ge","\u0586":"am","amd":"am","\u20bc":"az","azn":"az","uzs":"uz","\u0441\u045e\u043c":"uz","\u20ba":"tr","try":"tr","lei":"ro","ron":"ro","k\u010d":"cz","czk":"cz","huf":"hu","\u20aa":"il","ils":"il","\ufdfc":"sa","sar":"sa","aed":"ae","r$":"br","brl":"br","\u20b9":"in","inr":"in","\u20a9":"kr","krw":"kr" }; var out={}; for(var k in CUR){ if(t.indexOf(k)>=0) out[CUR[k]]=1; } return Object.keys(out); }
function scanPhones(text){ if(!text) return []; var t=text.slice(0,8000); var P=[[/\+380/,"ua"],[/\+375/,"by"],[/\+77\d{2}/,"kz"],[/\+7[\s\-(]*[489]\d{2}/,"ru"],[/\+48/,"pl"],[/\+40/,"ro"],[/\+359/,"bg"],[/\+90/,"tr"],[/\+995/,"ge"],[/\+374/,"am"],[/\+994/,"az"],[/\+998/,"uz"],[/\+370/,"lt"],[/\+371/,"lv"],[/\+372/,"ee"],[/\+972/,"il"],[/\+971/,"ae"],[/\+966/,"sa"],[/\+420/,"cz"],[/\+351/,"pt"],[/\+30\d/,"gr"],[/\+49/,"de"],[/\+33/,"fr"],[/\+34/,"es"],[/\+39/,"it"],[/\+44/,"gb"],[/\+81/,"jp"],[/\+82/,"kr"],[/\+86/,"cn"],[/\+55/,"br"],[/\+36/,"hu"],[/\+31/,"nl"]]; var out=[]; for(var i=0;i<P.length;i++){ if(P[i][0].test(t)){ if(out.indexOf(P[i][1])<0) out.push(P[i][1]); } } return out; }
function scriptLang(text){ if(!text) return null; var t=text.slice(0,4000); var cyr=0,greek=0,kana=0,hangul=0,han=0,arab=0,hebrew=0; for(var i=0;i<t.length;i++){ var c=t.charCodeAt(i); if(c>=0x0400&&c<=0x04FF)cyr++; else if(c>=0x0370&&c<=0x03FF)greek++; else if(c>=0x3040&&c<=0x30FF)kana++; else if(c>=0xAC00&&c<=0xD7A3)hangul++; else if(c>=0x4E00&&c<=0x9FFF)han++; else if(c>=0x0600&&c<=0x06FF)arab++; else if(c>=0x0590&&c<=0x05FF)hebrew++; } var nl=cyr+greek+kana+hangul+han+arab+hebrew; if(nl<8) return null; /* 2026-12: non-Latin letters must be a real share of the text. An English page with a language picker ("Українська") was read as Ukrainian and measured against Ukraine. */ var lat=(t.match(/[A-Za-z\u00C0-\u024F]/g)||[]).length; if(nl<0.2*(nl+lat)) return null; if(kana>0) return "ja"; if(hangul>0) return "ko"; if(cyr>=greek&&cyr>=arab&&cyr>=hebrew&&cyr>=han){ if(/[\u0456\u0457\u0454\u0491]/i.test(t)) return "uk"; return "ru"; } if(greek>0) return "el"; if(arab>0) return "ar"; if(hebrew>0) return "he"; if(han>0) return "zh"; return null; }

/* v259: textLang - language of the page TEXT for Latin-script languages. scriptLang only
   separates alphabets, so English and Romanian look identical to it and the language was
   taken from the markup, which is how an English page on a .xyz domain was measured against
   Romania. Returns null when unsure, so the old chain still runs. */
function textLang(text){
  if(!text) return null;
  var t=(" "+String(text).toLowerCase().replace(/[^a-z\u00c0-\u024f]+/g," ")+" ");
  var W={
    en:[" the "," and "," you "," your "," for "," with "," this "," that "," from "," are "," how "," what "," free "," about "," page "," site "],
    ro:[" si "," pentru "," este "," care "," din "," cu "," nu "," mai "," despre "," toate "," acest "," sunt "],
    es:[" que "," para "," con "," los "," las "," una "," por "," del "," como "," mas "],
    fr:[" les "," des "," pour "," avec "," vous "," dans "," sur "," est "," une "," plus "],
    de:[" und "," der "," die "," das "," mit "," fur "," sie "," nicht "," auch "," oder "],
    it:[" per "," che "," con "," del "," una "," non "," sono "," come "," alla "],
    nl:[" van "," een "," het "," voor "," met "," niet "," zijn "," ook "],
    pt:[" para "," com "," uma "," nao "," mais "," como "," dos "," seu "],
    pl:[" nie "," jest "," dla "," oraz "," sie "," tego "," jak "]
  };
  var best=null,bestN=0;
  for(var k in W){ var n=0; for(var i=0;i<W[k].length;i++){ var p=0,idx; while((idx=t.indexOf(W[k][i],p))>=0){ n++; p=idx+1; if(n>400) break; } } if(n>bestN){ bestN=n; best=k; } }
  return bestN>=6 ? best : null;
}

/* v259: the country and language the user confirmed in the dashboard win over any detection.
   Stored per domain in dash_state under the key locale, the same place brand and prompts live. */
async function ivaKeepPageMarket(url, locale){
  try{
    if(!locale||!locale.location_code) return;
    var _sb=window.__supabase, _u=window.__userId||window.__memberId;
    if(!_sb||!_u) return;
    var key=String(url||"").toLowerCase().replace("https://","").replace("http://","");
    if(key.charAt(key.length-1)==="/") key=key.slice(0,-1);
    if(!key) return;
    var q=await _sb.from("dash_state").select("value").eq("user_id",_u).eq("key","locale").limit(1);
    var v=(((q&&q.data)||[])[0]||{}).value||{};
    if(v[key]&&v[key].loc){ console.log("[IvaBot] this page already has a market, detection does not overwrite it:", key, v[key].loc); return; }
    v[key]={loc:locale.location_code,lang:(locale.language_code||"en"),setAt:new Date().toISOString(),by:"detected"};
    await _sb.from("dash_state").upsert({user_id:_u,key:"locale",value:v,updated_at:new Date().toISOString()},{onConflict:"user_id,key"});
    try{ localStorage.setItem("iva_dash_locale_"+_u, JSON.stringify(v)); }catch(_ls){}
    console.log("[IvaBot] market detected and kept for this page:", key, locale.location_code, locale.language_code);
  }catch(e){ console.warn("[IvaBot] keeping the page market failed", e); }
}

async function ivaManualLocale(dom){
  try{
    var _sb=window.__supabase, _u=window.__userId||window.__memberId;
    if(!_sb||!_u) return null;
    var q=await _sb.from("dash_state").select("value").eq("user_id",_u).eq("key","locale").limit(1);
    var v=(((q&&q.data)||[])[0]||{}).value||{};
    var _keys=[]; try{ var _pk=String(window.__ivaPageKey||"").toLowerCase(); if(_pk)_keys.push(_pk); }catch(_pe){}
    _keys.push(String(dom||"").toLowerCase().replace(/^www\./,""));
    for(var _i=0;_i<_keys.length;_i++){ var r=v[_keys[_i]]; if(r&&r.loc){ console.log("[IvaBot] market taken from the dashboard for", _keys[_i], r.loc, r.lang||"en"); return {location_code:r.loc,language_code:(r.lang||"en")}; } }
  }catch(e){ console.warn("[IvaBot] manual locale lookup failed, detecting instead", e); }
  return null;
}

function detectLocale(url, htmlLang, hreflang, opts) {
  opts = opts || {};
  var text = opts.text || "";
  var gptCountry = (opts.gptCountry||"").toString().toLowerCase().trim();
  var gptLang = (opts.gptLang||"").toString().toLowerCase().split(/[-_]/)[0].trim();
  var gptConf = (opts.gptConfidence||"").toString().toLowerCase().trim();

  var countryToLoc = {
    ro:{loc:2642,lang:"ro"}, de:{loc:2276,lang:"de"}, fr:{loc:2250,lang:"fr"},
    es:{loc:2724,lang:"es"}, it:{loc:2380,lang:"it"}, nl:{loc:2528,lang:"nl"},
    pl:{loc:2616,lang:"pl"}, pt:{loc:2620,lang:"pt-PT"}, br:{loc:2076,lang:"pt-BR"},
    ru:{loc:2643,lang:"ru"}, ua:{loc:2804,lang:"uk"}, tr:{loc:2792,lang:"tr"},
    se:{loc:2752,lang:"sv"}, no:{loc:2578,lang:"no"}, dk:{loc:2208,lang:"da"},
    fi:{loc:2246,lang:"fi"}, cz:{loc:2203,lang:"cs"}, gr:{loc:2300,lang:"el"},
    hu:{loc:2348,lang:"hu"}, at:{loc:2040,lang:"de"}, ch:{loc:2756,lang:"de"},
    be:{loc:2056,lang:"nl"}, gb:{loc:2826,lang:"en"}, uk:{loc:2826,lang:"en"},
    us:{loc:2840,lang:"en"}, au:{loc:2036,lang:"en"}, ca:{loc:2124,lang:"en"},
    aw:{loc:2533,lang:"en"}, cw:{loc:2531,lang:"en"}, bq:{loc:2535,lang:"en"},
    in:{loc:2356,lang:"en"}, ie:{loc:2372,lang:"en"}, nz:{loc:2554,lang:"en"},
    za:{loc:2710,lang:"en"}, mx:{loc:2484,lang:"es"}, ar:{loc:2032,lang:"es"},
    jp:{loc:2392,lang:"ja"}, kr:{loc:2410,lang:"ko"}, cn:{loc:2156,lang:"zh-CN"},
    tw:{loc:2158,lang:"zh-TW"}, kz:{loc:2398,lang:"ru"}, by:{loc:2112,lang:"ru"},
    rs:{loc:2688,lang:"sr"}, bg:{loc:2100,lang:"bg"}, ge:{loc:2268,lang:"ka"},
    am:{loc:2051,lang:"hy"}, az:{loc:2031,lang:"az"}, uz:{loc:2860,lang:"uz"},
    il:{loc:2376,lang:"he"}, ae:{loc:2784,lang:"ar"}, sa:{loc:2682,lang:"ar"},
    lt:{loc:2440,lang:"lt"}, lv:{loc:2428,lang:"lv"}, ee:{loc:2233,lang:"et"}
  };
  var TLD_TO_COUNTRY = { aw:"aw",cw:"cw",bq:"bq",ro:"ro",de:"de",fr:"fr",es:"es",it:"it",nl:"nl",pl:"pl",pt:"pt",br:"br",ru:"ru",ua:"ua",tr:"tr",se:"se",no:"no",dk:"dk",fi:"fi",cz:"cz",gr:"gr",hu:"hu",at:"at",ch:"ch",be:"be",au:"au",ca:"ca",in:"in",ie:"ie",nz:"nz",za:"za",mx:"mx",ar:"ar",jp:"jp",kr:"kr",cn:"cn",tw:"tw",kz:"kz",by:"by",rs:"rs",bg:"bg",ge:"ge",am:"am",az:"az",uz:"uz",il:"il",ae:"ae",sa:"sa",lt:"lt",lv:"lv",ee:"ee","co.uk":"gb",uk:"gb" };
  var langToDfs = { ro:"ro",de:"de",fr:"fr",es:"es",it:"it",nl:"nl",pl:"pl",pt:"pt-PT",ru:"ru",uk:"uk",tr:"tr",sv:"sv",no:"no",da:"da",fi:"fi",cs:"cs",el:"el",hu:"hu",ja:"ja",ko:"ko",zh:"zh-CN",en:"en",sr:"sr",bg:"bg",ka:"ka",hy:"hy",az:"az",uz:"uz",lt:"lt",lv:"lv",et:"et",he:"he",ar:"ar" };
  var LANG_DOMINANT_LOC = { ru:2643,uk:2804,en:2840,de:2276,fr:2250,es:2724,it:2380,pl:2616,"pt-PT":2620,"pt-BR":2076,pt:2076,tr:2792,ro:2642,bg:2100,el:2300,ja:2392,ko:2410,"zh-CN":2156,zh:2156,ar:2682,he:2376,nl:2528,sr:2688,cs:2203,hu:2348,sv:2752,ka:2268,hy:2051,az:2031,uz:2860,lt:2440,lv:2428,et:2233 };

  var country = null, source = "default", _hrefLangHint = null;
  /* English page must not be dragged to a foreign market by a stray currency/phone symbol.
     Currency/phone signals apply only to non-English pages; English defaults to US unless hreflang/ccTLD says otherwise. */
  var _tl = textLang(text);
  var _isEn = (_tl === "en") || (!_tl && ((htmlLang && String(htmlLang).toLowerCase().indexOf("en") === 0) || (gptLang === "en")));

  if (hreflang) { var hp = hreflang.toLowerCase().split(/[-_]/); if (hp.length>=2 && countryToLoc[hp[1]]) { country=hp[1]; source="hreflang:"+hreflang; } else if (countryToLoc[hp[0]]) { /* v260: a language-only hreflang such as ru, ar or no says nothing about the market. It used to be looked up in the COUNTRY table, so the language ru became Russia and ar became Argentina. The language is kept as a hint and the country is left to the rest of the chain. */ _hrefLangHint = hp[0]; source="hreflang-lang-ignored:"+hp[0]; console.log("[IvaBot] hreflang carries a language without a region (" + hp[0] + "); it is not used as the country"); } }
  if (!country) { try { var host=new URL(url).hostname.toLowerCase(); var pr=host.split("."); if (pr.length>=3){ var two=pr.slice(-2).join("."); if (TLD_TO_COUNTRY[two]){ country=TLD_TO_COUNTRY[two]; source="tld:"+two; } } if (!country){ var t1=pr[pr.length-1]; if (TLD_TO_COUNTRY[t1]){ country=TLD_TO_COUNTRY[t1]; source="tld:"+t1; } } } catch(e){} }
  if (!country && !_isEn) { var cur=scanCurrencies(text); if (cur.length===1 && countryToLoc[cur[0]]) { country=cur[0]; source="currency:"+cur[0]; } else if (cur.length>1 && gptCountry && cur.indexOf(gptCountry)>=0) { country=gptCountry; source="currency+gpt:"+gptCountry; } }
  if (!country && !_isEn) { var ph=scanPhones(text); if (ph.length>=1 && countryToLoc[ph[0]]) { country=ph[0]; source="phone:"+ph[0]; } }
  if (!country && gptCountry && countryToLoc[gptCountry] && gptConf!=="low") { country=gptCountry; source="gpt:"+gptCountry; }

  var langCode = null;
  var sl = scriptLang(text); if (sl) langCode = sl;
  /* v259: the language of the page text beats the language declared in the markup when the two
     disagree, and the disagreement is logged. A Webflow site can declare one lang for the whole
     site while a page is written in another. */
  if (!langCode && _tl) { langCode = langToDfs[_tl] || _tl; if (htmlLang) { var _hk0 = htmlLang.toLowerCase().split(/[-_]/)[0]; if (_hk0 && _hk0 !== _tl) console.log("[IvaBot] page text reads as " + _tl + " while the markup declares " + _hk0 + "; going with the text"); } }
  if (!langCode && htmlLang) { var hk=htmlLang.toLowerCase().split(/[-_]/)[0]; langCode = langToDfs[hk] || hk; }
  if (!langCode && _hrefLangHint) { langCode = langToDfs[_hrefLangHint] || _hrefLangHint; }
  if (!langCode && gptLang) { langCode = langToDfs[gptLang] || gptLang; }
  if (!langCode && country) langCode = countryToLoc[country].lang;
  if (!langCode) langCode = "en";
  if (langCode === "zh") langCode = "zh-CN";

  var location_code, language_code = langCode;
  if (country) { location_code = countryToLoc[country].loc; }
  else if (LANG_DOMINANT_LOC[langCode]) { location_code = LANG_DOMINANT_LOC[langCode]; source = source + "|lang-dominant:" + langCode; }
  else { location_code = 2840; }

  console.log(`[IvaBot] detectLocale: url=${url} htmlLang=${htmlLang} hreflang=${hreflang} country=${country} → loc=${location_code} lang=${language_code} (source=${source})`);
  return { location_code, language_code };
}

function parseSEO(rawHtml, pageUrl) {
  const r = {};
  let normalized = pageUrl.trim().replace(/\s+/g, "");
  if (!normalized.startsWith("http")) normalized = "https://" + normalized;
  r.url = normalized.replace(/\?.*$/, "");
  let hostname = ""; try { hostname = new URL(normalized).hostname.replace(/^www\./, ""); } catch(e){}
  r.hostname = hostname;

  /* v91: Detect HTML lang attribute for DFS geo-targeting */
  const langMatch = rawHtml.match(/<html[^>]*\blang\s*=\s*["']([a-zA-Z]{2,3}(?:[-_][a-zA-Z]{2,4})?)["']/i);
  r.html_lang = langMatch ? langMatch[1].toLowerCase().split(/[-_]/)[0] : null;

  /* v92: Parse hreflang tags — most precise geo signal */
  r.hreflang = null;
  try {
    const hreflangRegex = /<link[^>]*\brel\s*=\s*["']alternate["'][^>]*\bhreflang\s*=\s*["']([^"']+)["'][^>]*\bhref\s*=\s*["']([^"']+)["']/gi;
    const hreflangRegex2 = /<link[^>]*\bhreflang\s*=\s*["']([^"']+)["'][^>]*\brel\s*=\s*["']alternate["'][^>]*\bhref\s*=\s*["']([^"']+)["']/gi;
    const found = [];
    let m;
    while ((m = hreflangRegex.exec(rawHtml)) !== null) found.push({ lang: m[1], href: m[2] });
    while ((m = hreflangRegex2.exec(rawHtml)) !== null) found.push({ lang: m[1], href: m[2] });
    if (found.length > 0) {
      const normalizedPage = normalized.replace(/\/$/, "").toLowerCase();
      const exact = found.find(h => h.href.replace(/\/$/, "").toLowerCase() === normalizedPage);
      if (exact && exact.lang.toLowerCase() !== "x-default") {
        r.hreflang = exact.lang;
      } else {
        for (const h of found) {
          if (h.lang.toLowerCase() === "x-default") continue;
          const langCode = h.lang.toLowerCase().split(/[-_]/)[0];
          if (normalizedPage.includes("/" + langCode + "/") || normalizedPage.endsWith("/" + langCode)) {
            r.hreflang = h.lang;
            break;
          }
        }
        if (!r.hreflang) {
          const firstReal = found.find(h => h.lang.toLowerCase() !== "x-default");
          if (firstReal && found.length === 1) r.hreflang = firstReal.lang;
        }
      }
    }
  } catch(e) { console.log("[IvaBot] hreflang parse error:", e); }

  let html = rawHtml.replace(/\\"/g,'"').replace(/\\</g,'<').replace(/\\>/g,'>').replace(/\\[nrt]/g,' ')
    .replace(/<svg[\s\S]*?<\/svg>/gi,'').replace(/<script[\s\S]*?<\/script>/gi,'').replace(/<style[\s\S]*?<\/style>/gi,'');

  const mt = html.match(/<title[^>]*>(.*?)<\/title>/i);
  let rawTitle = mt ? mt[1].trim() : "";
  /* Fallback: if title looks like a JS placeholder or is too generic, try og:title then h1 */
  const isGenericTitle = (t) => !t || t.length < 5 || /^(simple page|loading|untitled|document|home|index|page|welcome)$/i.test(t) || /^\{\{.*\}\}$/.test(t) || /^\{.*\}$/.test(t) || /^\[.*\]$/.test(t);
  if (isGenericTitle(rawTitle)) {
    const ogMatch = rawHtml.match(/<meta[^>]*property=["']og:title["'][^>]*content=["']([^"']+)["']/i)
      || rawHtml.match(/<meta[^>]*content=["']([^"']+)["'][^>]*property=["']og:title["']/i);
    if (ogMatch && ogMatch[1].trim().length >= 5) { rawTitle = ogMatch[1].trim(); }
    else {
      const h1Match = rawHtml.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
      if (h1Match) { const h1Text = h1Match[1].replace(/<[^>]+>/g,'').trim(); if (h1Text.length >= 5 && !isGenericTitle(h1Text)) rawTitle = h1Text; }
    }
  }
  r.title = decodeHTML(rawTitle);
  r.title_missing = !r.title;
  r.title_length = r.title.length;
  r.title_too_short = r.title.length > 0 && r.title.length < 30;
  r.title_slightly_long = r.title.length > 60 && r.title.length <= 80;
  r.title_too_long = r.title.length > 80;
  const tw = r.title.toLowerCase().match(/\b[\w''-]+\b/g) || [];
  r.title_has_duplicates = [...new Set(tw.filter((w,i,a) => a.indexOf(w)!==i && w.length>2))].length > 0;
  const titleParts = r.title.split(/\s*[|–—-]\s*/).map(p => p.trim().toLowerCase()).filter(Boolean);
  r.title_has_repeated_brand = titleParts.length >= 2 && new Set(titleParts).size < titleParts.length;

  /* v271: the description is read from inside one meta tag. The old pattern let [\s\S] run across tags, so on a page
     where content comes before name (<meta content="..." name="description">) it started at the first content= on the
     page, usually the viewport tag, and captured raw HTML up to the description, which then read as "too long". */
  r.desc = "";
  for (const mt of html.matchAll(/<meta\b[^>]*>/gi)) {
    const tag = mt[0];
    if (!/\bname\s*=\s*["']?description["'\s>\/]/i.test(tag)) continue;
    const cm = tag.match(/\bcontent\s*=\s*"([^"]*)"/i) || tag.match(/\bcontent\s*=\s*'([^']*)'/i);
    if (cm) { r.desc = decodeHTML(cm[1].replace(/\s+/g, " ").trim()); break; }
  }
  r.desc_missing = !r.desc;
  r.desc_too_short = r.desc.length > 0 && r.desc.length < 50;
  r.desc_too_long = r.desc.length > 200;

  const isTemplate = (t) => /^\{.*\}$/.test(t) || /^\{\{.*\}\}$/.test(t) || /^\[.*\]$/.test(t);
  const exH = (h, lv) => [...h.matchAll(new RegExp(`<h${lv}[^>]*>([\\s\\S]*?)<\\/h${lv}>`, 'gi'))].map(m => decodeHTML(m[1].replace(/<[^>]+>/g,'').trim())).filter(t => t && t.length > 1);
  r.h1_raw = exH(html,1); r.h2 = exH(html,2); r.h3 = exH(html,3);
  r.h1 = r.h1_raw.filter(t => !isTemplate(t));
  r.h1_broken = r.h1_raw.filter(t => isTemplate(t));
  r.h1_missing = r.h1.length === 0;
  r.h1_has_broken_template = r.h1_broken.length > 0;
  r.h2_missing = r.h2.length===0; r.h3_missing = r.h3.length===0;
  const findDups = arr => { const m = new Map(); arr.forEach(t => { const k = t.trim().toLowerCase(); if(k) m.set(k,(m.get(k)||0)+1); }); return [...m.entries()].filter(([,c])=>c>1).length>0; };
  r.h1_has_dups = findDups(r.h1); r.h2_has_dups = findDups(r.h2); r.h3_has_dups = findDups(r.h3);

  const vis = html.replace(/<!--[\s\S]*?-->/g,'').replace(/<[^>]+>/g,' ').replace(/&nbsp;/gi,' ').replace(/\s+/g,' ').trim();
  r.char_count = vis.length;
  r.body_text = vis.slice(0, 5000);

  r.has_mobile = /<meta[^>]*name\s*=\s*["']?\s*viewport/i.test(html);

  const socials = [["Facebook",/facebook\.com/i],["Instagram",/instagram\.com/i],["LinkedIn",/linkedin\.com/i],["X (Twitter)",/(?:twitter\.com|x\.com)/i],["YouTube",/youtube\.com|youtu\.be/i],["TikTok",/tiktok\.com/i],["Pinterest",/pinterest\.com/i]];
  r.social = [];
  const allHrefs = [...rawHtml.matchAll(/<a\s[^>]*href=["']([^"']+)["']/gi)].map(m => m[1]);
  socials.forEach(([name, pat]) => {
    const found = allHrefs.find(h => pat.test(h) && !/share|sharer|intent|dialog/i.test(h));
    if (found) r.social.push({ name, url: found.startsWith("http") ? found : "https://" + found });
  });

  let int=0, ext=0;
  [...html.matchAll(/<a\s[^>]*href=["']([^"']+)["']/gi)].forEach(m => {
    const h = m[1]; try {
      if(/^https?:\/\//.test(h)) { new URL(h).hostname.replace(/^www\./,"")===hostname ? int++ : ext++; }
      else if(/^\/|^#/.test(h)) int++; else ext++;
    } catch(e){ ext++; }
  });
  r.int_links = int; r.ext_links = ext;

  const imgs = [...html.matchAll(/<img\s[^>]*>/gi)].filter(m => !/(logo|icon|sprite|favicon|badge|social|nav|menu)/i.test(m[0]));
  r.img_count = imgs.length;
  r.all_alt = imgs.length===0 || imgs.every(m => /alt=["'][^"']+["']/i.test(m[0]));
  r.alt_missing = imgs.length>0 && !r.all_alt;
  r.vid_count = (html.match(/<video[^>]*>/gi)||[]).length + (html.match(/<iframe[^>]+(youtube|vimeo|wistia|loom|dailymotion)[^>]*>/gi)||[]).length;

  const CTA = ["buy","add to cart","checkout","contact","sign up","get started","book","subscribe","download","learn more","shop now","order now","request","pricing","try","start","browse","explore","view"];
  r.has_cta = false; r.cta_text = "";
  for (const m of html.matchAll(/<(a|button)([^>]*)>([\s\S]*?)<\/\1>/gi)) {
    let v = (m[3]||"").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim();
    v = v.replace(/["'][^"']*["']\s*[^>]*>/g, "").replace(/data-[a-z0-9-]+(?:="[^"]*")?/gi, "").replace(/[a-z-]+#[a-z0-9-]*/gi, "").replace(/class="[^"]*"/gi, "").replace(/style="[^"]*"/gi, "").replace(/[{}[\]<>]/g, "").replace(/\s+/g," ").trim();
    if(!v || v.length > 60 || v.length < 2 || /[{}<>\[\]="]/i.test(v) || /\b(logo|brand|navbar|cid)\b/i.test(v)) continue;
    if(CTA.some(k=>v.toLowerCase().includes(k)) || /\b(btn|button|cta)\b/i.test(m[2]||"")) { r.has_cta=true; r.cta_text=v; break; }
  }

  let base = ""; try { base = new URL(normalized).origin; } catch(e){}
  r.robots_url = base+"/robots.txt"; r.sitemap_url = base+"/sitemap.xml";

  let sc = 0;
  const ts = r.title_missing ? "missing" : r.title_too_short ? "too_short" : r.title_too_long ? "too_long" : (r.title_has_repeated_brand || r.title_has_duplicates) ? "duplicate" : "good";
  const ds = r.desc_missing ? "missing" : r.desc_too_short ? "too_short" : r.desc_too_long ? "too_long" : "good";
  /* v89.1 score formula — TRUE max=100, video removed, landings get fairer content scores */
  if(ts==="good") sc+=18; else if(!r.title_missing) sc+=6;
  if(ds==="good") sc+=12; else if(!r.desc_missing) sc+=4;
  if(r.h1.length>0 && !r.h1_has_dups) sc+=11; else if(r.h1.length>0) sc+=7;
  if(r.h2.length>0 && r.h3.length>0) sc+=10; else if(r.h2.length>0) sc+=6; else sc+=2;
  if(int>3 && ext>0 && r.social.length>0) sc+=12; else if(int>0||ext>0) sc+=6;
  if(r.has_cta) sc+=8;
  if(r.has_mobile) sc+=13;
  if(r.img_count>0 && r.all_alt) sc+=9; else if(r.img_count>0) sc+=4; else sc+=2;
  /* video removed — landings should not be penalized for not having video */
  if(r.char_count>2000) sc+=7; else if(r.char_count>800) sc+=5; else sc+=2;
  r.score = Math.min(sc,100);
  r.title_status = ts; r.desc_status = ds;

  r.summary = `URL: ${r.url}
Title: ${r.title} (${r.title_length} chars)
Description: ${r.desc} (${r.desc.length} chars)
Language: ${r.html_lang || "unknown"}
Hreflang: ${r.hreflang || "none"}
H1: ${r.h1.join(" | ") || "missing"}
H1 broken: ${r.h1_broken.join(" | ") || "none"}
H2 list: ${r.h2.slice(0,15).join(" | ") || "missing"}
H3 list: ${r.h3.slice(0,15).join(" | ") || "missing"}
Body excerpt (first 5000 chars): ${r.body_text}
Body char count: ${r.char_count}
Internal links: ${int}
External links: ${ext}
Images: ${r.img_count}
Images all have alt: ${r.all_alt}
Videos: ${r.vid_count}
Has CTA: ${r.has_cta}${r.cta_text ? ` ("${r.cta_text}")` : ""}
Mobile: ${r.has_mobile}
Social: ${r.social.map(s=>s.name).join(", ") || "none"}
Score: ${r.score}/100
=== FLAGS ===
title_missing: ${r.title_missing}
title_too_short: ${r.title_too_short}
title_slightly_long: ${r.title_slightly_long}
title_too_long: ${r.title_too_long}
title_has_duplicates: ${r.title_has_duplicates}
title_has_repeated_brand: ${r.title_has_repeated_brand}
desc_missing: ${r.desc_missing}
desc_too_short: ${r.desc_too_short}
desc_too_long: ${r.desc_too_long}
h1_missing: ${r.h1_missing}
h1_has_dups: ${r.h1_has_dups}
h1_has_broken_template: ${r.h1_has_broken_template}
h2_missing: ${r.h2_missing}
h2_has_dups: ${r.h2_has_dups}
h3_missing: ${r.h3_missing}
h3_has_dups: ${r.h3_has_dups}
page_is_long: ${r.char_count > 800}`;
  return r;
}

/* Transform parsed + GPT + DataForSEO data into report format */
function buildReportData(parsed, gpt, dfs) {
  const allRankedKeywords = dfs?.ranked_keywords || [];
  /* v271: DataForSEO now returns some organic results (often YouTube videos) with the domain google.com and a
     google.com/goto redirect link. Those are not competitors, so they are dropped here; if nothing real is left,
     the model's competitor list is used as before. */
  const serpCompetitors = (dfs?.serp_competitors || []).filter(sc => {
    const n = String(sc?.name || "").toLowerCase().replace(/^www\./, "");
    const u = String(sc?.url || "").toLowerCase();
    return n && !/^([a-z0-9-]+\.)*google\.[a-z.]+$/.test(n) && u.indexOf("google.com/goto") === -1 && u.indexOf("/url?") === -1;
  }).map((sc, i) => ({ ...sc, rank: i + 1 }));
  const totalRanked = dfs?.total_ranked || 0;

  const gptKeywords = gpt?.keywords || [];
  /* v83: use keyword_volume endpoint as source of truth for Vol/KD */
  const gptKwMetrics = dfs?.gpt_keyword_metrics || [];
  const keywordMetrics = gptKeywords.map(k => {
    const kLow = k.toLowerCase();
    /* v258: exact match only. The old code fell back to a substring match and then to a
       word-overlap match above 0.5, which put a DIFFERENT keyword's position into this row
       and read as fact. The real position for these keywords is fetched live below. */
    const posMatch = allRankedKeywords.find(rk => rk.keyword?.toLowerCase() === kLow) || null;
    /* Vol/KD: prefer keyword_volume endpoint, fallback to ranked match */
    const kvMatch = gptKwMetrics.find(m => m.keyword?.toLowerCase() === kLow);
    const volume = kvMatch?.volume ?? posMatch?.volume ?? null;
    const difficulty = kvMatch?.difficulty ?? posMatch?.difficulty ?? null;
    return { keyword: k, position: posMatch?.position || null, volume, difficulty };
  });

  /* For "How Your Page Ranks" table — show top 7 by volume (DFS already sorts by volume desc) */
  const rankedKeywords = allRankedKeywords.slice(0, 7);

  /* Estimated traffic potential: sum of per-keyword etv (DataForSEO estimate by positions, NOT real analytics traffic) */
  const estTrafficSum = allRankedKeywords.reduce((a, rk) => a + (typeof rk.etv === "number" ? rk.etv : 0), 0);
  const estTraffic = estTrafficSum > 0 ? Math.round(estTrafficSum) : null;

  const backlinksCount = dfs?.backlinksCount || null;
  const referringDomains = dfs?.referringDomains || null;

  return {
    score: parsed.score, url: parsed.url, title: parsed.title, desc: parsed.desc,
    ctx: { url: parsed.url, title: parsed.title, topic: gpt?.page_context?.topic || "Unknown", owner: gpt?.page_context?.owner || parsed.hostname, goal: gpt?.page_context?.goal || "Inform", industry: gpt?.page_context?.industry || "General", region: gpt?.page_context?.region || "Global", competition: "Medium", message: gpt?.page_context?.core_message || "" },
    keywords: gptKeywords,
    titleStatus: parsed.title_status === "good" ? "good" : "bad",
    titleEval: parsed.title_status !== "good" ? { why: parsed.title_missing ? "No meta title found — Google can't generate a proper search snippet." : (parsed.title_has_repeated_brand || parsed.title_has_duplicates) ? `Your title repeats words or the brand name ("${parsed.title}"). Repetition wastes characters that Google could use to describe what you offer. Use each word once and add terms for your services and location.` : parsed.title_too_short ? "Too short — users and Google need more context to understand what this page offers." : "Title is too long — Google will truncate it in search results.", sugLabel: "Suggested Titles", suggestions: (Array.isArray(gpt?.suggested_titles) && gpt.suggested_titles.length > 0) ? gpt.suggested_titles : (gpt?.suggested_title ? (Array.isArray(gpt.suggested_title) ? gpt.suggested_title : [gpt.suggested_title]) : (gpt?.keywords?.length > 0 ? gpt.keywords.map(k => k.charAt(0).toUpperCase() + k.slice(1) + " — " + (gpt?.page_context?.owner || parsed.hostname)) : ["Add a descriptive title with your primary keyword"])), showCopy: !!(Array.isArray(gpt?.suggested_titles) && gpt.suggested_titles.length > 0 || gpt?.suggested_title), links: [{ label: "Google Search Console", url: "https://search.google.com/search-console" }] } : null,
    descStatus: parsed.desc_status === "good" ? "good" : "bad",
    descEval: parsed.desc_status !== "good" ? { why: parsed.desc_missing ? "No meta description found — search engines can't generate a proper snippet." : parsed.desc_too_short ? "Description is too short — aim for 120-160 characters." : "Description is too long — Google may truncate it.", sugLabel: "Suggested Descriptions", suggestions: (Array.isArray(gpt?.suggested_descriptions) && gpt.suggested_descriptions.length > 0) ? gpt.suggested_descriptions : (gpt?.suggested_description ? (Array.isArray(gpt.suggested_description) ? gpt.suggested_description : [gpt.suggested_description]) : ["Write a 120-160 character description including your primary keyword"]), showCopy: !!(Array.isArray(gpt?.suggested_descriptions) && gpt.suggested_descriptions.length > 0 || gpt?.suggested_description) } : null,
    headings: [...parsed.h1.map(t=>({level:"H1",text:t})), ...parsed.h1_broken.map(t=>({level:"H1",text:t,broken:true})), ...parsed.h2.map(t=>({level:"H2",text:t})), ...parsed.h3.map(t=>({level:"H3",text:t}))],
    h1HasBrokenTemplate: parsed.h1_has_broken_template,
    headingsStatus: (parsed.h1.length>0 && !parsed.h1_has_dups && !parsed.h1_has_broken_template && parsed.h2.length>0) ? "good" : "bad",
    headingsEval: { title: "Heading Structure Needs Work", currentLabel: "Current Headings", current: [parsed.h1_has_broken_template ? `H1: ${parsed.h1_broken[0]} ⚠ unrendered template` : null, ...parsed.h1.map(t => `H1: ${t}`), ...parsed.h2.map(t => `H2: ${t}`), ...parsed.h3.map(t => `H3: ${t}`)].filter(Boolean).join("\n") || "No headings found", why: parsed.h1_has_broken_template ? `Your H1 contains an unrendered template variable (${parsed.h1_broken[0]}). Search engines see code instead of your heading — this is a critical rendering issue. Check your CMS or framework.` : parsed.h1_missing ? "H1 is your page's main heading — Google uses it to understand what the page is about. Without it, search engines have to guess your topic, which hurts rankings." : parsed.h1_has_dups ? "Duplicate H1 headings confuse Google about which is the main topic. Keep exactly one H1 per page." : "H2 subheadings break content into sections. Without them, Google sees your page as one big block of text, making it harder to rank for specific topics.", suggestions: (gpt?.suggested_h1?.length > 0 ? gpt.suggested_h1 : gpt?.suggested_h2?.length > 0 ? gpt.suggested_h2 : ["Add clear H1 with primary keyword", "Use H2 for main sections"]), showCopy: !!(gpt?.suggested_h1?.length > 0 || gpt?.suggested_h2?.length > 0) },
    links: { internal: parsed.int_links, external: parsed.ext_links, social: parsed.social },
    linksStatus: (parsed.int_links > 0 || parsed.ext_links > 0) ? "good" : "bad",
    linksEval: { title: "Links Need Attention", why: parsed.int_links === 0 && parsed.ext_links === 0 ? "Your page has no links at all. Internal links help Google discover your other pages, and external links to trusted sources build credibility and trust." : parsed.int_links === 0 ? "No internal links found. Internal links connect your pages and help Google crawl your site. Consider adding links to related content on your site." : "No external links found. Linking to authoritative sources shows Google your content is well-researched and trustworthy.", suggestions: [...(gpt?.internal_link_suggestions?.map(l => l.text + " — " + l.why) || []), ...(gpt?.external_link_suggestions?.map(l => l.text + " — " + l.why) || [])].slice(0, 4) || ["Add internal links to key pages", "Link to trusted external sources"], showCopy: false },
    ux: { cta: { found: parsed.has_cta, text: parsed.cta_text }, mobile: parsed.has_mobile, altMissing: parsed.alt_missing, noVideo: parsed.vid_count === 0 },
    speedStatus: "bad", speedEval: { title: "Page Speed Check", why: "Speed is a Core Web Vital — slow pages lose visitors and rank lower.", suggestions: ["Compress images to WebP", "Remove unused JS/CSS", "Enable lazy loading"], showCopy: false, links: [{ label: "Google PageSpeed Insights", url: "https://pagespeed.web.dev/" }] },
    imagesEval: { title: "Some Images Missing Alt Text", why: "Alt text helps search engines understand images and improves accessibility.", suggestions: ["Add descriptive alt to every image"], showCopy: false },
    videoEval: { title: "No Video Content Detected", why: "Pages with video tend to rank higher and keep visitors engaged longer.", suggestions: ["Add a product video or brand intro"], showCopy: false },
    robotsStatus: "good", sitemapStatus: "good",
    competitors: (() => {
      const gptComps = gpt?.competitors || [];
      if (serpCompetitors.length > 0) {
        const merged = serpCompetitors.map((sc, i) => {
          const gptMatch = gptComps.find(gc => sc.name.includes(gc.name) || gc.name.includes(sc.name.replace(/^www\./, "")));
          return { ...sc, tactics: gptMatch?.tactics || gptComps[i]?.tactics || "" };
        });
        /* If DFS returned fewer than 3, fill remaining from GPT */
        if (merged.length < 3) {
          const existingNames = new Set(merged.map(c => (c.name || "").toLowerCase().replace(/^www\./, "")));
          const remaining = gptComps.filter(gc => !existingNames.has((gc.name || "").toLowerCase().replace(/^www\./, "")));
          remaining.slice(0, 3 - merged.length).forEach(gc => merged.push(gc));
        }
        return merged;
      }
      return gptComps.length > 0 ? gptComps : [{ name: "competitor1.com", tactics: "Strong content strategy" }, { name: "competitor2.com", tactics: "Good backlink profile" }, { name: "competitor3.com", tactics: "Fast page speed" }];
    })(),
    backlinks: gpt?.backlinks || [{ name: "Industry Blog", desc: "Guest posts and mentions" }, { name: "Directory", desc: "Business listing" }, { name: "Social Platform", desc: "Brand presence" }],
    rankedKeywords,
    keywordMetrics,
    estTraffic,
    backlinksCount,
    referringDomains,
    totalRanked,
  };
}

/* ═══ DATA (mock fallback) ═══ */
/* IVA-DEMO 2026-07-08: dead mock fallback (closed-preview, pre-Jul-1). Unreferenced. Emptied; safe to delete. */ const A = {};
/* CLOSED PREVIEW demo numbers for Core fields that go live only after July 1 (positions, backlinks, competitors). ivabot-relevant, coherent with seeded dashboard snapshots. */
/* IVA-DEMO 2026-07-08: dead mock fallback (closed-preview, pre-Jul-1). Unreferenced. Emptied; safe to delete. */ const CORE_DEMO = {};

/* ═══ Build ═══ */
const titleCardTitle = (s) => s === "missing" ? "Meta Title Missing" : s === "too_short" ? "Meta Title Too Short" : s === "too_long" ? "Meta Title Too Long" : s === "duplicate" ? "Meta Title Has Repeated Words" : "Meta Title Needs Work";
const descCardTitle = (s) => s === "missing" ? "Meta Description Missing" : s === "too_short" ? "Meta Description Too Short" : s === "too_long" ? "Meta Description Too Long" : "Meta Description Needs Work";

function buildResults(d) {
  const NB = C.cardBorder;
  const g = [], b = [];
  if (d.titleStatus === "good") g.push({ title: "Meta Title", content: (<><SerpSnippet url={d.url} title={d.title} desc={d.desc} hideDesc /><BotNote inline text={`Your title is ${d.title.length} characters — right in the sweet spot (30–60). This is the #1 on-page signal Google uses to understand your content.`} /></>) }); else b.push({ ...d.titleEval, priority: "critical", title: d.titleEval?.title || titleCardTitle(d.titleStatus), serpSnippet: { url: d.url, title: d.title, desc: d.desc, hideDesc: true } });
  if (d.descStatus === "good") g.push({ title: "Meta Description", content: (<><SerpSnippet url={d.url} title={d.title} desc={d.desc} /><BotNote inline text={`Your description is ${d.desc.length} characters — within 120–160, the sweet spot. This is what users see in search results, so a good one means more clicks.`} /></>) }); else b.push({ ...d.descEval, priority: "critical", title: d.descEval?.title || descCardTitle(d.descStatus), serpSnippet: { url: d.url, title: d.title, desc: d.desc } });
  if (d.headingsStatus === "good") { const h1 = d.headings.filter(h => h.level === "H1"), h2 = d.headings.filter(h => h.level === "H2"), h3 = d.headings.filter(h => h.level === "H3");
    const hColors = { H1: { color: "#6E2BFF", bg: "rgba(110,43,255,0.08)" }, H2: { color: "#9B7AE6", bg: "rgba(155,122,230,0.08)" }, H3: { color: "#B89CF0", bg: "rgba(184,156,240,0.12)" } };
    const HL = ({ tags, lv }) => (<div style={{ display: "flex", flexDirection: "column", gap: 3 }}>{tags.map((h, i) => (<div key={i} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12.5, fontWeight: 500, color: h.broken ? C.accent : C.dark }}><span style={{ fontSize: 9, fontWeight: 600, color: h.broken ? C.accent : hColors[lv].color, background: h.broken ? "rgba(110,43,255,0.08)" : hColors[lv].bg, padding: "2px 5px", borderRadius: 3, minWidth: 22, textAlign: "center" }}>{lv}</span>{h.text}{h.broken && <span style={{ fontSize: 10, color: C.accent, fontWeight: 600 }}>⚠ unrendered</span>}</div>))}</div>);
    g.push({ title: "Heading Structure", content: (<>
      <InfoBlock label={`H1 — ${h1.length} found`} value={<HL tags={h1} lv="H1" />} borderColor={NB} />
      <InfoBlock label={`H2 — ${h2.length} found`} value={<HL tags={h2} lv="H2" />} borderColor={NB} />
      <InfoBlock label={`H3 — ${h3.length} found`} value={<HL tags={h3} lv="H3" />} borderColor={NB} />
      <BotNote inline text="Think of headings as a table of contents. H1 is your main topic, H2s are chapters, H3s are subsections. Google uses this hierarchy to understand your page. Yours looks clean — no duplicates detected." />
    </>) }); } else b.push({...d.headingsEval, priority: "critical"});
  if (d.linksStatus === "good") g.push({ title: "Links & Social Profiles", content: (<><div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}><StatCard number={d.links.internal} label="Internal Links" desc="Connect your pages so Google can discover and rank them." borderColor={NB} /><StatCard number={d.links.external} label="External Links" desc={d.links.external === 0 ? "No external links found. Linking to trusted sources builds credibility." : "Linking to trusted sources builds credibility."} borderColor={d.links.external === 0 ? "rgba(110,43,255,0.2)" : NB} /></div>{d.links.social.length > 0 ? (<div><div style={{ fontSize: 10, fontWeight: 600, color: C.muted, marginBottom: 6 }}>Social Profiles</div><div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{d.links.social.map((s, i) => <SocialBadge key={i} name={typeof s === "string" ? s : s.name} url={typeof s === "string" ? null : s.url} />)}</div></div>) : (<div style={{ fontSize: 12, color: C.muted, padding: "8px 0" }}>No social profiles linked. Consider adding social links to build brand trust.</div>)}<BotNote inline text="A healthy mix of internal links, external references, and social profiles tells Google your site is well-connected and trustworthy." /></>) }); else b.push({...d.linksEval, priority: "important"});
  if (d.ux.cta.found) g.push({ title: "Call to Action", content: (<><InfoBlock label="Current CTA" value={`"${d.ux.cta.text}"`} borderColor={NB} /><BotNote inline text="A clear call-to-action guides visitors to the next step — buy, sign up, learn more. Pages with visible CTAs convert better." /></>) }); else b.push({ title: "No CTA Found", priority: "important", why: "A call-to-action (CTA) is a button or link that guides visitors to take action — like 'Buy now', 'Sign up', or 'Contact us'. Without one, visitors may leave without converting.", suggestions: ["Add a prominent CTA above the fold"], showCopy: false });
  if (d.ux.mobile) g.push({ title: "Mobile Optimization", content: (<><InfoBlock label="Status" value="Your page looks great on phones and tablets." borderColor={NB} /><BotNote inline text="Over 60% of searches happen on mobile. Google ranks mobile-friendly pages higher — and yours is ready." /></>) }); else b.push({ title: "Not Mobile-Friendly", priority: "critical", why: "Your page doesn't have a viewport meta tag, which means it won't display properly on phones and tablets. Google uses mobile-first indexing, so this directly hurts your rankings.", suggestions: ["Add viewport meta tag to your page head"], showCopy: false });
  if (!d.ux.altMissing) g.push({ title: "Image Alt Text", content: (<><InfoBlock label="Status" value="All images have descriptions." borderColor={NB} /><BotNote inline text="Alt text helps Google understand your images and makes your site accessible to screen readers. Every image should have a description." /></>) }); else b.push({...d.imagesEval, priority: "nice"});
  if (!d.ux.noVideo) g.push({ title: "Video Content", content: (<><InfoBlock label="Status" value="Video detected on your page." borderColor={NB} /><BotNote inline text="Pages with video keep visitors engaged longer. Google notices this — it's a positive ranking signal." /></>) }); else b.push({...d.videoEval, priority: "nice"});
  if (d.speedStatus === "good") g.push({ title: "Page Speed", content: (<><InfoBlock label="Status" value="Your page loads fast." borderColor={NB} /><BotNote inline text="Speed is a Core Web Vital — Google uses it directly for rankings. Fast pages also have lower bounce rates and happier visitors." /></>) }); else b.push({...d.speedEval, priority: "important"});
  if (d.robotsStatus === "good") g.push({ title: "robots.txt", content: (<><InfoBlock label="Status" value={<>Properly configured. <a href={(()=>{ try { return new URL(d.url).origin+"/robots.txt"; } catch(e) { return "#"; } })()} target="_blank" rel="noopener noreferrer" style={{ color: C.accent, textDecoration: "none", fontSize: 12 }}>View your robots.txt →</a></>} borderColor={NB} /><BotNote inline text="This file tells search engines which pages to crawl and which to skip. Yours is set up correctly." /></>) }); else b.push({ title: "robots.txt Not Found", priority: "nice", why: "robots.txt is a small file at the root of your site that tells search engines which pages to crawl and which to skip. Without it, Google may waste time crawling unnecessary pages or miss important ones. Most website platforms can generate this automatically.", suggestions: ["Create robots.txt at your domain root"], showCopy: false, links: [{ label: "How to create robots.txt", url: "https://developers.google.com/search/docs/crawling-indexing/robots/create-robots-txt" }] });
  if (d.sitemapStatus === "good") g.push({ title: "Sitemap", content: (<><InfoBlock label="Status" value={<>XML sitemap is accessible. <a href={(()=>{ try { return new URL(d.url).origin+"/sitemap.xml"; } catch(e) { return "#"; } })()} target="_blank" rel="noopener noreferrer" style={{ color: C.accent, textDecoration: "none", fontSize: 12 }}>View your sitemap →</a></>} borderColor={NB} /><BotNote inline text="A sitemap is like a roadmap for Google — it helps discover and index all your pages faster." /></>) }); else b.push({ title: "Sitemap Not Found", priority: "nice", why: "An XML sitemap is a list of all your pages that helps Google discover and index them faster. Without one, new or deep pages may not appear in search results for weeks. Most CMS platforms generate sitemaps automatically — check your settings.", suggestions: ["Generate and submit XML sitemap"], showCopy: false, links: [{ label: "Google Sitemap Guide", url: "https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap" }] });
  const prioOrder={critical:0,important:1,nice:2};
  b.sort((a,b)=>(prioOrder[a.priority]??1)-(prioOrder[b.priority]??1));
  return { good: g, bad: b };
}
const STEPS = ["Fetching page data...", "Parsing HTML structure...", "Analyzing meta & headings...", "Checking links & social...", "Speed & technical checks...", "Generating recommendations..."];

const TCard = ({ title, desc, tag, credits, onClick, onBuy }) => (<button onClick={credits > 0 ? onClick : undefined} style={{ padding: 22, borderRadius: 12, border: `1px solid ${credits > 0 ? C.border : C.borderMid}`, background: C.surface, cursor: credits > 0 ? "pointer" : "default", textAlign: "left", fontFamily: "'DM Sans',sans-serif", transition: "box-shadow 0.3s, border-color 0.3s", flex: 1, minWidth: 0, opacity: 1, overflow: "hidden", position: "relative" }} onMouseEnter={e => { if (credits > 0) { e.currentTarget.style.borderColor = C.hoverBorder; e.currentTarget.style.boxShadow = C.hoverShadow; } }} onMouseLeave={e => { e.currentTarget.style.borderColor = credits > 0 ? C.border : C.borderMid; e.currentTarget.style.boxShadow = "none"; }}><div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 12 }}><span style={{ fontSize: 10, fontWeight: 600, color: C.accent, background: C.accentLight, padding: "4px 10px", borderRadius: 6 }}>{tag}</span></div><div style={{ fontSize: 20, fontWeight: 700, color: C.dark, marginBottom: 6, letterSpacing: "-0.02em" }}>{title}</div><div style={{ fontSize: 12, color: C.muted, lineHeight: 1.5, marginBottom: 14 }}>{desc}</div><div style={{ height: 1, background: C.border, marginBottom: 8 }} /><div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 11, fontWeight: 500 }}><span style={{ color: C.muted }}>Credits Left</span><span style={{ fontWeight: 700, color: credits > 0 ? C.accent : C.muted }}>{credits}</span></div>{credits <= 0 && <button onClick={(e) => { e.stopPropagation(); if (onBuy) onBuy(); }} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginTop: 12, padding: "10px 0", borderRadius: 8, border: `1px solid ${C.borderMid}`, background: C.surface, color: C.dark, fontSize: 12, fontWeight: 600, fontFamily: "'DM Sans',sans-serif", width: "100%", transition: "all 0.2s", cursor: "pointer" }} onMouseEnter={e => { e.currentTarget.style.background = C.accentLight; e.currentTarget.style.borderColor = "rgba(110,43,255,0.2)"; e.currentTarget.style.color = C.accent; }} onMouseLeave={e => { e.currentTarget.style.background = C.surface; e.currentTarget.style.borderColor = C.borderMid; e.currentTarget.style.color = C.dark; }}>Buy Credits</button>}</button>);

/* ═══ PAYMENT TOAST ═══ */
const PaymentToast = () => {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    if (p.get("paid") === "1") {
      setShow(true);
      const url = new URL(window.location);
      url.searchParams.delete("paid");
      window.history.replaceState({}, "", url);
      setTimeout(() => setShow(false), 5000);
    }
  }, []);
  if (!show) return null;
  return (<div style={{ position: "fixed", top: 24, left: 0, right: 0, zIndex: 300, display: "flex", justifyContent: "center", pointerEvents: "none", fontFamily: "'DM Sans',sans-serif" }}>
    <div style={{ width: "95%", maxWidth: 440, animation: "fadeIn 0.3s ease", pointerEvents: "auto", background: C.surface, border: "1px solid rgba(110,43,255,0.15)", borderRadius: 12, padding: "16px 20px", display: "flex", alignItems: "center", gap: 14, boxShadow: "0 8px 24px rgba(110,43,255,0.08)" }}>
      <div style={{ width: 36, height: 36, borderRadius: 10, background: C.card, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: C.dark, marginBottom: 2 }}>Payment successful</div>
        <div style={{ fontSize: 12, color: C.muted }}>Your credits have been added to your account.</div>
      </div>
      <button onClick={() => setShow(false)} style={{ background: "none", border: "none", color: C.muted, fontSize: 16, cursor: "pointer", padding: 4, lineHeight: 1, fontFamily: "'DM Sans',sans-serif" }}>✕</button>
    </div>
  </div>);
};

const BuyM = ({ onClose, memberId }) => {
  const [amount, setAmount] = useState(12);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState(null);
  const calc = (a) => {
    let rate, save;
    if (a < 12) { rate = 1.667; save = 0; }
    else if (a < 21) { rate = 1.5; save = 10; }
    else if (a < 34) { rate = 1.364; save = 18; }
    else { rate = 1.25; save = 25; }
    return { credits: Math.round(a / rate), save };
  };
  const c = calc(amount);
  const pct = ((amount - 5) / 55) * 100;
  const buy = async () => {
    setBusy(true); setErr(null);
    try {
      const ivaRef = (() => { try { const m = window.revshare_metadata || {}; if (m.ref_code) return { ref_code: String(m.ref_code), program_id: String(m.program_id || '6ad4aec4d6c2c9fb2801c367') }; const k = 'revshare_ref_6ad4aec4d6c2c9fb2801c367='; const ck = document.cookie.split('; '); for (let i = 0; i < ck.length; i++) { if (ck[i].indexOf(k) === 0) return { ref_code: decodeURIComponent(ck[i].slice(k.length)), program_id: '6ad4aec4d6c2c9fb2801c367' }; } } catch (e) { console.warn('[revshare] could not read referral', e); } return { ref_code: '', program_id: '' }; })();
      console.log('[revshare] checkout referral', ivaRef.ref_code || 'none');
      const r = await fetch(IVA_SLIDER_HOOK, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ member_id: memberId, amount, ref_code: ivaRef.ref_code, program_id: ivaRef.program_id })
      });
      const t = await r.text();
      let d = {};
      try { d = JSON.parse(t); } catch (e) {}
      console.log("iva slider checkout", r.status, t);
      if (d && d.checkout_url) { window.location.href = d.checkout_url; return; }
      console.warn("iva slider checkout: no checkout_url", t);
      setErr("Payment link error. Please try again.");
      setBusy(false);
    } catch (e) {
      console.warn("iva slider checkout failed", e);
      setErr("Payment link error. Please try again.");
      setBusy(false);
    }
  };
  return (<div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(21,20,21,0.45)", zIndex: 3000, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
    <div onClick={e => e.stopPropagation()} style={{ background: "#fff", borderRadius: 16, border: `1px solid ${C.border}`, padding: 32, width: "100%", maxWidth: 460, fontFamily: "'DM Sans',sans-serif", position: "relative" }}>
      <button onClick={onClose} style={{ position: "absolute", top: 16, right: 16, background: "none", border: "none", cursor: "pointer", fontSize: 18, color: C.muted, lineHeight: 1 }}>✕</button>
      <div style={{ fontSize: 22, fontWeight: 600, color: C.dark, letterSpacing: "-0.03em" }}>Buy credits</div>
      <div style={{ fontSize: 14, color: C.muted, marginTop: 4 }}>Pay once, no subscription. Drag to pick your pack.</div>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 16, marginTop: 24, flexWrap: "wrap" }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
          <span style={{ fontSize: 44, fontWeight: 600, letterSpacing: "-0.04em", lineHeight: 1, color: C.dark }}>{c.credits}</span>
          <span style={{ fontSize: 15, fontWeight: 600, color: C.muted }}>credits</span>
        </div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 2, color: C.dark }}>
          <span style={{ fontSize: 16, fontWeight: 500 }}>$</span>
          <span style={{ fontSize: 26, fontWeight: 600, letterSpacing: "-0.02em" }}>{amount}</span>
          <span style={{ fontSize: 12, color: C.muted, marginLeft: 8 }}>one-time</span>
        </div>
      </div>
      <input type="range" min="5" max="60" step="1" value={amount} onChange={e => setAmount(parseInt(e.target.value, 10))} style={{ WebkitAppearance: "none", appearance: "none", width: "100%", height: 6, borderRadius: 100, outline: "none", marginTop: 18, background: `linear-gradient(to right, ${C.accent} 0%, ${C.accent} ${pct}%, #e7e0f5 ${pct}%, #e7e0f5 100%)` }} />
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: C.muted, fontWeight: 500, marginTop: 6 }}><span>$5</span><span>$60</span></div>
      <div style={{ fontSize: 12, color: C.muted, marginTop: 10, minHeight: 16 }}>{c.save > 0 ? <span>You are saving <b style={{ color: C.accent }}>{c.save}%</b></span> : "Slide up to $12 to start saving"}</div>
      <button onClick={buy} disabled={busy} style={{ marginTop: 20, width: "100%", background: busy ? C.muted : "#151415", color: "#fff", border: "none", borderRadius: 14, padding: "13px 20px", fontFamily: "'DM Sans',sans-serif", fontSize: 15, fontWeight: 600, cursor: busy ? "default" : "pointer" }}>{busy ? "Opening checkout..." : "Buy credits"}</button>
      {err && <div style={{ fontSize: 13, color: "#B0749E", marginTop: 10, textAlign: "center" }}>{err}</div>}
      <div style={{ fontSize: 12, color: C.muted, marginTop: 14, textAlign: "center" }}>Credits work across Core Audit, AI Readiness and Content Builder.</div>
    </div>
  </div>);
};
const BotLogo = () => (<svg width="16" height="13" viewBox="0 0 66 58" fill="none" style={{ flexShrink: 0, marginTop: 2, opacity: 0.45 }}><path d="M63 44.4C61 50.8 61 52.7 56.4 54L33.5 58c-.7-4.6 2.3-8.9 6.7-9.6L63 44.4z" fill="#6E2BFF" /><path fillRule="evenodd" d="M46.3.1c1.7-.3 3.5 0 5 .8l9.4 4.8c2.8 1.4 4.5 4.3 4.5 7.5v21.2c0 4.1-2.9 7.6-6.8 8.3L18.9 49.4c-1.7.3-3.4 0-5-.8L4.5 43.8C1.7 42.4 0 39.5 0 36.3V15.1C0 11 2.9 7.5 6.8 6.9L46.3.1zM16.3 16.4c-4.5 0-8.2 3.7-8.2 8.4s3.7 8.4 8.2 8.4 8.2-3.7 8.2-8.4-3.7-8.4-8.2-8.4zm32.6 0c-4.5 0-8.2 3.7-8.2 8.4s3.7 8.4 8.2 8.4 8.2-3.7 8.2-8.4-3.6-8.4-8.2-8.4z" fill="#6E2BFF" /></svg>);
const BotNote = ({ text, inline }) => inline
  ? (<div style={{ fontSize: 11.5, color: C.muted, lineHeight: 1.5, padding: "4px 0" }}>{text}</div>)
  : (<div className="reveal" style={{ display: "flex", alignItems: "flex-start", gap: 8, padding: "6px 0", marginBottom: 8 }}><BotLogo /><span style={{ fontSize: 12, color: C.muted, lineHeight: 1.5 }}>{text}</span></div>);

/* SERP Snippet Preview */
const SerpSnippet = ({ url, title, desc, hideDesc }) => {
  let displayUrl = url || "";
  try { const u = new URL(url); displayUrl = u.hostname + (u.pathname === "/" ? "" : u.pathname); } catch(e) {}
  const truncTitle = title ? (title.length > 60 ? title.slice(0, 57) + "..." : title) : "No title set";
  const truncDesc = desc ? (desc.length > 160 ? desc.slice(0, 157) + "..." : desc) : "No description set";
  return (<div style={{ padding: "14px 16px", borderRadius: 10, background: C.surface, border: `1px solid ${C.cardBorder}` }}>
    <div style={{ fontSize: 10, fontWeight: 600, color: C.muted, marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.5px" }}>Google Search Preview</div>
    <div style={{ padding: "12px 14px", borderRadius: 8, background: "#fff", border: "1px solid rgba(21,20,21,0.06)" }}>
      <div style={{ fontSize: 11, color: "#202124", marginBottom: 2, display: "flex", alignItems: "center", gap: 6 }}>
        <div style={{ width: 18, height: 18, borderRadius: "50%", background: "rgba(21,20,21,0.06)", display: "flex", alignItems: "center", justifyContent: "center" }}><span style={{ fontSize: 9, fontWeight: 700, color: C.muted }}>{(displayUrl[0] || "?").toUpperCase()}</span></div>
        <span style={{ color: "#4d5156", fontSize: 11 }}>{displayUrl}</span>
      </div>
      <div style={{ fontSize: 16, color: "#1a0dab", fontWeight: 400, lineHeight: 1.3, marginBottom: hideDesc ? 0 : 3, cursor: "pointer" }}>{truncTitle}</div>
      {!hideDesc && <div style={{ fontSize: 12, color: "#4d5156", lineHeight: 1.5 }}>{truncDesc}</div>}
    </div>
  </div>);
};

/* ═══ RANKINGS TABLE ═══ */
const fmtVol = (v) => { if (!v) return "—"; if (v >= 1000000) return (v/1000000).toFixed(1).replace(/\.0$/,"") + "M"; if (v >= 1000) return (v/1000).toFixed(1).replace(/\.0$/,"") + "K"; return v.toLocaleString(); };
const downloadKeywordsCSV = (data) => {
  try {
    const rows = (Array.isArray(data._allRanked) && data._allRanked.length) ? data._allRanked : (data.rankedKeywords || []);
    if (!rows.length) return;
    const esc = (v) => { const s = (v == null ? "" : String(v)); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
    const header = ["Keyword", "Position", "Volume", "Difficulty", "Est. Traffic", "Ranking URL"];
    const body = rows.map(r => [esc(r.keyword), r.position != null ? r.position : "", r.volume != null ? r.volume : "", r.difficulty != null ? r.difficulty : "", r.etv != null ? Math.round(r.etv) : "", esc(r.url || "")].join(","));
    const csv = "\ufeff" + [header.join(",")].concat(body).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const fname = ((data._domain || data.url || "keywords") + "").replace(/^https?:\/\//, "").replace(/\/.*$/, "").replace(/[^\w.-]+/g, "_") + "_keywords.csv";
    const a = document.createElement("a");
    a.href = url; a.download = fname;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  } catch (e) { console.warn("[IvaBot] CSV download error:", e); }
};
const NicheBadge = () => <span style={{fontSize:9,color:"#9B7AE6",background:"rgba(110,43,255,0.06)",padding:"2px 6px",borderRadius:4,fontWeight:500}}>&lt; 10</span>;
const KdBadge = ({ d }) => { const label = d == null ? "low" : d < 30 ? "low" : d < 60 ? "medium" : "high"; return <span style={{fontSize:9,color:"#9B7AE6",background:"rgba(110,43,255,0.06)",padding:"2px 6px",borderRadius:4,fontWeight:500}}>{label}</span>; };
const LowBadge = () => <KdBadge d={null} />;
const RankingsTable = ({ rows, emptyMsg, miss = "100+", missTip }) => (
  <div className="iva-scroll-inner" style={{ background: C.surface, borderRadius: 10, padding: "4px 14px", border: `1px solid ${C.cardBorder}`, overflowX: "auto" }}>
  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12.5 }}>
    <thead><tr style={{ borderBottom: `1px solid ${C.border}` }}>
      <th style={{ textAlign: "left", padding: "8px 0", color: C.muted, fontWeight: 500, fontSize: 11.5 }}>Keyword</th>
      <th style={{ textAlign: "center", padding: "8px 4px", color: C.muted, fontWeight: 500, fontSize: 11.5, width: 50, whiteSpace: "nowrap" }}>Pos. <QM text="Your page's position in Google search results for this keyword. Position 1 = top result. Based on your target region." /></th>
      <th style={{ textAlign: "right", padding: "8px 4px", color: C.muted, fontWeight: 500, fontSize: 11.5, width: 70, whiteSpace: "nowrap" }}>Vol. <QM text="Monthly search volume — how many times per month people search this keyword in Google." /></th>
      <th style={{ textAlign: "right", padding: "8px 0", color: C.muted, fontWeight: 500, fontSize: 11.5, width: 50, whiteSpace: "nowrap" }}>KD <QM text="Keyword difficulty — how hard it is to rank in the top 10. Low = easy to rank, medium = moderate competition, high = very competitive." /></th>
    </tr></thead>
    <tbody>{rows.length > 0 ? rows.map((r, i) => (
      <tr key={i} style={{ borderBottom: i < rows.length - 1 ? `1px solid rgba(21,20,21,0.04)` : "none" }}>
        <td style={{ padding: "10px 8px 10px 0", color: C.dark, fontWeight: 500 }}>{r.keyword}</td>
        <td style={{ textAlign: "center", padding: "10px 4px" }}>{r.position != null ? (
          <span style={{ background: r.position <= 3 ? "rgba(110,43,255,0.08)" : "rgba(21,20,21,0.04)", color: r.position <= 3 ? C.accent : C.muted, fontWeight: 600, padding: "3px 10px", borderRadius: 8, fontSize: 12 }}>{r.position}</span>
        ) : <span style={{ color: C.muted, fontSize: 10, background: "rgba(21,20,21,0.03)", padding: "3px 8px", borderRadius: 6 }} title={missTip}>{miss}</span>}</td>
        <td style={{ textAlign: "right", padding: "10px 4px", whiteSpace: "nowrap" }}>{r.volume != null && r.volume > 0 ? <span style={{ color: C.dark, fontSize: 12 }}>{fmtVol(r.volume)}</span> : <NicheBadge />}</td>
        <td style={{ textAlign: "right", padding: "10px 0", whiteSpace: "nowrap" }}><KdBadge d={r.difficulty} /></td>
      </tr>
    )) : <tr><td colSpan={4} style={{ padding: "14px 0", color: C.muted, fontSize: 12, textAlign: "center" }}>{emptyMsg || "No data available yet."}</td></tr>}</tbody>
  </table>
  </div>
);


/* ═══ PDF EXPORT (pdfmake) ═══ */
async function generatePDF(data) {
  try {
  /* ── Load pdfmake from CDN ── */
  const loadScript = (url) => new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${url}"]`);
    if (existing && window.pdfMake) { resolve(); return; }
    if (existing) existing.remove();
    const s = document.createElement("script"); s.src = url; s.onload = resolve; s.onerror = () => reject(new Error("Failed to load " + url));
    document.head.appendChild(s);
  });
  await loadScript("https://cdnjs.cloudflare.com/ajax/libs/pdfmake/0.2.10/pdfmake.min.js");
  await loadScript("https://cdnjs.cloudflare.com/ajax/libs/pdfmake/0.2.10/vfs_fonts.js");

  /* Ensure pdfmake uses Roboto from vfs_fonts (no Helvetica in pdfmake) */
  if (window.pdfMake && window.pdfMake.fonts) {
    window.pdfMake.fonts = {
      Roboto: {
        normal: "Roboto-Regular.ttf",
        bold: "Roboto-Medium.ttf",
        italics: "Roboto-Italic.ttf",
        bolditalics: "Roboto-MediumItalic.ttf"
      }
    };
  }

  /* ── Color palette (hex for pdfmake) ── */
  const dk = "#151415", mt = "#928E95", accentC = "#6E2BFF";
  const divClr = "#e6e3e9";
  const tblHdrBg = "#f0edf3";
  const lavCardBg = "#fcfaff";
  const lavCardBdr = "#dcd2f0";
  const PRIO = {
    critical: { label: "Critical", color: "#6E2BFF", bg: "#ede4ff" },
    important: { label: "Important", color: "#9B7AE6", bg: "#f1ebfc" },
    nice: { label: "Nice to have", color: "#B89CF0", bg: "#f5f0fd" }
  };

  /* ── Helpers ── */
  const fV = (v) => { if (!v || v === 0) return "< 10"; if (v >= 1e6) return (v / 1e6).toFixed(1).replace(/\.0$/, "") + "M"; if (v >= 1e3) return (v / 1e3).toFixed(1).replace(/\.0$/, "") + "K"; return String(v); };
  const fKD = (d) => d == null ? "low" : (d < 30 ? "low" : d < 60 ? "medium" : "high");
  const urlS = data.url || "";
  const dateString = new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  const domain = (() => { try { return new URL(data.url).hostname.replace(/^www\./, ""); } catch(e) { return "audit"; } })();

  const secTitle = (t, color) => ({ text: t, fontSize: 26, bold: true, color: color || dk, margin: [0, 24, 0, 4] });
  const noteText = (t) => ({ text: t, fontSize: 11, color: mt, margin: [0, 0, 0, 6], lineHeight: 1.3 });
  const dividerLine = () => ({ canvas: [{ type: "line", x1: 0, y1: 0, x2: 515, y2: 0, lineWidth: 0.5, lineColor: divClr }], margin: [0, 8, 0, 8] });
  const spacer = (n) => ({ text: "", margin: [0, 0, 0, n || 12] });

  /* Badge helper — table with colored bg */
  const badge = (label, prio) => {
    const pr = PRIO[prio] || PRIO.important;
    return {
      table: { body: [[{ text: pr.label, fontSize: 8, bold: true, color: pr.color, margin: [6, 2, 6, 2] }]] },
      layout: { hLineWidth: () => 0, vLineWidth: () => 0, fillColor: () => pr.bg, paddingLeft: () => 0, paddingRight: () => 0, paddingTop: () => 0, paddingBottom: () => 0 }
    };
  };

  /* ── Score Circle (canvas → dataURL) ── */
  const makeScoreImg = () => new Promise(resolve => {
    const size = 280, r = 130, lw = 12;
    const cvs = document.createElement("canvas"); cvs.width = size; cvs.height = size;
    const ctx = cvs.getContext("2d");
    const cx = size / 2, cy = size / 2;
    /* Background ring */
    ctx.strokeStyle = "#e6e3e9"; ctx.lineWidth = lw; ctx.lineCap = "round";
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
    /* Score arc */
    const sClr = data.score >= 80 ? "#9B7AE6" : data.score >= 50 ? "#B89CF0" : "#E2D4F5";
    ctx.strokeStyle = sClr; ctx.lineWidth = lw; ctx.lineCap = "round";
    const startAngle = -Math.PI / 2;
    const endAngle = startAngle + (data.score / 100) * Math.PI * 2;
    ctx.beginPath(); ctx.arc(cx, cy, r, startAngle, endAngle); ctx.stroke();
    /* Score number */
    ctx.fillStyle = "#151415"; ctx.font = "bold 72px Helvetica, Arial, sans-serif";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(String(data.score), cx, cy - 4);
    /* Label */
    const sL = data.score >= 80 ? "Strong" : data.score >= 50 ? "Moderate" : "Weak";
    ctx.fillStyle = sClr; ctx.font = "24px Helvetica, Arial, sans-serif";
    ctx.fillText(sL, cx, cy + 40);
    resolve(cvs.toDataURL("image/png"));
  });
  const scoreImg = await makeScoreImg();

  /* ── Logo (canvas → dataURL) ── */
  const makeLogo = () => new Promise(resolve => {
    const cvs = document.createElement("canvas"); cvs.width = 132; cvs.height = 116;
    const ctx = cvs.getContext("2d"); ctx.fillStyle = "#6E2BFF"; ctx.scale(2, 2);
    ctx.fill(new Path2D("M63 44.4C61 50.8 61 52.7 56.4 54L33.5 58c-.7-4.6 2.3-8.9 6.7-9.6L63 44.4z"));
    ctx.fill(new Path2D("M46.3.1c1.7-.3 3.5 0 5 .8l9.4 4.8c2.8 1.4 4.5 4.3 4.5 7.5v21.2c0 4.1-2.9 7.6-6.8 8.3L18.9 49.4c-1.7-.3-3.4 0-5-.8L4.5 43.8C1.7 42.4 0 39.5 0 36.3V15.1C0 11 2.9 7.5 6.8 6.9L46.3.1zM16.3 16.4c-4.5 0-8.2 3.7-8.2 8.4s3.7 8.4 8.2 8.4 8.2-3.7 8.2-8.4-3.7-8.4-8.2-8.4zm32.6 0c-4.5 0-8.2 3.7-8.2 8.4s3.7 8.4 8.2 8.4 8.2-3.7 8.2-8.4-3.6-8.4-8.2-8.4z"));
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath(); ctx.ellipse(16.3, 24.8, 8.2, 8.4, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(48.9, 24.8, 8.2, 8.4, 0, 0, Math.PI * 2); ctx.fill();
    resolve(cvs.toDataURL("image/png"));
  });
  const logoImg = await makeLogo();

  /* ── Keyword table builder ── */
  const kwTable = (rows, highlight, showTraffic, miss) => {
    const head = [
      { text: "Keyword", fontSize: 9, color: mt, bold: false, fillColor: tblHdrBg, margin: [4, 6, 4, 6] },
      { text: "Pos.", fontSize: 9, color: mt, bold: false, fillColor: tblHdrBg, alignment: "center", margin: [4, 6, 4, 6] },
      { text: "Volume", fontSize: 9, color: mt, bold: false, fillColor: tblHdrBg, alignment: "center", margin: [4, 6, 4, 6] },
      { text: "KD", fontSize: 9, color: mt, bold: false, fillColor: tblHdrBg, alignment: "center", margin: [4, 6, 4, 6] }
    ];
    if (showTraffic) head.push({ text: "Est. Traffic", fontSize: 9, color: mt, bold: false, fillColor: tblHdrBg, alignment: "center", margin: [4, 6, 4, 6] });
    const body = rows.map(r => {
      const pos = r.position != null ? String(r.position) : (miss || "100+");
      const isTop3 = r.position >= 1 && r.position <= 3;
      const row = [
        { text: r.keyword, fontSize: 11, bold: true, color: dk, margin: [4, 6, 4, 6] },
        { text: pos, fontSize: 11, color: isTop3 ? accentC : dk, bold: isTop3, alignment: "center", fillColor: isTop3 ? "#ede4ff" : null, margin: [4, 6, 4, 6] },
        { text: fV(r.volume), fontSize: 11, color: dk, alignment: "center", margin: [4, 6, 4, 6] },
        { text: fKD(r.difficulty), fontSize: 11, color: dk, alignment: "center", margin: [4, 6, 4, 6] }
      ];
      if (showTraffic) row.push({ text: r.etv != null ? fV(Math.round(r.etv)) : "\u2014", fontSize: 11, color: dk, alignment: "center", margin: [4, 6, 4, 6] });
      return row;
    });
    return {
      table: { headerRows: 1, widths: showTraffic ? ["*", 38, 50, 38, 55] : ["*", 45, 55, 45], body: [head, ...body] },
      layout: { hLineWidth: () => 0.5, vLineWidth: () => 0, hLineColor: () => divClr, paddingLeft: () => 0, paddingRight: () => 0, paddingTop: () => 0, paddingBottom: () => 0 },
      margin: [0, 4, 0, 8]
    };
  };

  const kwNotes = [
    noteText("Positions 1\u20133 = strong visibility. 4\u201310 = page one but below the fold. 11+ = page two or deeper."),
    noteText("Low-volume keywords are useful as supporting phrases on your page \u2014 they bring niche traffic with less competition.")
  ];

  /* ── Card builder (lavender bg for Needs Improvement) ── */
  const lavCard = (item) => {
    const pr = PRIO[item.p] || PRIO.important;
    const stack = [];
    /* Title row with badge */
    stack.push({
      columns: [
        { text: item.t, fontSize: 13, bold: true, color: dk, width: "*" },
        { ...badge(pr.label, item.p), width: "auto", alignment: "right" }
      ],
      columnGap: 8,
      margin: [0, 0, 0, 4]
    });
    if (item.cur) stack.push({ text: String(item.cur), fontSize: 10, color: dk, margin: [0, 0, 0, 4] });
    if (item.w) stack.push({ text: String(item.w), fontSize: 11, color: mt, margin: [0, 0, 0, 4], lineHeight: 1.3 });
    (item.s || []).forEach(s => stack.push({ text: "\u2022 " + String(s), fontSize: 11, color: dk, margin: [0, 1, 0, 1] }));
    return {
      table: { widths: ["*"], body: [[{ stack, margin: [10, 10, 10, 10] }]] },
      layout: { hLineWidth: () => 1, vLineWidth: () => 1, hLineColor: () => lavCardBdr, vLineColor: () => lavCardBdr, fillColor: () => lavCardBg },
      margin: [0, 0, 0, 8]
    };
  };

  /* ── White card builder (for Final Recommendations) ── */
  const whiteCard = (item) => {
    const pr = PRIO[item.p] || PRIO.important;
    const stack = [];
    stack.push({
      columns: [
        { text: item.t, fontSize: 12, bold: true, color: dk, width: "*" },
        { ...badge(pr.label, item.p), width: "auto", alignment: "right" }
      ],
      columnGap: 8,
      margin: [0, 0, 0, 4]
    });
    if (item.w) stack.push({ text: String(item.w), fontSize: 11, color: mt, margin: [0, 0, 0, 4], lineHeight: 1.3 });
    (item.s || []).forEach(s => stack.push({ text: "\u2022 " + String(s), fontSize: 11, color: dk, margin: [0, 1, 0, 1] }));
    return {
      table: { widths: ["*"], body: [[{ stack, margin: [10, 10, 10, 10] }]] },
      layout: { hLineWidth: () => 1, vLineWidth: () => 1, hLineColor: () => divClr, vLineColor: () => divClr, fillColor: () => "#ffffff" },
      margin: [0, 0, 0, 8]
    };
  };

  /* ══════════════════════════════════════════════
     BUILD CONTENT ARRAY
     ══════════════════════════════════════════════ */
  const content = [];

  /* ── HEADER ── */
  content.push({
    columns: [
      { image: logoImg, width: 22, margin: [0, 2, 0, 0] },
      { text: "IvaBot", fontSize: 16, bold: true, color: dk, width: "auto", margin: [6, 0, 0, 0] },
      { text: dateString, fontSize: 10, color: mt, alignment: "right" }
    ],
    margin: [0, 0, 0, 2]
  });
  content.push({
    columns: [
      { text: "Core Audit Report", fontSize: 10, color: mt, margin: [28, 0, 0, 0] },
      { text: urlS, fontSize: urlS.length > 60 ? 8 : 10, color: mt, alignment: "right", link: urlS }
    ],
    margin: [0, 0, 0, 6]
  });
  content.push({ canvas: [{ type: "line", x1: 0, y1: 0, x2: 515, y2: 0, lineWidth: 0.5, lineColor: divClr }], margin: [0, 0, 0, 16] });

  /* ── SEO SCORE ── */
  const scoreSubtitle = data.score >= 80 ? "Your page has a strong SEO foundation." : data.score >= 50 ? "There's room for improvement." : "Your page needs significant SEO work.";
  content.push({
    columns: [
      {
        table: { widths: ["auto"], body: [[{ image: scoreImg, width: 115, margin: [8, 8, 8, 8] }]] },
        layout: { hLineWidth: () => 0, vLineWidth: () => 0, paddingLeft: () => 0, paddingRight: () => 0, paddingTop: () => 0, paddingBottom: () => 0 },
        width: "auto",
        margin: [0, 0, 24, 0]
      },
      {
        stack: [
          { text: "SEO Score", fontSize: 26, bold: true, color: dk, margin: [0, 36, 0, 6] },
          { text: scoreSubtitle, fontSize: 12, color: mt }
        ],
        width: "*"
      }
    ],
    margin: [0, 0, 0, 24]
  });

  /* ── KEYWORD TABLES ── */
  if (data.rankedKeywords?.length > 0) {
    content.push(secTitle("How Your Page Ranks in Google"));
    content.push(noteText("Real positions from the Google search index."));
    content.push(kwTable(data.rankedKeywords));
    content.push(...kwNotes);
    content.push(spacer(16));
  }

  content.push(secTitle("What Your Page Is Built For"));
  content.push(noteText("Based on your title, headings (H1\u2013H3), and meta description \u2014 these are the search queries your content is currently optimized for."));
  if (data.keywordMetrics?.length > 0) {
    content.push(kwTable(data.keywordMetrics, false, false, (data._posDepth || 30) + "+"));
    content.push(...kwNotes);
  }
  content.push(spacer(16));

  /* ══════════════════════════════════════════════
     PR & BACKLINK OPPORTUNITIES
     ══════════════════════════════════════════════ */
  content.push(secTitle("PR & Backlink Opportunities"));
  if (data.backlinksCount != null) { /* counts mirror the on-screen rankings + Backlinks cards; page-level DataForSEO endpoints live */
    content.push({
      columns: [
        { stack: [{ text: data.backlinksCount != null ? data.backlinksCount.toLocaleString() : "\u2014", fontSize: 18, bold: true, color: dk }, { text: "Backlinks", fontSize: 10, color: mt }] },
        { stack: [{ text: data.referringDomains != null ? data.referringDomains.toLocaleString() : "\u2014", fontSize: 18, bold: true, color: dk }, { text: "Referring Domains", fontSize: 10, color: mt }] },
        { stack: [{ text: data.totalRanked != null ? data.totalRanked.toLocaleString() : "\u2014", fontSize: 18, bold: true, color: dk }, { text: "Ranked Keywords", fontSize: 10, color: mt }] }
      ],
      margin: [0, 4, 0, 12]
    });
    if (data.backlinksCount < 10) content.push(noteText(data.backlinksCount === 0 ? "No backlinks detected. This is a top 3 Google ranking factor." : "Low backlink count (" + data.backlinksCount + ")."));
  }
  content.push(noteText("Every quality link from another website is a \u2018vote of confidence\u2019 for Google. Reach out to relevant sites \u2014 even 2\u20133 strong backlinks can make a real difference."));
  if (data.backlinks?.length > 0) {
    const blHead = [
      { text: "#", fontSize: 9, color: mt, fillColor: tblHdrBg, alignment: "center", margin: [4, 6, 4, 6] },
      { text: "Source", fontSize: 9, color: mt, fillColor: tblHdrBg, margin: [4, 6, 4, 6] },
      { text: "Outreach Strategy", fontSize: 9, color: mt, fillColor: tblHdrBg, margin: [4, 6, 4, 6] }
    ];
    const blBody = data.backlinks.map((b, i) => [
      { text: String(i + 1), fontSize: 11, color: dk, alignment: "center", margin: [4, 6, 4, 6] },
      { text: b.name, fontSize: 11, color: dk, margin: [4, 6, 4, 6] },
      { text: b.desc || "", fontSize: 11, color: dk, margin: [4, 6, 4, 6] }
    ]);
    content.push({
      table: { headerRows: 1, widths: [25, 120, "*"], body: [blHead, ...blBody] },
      layout: { hLineWidth: () => 0.5, vLineWidth: () => 0, hLineColor: () => divClr, paddingLeft: () => 0, paddingRight: () => 0, paddingTop: () => 0, paddingBottom: () => 0 },
      margin: [0, 4, 0, 8]
    });
  }
  content.push(spacer(16));

  /* ══════════════════════════════════════════════
     TOP COMPETITORS
     ══════════════════════════════════════════════ */
  if (data.competitors?.length > 0) {
    content.push(secTitle("Top Competitors"));
    content.push(noteText("Want to go deeper? See how your competitors rank and where to earn backlinks."));
    content.push(noteText("Top organic results for \"" + (data.keywords?.[0] || "your topic") + "\"."));
    const compHead = [
      { text: "#", fontSize: 9, color: mt, fillColor: tblHdrBg, alignment: "center", margin: [4, 6, 4, 6] },
      { text: "Domain", fontSize: 9, color: mt, fillColor: tblHdrBg, margin: [4, 6, 4, 6] },
      { text: "SEO Tactics", fontSize: 9, color: mt, fillColor: tblHdrBg, margin: [4, 6, 4, 6] }
    ];
    const compBody = data.competitors.map((c, i) => {
      let cdomain = c.name || "";
      if (c.url) { try { cdomain = new URL(c.url).hostname.replace(/^www\./, ""); } catch(e) { cdomain = c.url; } }
      return [
        { text: String(i + 1), fontSize: 11, color: dk, alignment: "center", margin: [4, 6, 4, 6] },
        { text: cdomain, fontSize: 11, color: dk, margin: [4, 6, 4, 6] },
        { text: c.tactics || "", fontSize: 11, color: dk, margin: [4, 6, 4, 6] }
      ];
    });
    content.push({
      table: { headerRows: 1, widths: [25, 130, "*"], body: [compHead, ...compBody] },
      layout: { hLineWidth: () => 0.5, vLineWidth: () => 0, hLineColor: () => divClr, paddingLeft: () => 0, paddingRight: () => 0, paddingTop: () => 0, paddingBottom: () => 0 },
      margin: [0, 4, 0, 8]
    });
    content.push(noteText("Study their titles, descriptions, and content structure. What are they doing that you\u2019re not? Use their strengths as inspiration to improve your own page."));
    content.push(spacer(16));
  }

  /* ── PAGE CONTEXT SUMMARY ── */
  content.push(secTitle("Page Context Summary"));
  const ctxRows = [["Page URL", data.ctx?.url], ["Page title", decodeHTML(data.ctx?.title)], ["Topic", decodeHTML(data.ctx?.topic)], ["Owner", decodeHTML(data.ctx?.owner)], ["Goal", decodeHTML(data.ctx?.goal)], ["Industry", decodeHTML(data.ctx?.industry)], ["Region", decodeHTML(data.ctx?.region)], ["Competition", data.ctx?.competition], ["Core message", decodeHTML(data.ctx?.message)]];
  const ctxBody = ctxRows.filter(([, v]) => v).map(([label, val]) => [
    { text: label, fontSize: 11, color: mt, margin: [4, 4, 4, 4] },
    { text: String(val).slice(0, 120), fontSize: 11, color: dk, margin: [4, 4, 4, 4] }
  ]);
  if (ctxBody.length > 0) {
    content.push({
      table: { widths: [100, "*"], body: ctxBody },
      layout: { hLineWidth: () => 0, vLineWidth: () => 0, paddingLeft: () => 0, paddingRight: () => 0, paddingTop: () => 0, paddingBottom: () => 0 },
      margin: [0, 4, 0, 16]
    });
  }

  /* ══════════════════════════════════════════════
     WHAT'S WORKING
     ══════════════════════════════════════════════ */
  const gItems = [];
  if (data.titleStatus === "good") {
    let displayUrl = data.url || ""; try { const u = new URL(data.url); displayUrl = u.hostname + (u.pathname === "/" ? "" : u.pathname); } catch(e) {}
    gItems.push({ title: "Meta Title", serpPreview: { url: displayUrl, pageTitle: data.title || "No title set", desc: null }, detail: data.title.length + " characters", explain: "Your title is " + data.title.length + " characters \u2014 right in the sweet spot (30\u201360). This is the #1 on-page signal Google uses to understand your content." });
  }
  if (data.descStatus === "good") {
    let displayUrl = data.url || ""; try { const u = new URL(data.url); displayUrl = u.hostname + (u.pathname === "/" ? "" : u.pathname); } catch(e) {}
    const truncDesc = data.desc.length > 160 ? data.desc.slice(0, 157) + "..." : data.desc;
    gItems.push({ title: "Meta Description", serpPreview: { url: displayUrl, pageTitle: data.title || "", desc: truncDesc }, detail: data.desc.length + " characters", explain: "Within 120\u2013160 characters, the sweet spot. This is what users see in search results, so a good one means more clicks." });
  }
  if (data.headingsStatus === "good") {
    const h1 = data.headings.filter(h => h.level === "H1"), h2 = data.headings.filter(h => h.level === "H2"), h3 = data.headings.filter(h => h.level === "H3");
    gItems.push({ title: "Heading Structure", headings: { h1, h2, h3 }, explain: "Think of headings as a table of contents. H1 is your main topic, H2s are chapters, H3s are subsections. Google uses this hierarchy to understand your page. Yours looks clean \u2014 no duplicates detected." });
  }
  if (data.linksStatus === "good") {
    const sn = data.links.social.map(s => typeof s === "string" ? s : s.name);
    const extDesc = data.links.external === 0 ? "No external links found. Linking to trusted sources builds credibility." : "Linking to trusted sources builds credibility.";
    gItems.push({ title: "Links & Social Profiles", linksInternal: data.links.internal, linksExternal: data.links.external, intDesc: "Connect your pages so Google can discover and rank them.", extDesc: extDesc, social: sn, explain: "A healthy mix of internal links, external references, and social profiles tells Google your site is well-connected and trustworthy." + (sn.length === 0 ? " No social profiles linked \u2014 consider adding social links to build brand trust." : "") });
  }
  if (data.ux?.cta?.found) gItems.push({ title: "Call to Action", content: "CTA found: \"" + data.ux.cta.text + "\"", explain: "A clear call-to-action guides visitors to the next step. Pages with visible CTAs convert better." });
  if (data.ux?.mobile) gItems.push({ title: "Mobile Optimization", content: "Viewport meta present. Your page looks great on phones and tablets.", explain: "Over 60% of searches happen on mobile. Google ranks mobile-friendly pages higher." });
  if (!data.ux?.altMissing) gItems.push({ title: "Image Alt Text", content: "All images have descriptions.", explain: "Alt text helps Google understand your images and makes your site accessible to screen readers." });
  if (!data.ux?.noVideo) gItems.push({ title: "Video Content", content: "Video detected on your page.", explain: "Pages with video keep visitors engaged longer. Google notices this \u2014 it\u2019s a positive ranking signal." });
  if (data.speedStatus === "good") gItems.push({ title: "Page Speed", content: "Your page loads fast.", explain: "Speed is a Core Web Vital \u2014 Google uses it directly for rankings. Fast pages also have lower bounce rates." });
  if (data.robotsStatus === "good") gItems.push({ title: "robots.txt", content: "Properly configured.", explain: "This file tells search engines which pages to crawl and which to skip. Yours is set up correctly." });
  if (data.sitemapStatus === "good") gItems.push({ title: "Sitemap", content: "XML sitemap accessible.", explain: "A sitemap is like a roadmap for Google \u2014 it helps discover and index all your pages faster." });

  if (gItems.length > 0) {
    content.push(secTitle("What\u2019s Working (" + gItems.length + ")"));
    content.push(noteText("Good news \u2014 " + gItems.length + " things are already working well on your page."));
    content.push(spacer(6));

    gItems.forEach((item, idx) => {
      /* Item title */
      content.push({ text: item.title, fontSize: 13, bold: true, color: dk, margin: [0, 0, 0, 6] });

      /* SERP Preview box */
      if (item.serpPreview) {
        const sp = item.serpPreview;
        const titleTrunc = sp.pageTitle.length > 60 ? sp.pageTitle.slice(0, 57) + "..." : sp.pageTitle;
        const serpStack = [
          { text: sp.url, fontSize: 9, color: "#4d5156", margin: [8, 6, 8, 2] },
          { text: titleTrunc, fontSize: 12, color: "#1a0dab", margin: [8, 0, 8, 2] }
        ];
        if (sp.desc) serpStack.push({ text: sp.desc.length > 160 ? sp.desc.slice(0, 157) + "..." : sp.desc, fontSize: 10, color: "#4d5156", margin: [8, 0, 8, 6] });
        else serpStack.push(spacer(4));
        content.push({
          table: { widths: ["*"], body: [[{ stack: serpStack }]] },
          layout: { hLineWidth: () => 0.5, vLineWidth: () => 0.5, hLineColor: () => divClr, vLineColor: () => divClr, paddingLeft: () => 0, paddingRight: () => 0, paddingTop: () => 0, paddingBottom: () => 0 },
          margin: [0, 0, 0, 8]
        });
        if (item.detail) content.push({ text: item.detail, fontSize: 11, bold: true, color: dk, margin: [0, 6, 0, 4] });
      }
      /* Links layout */
      else if (item.linksInternal != null) {
        content.push({
          columns: [
            { stack: [
              { text: [{ text: String(item.linksInternal), fontSize: 20, bold: true, color: dk }, { text: "  Internal links", fontSize: 11, color: dk }] },
              { text: item.intDesc || "", fontSize: 10, color: mt, margin: [0, 2, 0, 0] }
            ], width: "50%" },
            { stack: [
              { text: [{ text: String(item.linksExternal), fontSize: 20, bold: true, color: dk }, { text: "  External links", fontSize: 11, color: dk }] },
              { text: item.extDesc || "", fontSize: 10, color: mt, margin: [0, 2, 0, 0] }
            ], width: "50%" }
          ],
          margin: [0, 0, 0, 10]
        });
        if (item.social?.length > 0) content.push({ text: "Social: " + item.social.join(" \u00B7 "), fontSize: 10, color: dk, margin: [0, 4, 0, 4] });
      }
      /* Headings with H1/H2/H3 grouped */
      else if (item.headings) {
        const hColors = { H1: "#6E2BFF", H2: "#9B7AE6", H3: "#B89CF0" };
        ["h1", "h2", "h3"].forEach((lvKey, groupIdx) => {
          const arr = item.headings[lvKey];
          const lv = lvKey.toUpperCase();
          content.push({ text: lv + " \u2014 " + arr.length + " found", fontSize: 11, bold: true, color: dk, margin: [0, groupIdx > 0 ? 12 : 4, 0, 4] });
          arr.forEach(h => {
            content.push({
              text: [
                { text: lv + "  ", fontSize: 8, bold: true, color: hColors[lv] || "#9B7AE6" },
                { text: h.text, fontSize: 10, color: dk }
              ],
              margin: [8, 1, 0, 1]
            });
          });
        });
      }
      /* Generic content */
      else if (item.content) {
        content.push({ text: item.content, fontSize: 11, color: dk, margin: [0, 0, 0, 4] });
        if (item.detail) content.push({ text: item.detail, fontSize: 11, bold: true, color: dk, margin: [0, 0, 0, 4] });
      }

      /* Explanation */
      if (item.explain) content.push({ text: item.explain, fontSize: 10, color: mt, margin: [0, 10, 0, 6], lineHeight: 1.3 });

      /* Divider between items */
      if (idx < gItems.length - 1) content.push(dividerLine());
    });
    content.push(spacer(16));
  }

  /* ══════════════════════════════════════════════
     NEEDS IMPROVEMENT — lavender cards
     ══════════════════════════════════════════════ */
  const pB = [];
  if (data.titleStatus !== "good") pB.push({ t: data.titleEval?.title || titleCardTitle(data.titleStatus), p: "critical", w: data.titleEval?.why, s: data.titleEval?.suggestions, cur: data.title ? "Current title: \"" + data.title + "\" (" + data.title.length + " characters)" : "No title set" });
  if (data.descStatus !== "good") pB.push({ t: data.descEval?.title || descCardTitle(data.descStatus), p: "critical", w: data.descEval?.why, s: data.descEval?.suggestions, cur: data.desc ? "Current description: \"" + (data.desc.length > 120 ? data.desc.slice(0, 117) + "..." : data.desc) + "\" (" + data.desc.length + " characters)" : "No description set" });
  if (data.headingsStatus !== "good") pB.push({ t: "Heading Structure", p: "critical", w: data.headingsEval?.why, s: data.headingsEval?.suggestions, cur: data.headingsEval?.current ? String(data.headingsEval.current).slice(0, 400) : null });
  if (data.linksStatus !== "good") pB.push({ t: "Links", p: "important", w: data.linksEval?.why, s: data.linksEval?.suggestions, cur: data.linksEval?.current ? String(data.linksEval.current).slice(0, 300) : null });
  if (!data.ux?.cta?.found) pB.push({ t: "No CTA Found", p: "important", w: "A call-to-action (CTA) is a button or link that guides visitors to take action \u2014 like \u2018Buy now\u2019, \u2018Sign up\u2019, or \u2018Contact us\u2019. Without one, visitors may leave without converting.", s: ["Add a prominent CTA above the fold"] });
  if (!data.ux?.mobile) pB.push({ t: "Not Mobile-Friendly", p: "critical", w: "Your page doesn\u2019t have a viewport meta tag, which means it won\u2019t display properly on phones and tablets. Google uses mobile-first indexing, so this directly hurts your rankings.", s: ["Add viewport meta tag to your page head"] });
  if (data.ux?.altMissing) pB.push({ t: data.imagesEval?.title || "Images Missing Alt", p: "nice", w: data.imagesEval?.why, s: data.imagesEval?.suggestions, cur: data.imagesEval?.current ? String(data.imagesEval.current).slice(0, 300) : null });
  if (data.ux?.noVideo) pB.push({ t: data.videoEval?.title || "No Video", p: "nice", w: data.videoEval?.why, s: data.videoEval?.suggestions });
  if (data.speedStatus !== "good") pB.push({ t: data.speedEval?.title || "Page Speed", p: "important", w: data.speedEval?.why, s: data.speedEval?.suggestions, cur: data.speedEval?.current ? String(data.speedEval.current).slice(0, 300) : null });
  if (data.robotsStatus !== "good") pB.push({ t: "robots.txt Not Found", p: "nice", w: "robots.txt is a small file at the root of your site that tells search engines which pages to crawl and which to skip. Without it, Google may waste time crawling unnecessary pages or miss important ones. Most website platforms can generate this automatically.", s: ["Create robots.txt at your domain root"] });
  if (data.sitemapStatus !== "good") pB.push({ t: "Sitemap Not Found", p: "nice", w: "An XML sitemap is a list of all your pages that helps Google discover and index them faster. Without one, new or deep pages may not appear in search results for weeks. Most CMS platforms generate sitemaps automatically \u2014 check your settings.", s: ["Generate and submit XML sitemap"] });
  const prioOrd = { critical: 0, important: 1, nice: 2 };
  pB.sort((a, b) => (prioOrd[a.p] ?? 1) - (prioOrd[b.p] ?? 1));

  if (pB.length > 0) {
    content.push(secTitle("Needs Improvement (" + pB.length + ")", accentC));
    content.push(noteText("I found " + pB.length + " areas that need attention. Each card has a clear fix."));
    content.push(spacer(6));
    pB.forEach(item => content.push(lavCard(item)));
    content.push(spacer(16));
  }

  /* ══════════════════════════════════════════════
     FINAL RECOMMENDATIONS — white cards
     ══════════════════════════════════════════════ */
  content.push(secTitle("Final Recommendations"));
  const allRecs = [
    ...pB.map(item => ({ t: item.t, p: item.p, w: item.w, s: item.s })),
    { t: data.backlinksCount != null && data.backlinksCount >= 10 ? "Keep building backlinks" : "Build quality backlinks", p: "important", w: "Every quality link is a vote of confidence for Google.", s: ["Reach out to industry blogs, directories, and relevant sites."] },
    { t: "Create useful content", p: "important", w: "Content that solves real problems attracts links and rankings naturally.", s: ["Publish guides, studies, or tools that your audience needs."] },
    { t: "Track your progress", p: "nice", w: "Re-run your audit on IvaBot right after making changes to see them reflected. Use Search Console and PageSpeed Insights monthly to track long-term progress.", s: [] }
  ];
  allRecs.forEach(item => content.push(whiteCard(item)));

  /* ── IvaBot CTA ── */
  content.push(spacer(20));
  content.push({ canvas: [{ type: "line", x1: 0, y1: 0, x2: 515, y2: 0, lineWidth: 0.5, lineColor: divClr }], margin: [0, 0, 0, 16] });
  content.push({
    table: { widths: ["*"], body: [[{
      stack: [
        { text: "Want to improve your score?", fontSize: 16, bold: true, color: dk, alignment: "center", margin: [0, 0, 0, 6] },
        { text: "Run another audit after making changes, or try our other tools:", fontSize: 11, color: mt, alignment: "center", margin: [0, 0, 0, 10] },
        { text: [
          { text: "Core Audit", bold: true, color: accentC, link: "https://ivabot.xyz" },
{ text: "  \u2022  ", color: mt },
{ text: "AI Readiness", bold: true, color: accentC, link: "https://ivabot.xyz" },
{ text: "  \u2022  ", color: mt },
{ text: "Content Builder", bold: true, color: accentC, link: "https://ivabot.xyz" }
        ], alignment: "center", fontSize: 11, margin: [0, 0, 0, 10] },
        { text: "ivabot.xyz", fontSize: 12, bold: true, color: accentC, alignment: "center", link: "https://ivabot.xyz" }
      ],
      margin: [16, 16, 16, 16]
    }]] },
    layout: { hLineWidth: () => 1, vLineWidth: () => 1, hLineColor: () => lavCardBdr, vLineColor: () => lavCardBdr, fillColor: () => lavCardBg },
    margin: [0, 0, 0, 8]
  });

  /* ══════════════════════════════════════════════
     BUILD DOCUMENT DEFINITION
     ══════════════════════════════════════════════ */
  const docDefinition = {
    pageSize: "A4",
    pageMargins: [40, 40, 40, 50],
    defaultStyle: { fontSize: 11, color: dk },
    footer: (currentPage, pageCount) => ({
      columns: [
        { text: "Run your audit at ivabot.xyz", fontSize: 8, color: mt, alignment: "center", link: "https://ivabot.xyz" },
        { text: "Page " + currentPage + " of " + pageCount, fontSize: 8, color: mt, alignment: "right", margin: [0, 0, 40, 0] }
      ],
      margin: [40, 10, 0, 0]
    }),
    content: content
  };

  /* ══════════════════════════════════════════════
     GENERATE + DOWNLOAD + UPLOAD
     ══════════════════════════════════════════════ */
  const fileName = "IvaBot-Audit-" + domain + "-" + new Date().toISOString().slice(0, 10) + ".pdf";
  const pdfDocGen = pdfMake.createPdf(docDefinition);
  const pdfBtn = document.getElementById("export-pdf-btn");
  const origHTML = pdfBtn ? pdfBtn.innerHTML : "";

  /* Use getBlob for both download and upload */
  pdfDocGen.getBlob(async (pdfBlob) => {
    try {
      /* Download to user's computer */
      const blobUrl = URL.createObjectURL(pdfBlob);
      const a = document.createElement("a");
      a.href = blobUrl; a.download = fileName; a.style.display = "none";
      document.body.appendChild(a); a.click();
      setTimeout(() => { document.body.removeChild(a); URL.revokeObjectURL(blobUrl); }, 200);
      console.log("[IvaBot] PDF downloaded:", fileName);
      if (pdfBtn) { pdfBtn.innerHTML = "\u2713 Downloaded"; pdfBtn.style.color = C.dark; }

      /* Upload to Supabase Storage */
      let upMemberId = window.__memberId || window.__userId;
      if (!upMemberId && window.__supabase) {
        try {
          const { data: { session } } = await window.__supabase.auth.getSession();
          upMemberId = session?.user?.id;
        } catch(me) {}
      }
      if (upMemberId && pdfBlob) {
        if (pdfBtn) { pdfBtn.innerHTML = "Saving To Dashboard..."; pdfBtn.style.color = C.muted; }
        const form = new FormData();
        form.append("pdf", new File([pdfBlob], fileName, { type: "application/pdf" }));
        form.append("member_id", upMemberId);
        form.append("source_url", data.url || "");
        form.append("flow_type", "core");
        if (data && data.__ivaReportId) { form.append("report_id", String(data.__ivaReportId)); console.log("[IvaBot] PDF goes to saved report", data.__ivaReportId); }
        ivaAuthToken().then(_ivaTk => fetch("https://empuzslozakbicmenxfo.supabase.co/functions/v1/upload-pdf", {
          method: "POST", headers: { "Authorization": "Bearer " + _ivaTk }, body: form
        })).then(r => r.json()).then(d => {
          if (d?.already_saved) {
            console.log("[IvaBot] PDF already saved for this audit");
            if (pdfBtn) { pdfBtn.innerHTML = "\u2713 Already Saved"; pdfBtn.style.color = C.dark; }
          } else if (d?.url) {
            console.log("[IvaBot] PDF saved to dashboard:", d.url);
            if (pdfBtn) { pdfBtn.innerHTML = "\u2713 Saved To Dashboard"; pdfBtn.style.color = C.dark; }
          } else {
            console.warn("[IvaBot] PDF upload response:", d);
            if (pdfBtn) { pdfBtn.innerHTML = "\u2713 Downloaded"; pdfBtn.style.color = C.dark; }
          }
          setTimeout(() => { if (pdfBtn) { pdfBtn.innerHTML = origHTML; pdfBtn.style.color = ""; } }, 4000);
        }).catch(e => {
          console.warn("[IvaBot] PDF upload failed:", e);
          if (pdfBtn) { pdfBtn.innerHTML = "\u2713 Downloaded"; pdfBtn.style.color = C.dark; }
          setTimeout(() => { if (pdfBtn) { pdfBtn.innerHTML = origHTML; pdfBtn.style.color = ""; } }, 4000);
        });
      } else {
        console.log("[IvaBot] PDF not uploaded — no member ID (user not logged in)");
        setTimeout(() => { if (pdfBtn) { pdfBtn.innerHTML = origHTML; pdfBtn.style.color = ""; } }, 3000);
      }
    } catch(ue) { console.warn("[IvaBot] PDF download/upload error:", ue); if (pdfBtn) { pdfBtn.innerHTML = origHTML; pdfBtn.style.color = ""; } }
  });
  } catch(err) { console.error("[IvaBot] PDF error:", err); alert("PDF export failed: " + err.message); }
}

/* ═══ REPORT (unchanged) ═══ */
const ReportV6 = ({ data, onNewAudit, onHome }) => { const { good, bad } = buildResults(data);
  /* demo fallback removed — show real data, or empty when there is none (no placeholder) */
  data = { ...data,
    rankedKeywords: (data.rankedKeywords && data.rankedKeywords.length) ? data.rankedKeywords : [],
    keywordMetrics: (data.keywordMetrics && data.keywordMetrics.length) ? data.keywordMetrics : [],
    competitors: (data.competitors && data.competitors.length) ? data.competitors : [],
    backlinks: (data.backlinks && data.backlinks.length) ? data.backlinks : [],
    backlinksCount: data.backlinksCount != null ? data.backlinksCount : null,
    referringDomains: data.referringDomains != null ? data.referringDomains : null,
    totalRanked: data.totalRanked != null ? data.totalRanked : null };
  const _dashDomain = (()=>{ try { return new URL(data.url).hostname.replace(/^www\./,""); } catch(e){ return ""; } })();
  const _dashUrl = "https://ivabot.xyz/dashboard" + (_dashDomain ? ("?domain=" + encodeURIComponent(_dashDomain)) : "");
  const DashLink = ({ href }) => (<a href={href || _dashUrl} target="_blank" rel="noopener noreferrer" title="Open this domain in your dashboard" style={{ display:"inline-flex", alignItems:"center", gap:6, color:C.accent, textDecoration:"none", fontSize:12, fontWeight:600, flexShrink:0 }} onMouseEnter={e=>e.currentTarget.style.opacity="0.7"} onMouseLeave={e=>e.currentTarget.style.opacity="1"}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18" /><path d="M19 9l-5 5-4-4-3 3" /></svg>Dashboard</a>);
  return (<div style={{ maxWidth: 580, margin: "0 auto", padding: "20px 16px 16px" }}>
  <BotNote text="Here's your full SEO audit. I'll walk you through each part — what's working, what needs fixing, and exactly how to fix it." />
  <div className="reveal" style={{ display: "flex", gap: 16, marginBottom: 18, padding: 16, borderRadius: 14, background: C.card, border: `1px solid ${C.cardBorder}` }}><ScoreRing score={data.score} /><div style={{ flex: 1 }}><div style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 2 }}><span style={{ fontSize: 11, fontWeight: 500, color: C.muted }}>SEO Score</span><QM text="Your overall score based on title, description, headings, speed, mobile, links, robots.txt, and sitemap. Higher is better — aim for 80+." /></div><div style={{ fontSize: 14, fontWeight: 700, color: C.dark, marginBottom: 4, wordBreak: "break-all" }}>{data.url}</div><div style={{ fontSize: 11.5, color: C.muted, lineHeight: 1.4 }}>{data.score >= 80 ? "Your page has a strong foundation. Let's fine-tune the details below." : "There's room for improvement — I'll show you exactly what to fix."}</div></div></div>
  <BotNote text="Let's start with where your page actually ranks in Google right now — real positions from the search index." />
  {data.rankedKeywords?.length > 0 && <div className="reveal reveal-delay-2" style={{ marginBottom: 16, borderRadius: 12, border: `1px solid ${C.cardBorder}`, background: C.surface }}>
    <div style={{ background: C.card, padding: "12px 16px", borderRadius: "12px 12px 0 0", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
      <span style={{ display: "flex", alignItems: "center", gap: 5, minWidth: 0 }}><span style={{ fontSize: 14, fontWeight: 700, color: C.dark }}>How your page ranks in Google</span><QM text="Real positions from the Google search index — these are the actual search queries your page currently ranks for." /></span>
      <DashLink href={_dashUrl} />
    </div>
    <div style={{ padding: "2px 16px 12px" }}>
      {data.totalRanked != null && data.totalRanked > 0 && <div style={{ padding: "13px 0", borderBottom: "1px solid rgba(21,20,21,0.06)", display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}><div style={{ display: "flex", alignItems: "center", gap: 5 }}><span style={{ fontSize: 13, fontWeight: 600, color: C.dark }}>Keywords your page ranks for</span><QM text="Total search queries this page ranks for in Google, from the search index." /></div><div style={{ textAlign: "right", flexShrink: 0 }}><span style={{ fontSize: 18, fontWeight: 700, color: C.dark }}>{fmtVol(data.totalRanked)}</span><div style={{ fontSize: 10, color: C.muted, marginTop: 2 }}>in Google index</div></div></div>}
      <div style={{ fontSize: 11.5, color: C.muted, lineHeight: 1.5, margin: "10px 0" }}>Keywords this page actually ranks for right now — with real positions from Google's search index.</div>
      <RankingsTable rows={data.rankedKeywords} />
      <div style={{ fontSize: 11.5, color: C.muted, lineHeight: 1.5, marginTop: 8 }}>The full keyword list and how each position changes over time live in your <a href={_dashUrl} style={{ color: C.accent, textDecoration: "none", fontWeight: 600 }}>dashboard</a>.</div>
      <BotNote inline text="Positions 1–3 mean strong visibility. 4–10 is page one but below the fold. 11+ means page two or deeper — most users never scroll there." />
    </div>
  </div>}
  {!(data.rankedKeywords && data.rankedKeywords.length > 0) && <div className="reveal reveal-delay-2" style={{ marginBottom: 16, borderRadius: 12, border: `1px solid ${C.cardBorder}`, background: C.surface }}>
    <div style={{ background: C.card, padding: "12px 16px", borderRadius: "12px 12px 0 0", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
      <span style={{ display: "flex", alignItems: "center", gap: 5, minWidth: 0 }}><span style={{ fontSize: 14, fontWeight: 700, color: C.dark }}>How your page ranks in Google</span><QM text="Real positions from the Google search index — these are the actual search queries your page currently ranks for." /></span>
      <DashLink href={_dashUrl} />
    </div>
    <div style={{ padding: "16px" }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 6 }}><span style={{ fontSize: 26, fontWeight: 700, color: C.dark }}>0</span><span style={{ fontSize: 12, color: C.muted }}>keywords in the Google index</span></div>
      <div style={{ fontSize: 12.5, color: C.muted, lineHeight: 1.55 }}>This page doesn't rank for any Google search queries yet. That's normal for a new page, or a deep page with little search demand. Once it starts ranking, the keywords and their positions will appear here and build a trend in your <a href={_dashUrl} style={{ color: C.accent, textDecoration: "none", fontWeight: 600 }}>dashboard</a>.</div>
    </div>
  </div>}
  <BotNote text="Next, what your page is currently built for — based on your title, headings, and meta description." />
  <div className="reveal reveal-delay-2" style={{ marginBottom: 20, borderRadius: 12, border: `1px solid ${C.cardBorder}`, background: C.surface }}>
    <div style={{ background: C.card, padding: "12px 16px", borderRadius: "12px 12px 0 0", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
      <span style={{ display: "flex", alignItems: "center", gap: 5, minWidth: 0 }}><span style={{ fontSize: 14, fontWeight: 700, color: C.dark }}>What your page is built for</span><QM text="Based on your title, H1–H3 headings, and meta description — these are the search queries your content is currently optimized for." /></span>
      <span style={{ fontSize: 10, color: C.muted, background: "rgba(21,20,21,0.04)", padding: "3px 10px", borderRadius: 10, fontWeight: 500, flexShrink: 0 }}>content analysis</span>
    </div>
    <div style={{ padding: "2px 16px 12px" }}>
      <div style={{ fontSize: 11.5, color: C.muted, lineHeight: 1.5, margin: "10px 0" }}>Based on your title, headings (H1–H3), and meta description — these are the search queries your content is currently optimized for.</div>
      <RankingsTable rows={data.keywordMetrics} emptyMsg="Keywords will appear after audit completes." miss={(data._posDepth || 30) + "+"} missTip={"Not in Google's top " + (data._posDepth || 30) + " for your target region."} />
      <BotNote inline text="If your real rankings don't match these keywords, your content may need better keyword targeting. Update your headings and meta tags to align with your target queries." />
    </div>
  </div>
  <BotNote text="Now your backlinks — links from other websites to this page, one of Google's top ranking signals." />
  <div className="reveal" style={{ marginBottom: 16, borderRadius: 12, border: `1px solid ${C.cardBorder}`, background: C.surface }}>
    <div style={{ background: C.card, padding: "12px 16px", borderRadius: "12px 12px 0 0", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
      <span style={{ display: "flex", alignItems: "center", gap: 5, minWidth: 0 }}><span style={{ fontSize: 14, fontWeight: 700, color: C.dark }}>Backlinks to this page</span><QM text="Links from other websites to this page — one of Google's top ranking signals. Track your full backlink profile over time in your dashboard." /></span>
      <DashLink href={_dashUrl} />
    </div>
    <div style={{ padding: "2px 16px 12px" }}>
      {data.backlinksCount != null && <div style={{ padding: "13px 0", borderBottom: "1px solid rgba(21,20,21,0.06)", display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}><div style={{ display: "flex", alignItems: "center", gap: 5 }}><span style={{ fontSize: 13, fontWeight: 600, color: C.dark }}>Backlinks</span><QM text="Total links from other websites pointing to this page." /></div><div style={{ textAlign: "right", flexShrink: 0 }}><span style={{ fontSize: 18, fontWeight: 700, color: C.dark }}>{data.backlinksCount.toLocaleString()}</span><div style={{ fontSize: 10, color: C.muted, marginTop: 2 }}>to this page</div></div></div>}
      {data.referringDomains != null && <div style={{ padding: "13px 0", borderBottom: "1px solid rgba(21,20,21,0.06)", display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}><div style={{ display: "flex", alignItems: "center", gap: 5 }}><span style={{ fontSize: 13, fontWeight: 600, color: C.dark }}>Referring domains</span><QM text="Number of unique websites linking to this page." /></div><div style={{ textAlign: "right", flexShrink: 0 }}><span style={{ fontSize: 18, fontWeight: 700, color: C.dark }}>{data.referringDomains.toLocaleString()}</span><div style={{ fontSize: 10, color: C.muted, marginTop: 2 }}>unique sites</div></div></div>}
      <div style={{ fontSize: 11.5, color: C.muted, lineHeight: 1.5, marginTop: 10 }}>The full backlink list for this page is in your <a href={_dashUrl} style={{ color: C.accent, textDecoration: "none", fontWeight: 600 }}>dashboard</a>.</div>
      <div style={{ marginTop: 12 }}><Fold title="PR & outreach opportunities" titleSize={13} borderColor="transparent" headerBg="transparent" headerPad="14px 0"><BotNote inline text="Every quality link from another website is a vote of confidence for Google. Even 2–3 strong backlinks can make a real difference." /><div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 8 }}>{data.backlinks.map((b, i) => (<div key={i} style={{ padding: "12px 14px", borderRadius: 10, background: C.surface, border: `1px solid ${C.cardBorder}` }}><div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 2 }}><NumBadge n={i + 1} /><span style={{ fontSize: 13, fontWeight: 600, color: C.dark }}>{b.name}</span></div><div style={{ fontSize: 11.5, color: C.muted, paddingLeft: 28 }}>{b.desc}</div></div>))}</div></Fold></div>
    </div>
  </div>
  <BotNote text="Want to go deeper? See how your competitors rank and where to earn backlinks." />
  <div className="reveal" style={{ marginBottom: 20 }}>    <Fold title="Top Competitors in Google" borderColor={C.cardBorder} headerBg={C.card}><BotNote inline text={`These are the top organic Google results for "${data.keywords?.[0] || "your topic"}". They currently outrank your page for this search query.`} /><div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 4 }}>{data.competitors.map((c, i) => (<div key={i} style={{ padding: "12px 14px", borderRadius: 10, background: C.surface, border: `1px solid ${C.cardBorder}` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
        <span style={{ background: "rgba(110,43,255,0.08)", color: C.accent, fontWeight: 700, width: 24, height: 24, borderRadius: "50%", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 11, flexShrink: 0 }}>{i + 1}</span>
        <span style={{ fontSize: 13, fontWeight: 600, color: C.dark, flex: 1 }}>{c.name}</span>
      </div>
      {(c.title || c.tactics) && <div style={{ fontSize: 12.5, color: C.dark, fontWeight: 500, paddingLeft: 32, marginBottom: 2 }}>{c.title || c.tactics}</div>}
      {c.tactics && c.title && <div style={{ fontSize: 11.5, color: C.muted, paddingLeft: 32, marginBottom: 3, lineHeight: 1.4 }}>{c.tactics}</div>}
      {c.description && !c.tactics && <div style={{ fontSize: 11.5, color: C.muted, paddingLeft: 32, marginBottom: 4, lineHeight: 1.4 }}>{c.description.length > 120 ? c.description.slice(0, 117) + "..." : c.description}</div>}
      {c.url && <a href={c.url} target="_blank" rel="noopener noreferrer" style={{ fontSize: 11, color: C.accent, textDecoration: "none", paddingLeft: 32, display: "block" }}>{c.url.length > 55 ? c.url.slice(0, 52) + "..." : c.url} →</a>}
    </div>))}</div><BotNote inline text="Study their titles, descriptions, and content structure. What are they doing that you're not? Use their strengths as inspiration to improve your own page." /></Fold></div>
  <BotNote text="Finally, here's how Google and AI read this page — handy to confirm the topic, region, and intent were detected correctly." />
  <div className="reveal" style={{ marginBottom: 16 }}><Fold title="Page Context Summary" borderColor={C.cardBorder} headerBg={C.card}><div style={{ marginTop: 10 }}><div className="iva-ctx-grid">{[{ l: "Page URL", v: data.ctx.url }, { l: "Page Title", v: decodeHTML(data.ctx.title) }, { l: "Topic", v: decodeHTML(data.ctx.topic) }, { l: "Owner / Creator", v: decodeHTML(data.ctx.owner) }, { l: "Goal", v: decodeHTML(data.ctx.goal) }, { l: "Industry", v: decodeHTML(data.ctx.industry) }, { l: "Region", v: decodeHTML(data.ctx.region) }, { l: "Topic Competition", v: null, badge: data.ctx.competition }].map((x, i) => (<div key={i} style={{ padding: "6px 10px", borderRadius: 8, background: C.surface, border: `1px solid ${C.cardBorder}` }}><div style={{ fontSize: 9, fontWeight: 600, color: C.muted, textTransform: "uppercase", marginBottom: 1 }}>{x.l}</div>{x.badge ? <CompBadge level={x.badge} /> : <div style={{ fontSize: 12, fontWeight: 500, color: C.dark, wordBreak: "break-all" }}>{x.v}</div>}</div>))}<div style={{ gridColumn: "1/-1", padding: "6px 10px", borderRadius: 8, background: C.surface, border: `1px solid ${C.cardBorder}` }}><div style={{ fontSize: 9, fontWeight: 600, color: C.muted, textTransform: "uppercase", marginBottom: 1 }}>Core Message</div><div style={{ fontSize: 12, fontWeight: 500, color: C.dark, lineHeight: 1.4 }}>{decodeHTML(data.ctx.message)}</div></div></div></div></Fold></div>
        <BotNote text={good.length > 0 ? `Good news — ${good.length} things are already working well on your page.` : "Let's look at what needs attention."} />
  {good.length > 0 && <div className="reveal reveal-delay-3" style={{ marginBottom: 12 }}><Fold title="What's Working" count={good.length} borderColor={C.cardBorder} headerBg={C.card}><div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 10 }}>{good.map((g, i) => <WorkingItem key={i} title={g.title} content={g.content} />)}</div></Fold></div>}
  <BotNote text={bad.length > 0 ? `I found ${bad.length} areas that need attention. My recommendations below are personalized based on the keywords I found in your content — this is how Google sees your page and what it thinks you're trying to rank for. If you plan to target different keywords, update your content first, then come back for a fresh audit. Each card has a clear fix — tap to see what to do.` : "Everything looks great! No major issues found."} />
  {bad.length > 0 && <div className="reveal" style={{ marginBottom: 20 }}><Fold title="Needs Improvement" count={bad.length} borderColor="rgba(110,43,255,0.3)" headerBg={C.accent} titleColor="#fff"><div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 10 }}>{bad.map((p, i) => <ProblemCard key={i} {...p} />)}</div></Fold></div>}
  <BotNote text="Here's a summary of what to focus on. Fix these and your rankings will improve." />
  <div className="reveal" style={{ marginBottom: 8, padding: 20, borderRadius: 14, background: C.card, border: `1px solid ${C.cardBorder}` }}><div style={{ fontSize: 15, fontWeight: 700, color: C.dark, marginBottom: 12 }}>Final Recommendations</div><div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
    {bad.map((item, i) => {
      const pr=PRIO[item.priority]||PRIO.important;
      return (
      <div key={i} style={{ padding: "12px 14px", borderRadius: 10, background: C.surface, border: `1px solid ${C.cardBorder}` }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
          <div style={{ width: 6, height: 6, borderRadius: "50%", background: pr.color, flexShrink: 0, marginTop: 6 }} />
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 2 }}><span style={{ fontSize: 13, fontWeight: 600, color: C.dark }}>{item.title}</span><span style={{fontSize:9,fontWeight:600,color:pr.color,background:pr.bg,padding:"3px 8px",borderRadius:6,textTransform:"uppercase",letterSpacing:"0.5px",flexShrink:0}}>{pr.label}</span></div>
            {item.why && <div style={{ fontSize: 11.5, color: C.muted, marginBottom: item.suggestions?.[0] ? 6 : 0 }}>{item.why}</div>}
            {item.suggestions?.[0] && <div style={{ padding: "6px 10px", borderRadius: 6, background: C.bg, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 6, marginBottom: item.links?.[0] ? 4 : 0 }}><div><div style={{ fontSize: 10, color: C.muted }}>Suggested:</div><div style={{ fontSize: 12, fontWeight: 500, color: C.dark }}>{item.suggestions[0]}</div></div>{item.showCopy !== false && <CopyBtn text={item.suggestions[0]} />}</div>}
            {item.links?.[0] && <a href={item.links[0].url} target="_blank" rel="noopener noreferrer" style={{ fontSize: 11, color: C.accent, textDecoration: "none" }}>{item.links[0].label} →</a>}
          </div>
        </div>
      </div>
    );})}
    <div style={{ padding: "12px 14px", borderRadius: 10, background: C.surface, border: `1px solid ${(data.backlinksCount == null || data.backlinksCount < 10) ? "rgba(110,43,255,0.25)" : C.cardBorder}` }}><div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}><span style={{ color: C.accent, fontSize: 10, marginTop: 4 }}>●</span><div><div style={{ fontSize: 13, fontWeight: 600, color: C.dark, marginBottom: 2 }}>{data.backlinksCount != null && data.backlinksCount >= 10 ? "Keep building backlinks" : "Build quality backlinks — this is critical"}</div><div style={{ fontSize: 11.5, color: C.muted }}>{false && data.backlinksCount != null && data.backlinksCount < 10 ? `You currently have ${data.backlinksCount === 0 ? "no" : "only " + data.backlinksCount} backlink${data.backlinksCount !== 1 ? "s" : ""}. Backlinks are one of Google's top 3 ranking factors — without them, even perfect on-page SEO won't be enough. ` : ""}Reach out to industry blogs, directories, and publications. Offer guest posts, case studies, or resource mentions. Check the PR & Backlinks section above for specific opportunities.</div></div></div></div>
    <div style={{ padding: "12px 14px", borderRadius: 10, background: C.surface, border: `1px solid ${C.cardBorder}` }}><div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}><span style={{ color: C.accent, fontSize: 10, marginTop: 4 }}>●</span><div><div style={{ fontSize: 13, fontWeight: 600, color: C.dark, marginBottom: 2 }}>Create useful content</div><div style={{ fontSize: 11.5, color: C.muted }}>Content that solves real problems for your users is the foundation of lasting SEO success.</div></div></div></div>
    <div style={{ padding: "12px 14px", borderRadius: 10, background: C.surface, border: `1px solid ${C.cardBorder}` }}><div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}><span style={{ color: C.accent, fontSize: 10, marginTop: 4 }}>●</span><div><div style={{ fontSize: 13, fontWeight: 600, color: C.dark, marginBottom: 2 }}>Track your progress</div><div style={{ fontSize: 11.5, color: C.muted }}>Re-run your audit on IvaBot right after making changes to see them reflected. Use <a href="https://search.google.com/search-console" target="_blank" rel="noopener noreferrer" style={{ color: C.accent, textDecoration: "none" }}>Search Console</a> and <a href="https://pagespeed.web.dev/" target="_blank" rel="noopener noreferrer" style={{ color: C.accent, textDecoration: "none" }}>PageSpeed Insights</a> monthly to track long-term progress.</div></div></div></div>
  </div></div>
</div>); };

/* ═══ MAIN — NEW LAYOUT (Builder-style) ═══ */
function CoreTool({ onHome }) {
  const isMobile = useIsMobile();
  const [mTab, sMTab] = useState("chat");
  const [pLoad, sPLoad] = useState(null);
  const [view, setView] = useState("select"), [tool, setTool] = useState(null), [msgs, setMsgs] = useState([]), [loadStep, setLS] = useState(-1), [showR, setSR] = useState(false), [showBuy, setSB] = useState(false), [typing, setTyping] = useState(false), [credits, setCredits] = useState({ core: 0, builder: 0, coverage: 0 }), [memberId, setMemberId] = useState(null), [memberName, setMemberName] = useState(null), [loading, setLoading] = useState(true);
  const inputRef = useRef(null);
  useEffect(() => { (async () => { const info = await getMemberInfo(); setMemberId(info.id); setMemberName(info.name); const cr = await fetchCredits(info.id); setCredits(cr); setLoading(false);
    /* standalone Core tool: restore last report if present, else start Core directly */
    const savedCore = loadCoreReport(info.id);
    if (savedCore && _shellIsReload() && !new URLSearchParams(window.location.search).get("report")) {
      setTimeout(() => { setTool("core"); setView("chat"); sPLoad(null); setAuditData(savedCore); setSR(true); ivaAuditReadySignal(); setMsgs([{ from: "bot", content: "Here's your latest audit. Ask me anything about it, or start a New Audit.", id: Date.now() }]); }, 100);
    } else {
      const _ap = new URLSearchParams(window.location.search);
      if (_ap.get("report")) { /* v256: a saved report is being opened, the effect below renders it */ }
      else if (_ap.get("url") && _ap.get("autorun") === "1") { setTimeout(() => { setTool("core"); setView("chat"); }, 100); }
      else setTimeout(() => start("core"), 100);
    }
  })(); }, []);
  const _autoRan = useRef(false);
  useEffect(() => {
    if (!memberId || _autoRan.current) return;
    try {
      const p = new URLSearchParams(window.location.search);
      /* v256: open a saved report by id, no run and no credit. */
      const _rep = p.get("report");
      if (_rep) {
        _autoRan.current = true;
        setTool("core"); setView("chat"); sPLoad("Opening your saved report\u2026");
        (async () => {
          try {
            const _rr = await fetch(SUPABASE_URL + "/rest/v1/reports?select=payload,created_at&id=eq." + encodeURIComponent(_rep) + "&flow_type=eq.core", {
              headers: { "apikey": SUPABASE_KEY, "Authorization": "Bearer " + (await ivaAuthToken()) }
            });
            const _rows = await _rr.json();
            console.log("[IvaBot] open saved report", _rep, Array.isArray(_rows) ? _rows.length : _rows);
            const _row = Array.isArray(_rows) ? _rows[0] : null;
            sPLoad(null);
            if (_row && _row.payload) {
              _row.payload.__ivaReportId = _rep; setAuditData(_row.payload); setSR(true); ivaAuditReadySignal();
              const _rd = (function () { try { var d = new Date(_row.created_at); if (isNaN(d.getTime())) return ""; return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }); } catch (e) { return ""; } })(); console.log("[IvaBot] saved report of", _rd || "an unknown date"); setMsgs([{ from: "bot", content: (_rd ? ("Here's your saved " + "audit" + " from " + _rd + ". Ask me anything about it, or start a New Audit.") : "Here's your saved audit. Ask me anything about it, or start a New Audit."), id: Date.now() }]);
            } else {
              console.warn("[IvaBot] saved report not found for this account:", _rep);
              setMsgs([{ from: "bot", content: "That report is not available on this account. Run a new audit to create a fresh one.", id: Date.now() }]);
            }
          } catch (e) { sPLoad(null); console.warn("[IvaBot] open report error:", e); }
        })();
        return;
      }
      const au = p.get("url");
      if (au && p.get("autorun") === "1") {
        _autoRan.current = true;
        try { const u2 = new URL(window.location); u2.searchParams.delete("url"); u2.searchParams.delete("autorun"); window.history.replaceState({}, "", u2); } catch (e) {}
        setTool("core"); setView("chat");
        setTimeout(() => { try { runAudit(au); } catch (e) {} }, 500);
      }
    } catch (e) {}
  }, [memberId]);
  const chatRef = useRef(null);
  const prevMsgCount = useRef(0);
  const scrollChat = useCallback(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, []);
  useEffect(() => {
    if (msgs.length > prevMsgCount.current) {
      setTimeout(scrollChat, 50);
    }
    prevMsgCount.current = msgs.length;
  }, [msgs.length]);
  useEffect(() => { if (typing) setTimeout(scrollChat, 50); }, [typing]);

  /* Reveal on scroll for report — staggered to prevent white screen */
  useEffect(() => {
    if (!showR) return;
    const timer = setTimeout(() => {
      document.querySelectorAll(".reveal:not(.visible)").forEach((el, i) => {
        setTimeout(() => el.classList.add("visible"), i * 60);
      });
    }, 150);
    return () => clearTimeout(timer);
  }, [showR, auditData, mTab, isMobile]);

  /* Sticky fix — CSS override instead of JS DOM manipulation to prevent layout jumping */
  /* The actual override is in the <style> tag below: .iva-root gets overflow:visible!important when in chat view */

  const [auditData, setAuditData] = useState(null);
  const addMsg = (f, c, e) => setMsgs(p => [...p, { from: f, content: c, err: e, id: Date.now() + Math.random() }]);

  const start = (t) => {
    setTool(t);
    setView("chat");
    setSR(false);
    setLS(-1);
    setMsgs([]);
    setAuditData(null);
    sPLoad(null);
    sMTab("chat");
    /* Update URL to /app?tool=xxx */
    const url = new URL(window.location);
    url.searchParams.set("tool", t);
    window.history.replaceState({}, "", url);
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMsgs([{ from: "bot", content: memberName ? `Hey, ${memberName}!` : "Hey!", id: Date.now() }]);
      setTyping(true);
    }, 1500);
    setTimeout(() => {
      setTyping(false);
      setMsgs(p => [...p, { from: "bot", content: React.createElement("div", null, React.createElement("div", {style:{color:"#928E95",fontSize:12,marginBottom:8}}, "I'll check your page for technical SEO, content structure, speed, mobile readiness, and more. You'll get clear, actionable recommendations."), React.createElement("div", {style:{fontWeight:600}}, "Just paste your URL below and I'll get started.")), id: Date.now() + 1 }]);
    }, 4000);
  };
  const home = () => { try { const url = new URL(window.location); url.searchParams.delete("tool"); url.searchParams.delete("paid"); window.history.replaceState({}, "", url); } catch(e){} if (typeof onHome === "function") onHome(); };

  const runAudit = async (url) => {
    /* Charge up front: 1 credit, plus 1 for every 50 keywords added to this page. The count comes from dash_state, which the dashboard keeps, matched on the address without its protocol, www or trailing slash, since the two sides store it differently. The audit starts only on a confirmed charge: a wallet that answers ok:false, an HTTP error and a network failure all stop the run, because a run that goes ahead unpaid still costs money at DataForSEO. */
    let _paid = false, _why = "unavailable", _chargeId = null;
    try {
      const _isU = memberId && /^[0-9a-f]{8}-/.test(memberId);
      let _cost = 1;
      if (_isU) {
        try {
          const _adRes = await fetch(SUPABASE_URL + "/rest/v1/dash_state?user_id=eq." + memberId + "&key=eq.added&select=value", { headers: { "Authorization": "Bearer " + (await ivaAuthToken()), "apikey": SUPABASE_KEY } });
          const _adRows = await _adRes.json();
          const _map = (_adRows && _adRows[0] && _adRows[0].value) || {};
          const _norm = function (x) { return String(x || "").toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/+$/, ""); };
          const _want = _norm(url);
          let _n = 0, _hit = "";
          Object.keys(_map || {}).forEach(function (x) { if (_norm(x) === _want) { _hit = x; _n = Object.keys(_map[x] || {}).length; } });
          if (!_hit) console.log("[CORE] no keyword list stored for", _want, "- known pages:", Object.keys(_map || {}).length);
          _cost = 1 + Math.ceil(_n / 50);
          console.log("[CORE] keywords added to this page:", _n, "so this run costs", _cost);
        } catch (e) { console.warn("[CORE] added-keyword count unavailable, charging the base 1:", e); }
      }
      /* v273: a run started from the dashboard has already been charged there, before the dashboard half
         spent anything, and the address carries that charge as iva_charge. The tool keeps it as its own
         charge (so a failed run still returns exactly that credit) and does not charge a second time.
         The parameter is removed from the address so a reload cannot reuse it. The server checks every
         paid call against the credits actually taken, so a made-up id gets no paid work. */
      let _preCharge = null;
      try { const _qp = new URLSearchParams(window.location.search); const _ic = _qp.get("iva_charge"); if (_ic && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(_ic)) { _preCharge = _ic; _qp.delete("iva_charge"); const _qs = _qp.toString(); window.history.replaceState(null, "", window.location.pathname + (_qs ? "?" + _qs : "") + window.location.hash); } } catch(e) { console.warn("[IvaBot] could not read the dashboard charge:", e); }
      if (IVA_CORE_SBX) { _paid = true; console.warn("[IvaBot] sandbox run, no credit was charged"); } else if (_preCharge) { _paid = true; _chargeId = _preCharge; console.log("[IvaBot] the dashboard already took the credit for this run:", _preCharge); } else {
      const _chBody = _isU ? { p_user_id: memberId, p_action: "core_audit", p_cost: _cost, p_domain: url, p_page: url } : { p_member_id: memberId, p_action: "core_audit", p_cost: _cost, p_domain: url, p_page: url };
      const _chRes = await fetch(SUPABASE_URL + "/rest/v1/rpc/charge_credit", { method: "POST", headers: { "Content-Type": "application/json", "apikey": SUPABASE_KEY, "Authorization": "Bearer " + (await ivaAuthToken()) }, body: JSON.stringify(_chBody) });
      const _ch = await _chRes.json();
      console.log("[IvaBot] charge_credit core:", _ch);
      if (_ch && _ch.ok === true) { _paid = true; _chargeId = _ch.ledger_id || null; }
      else if (_ch && _ch.ok === false) { _why = "insufficient"; }
      }
    } catch(e) { console.warn("[IvaBot] charge_credit core error:", e); }
    if (!_paid) {
      console.warn("[IvaBot] the audit did not start because the credit was not taken:", _why);
      try { sPLoad(null); } catch(e) {}
      addMsg("bot", React.createElement("div", null,
        React.createElement("div", {style:{marginBottom:6}}, _why === "insufficient" ? "Not enough credits to run this audit." : "The credit could not be taken just now, so the audit did not start. Try again in a moment."),
        _why === "insufficient" ? React.createElement("div", {style:{color:"#928E95",fontSize:12}}, React.createElement("button", {onClick:() => setSB(true), style:{color:"#6E2BFF",fontWeight:600,textDecoration:"underline",background:"none",border:"none",cursor:"pointer",fontFamily:"inherit",fontSize:"inherit"}}, "Buy more credits"), " to continue.") : null
      ));
      return;
    }
    clearCoreReport(memberId); setSR(false); setAuditData(null); sPLoad("Analyzing your page...");
    setLS(0);
    const setStep = (s) => setLS(prev => Math.max(prev, s));

    try {
      if (USE_MOCK) {
        await new Promise(res => setTimeout(res, STEPS.length * 800));
        var reportData = A;
      } else {
        /* ── STEP 1: Fetch + parse page ── */
        setStep(0);
        const htmlRes = await fetch(CORS_PROXY, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ url }) });
        if (!htmlRes.ok) throw new Error("Could not fetch page");
        const rawHtml = await htmlRes.text();

        setStep(1);
        await new Promise(r => setTimeout(r, 300));
        setStep(2);
        const parsed = parseSEO(rawHtml, url);

        const domain = new URL(url).hostname.replace(/^www\./, "");
        const cleanKw = (v) => v && v.length > 2 && !/^\{.*\}$/.test(v) && !/^[^a-zA-Z]*$/.test(v) ? v : null;
        const fallbackKw = cleanKw(parsed.h1?.[0]) || cleanKw(parsed.title) || "";
        try{ var _pk2=String(url||"").toLowerCase().replace("https://","").replace("http://",""); if(_pk2.charAt(_pk2.length-1)==="/")_pk2=_pk2.slice(0,-1); window.__ivaPageKey=_pk2; }catch(_pk3){ window.__ivaPageKey=""; }
        /* v272: speed. Everything that needs only the address now starts here, while the page analysis runs:
           the three backlink calls and the robots.txt and sitemap checks. The market lookup runs beside
           core-gpt instead of before it, since only the DataForSEO calls need the market. Same calls, same
           data, just no longer one after another. */
        const DFS_PROXY = SUPABASE_URL + "/functions/v1/dataforseo-proxy";
        const _blP = (async () => {
          const _tk = await ivaAuthToken();
          const _h = { "Content-Type": "application/json", "Authorization": "Bearer " + _tk };
          return Promise.allSettled([
            fetch(DFS_PROXY, { method: "POST", headers: _h, body: JSON.stringify({ mode: "backlinks_summary", target: url }) }).then(r => r.ok ? r.json() : null),
            fetch(DFS_PROXY, { method: "POST", headers: _h, body: JSON.stringify({ mode: "backlinks_list", target: url, limit: 1000 }) }).then(r => r.ok ? r.json() : null),
            fetch(DFS_PROXY, { method: "POST", headers: _h, body: JSON.stringify({ mode: "referring_domains", target: url, limit: 1000 }) }).then(r => r.ok ? r.json() : null)
          ]);
        })();
        const _rbP = fetch(CORS_PROXY, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ url: parsed.robots_url }) }).then(async r => ({ ok: r.ok, text: r.ok ? await r.text() : "" })).catch(() => null);
        const _smP = fetch(CORS_PROXY, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ url: parsed.sitemap_url }) }).then(async r => ({ ok: r.ok, text: r.ok ? await r.text() : "" })).catch(() => null);
        const _locP = (async () => {
        let locale = await ivaManualLocale(domain);
        if (locale) { console.log("[IvaBot] locale set by the user in the dashboard:", locale.location_code, locale.language_code); }
        else {
          var _mkOpts = { text: (((parsed.title||"")+" "+(parsed.body_text||"")).slice(0,8000)) };
          try{
            var _mr = await fetch(AIR_GPT, { method: "POST", headers: { "Content-Type": "application/json", "Authorization": "Bearer " + (await ivaAuthToken()) }, body: JSON.stringify({ step: "market", page_context: "URL: " + url + " | Title: " + (parsed.title||"") + " | Text: " + String(parsed.body_text||"").slice(0,4000) }) });
            var _md = _mr.ok ? await _mr.json() : null;
            var _mc = String((_md&&_md.country)||"").toLowerCase().trim();
            if(_mc && _mc !== "ww"){ _mkOpts.gptCountry = _mc; _mkOpts.gptLang = String((_md&&_md.language)||"").toLowerCase(); _mkOpts.gptConfidence = String((_md&&_md.confidence)||"").toLowerCase(); }
            console.log("[IvaBot] market read from the page:", _mc || "no answer", (_md&&_md.confidence)||"", (_md&&_md.why)||"");
          }catch(_me){ console.warn("[IvaBot] the market could not be read from the page, using the other signals", _me); }
          locale = detectLocale(url, parsed.html_lang, parsed.hreflang, _mkOpts);
          try{ await ivaKeepPageMarket(url, locale); }catch(_km){ console.warn("[IvaBot] the market could not be kept for this page", _km); }
        }
        return locale;
        })();
        _locP.catch(function () {});

        /* ── STEP 2: GPT first (Make) — get page_context + keywords ── */
        setStep(3);
        let gpt = null;
        /* v271: one retry, then the run stops. Without the model answer the report has no topic, no keywords and a
           SERP check on the page title, so it is better to stop and return the credit than to show an empty report. */
        for (let _gptTry = 0; _gptTry < 2 && !(gpt && Array.isArray(gpt.keywords) && gpt.keywords.length > 0); _gptTry++) {
        if (_gptTry > 0) { console.log("[IvaBot] GPT retry"); gpt = null; }
        try {
          const makeRes = await fetch(CORE_GPT, {
            method: "POST",
            headers: { "Content-Type": "application/json", "Authorization": "Bearer " + (await ivaAuthToken()) },
            body: JSON.stringify({ step: "audit", effort: "low", member_id: memberId || "UNKNOWN", parsed_data: parsed.summary, domain, primary_keyword: fallbackKw })
          });
          if (!makeRes.ok) throw new Error("Make HTTP " + makeRes.status);
          const raw = await makeRes.text();
          console.log("[IvaBot] Make raw length:", raw.length, "first 300:", raw.substring(0, 300));
          let parsed_gpt = null;
          try { parsed_gpt = JSON.parse(raw); } catch(e) {
            console.log("[IvaBot] GPT JSON parse failed:", e.message);
            const m = raw.match(/\{[\s\S]*\}/);
            if (m) try { parsed_gpt = JSON.parse(m[0]); } catch(e2) {}
          }
          if (parsed_gpt?.gpt_raw) {
            const gr = parsed_gpt.gpt_raw;
            parsed_gpt = typeof gr === "string" ? JSON.parse(gr) : gr;
          }
          if (parsed_gpt?.gpt) {
            const gr = parsed_gpt.gpt;
            parsed_gpt = typeof gr === "string" ? JSON.parse(gr) : gr;
          }
          gpt = parsed_gpt;
          console.log("[IvaBot] GPT OK, keys:", gpt ? Object.keys(gpt) : "null");
        } catch(e) {
          console.log("[IvaBot] GPT failed:", e.message);
        }
        }
        if (!(gpt && Array.isArray(gpt.keywords) && gpt.keywords.length > 0)) throw new Error("the page analysis could not be completed");
        const locale = await _locP;

        /* ── Determine SERP keyword: use gpt.keywords[0] if available, else fallback ── */
        const gptKws = gpt?.keywords || [];
        const serpKeyword = (gptKws[0] && cleanKw(gptKws[0])) || fallbackKw;
        console.log("[IvaBot] SERP keyword:", serpKeyword, "(source:", gptKws[0] ? "gpt" : "fallback", ")");

        /* ── STEP 3: Three DFS calls in parallel after GPT ── */
        setStep(4);
        let dfsSeo = null;
        /* v272: the live positions of the keywords the page is built for (v258) start now, beside the
           calls below, instead of after them. They are the same keywords buildReportData puts in
           keywordMetrics (gpt.keywords), so the request is unchanged. */
        const _kwPosKws = gptKws.filter(Boolean);
        const _kwP = _kwPosKws.length ? (async () => fetch(DFS_PROXY, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Authorization": "Bearer " + (await ivaAuthToken()) },
          body: JSON.stringify({ mode: "keyword_positions", keywords: _kwPosKws, page_url: url, location_code: locale.location_code, language_code: locale.language_code })
        }).then(function (r) { return r.ok ? r.json() : null; }))() : Promise.resolve(null);
        _kwP.catch(function () {});

        const [rankedRes, serpRes, kvRes, blRes] = await Promise.allSettled([
          /* a) ranked_keywords + backlinks for the page */
          fetch(DFS_PROXY, {
            method: "POST",
            headers: { "Content-Type": "application/json", "Authorization": "Bearer " + (await ivaAuthToken()) },
            body: JSON.stringify({ mode: "ranked_only", domain, location_code: locale.location_code, language_code: locale.language_code })
          }).then(r => r.ok ? r.json() : null),
          /* b) SERP competitors by the right keyword (gpt.keywords[0]) */
          serpKeyword ? fetch(DFS_PROXY, {
            method: "POST",
            headers: { "Content-Type": "application/json", "Authorization": "Bearer " + (await ivaAuthToken()) },
            body: JSON.stringify({ mode: "serp_only", serp_keyword: serpKeyword, location_code: locale.location_code, language_code: locale.language_code })
          }).then(r => r.ok ? r.json() : null) : Promise.resolve(null),
          /* c) keyword_volume for the 3 GPT keywords */
          gptKws.length > 0 ? fetch(DFS_PROXY, {
            method: "POST",
            headers: { "Content-Type": "application/json", "Authorization": "Bearer " + (await ivaAuthToken()) },
            body: JSON.stringify({ mode: "keyword_volume", keywords: gptKws, location_code: locale.location_code, language_code: locale.language_code })
          }).then(r => r.ok ? r.json() : null) : Promise.resolve(null),
          /* d) dedicated backlinks summary (PAYG) — gated; skipped while backlinksLive=false */
          (window.IVA_FLAGS && window.IVA_FLAGS.backlinksLive) ? fetch(DFS_PROXY, {
            method: "POST",
            headers: { "Content-Type": "application/json", "Authorization": "Bearer " + (await ivaAuthToken()) },
            body: JSON.stringify({ mode: "backlinks_summary", target: url })
          }).then(r => r.ok ? r.json() : null) : Promise.resolve(null)
        ]);

        dfsSeo = { ranked_keywords: [], serp_competitors: [], total_ranked: 0 };

        if (rankedRes.status === "fulfilled" && rankedRes.value) {
          const rd = rankedRes.value;
          dfsSeo.ranked_keywords = rd.ranked_keywords || [];
          dfsSeo.total_ranked = rd.total_ranked || 0;
          dfsSeo.backlinksCount = rd.backlinksCount ?? null;
          dfsSeo.referringDomains = rd.referringDomains ?? null;
          console.log("[IvaBot] DFS ranked OK — ranked:", dfsSeo.ranked_keywords.length, "total:", dfsSeo.total_ranked);
        } else {
          console.log("[IvaBot] DFS ranked failed:", rankedRes.reason?.message || "no data");
        }

        /* page-level positions: ranked_only now returns domain-level keywords (each with its own url).
           Attribute to THIS page by normalized url (strip protocol/www/trailing slash) so inner pages
           like /work/aptos get their real keywords instead of an exact-URL miss. Homepage keeps all. */
        try {
          var _normU = function (u) { try { var x = new URL(u); return (x.hostname.replace(/^www\./, "") + x.pathname.replace(/\/+$/, "")).toLowerCase(); } catch (e) { return String(u || "").toLowerCase(); } };
          var _isInner = (function () { try { var p = new URL(url).pathname; return !!p && p !== "/" && p !== ""; } catch (e) { return false; } })();
          if (_isInner && Array.isArray(dfsSeo.ranked_keywords)) {
            var _pageKey = _normU(url);
            var _pageKws = dfsSeo.ranked_keywords.filter(function (k) { return k && k.url && _normU(k.url) === _pageKey; });
            console.log("[IvaBot] page-level attribution:", _pageKws.length, "of", dfsSeo.ranked_keywords.length, "domain keywords match", _pageKey);
            dfsSeo.ranked_keywords = _pageKws;
            dfsSeo.total_ranked = _pageKws.length;
          }
        } catch (_attrErr) { console.warn("[IvaBot] page-level attribution error:", _attrErr); }

        /* F1: when backlinks go live, dedicated summary overrides the ranked_only hack */
        if (window.IVA_FLAGS && window.IVA_FLAGS.backlinksLive && blRes && blRes.status === "fulfilled" && blRes.value) {
          const b = blRes.value;
          if (b.backlinks_count != null) dfsSeo.backlinksCount = b.backlinks_count;
          if (b.referring_domains_count != null) dfsSeo.referringDomains = b.referring_domains_count;
          dfsSeo.domainRank = b.domain_rank ?? null;
        }

        if (serpRes.status === "fulfilled" && serpRes.value) {
          dfsSeo.serp_competitors = serpRes.value.serp_competitors || [];
          console.log("[IvaBot] DFS SERP OK — competitors:", dfsSeo.serp_competitors.length, "by keyword:", serpKeyword);
        } else {
          console.log("[IvaBot] DFS SERP failed:", serpRes.reason?.message || "no data");
        }

        if (kvRes.status === "fulfilled" && kvRes.value && Array.isArray(kvRes.value.keyword_metrics)) {
          dfsSeo.gpt_keyword_metrics = kvRes.value.keyword_metrics;
          console.log("[IvaBot] DFS keyword_volume OK:", dfsSeo.gpt_keyword_metrics.length);
        } else {
          console.log("[IvaBot] DFS keyword_volume failed:", kvRes.reason?.message || "no data");
        }

        /* Page-level backlinks (post 2026-07-01 PAYG) — fetched for the tracking snapshot; target = the audited page URL, not the whole domain. */
        try {
          const [blSumRes, blListRes, blDomRes] = await _blP;
          if (blSumRes.status === "fulfilled" && blSumRes.value) {
            if (blSumRes.value.backlinks_count != null) dfsSeo.backlinksCount = blSumRes.value.backlinks_count;
            if (blSumRes.value.referring_domains_count != null) dfsSeo.referringDomains = blSumRes.value.referring_domains_count;
            dfsSeo.domainRank = blSumRes.value.domain_rank ?? dfsSeo.domainRank ?? null;
          }
          if (blListRes.status === "fulfilled" && blListRes.value && Array.isArray(blListRes.value.backlinks)) {
            dfsSeo.backlinksList = blListRes.value.backlinks;
          }
          /* v253: referring domains are now always fetched in parallel with the itemized list, so the dashboard can show a domains tab next to the links tab. Marked kind:"domain" so the two lists stay separable inside one snapshot field. */
          if (blDomRes.status === "fulfilled" && blDomRes.value && Array.isArray(blDomRes.value.referring_domains)) {
            dfsSeo.referringDomainsList = blDomRes.value.referring_domains.map(function (rd) { return { domain: rd.domain, url: null, rank: rd.rank, dofollow: null, anchor: null, refBacklinks: rd.backlinks, kind: "domain" }; });
          }
          /* v261: for an inner page the backlinks summary from DataForSEO answers for the whole domain, while the itemized list and the referring domains answer for the page itself. The proof was a run where the summary said 12,094 links and 58 domains while the list and the domains for the same target came back empty. The page therefore counts its own links from its own lists, and the summary is used only for the domain rank, which is a domain measure anyway. The home page keeps the summary, where the domain total is what people expect. */
          try {
            var _isInner = false;
            try { var _pu = new URL(url); _isInner = !!(_pu.pathname && _pu.pathname !== "/" && _pu.pathname !== ""); } catch (_ip) {}
            try { window.__ivaInnerRun = _isInner; } catch (_if) {}
            if (_isInner) {
              var _blOwn = (dfsSeo.backlinksList || []).filter(function (b) { return b && b.kind !== "domain"; }).length;
              var _rdOwn = (dfsSeo.referringDomainsList || []).length;
              dfsSeo.backlinksCount = _blOwn;
              dfsSeo.referringDomains = _rdOwn;
              console.log("[IvaBot] inner page: backlinks counted from this page's own lists —", _blOwn, "links,", _rdOwn, "referring domains");
            }
          } catch (_pb) { console.warn("[IvaBot] could not count the page's own backlinks:", _pb); }
          /* Fallback 2026-07-08: big targets return an empty itemized list from DFS. If the count is >0 but no items came back, show the linking sites instead. Since v253 this reuses the domains already fetched above, so it costs no extra call. */
          if ((!dfsSeo.backlinksList || !dfsSeo.backlinksList.length) && (dfsSeo.backlinksCount || 0) > 0) {
            if (dfsSeo.referringDomainsList && dfsSeo.referringDomainsList.length) {
              dfsSeo.backlinksList = dfsSeo.referringDomainsList.slice();
              console.log("[IvaBot] backlinks list empty — showing referring domains:", dfsSeo.backlinksList.length, "domains");
            }
          }
          console.log("[IvaBot] page backlinks — count:", dfsSeo.backlinksCount, "list:", (dfsSeo.backlinksList || []).length, "domains:", (dfsSeo.referringDomainsList || []).length);
        } catch (e) { console.warn("[IvaBot] page backlinks error:", e); }

        setStep(5);
        var reportData = buildReportData(parsed, gpt, dfsSeo);
        /* v258: the keywords the page is built for now get a real position from the live SERP
           instead of a lookup in the Labs list. A keyword absent from the Labs set used to show
           a dash even when the page ranked for it. The keyword_positions mode already existed
           and was only wired to the keywords a user adds by hand. */
        try {
          var _bfKws = (reportData.keywordMetrics || []).map(function (m) { return m.keyword; }).filter(Boolean);
          if (_bfKws.length) {
            var _bfRes = await _kwP;
            var _bfPos = (_bfRes && _bfRes.positions) || {};
            reportData._posDepth = (_bfRes && _bfRes.depth) || 100;
            reportData.keywordMetrics.forEach(function (m) {
              var lp = _bfPos[String(m.keyword || "").toLowerCase()];
              m.position = (lp != null ? lp : null);
            });
            console.log("[IvaBot] built-for positions from live SERP:", JSON.stringify(_bfPos));
          }
        } catch (_bfErr) { console.warn("[IvaBot] live built-for positions failed:", _bfErr); }
        /* v98: прокидываем полный список ранжируемых + чистый домен для снимка трекинга */
        reportData._allRanked = Array.isArray(dfsSeo?.ranked_keywords) ? dfsSeo.ranked_keywords : [];
        reportData._domain = domain;
        reportData._locale = locale;
        reportData._backlinksList = Array.isArray(dfsSeo?.backlinksList) ? dfsSeo.backlinksList : [];
        reportData._referringDomains = Array.isArray(dfsSeo?.referringDomainsList) ? dfsSeo.referringDomainsList : [];

        /* ── robots.txt + sitemap checks ── */
        try { const rb = await _rbP; if (rb && rb.ok) { const rbt = rb.text; reportData.robotsStatus = (rbt.toLowerCase().includes("user-agent") || rbt.toLowerCase().includes("disallow") || rbt.toLowerCase().includes("sitemap")) ? "good" : "bad"; } else { reportData.robotsStatus = "bad"; } } catch(e){ reportData.robotsStatus = "bad"; }
        try { const sm = await _smP; if (sm && sm.ok) { const smt = sm.text; reportData.sitemapStatus = (smt.includes("<urlset") || smt.includes("<sitemapindex") || smt.includes("<url>")) ? "good" : "bad"; } else { reportData.sitemapStatus = "bad"; } } catch(e){ reportData.sitemapStatus = "bad"; }
      }

      setLS(-1);
      sPLoad(null);
      setSR(true);
      setAuditData(reportData);
      /* v256: tell the shell that the finished audit is on screen, so the Dashboard link in the
         nav starts breathing. The signal is sent here rather than after the database writes,
         because the reader sees the report at this moment and a failed write must not silence it. */
      ivaAuditReadySignal();
      try { saveCoreReport(memberId, reportData); } catch(e){}
      if (IVA_CORE_SBX) console.warn("[IvaBot] sandbox run, no run row, snapshot or report is written");
      if (!USE_MOCK && !IVA_CORE_SBX) {
        /* no credit decrement: /app is internal, charging happens in the dashboard */
        const isUUID = memberId && /^[0-9a-f]{8}-/.test(memberId);
        const rpcBody = isUUID ? { p_user_id: memberId } : { p_member_id: memberId };
        let createdRunId = null;
        try {
          /* payment removed: /app is internal-only. Core now charges via the dashboard unified wallet (charge_credit). No credit is taken here. */
        } catch(e) { console.warn("[IvaBot] increment_core_used error:", e); }
        try {
          const runBody = isUUID ? { p_user_id: memberId, p_source_url: reportData.url || "" } : { p_member_id: memberId, p_source_url: reportData.url || "" };
          const runRes = await fetch(SUPABASE_URL + "/rest/v1/rpc/insert_core_run", {
            method: "POST",
            headers: { "Content-Type": "application/json", "apikey": SUPABASE_KEY, "Authorization": "Bearer " + (await ivaAuthToken()) },
            body: JSON.stringify(runBody)
          });
          const runData = await runRes.json();
          createdRunId = runData?.run_id || null;
          console.log("[IvaBot] insert_core_run:", runData);
        } catch(e) { console.warn("[IvaBot] insert_core_run error:", e); }
        /* ── v1 снимок трекинга (non-blocking; не ломает кредиты/прогон/отчёт) ── */
        try {
          const allRk = Array.isArray(reportData._allRanked) ? reportData._allRanked : [];
          const positions = allRk.map(rk => rk.position).filter(p => typeof p === "number" && p > 0);
          const top3 = positions.filter(p => p <= 3).length;
          const top10 = positions.filter(p => p <= 10).length;
          const avgPos = positions.length ? Math.round((positions.reduce((a, b) => a + b, 0) / positions.length) * 10) / 10 : null;
          const etvSum = allRk.reduce((a, rk) => a + (typeof rk.etv === "number" ? rk.etv : 0), 0);
          /* v253: one snapshot field carries both lists. Domain rows are stripped from the link list first, so the fallback case (where backlinksList already holds domains) cannot duplicate them. */
          const _snapLinks = (Array.isArray(reportData._backlinksList) ? reportData._backlinksList : []).filter(function (b) { return !(b && b.kind === "domain"); });
          const _snapDomains = Array.isArray(reportData._referringDomains) ? reportData._referringDomains : [];
          const _snapBacklinks = _snapLinks.concat(_snapDomains);
          const snapBody = {
            p_domain: reportData._domain || "",
            p_email: null,
            p_flow_type: "core",
            p_run_id: createdRunId,
            p_ranked_keywords_count: reportData.totalRanked ?? null,
            p_top3_count: top3,
            p_top10_count: top10,
            p_avg_position: avgPos,
            p_est_organic_traffic: etvSum > 0 ? Math.round(etvSum) : null,
            p_backlinks_count: ((reportData.backlinksCount === 0 || reportData.backlinksCount) ? reportData.backlinksCount : (function(){ try{ var _p9=new URL(url).pathname.replace(/\/$/,""); return (_p9===""||_p9==="/")?null:0; }catch(_e9){ return null; } })()),
            p_referring_domains_count: ((reportData.referringDomains === 0 || reportData.referringDomains) ? reportData.referringDomains : (function(){ try{ var _p9=new URL(url).pathname.replace(/\/$/,""); return (_p9===""||_p9==="/")?null:0; }catch(_e9){ return null; } })()),
            p_audit_score: reportData.score ?? null,
            p_location_code: reportData._locale?.location_code ?? null,
            p_language_code: reportData._locale?.language_code ?? null,
            p_ranked_keywords: allRk,
            p_backlinks: _snapBacklinks.length ? _snapBacklinks : null,
            p_keywords_checked: (Array.isArray(reportData.keywordMetrics) && reportData.keywordMetrics.length) ? reportData.keywordMetrics : null,
            p_coverage: (function(){ try {
              var R = reportData, ux = R.ux || {}, B = [];
              function _w(ev, fb){ try { var t = (ev && (ev.suggestions && ev.suggestions[0])) || (ev && ev.why) || fb || ""; return String(t).replace(/\s+/g, " ").trim(); } catch(e) { return fb || ""; } }
              var tt = (typeof titleCardTitle === "function") ? titleCardTitle(R.titleStatus) : "Meta Title";
              var dt = (typeof descCardTitle === "function") ? descCardTitle(R.descStatus) : "Meta Description";
              if (R.titleStatus !== "good") B.push({ title: (R.titleEval && R.titleEval.title) || tt, why: _w(R.titleEval, "Write a title of 30 to 60 characters with the main keyword near the front."), priority: "critical" });
              if (R.descStatus !== "good") B.push({ title: (R.descEval && R.descEval.title) || dt, why: _w(R.descEval, "Write a description of 120 to 160 characters that gives a reason to click."), priority: "critical" });
              if (R.headingsStatus !== "good") B.push({ title: "Heading Structure", why: _w(R.headingsEval, "Use one H1 that states what the page is about, then H2s for the sections under it."), priority: "critical" });
              if (!(ux.mobile)) B.push({ title: "Not Mobile-Friendly", why: "Add a viewport meta tag so the page renders properly on phones.", priority: "critical" });
              if (R.linksStatus !== "good") B.push({ title: "Links", why: _w(R.linksEval, "Link to your other relevant pages, so visitors and search engines can find them."), priority: "important" });
              if (!(ux.cta && ux.cta.found)) B.push({ title: "No CTA Found", why: "Add a clear button or link telling visitors what to do next.", priority: "important" });
              if (R.speedStatus !== "good") B.push({ title: (R.speedEval && R.speedEval.title) || "Page Speed", why: _w(R.speedEval, "Compress images and cut unused scripts to bring load time down."), priority: "important" });
              if (ux.altMissing) B.push({ title: (R.imagesEval && R.imagesEval.title) || "Images Missing Alt", why: _w(R.imagesEval, "Describe each image in its alt text, so search engines and screen readers understand it."), priority: "nice" });
              if (ux.noVideo) B.push({ title: (R.videoEval && R.videoEval.title) || "No Video", why: _w(R.videoEval, "Add a short video where it helps: pages with video hold attention longer."), priority: "nice" });
              if (R.robotsStatus !== "good") B.push({ title: "robots.txt Not Found", why: "Add a robots.txt at the site root telling search engines what to crawl.", priority: "nice" });
              if (R.sitemapStatus !== "good") B.push({ title: "Sitemap Not Found", why: "Publish an XML sitemap so Google finds every page faster.", priority: "nice" });
              console.log("[IvaBot] core coverage bad:", B.length, B);
              return { bad: B };
            } catch(e) { console.warn("[IvaBot] core coverage error:", e); return null; } })()
          };
          if (isUUID) snapBody.p_user_id = memberId; else snapBody.p_member_id = memberId;
          const snapRes = await fetch(SUPABASE_URL + "/rest/v1/rpc/insert_snapshot", {
            method: "POST",
            headers: { "Content-Type": "application/json", "apikey": SUPABASE_KEY, "Authorization": "Bearer " + (await ivaAuthToken()) },
            body: JSON.stringify(snapBody)
          });
          const snapData = await snapRes.json();
          console.log("[IvaBot] insert_snapshot:", snapData);
        } catch(e) { console.warn("[IvaBot] insert_snapshot error:", e); }
        /* v256: persist the finished report so it opens from any browser and stays in History. */
        try {
          const repBody = { p_flow_type: "core", p_domain: reportData._domain || "", p_page_url: reportData.url || "", p_run_id: createdRunId, p_payload: reportData };
          if (isUUID) repBody.p_user_id = memberId; else repBody.p_member_id = memberId;
          const repRes = await fetch(SUPABASE_URL + "/rest/v1/rpc/insert_report", {
            method: "POST",
            headers: { "Content-Type": "application/json", "apikey": SUPABASE_KEY, "Authorization": "Bearer " + (await ivaAuthToken()) },
            body: JSON.stringify(repBody)
          });
          const repData = await repRes.json();
          console.log("[IvaBot] insert_report:", repData);
          try { window.__ivaLastReportId = repData; } catch(e){}
        } catch(e) { console.warn("[IvaBot] insert_report error:", e); }
      }
      if (isMobile) sMTab("report");

      const d = reportData;
      const { good, bad } = buildResults(d);
      const potential = Math.min(100, d.score + bad.length * 3);
      const summary = d.score >= 80
        ? `Your site is in good shape — ${good.length} things are working well${bad.length > 0 ? ` and ${bad.length} small improvements can push you even higher` : ""}.`
        : d.score >= 50
          ? `You have strong foundations, but ${bad.length} areas need attention to reach your full potential.`
          : `There's a lot of room for growth — ${bad.length} key areas need work, but every fix will make a real difference.`;
      setTyping(true);
      setTimeout(() => {
        setTyping(false);
        addMsg("bot", <div>
          <div style={{ fontWeight: 600, marginBottom: 8 }}>Done! Your page scored <strong>{d.score}/100</strong>.</div>
          <div style={{ color: C.muted, fontSize: 12, marginBottom: 8 }}>{summary}</div>
          {bad.length > 0 && <div style={{ color: C.muted, fontSize: 12, marginBottom: 8 }}>If you fix the issues I found, your score could reach around <strong style={{ color: C.dark }}>{potential}/100</strong>.</div>}
          <div style={{ color: C.muted, fontSize: 12 }}>{isMobile ? "Switch to the Report tab to see details." : "Check the report on the right for details."} Come back and re-audit once you've made changes — I'll track your progress.</div>
        </div>);
        setTimeout(() => { setTyping(true); }, 5000);
        setTimeout(() => {
          setTyping(false);
          addMsg("bot", <div style={{ color: C.muted, fontSize: 12 }}>If you have any questions, I'm ready to explain all the SEO details and help fix some of the issues on your page. Just ask!</div>);
        }, 7000);
      }, 4500);

    } catch (err) {
      setLS(-1);
      sPLoad(null);
      /* v266: the credit is taken before the work, so a run that ends here leaves the person paying for nothing.
         The charge is returned by its ledger id, which the refund function accepts once and only from its owner. */
      if (_chargeId) { try { await ivaCoreRefund(_chargeId, "Core Audit stopped: " + (err && err.message ? err.message : "unknown error")); } catch (_re) { console.warn("[IvaBot] refund attempt failed", _re); } }
      addMsg("bot", `Something went wrong: ${err.message}.${_chargeId ? " The credit was returned." : ""} Please try again.`, true);
    }
  };

  const [chatCount, setChatCount] = useState(0);
  const MAX_CHAT = 100;

  const sendChat = async (text) => {
    if (chatCount >= MAX_CHAT) {
      addMsg("bot", <div>You've reached the message limit for this session. Run another audit or try our other tools to keep improving your SEO!</div>);
      return;
    }
    setChatCount(c => c + 1);
    setTyping(true);

    if (USE_MOCK) {
      const mockAnswers = [
        "To add an image to your search snippet, you need structured data (schema markup). Add a `WebPage` or `Article` schema with an `image` property to your page.",
        "Your title is only 5 characters — Google needs more context to understand your page. Aim for 30-60 characters with your main keyword.",
        "Internal links help Google discover your other pages and pass authority between them. Add 3-5 links to your most important pages within the body content.",
        "Meta description doesn't directly affect rankings, but it affects click-through rate. A good one is 120-160 characters, includes your main keyword.",
        "H2 headings break your content into sections. Google uses them to understand your page structure. Add 3-5 H2s that describe each main section.",
        "Page speed depends on image size, JS/CSS files, and server response time. Run your URL through PageSpeed Insights.",
        "Alt text describes images for Google and screen readers. Go through each image in your CMS and add a short description.",
        "Backlinks take time. Start with directories in your industry, write guest posts on relevant blogs."
      ];
      setTimeout(() => {
        setTyping(false);
        addMsg("bot", mockAnswers[chatCount % mockAnswers.length]);
      }, 2000);
    } else {
      try {
        const d = auditData || A;
        const history = msgs.filter(m => typeof m.content === "string").slice(-10).map(m => `${m.from === "bot" ? "IvaBot" : "User"}: ${m.content}`).join("\n");
        const res = await fetch(CORE_GPT, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Authorization": "Bearer " + (await ivaAuthToken()) },
          body: JSON.stringify({
            step: "chat",
            audit_context: `Page: ${d.url}\nScore: ${d.score}/100\nTitle: "${d.title}"\nDescription: "${d.desc}"\nKeywords: ${d.keywords?.join(", ") || "N/A"}\nH1: ${d.headings?.filter(h=>h.level==="H1").map(h=>h.text).join(", ") || "none"}\nH2: ${d.headings?.filter(h=>h.level==="H2").map(h=>h.text).join(", ") || "none"}\nInternal links: ${d.links?.internal || 0}\nExternal links: ${d.links?.external || 0}\nSocial: ${d.links?.social?.map(s => typeof s === "string" ? s : s.name).join(", ") || "none"}\nHas CTA: ${d.ux?.cta?.found || false}\nMobile: ${d.ux?.mobile || false}\nrobots.txt: ${d.robotsStatus || "unknown"}\nsitemap: ${d.sitemapStatus || "unknown"}`,
            chat_history: history,
            question: text
          })
        });
        const raw = await res.text();
        setTyping(false);
        let answer = raw;
        try {
          const j = JSON.parse(raw);
          answer = j.answer || j.result || raw;
        } catch(e){
          answer = raw;
        }
        if (answer.startsWith('"') && answer.endsWith('"')) answer = answer.slice(1, -1);
        answer = answer.replace(/\\n/g, '\n').replace(/\\"/g, '"').replace(/\*\*/g, '').replace(/###\s?/g, '').replace(/^- /gm, '• ');
        addMsg("bot", answer);
      } catch(e) {
        setTyping(false);
        addMsg("bot", "Sorry, I couldn't process that. Try asking again.", true);
      }
    }
  };

  const [pendingUrl, setPendingUrl] = useState(null);

  const send = () => {
    const el = inputRef.current;
    if (!el || !el.value.trim()) return;
    const text = el.value.trim();
    el.value = "";

    if (pendingUrl) setPendingUrl(null);

    if (showR) {
      const v = valUrl(text);
      if (v.ok) {
        addMsg("user", text);
        if (credits.core <= 0) {
          addMsg("bot", <div>You're out of Core Audit credits. <button onClick={() => setSB(true)} style={{ color: C.accent, background: "none", border: "none", cursor: "pointer", fontFamily: "inherit", fontSize: "inherit", fontWeight: 600, textDecoration: "underline" }}>Buy more credits</button> to continue.</div>);
          return;
        }
        addMsg("bot", <div>
          <div style={{ marginBottom: 10 }}>You have <strong>{credits.core}</strong> Core Audit credit{credits.core !== 1 ? "s" : ""} left. Run audit on <strong>{v.url}</strong>?</div>
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={() => { setPendingUrl(null); runAudit(v.url); }} style={{ padding: "8px 20px", borderRadius: 8, background: C.accent, color: "#fff", border: "none", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans',sans-serif" }}>Yes, run audit</button>
            <button onClick={() => { setPendingUrl(null); addMsg("bot", "No problem! You can paste another URL whenever you're ready."); }} style={{ padding: "8px 20px", borderRadius: 8, background: C.surface, color: C.dark, border: `1px solid ${C.borderMid}`, fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans',sans-serif" }}>No, cancel</button>
          </div>
        </div>);
        setPendingUrl(v.url);
        return;
      }
      addMsg("user", text);
      sendChat(text);
    } else {
      addMsg("user", text);
      const v = valUrl(text);
      if (!v.ok) { addMsg("bot", v.e, true); return; }
      if (credits.core <= 0) {
        addMsg("bot", <div>You're out of Core Audit credits. <button onClick={() => setSB(true)} style={{ color: C.accent, background: "none", border: "none", cursor: "pointer", fontFamily: "inherit", fontSize: "inherit", fontWeight: 600, textDecoration: "underline" }}>Buy more credits</button> to continue.</div>);
        return;
      }
      runAudit(v.url);
    }
  };

  /* ═══ Chat Messages — stable, no animation re-trigger ═══ */
  const lastBotIdx = msgs.reduce((acc, m, i) => m.from === "bot" ? i : acc, -1);
  const chatMessages = <React.Fragment>
      <style>{`.cb-past-msg{pointer-events:none!important;opacity:0.8}.cb-past-msg *{pointer-events:none!important;cursor:default!important}`}</style>
      {msgs.map((m, i) => m.from === "bot"
        ? <div key={m.id} className={i < lastBotIdx ? "cb-past-msg" : undefined}>
            {m.err
              ? <BB><span style={{color:"rgba(239,68,68,0.8)"}}>{m.content}</span></BB>
              : <BB>{typeof m.content === "string" ? m.content.split("\n").map((line, j) => <span key={j}>{j > 0 && <br/>}{line}</span>) : m.content}</BB>
            }
          </div>
        : <UB key={m.id} n={memberName}>{m.content}</UB>
      )}
      {loadStep >= 0 && <div style={{ maxWidth: "95%", alignSelf: "flex-start" }}><LBar step={loadStep} total={STEPS.length} text={STEPS[loadStep]} /></div>}
      {typing && <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}><div style={{ marginBottom: 3, marginLeft: 2 }}><BL s={16} /></div><div style={{ padding: "10px 14px", borderRadius: "4px 12px 12px 12px", background: C.surface, border: `1px solid ${C.border}` }}><div className="typing-dots"><span /><span /><span /></div></div></div>}
    </React.Fragment>;

  /* Right panel content — always shows something, never blank */
  const panelContent = <React.Fragment>
    {pLoad ? <LoadingPanel text={pLoad} /> : showR && auditData ? <div style={{ animation: "fadeIn 0.5s ease", minHeight: "calc(100vh - 130px)" }}><ReportV6 data={auditData} onNewAudit={() => { setSR(false); setMsgs([]); setLS(-1); setAuditData(null); sPLoad(null); }} onHome={home} /></div> : <AuditPlaceholder />}
    <style>{`@keyframes fadeIn{from{opacity:0}to{opacity:1}}@keyframes fadeUp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}`}</style>
  </React.Fragment>;

  const _coreAllowed = true; /* GO-LIVE: whitelist lifted */
  if (!loading && !_coreAllowed) {
    return (
      <div style={{ fontFamily: "'DM Sans',sans-serif", flex: 1, display: "flex", flexDirection: "column" }}>
        <div style={{ padding: isMobile ? "0 12px 6px" : "0 24px 10px", display: "flex", alignItems: "center", gap: 6, maxWidth: 1224, margin: "0 auto", width: "100%" }}>
          <button onClick={() => { if (typeof onHome === "function") onHome(); }} style={{ background: "none", border: "none", cursor: "pointer", padding: 2, color: C.muted, display: "flex" }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="15 18 9 12 15 6" /></svg></button>
          <span style={{ fontSize: 13, fontWeight: 500, color: C.muted }}>Core Audit</span>
        </div>
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: 40 }}>
          <div style={{ maxWidth: 420, textAlign: "center", background: C.surface, border: `1px solid ${C.border}`, borderRadius: 14, padding: "32px 28px" }}>
            <div style={{ fontSize: 18, fontWeight: 700, color: C.dark, marginBottom: 8 }}>Core is in private preview</div>
            <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.6 }}>The rebuilt Core audit is being tested. It will open to everyone soon.</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <React.Fragment>
      {showBuy && <BuyM onClose={() => setSB(false)} memberId={memberId} />}
      <div style={{ fontFamily: "'DM Sans',sans-serif", flex: 1, display: "flex", flexDirection: "column" }}>
          {/* BREADCRUMB */}
          <div style={{ padding: isMobile ? "0 12px 6px" : "0 24px 10px", display: "flex", alignItems: "center", gap: 6, maxWidth: 1224, margin: "0 auto", width: "100%" }}>
            <button onClick={home} style={{ background: "none", border: "none", cursor: "pointer", padding: 2, color: C.muted, display: "flex" }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="15 18 9 12 15 6" /></svg></button>
            <span style={{ fontSize: 13, fontWeight: 500, color: C.muted }}>Core Audit</span>
            {showR && <span style={{ fontSize: 10, fontWeight: 600, color: "#9B7AE6", background: "rgba(155,122,230,0.08)", padding: "3px 8px", borderRadius: 10, marginLeft: 4 }}>Done</span>}
          </div>

          {/* ═══ DESKTOP ═══ */}
          {!isMobile && <div style={{ display: "flex", padding: "0 24px 24px", maxWidth: 1224, margin: "0 auto", width: "100%", alignItems: "flex-start", gap: 12 }}>
            {/* Chat — sticky */}
            <div id="ca-chat" style={{ width: "35%", maxWidth: 420, position: "sticky", top: 12, display: "flex", flexDirection: "column", flexShrink: 0, minWidth: 280, borderRadius: 12, border: `1px solid ${C.border}`, overflow: "hidden", background: C.card, height: "calc(100vh - 130px)" }}>
              <div ref={chatRef} className="iva-scroll-inner" style={{ flex: 1, padding: "16px 12px", display: "flex", flexDirection: "column", gap: 10, overflowY: "auto" }}>{chatMessages}</div>
              <div style={{ padding: "8px 12px 12px", flexShrink: 0, borderTop: `1px solid ${C.border}` }}>
                <div style={{ display: "flex", gap: 8 }}>
                  <input ref={inputRef} defaultValue="" onKeyDown={e => e.key === "Enter" && send()} placeholder={showR ? "Ask me anything about your SEO..." : "Paste your URL here..."} style={{ flex: 1, height: 44, borderRadius: 10, border: `1px solid ${C.border}`, padding: "0 14px", fontSize: 13, fontFamily: "'DM Sans',sans-serif", color: C.dark, outline: "none", background: C.surface }} onFocus={e => { e.target.style.borderColor = C.hoverBorder; e.target.style.boxShadow = C.hoverShadow; }} onBlur={e => { e.target.style.borderColor = C.border; e.target.style.boxShadow = "none"; }} />
                  <button onClick={send} style={{ width: 44, height: 44, borderRadius: 10, border: `1px solid ${C.borderMid}`, background: C.surface, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }} onMouseEnter={e => e.currentTarget.style.background = C.accentLight} onMouseLeave={e => e.currentTarget.style.background = C.surface}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={C.dark} strokeWidth="2.5" strokeLinecap="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg></button>
                </div>
              </div>
            </div>
            {/* Right panel — scrolls with page */}
            <div style={{ flex: 1, borderRadius: 12, border: `1px solid ${C.border}`, position: "relative", background: C.surface, minHeight: "calc(100vh - 130px)" }}>
              {panelContent}
              {showR && <div style={{ position: "sticky", bottom: 0, left: 0, right: 0, height: 48, background: "linear-gradient(transparent, #ffffff)", borderRadius: "0 0 12px 12px", pointerEvents: "none" }} />}
            </div>
          </div>}

          {/* ═══ MOBILE ═══ */}
          {isMobile && <div style={{ display: "flex", flexDirection: "column", padding: "0 12px 16px", gap: 12 }}>
            <MobileTab active={mTab} onSwitch={sMTab} hasReport={showR} />
            {/* Chat */}
            <div style={{ display: mTab === "chat" ? "flex" : "none", flexDirection: "column", borderRadius: 12, border: `1px solid ${C.border}`, overflow: "hidden", background: C.card, maxHeight: "70vh" }}>
              <div ref={mTab === "chat" ? chatRef : null} className="iva-scroll-inner" style={{ flex: 1, padding: "12px 10px", display: "flex", flexDirection: "column", gap: 10, overflowY: "auto" }}>{chatMessages}</div>
              <div style={{ padding: "8px 10px 10px", flexShrink: 0, borderTop: `1px solid ${C.border}` }}>
                <div style={{ display: "flex", gap: 6 }}>
                  <input ref={isMobile ? inputRef : null} defaultValue="" onKeyDown={e => e.key === "Enter" && send()} placeholder={showR ? "Ask me anything..." : "Paste your URL here..."} style={{ flex: 1, height: 42, borderRadius: 10, border: `1px solid ${C.border}`, padding: "0 12px", fontSize: 13, fontFamily: "'DM Sans',sans-serif", color: C.dark, outline: "none", background: C.surface }} onFocus={e => { e.target.style.borderColor = C.hoverBorder; e.target.style.boxShadow = C.hoverShadow; }} onBlur={e => { e.target.style.borderColor = C.border; e.target.style.boxShadow = "none"; }} />
                  <button onClick={send} style={{ width: 42, height: 42, borderRadius: 10, border: `1px solid ${C.borderMid}`, background: C.surface, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={C.dark} strokeWidth="2.5" strokeLinecap="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg></button>
                </div>
              </div>
            </div>
            {/* Panel */}
            <div style={{ display: mTab === "report" ? "block" : "none", background: C.surface, borderRadius: 12, border: `1px solid ${C.border}` }}>{panelContent}</div>
          </div>}

          {/* ═══ BOTTOM ACTIONS ═══ */}
          {showR && <div style={{ display: "flex", gap: 8, flexWrap: "wrap", padding: isMobile ? "8px 12px 16px" : "8px 24px 16px", maxWidth: isMobile ? "100%" : 1224, margin: "0 auto", width: "100%", alignItems: "center" }}>
            <button onClick={() => { setSR(false); setMsgs([]); setLS(-1); setAuditData(null); sPLoad(null); sMTab("chat"); start("core"); }} style={{ height: 40, padding: "0 20px", borderRadius: 10, background: C.accent, border: "none", color: "#fff", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans',sans-serif", display: "flex", alignItems: "center", gap: 6 }} onMouseEnter={e => e.currentTarget.style.background = "#5a22d9"} onMouseLeave={e => e.currentTarget.style.background = C.accent}><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="23 4 23 10 17 10" /><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" /></svg>New Audit</button>
            <button id="export-pdf-btn" onClick={() => generatePDF(auditData)} style={{ height: 40, padding: "0 20px", borderRadius: 10, background: C.surface, border: `1px solid ${C.borderMid}`, color: C.dark, fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans',sans-serif", display: "inline-flex", alignItems: "center", gap: 6, boxSizing: "border-box" }} onMouseEnter={e => e.currentTarget.style.background = C.accentLight} onMouseLeave={e => e.currentTarget.style.background = C.surface}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /></svg>Export PDF</button>
            
            <a href="https://ivabot.xyz/dashboard" target="_blank" rel="noopener noreferrer" style={{ height: 40, padding: "0 20px", borderRadius: 10, background: C.surface, border: `1px solid ${C.borderMid}`, color: C.dark, fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans',sans-serif", display: "inline-flex", alignItems: "center", gap: 6, textDecoration: "none", boxSizing: "border-box" }} onMouseEnter={e => e.currentTarget.style.background = C.accentLight} onMouseLeave={e => e.currentTarget.style.background = C.surface}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18" /><path d="M19 9l-5 5-4-4-3 3" /></svg>Dashboard</a>
          </div>}
        </div>
    </React.Fragment>
  );
}

window.CoreTool = CoreTool;
})();
