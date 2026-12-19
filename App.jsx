import { useState, useEffect, useRef } from "react";

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=DM+Sans:wght@300;400;500&display=swap');`;

const css = `
  ${FONTS}
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'DM Sans', sans-serif; background: #0d1117; color: #e8e0d0; }
  :root {
    --bg: #0d1117; --surface: #161b22; --surface2: #1f2937;
    --border: #2d3748; --gold: #c9a84c; --gold-light: #e8c97a;
    --muted: #8b949e; --text: #e8e0d0; --green: #2ea043;
  }
  .app { min-height: 100vh; background: var(--bg); }

  /* NAV */
  .nav { background: var(--surface); border-bottom: 1px solid var(--border); padding: 0 24px; display: flex; align-items: center; overflow-x: auto; position: sticky; top: 0; z-index: 100; }
  .nav-brand { font-family: 'Playfair Display', serif; font-size: 18px; color: var(--gold); font-weight: 700; white-space: nowrap; padding: 16px 20px 16px 0; margin-right: 20px; border-right: 1px solid var(--border); flex-shrink: 0; }
  .nav-tab { padding: 18px 14px; font-size: 12px; font-weight: 500; color: var(--muted); cursor: pointer; white-space: nowrap; border-bottom: 2px solid transparent; transition: all 0.2s; }
  .nav-tab:hover { color: var(--text); }
  .nav-tab.active { color: var(--gold); border-bottom-color: var(--gold); }
  .nav-right { margin-left: auto; display: flex; align-items: center; gap: 10px; flex-shrink: 0; padding-left: 12px; }
  .save-dot { font-size: 11px; white-space: nowrap; color: var(--muted); transition: color 0.3s; }
  .save-dot.ok { color: var(--green); }

  /* LAYOUT */
  .page { max-width: 860px; margin: 0 auto; padding: 44px 24px 130px; }
  .page-title { font-family: 'Playfair Display', serif; font-size: 34px; font-weight: 900; color: var(--text); margin-bottom: 8px; }
  .page-sub { font-size: 14px; color: var(--muted); margin-bottom: 36px; line-height: 1.7; }
  .section { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 26px; margin-bottom: 22px; }
  .section-title { font-family: 'Playfair Display', serif; font-size: 17px; font-weight: 700; color: var(--gold); margin-bottom: 5px; }
  .section-desc { font-size: 12px; color: var(--muted); margin-bottom: 18px; line-height: 1.6; }
  label { display: block; font-size: 11px; font-weight: 600; color: var(--muted); margin-bottom: 5px; letter-spacing: 0.5px; text-transform: uppercase; }
  textarea, input[type=text] { width: 100%; background: var(--surface2); border: 1px solid var(--border); border-radius: 8px; padding: 11px 12px; color: var(--text); font-family: 'DM Sans', sans-serif; font-size: 13px; resize: vertical; outline: none; transition: border-color 0.2s; }
  textarea:focus, input[type=text]:focus { border-color: var(--gold); }
  textarea { min-height: 76px; }
  .field { margin-bottom: 18px; }
  .row2 { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
  .row3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 14px; }

  /* SLIDERS */
  .slider-wrap { display: flex; align-items: center; gap: 12px; }
  input[type=range] { flex: 1; -webkit-appearance: none; height: 4px; background: var(--border); border-radius: 2px; outline: none; }
  input[type=range]::-webkit-slider-thumb { -webkit-appearance: none; width: 18px; height: 18px; border-radius: 50%; background: var(--gold); cursor: pointer; }
  .score-badge { min-width: 34px; height: 34px; background: var(--surface2); border: 1px solid var(--border); border-radius: 7px; display: flex; align-items: center; justify-content: center; font-size: 14px; font-weight: 700; color: var(--gold); }

  /* TAGS */
  .tag { font-size: 10px; padding: 3px 9px; border-radius: 20px; background: var(--surface); border: 1px solid var(--border); color: var(--muted); }
  .tag.green { border-color: #2ea04330; color: #2ea043; background: #2ea04310; }
  .tag.amber { border-color: #c9a84c30; color: #c9a84c; background: #c9a84c10; }
  .tag.red { border-color: #f8514930; color: #f85149; background: #f8514910; }

  /* AREA CARD */
  .area-card { background: var(--surface2); border: 1px solid var(--border); border-radius: 10px; padding: 15px; margin-bottom: 10px; }
  .area-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 11px; }
  .area-name { font-size: 13px; font-weight: 600; color: var(--text); }

  /* BIG 3 */
  .b3 { display: flex; align-items: center; gap: 10px; background: var(--surface2); border: 1px solid var(--border); border-radius: 8px; padding: 11px 12px; margin-bottom: 7px; }
  .b3-num { width: 26px; height: 26px; border-radius: 50%; border: 2px solid var(--gold); display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 700; color: var(--gold); flex-shrink: 0; }
  .b3-input { flex: 1; background: transparent; border: none; color: var(--text); font-family: 'DM Sans', sans-serif; font-size: 13px; outline: none; }

  /* NRS COLS */
  .nrs-col { background: var(--surface2); border: 1px solid var(--border); border-radius: 10px; padding: 18px; }
  .nrs-icon { font-size: 22px; margin-bottom: 7px; }
  .nrs-label { font-size: 11px; font-weight: 700; letter-spacing: 0.8px; text-transform: uppercase; color: var(--gold); margin-bottom: 4px; }
  .nrs-q { font-size: 12px; color: var(--muted); margin-bottom: 12px; line-height: 1.5; }

  /* WEEK GRID */
  .week-grid { display: grid; grid-template-columns: repeat(7,1fr); gap: 5px; margin-bottom: 18px; }
  .day-box { background: var(--surface2); border: 1px solid var(--border); border-radius: 7px; padding: 8px 5px; text-align: center; }
  .day-lbl { font-size: 9px; color: var(--muted); font-weight: 700; letter-spacing: 0.5px; text-transform: uppercase; margin-bottom: 5px; }
  .day-ta { width: 100%; background: transparent; border: none; color: var(--text); font-size: 11px; text-align: center; outline: none; font-family: 'DM Sans', sans-serif; resize: none; min-height: 48px; }

  /* SITUATION */
  .sit-row { display: grid; grid-template-columns: 130px 1fr; gap: 14px; align-items: start; margin-bottom: 14px; }
  .sit-lbl { padding-top: 11px; font-size: 13px; font-weight: 600; color: var(--gold-light); }

  /* STATUS */
  .status-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 10px; margin-bottom: 24px; }
  .status-card { background: var(--surface); border: 1px solid var(--border); border-radius: 10px; padding: 16px; text-align: center; cursor: pointer; transition: border-color 0.2s; }
  .status-card:hover { border-color: var(--gold); }
  .status-icon { font-size: 26px; margin-bottom: 6px; }
  .status-val { font-family: 'Playfair Display', serif; font-size: 26px; font-weight: 700; color: var(--gold); }
  .status-key { font-size: 11px; color: var(--muted); margin-top: 2px; }

  /* PROGRESS */
  .prog-bar { height: 4px; background: var(--border); border-radius: 2px; overflow: hidden; margin-top: 7px; }
  .prog-fill { height: 100%; background: var(--gold); border-radius: 2px; transition: width 0.4s; }

  /* BUTTONS */
  .btn { background: var(--gold); color: #0d1117; border: none; padding: 11px 24px; border-radius: 8px; font-size: 13px; font-weight: 600; cursor: pointer; transition: background 0.2s; font-family: 'DM Sans', sans-serif; display: inline-flex; align-items: center; gap: 6px; }
  .btn:hover { background: var(--gold-light); }
  .btn-sm { padding: 8px 14px; font-size: 12px; }
  .btn-ghost { background: transparent; border: 1px solid var(--border); color: var(--muted); padding: 8px 14px; border-radius: 8px; font-size: 12px; cursor: pointer; font-family: 'DM Sans', sans-serif; transition: all 0.2s; display: inline-flex; align-items: center; gap: 5px; }
  .btn-ghost:hover { border-color: var(--gold); color: var(--gold); }

  /* HERO */
  .hero { background: linear-gradient(135deg, #161b22 0%, #1a2035 100%); border: 1px solid var(--border); border-radius: 16px; padding: 44px; margin-bottom: 28px; position: relative; overflow: hidden; }
  .hero::before { content:''; position:absolute; top:-60px; right:-60px; width:200px; height:200px; border:40px solid #c9a84c08; border-radius:50%; }
  .hero::after { content:''; position:absolute; top:-20px; right:-20px; width:120px; height:120px; border:30px solid #c9a84c12; border-radius:50%; }
  .hero-eyebrow { font-size:10px; font-weight:700; letter-spacing:2px; text-transform:uppercase; color:var(--gold); margin-bottom:14px; }
  .hero-title { font-family:'Playfair Display', serif; font-size:38px; font-weight:900; color:var(--text); line-height:1.15; margin-bottom:14px; }
  .hero-body { font-size:14px; color:var(--muted); line-height:1.7; max-width:500px; margin-bottom:24px; }
  .hero-steps { display:flex; gap:22px; flex-wrap:wrap; }
  .hero-step { display:flex; align-items:center; gap:8px; font-size:13px; color:var(--text); }
  .hero-dot { width:7px; height:7px; border-radius:50%; background:var(--gold); flex-shrink:0; }

  /* DAY CARD (Reset) */
  .day-card { background: var(--surface2); border: 1px solid var(--border); border-radius: 10px; padding: 18px; margin-bottom: 10px; }
  .day-hdr { display: flex; align-items: center; gap: 10px; cursor: pointer; }
  .day-num { width: 34px; height: 34px; border-radius: 50%; background: var(--gold); display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 13px; color: #0d1117; flex-shrink: 0; }
  .day-num.done { background: var(--green); }
  .day-title-txt { font-size: 14px; font-weight: 600; color: var(--text); }
  .prompt-box { background: var(--surface); border-left: 3px solid var(--gold); padding: 11px 15px; border-radius: 0 8px 8px 0; margin: 14px 0; font-size: 13px; color: var(--muted); font-style: italic; line-height: 1.6; }

  /* ── AI COACH ── */
  .ai-fab { position: fixed; bottom: 26px; right: 26px; width: 54px; height: 54px; border-radius: 50%; background: var(--gold); border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 20px; box-shadow: 0 8px 24px rgba(201,168,76,0.35); z-index: 999; transition: transform 0.2s, background 0.2s; }
  .ai-fab:hover { transform: scale(1.08); background: var(--gold-light); }
  .ai-fab.open { background: var(--surface2); box-shadow: 0 8px 24px rgba(0,0,0,0.4); color: var(--muted); }

  .ai-panel { position: fixed; bottom: 92px; right: 26px; width: 375px; max-height: 560px; background: var(--surface); border: 1px solid var(--border); border-radius: 16px; display: flex; flex-direction: column; z-index: 998; box-shadow: 0 20px 60px rgba(0,0,0,0.55); overflow: hidden; animation: slideUp 0.22s ease; }
  @keyframes slideUp { from { opacity:0; transform:translateY(14px); } to { opacity:1; transform:translateY(0); } }

  .ai-hdr { padding: 14px 18px; border-bottom: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; background: var(--surface2); }
  .ai-avatar { width: 30px; height: 30px; border-radius: 50%; background: var(--gold); display: flex; align-items: center; justify-content: center; font-size: 13px; color: #0d1117; font-weight: 700; flex-shrink: 0; }
  .ai-hdr-title { font-size: 13px; font-weight: 600; color: var(--text); }
  .ai-hdr-sub { font-size: 10px; color: var(--muted); }
  .ai-close { background: none; border: none; color: var(--muted); cursor: pointer; font-size: 16px; padding: 4px; line-height: 1; }
  .ai-close:hover { color: var(--text); }

  .ai-ctx { margin: 8px 14px 0; padding: 5px 11px; background: var(--surface2); border: 1px solid var(--border); border-radius: 20px; font-size: 10px; color: var(--gold); display: inline-block; }

  .ai-msgs { flex: 1; overflow-y: auto; padding: 14px; display: flex; flex-direction: column; gap: 10px; }
  .ai-msgs::-webkit-scrollbar { width: 3px; }
  .ai-msgs::-webkit-scrollbar-thumb { background: var(--border); border-radius: 2px; }

  .msg { max-width: 90%; padding: 9px 13px; border-radius: 11px; font-size: 12px; line-height: 1.6; }
  .msg.user { background: var(--gold); color: #0d1117; border-radius: 11px 11px 4px 11px; align-self: flex-end; font-weight: 500; }
  .msg.ai { background: var(--surface2); color: var(--text); border: 1px solid var(--border); border-radius: 11px 11px 11px 4px; align-self: flex-start; }
  .msg.thinking { color: var(--muted); font-style: italic; }

  .ai-quick { padding: 0 14px 8px; display: flex; flex-wrap: wrap; gap: 5px; }
  .qp { background: var(--surface2); border: 1px solid var(--border); border-radius: 20px; padding: 4px 10px; font-size: 10px; color: var(--muted); cursor: pointer; transition: all 0.15s; }
  .qp:hover { border-color: var(--gold); color: var(--gold); }

  .ai-input-row { padding: 10px 14px; border-top: 1px solid var(--border); display: flex; gap: 7px; align-items: flex-end; }
  .ai-input { flex: 1; background: var(--surface2); border: 1px solid var(--border); border-radius: 9px; padding: 9px 11px; color: var(--text); font-family: 'DM Sans', sans-serif; font-size: 12px; outline: none; resize: none; min-height: 36px; max-height: 90px; transition: border-color 0.2s; }
  .ai-input:focus { border-color: var(--gold); }
  .ai-send { background: var(--gold); border: none; width: 34px; height: 34px; border-radius: 8px; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 14px; color: #0d1117; transition: background 0.2s; flex-shrink: 0; }
  .ai-send:hover { background: var(--gold-light); }
  .ai-send:disabled { background: var(--border); cursor: not-allowed; }

  /* EXPORT MODAL */
  .modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.72); z-index: 1000; display: flex; align-items: center; justify-content: center; padding: 24px; }
  .modal { background: var(--surface); border: 1px solid var(--border); border-radius: 16px; width: 100%; max-width: 620px; max-height: 82vh; display: flex; flex-direction: column; overflow: hidden; }
  .modal-hdr { padding: 18px 22px; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; }
  .modal-title { font-family: 'Playfair Display', serif; font-size: 19px; font-weight: 700; color: var(--gold); }
  .modal-body { flex: 1; overflow-y: auto; padding: 20px 22px; }
  .modal-foot { padding: 14px 22px; border-top: 1px solid var(--border); display: flex; gap: 9px; justify-content: flex-end; }
  .export-pre { font-size: 11px; font-family: monospace; color: var(--muted); background: var(--surface2); border: 1px solid var(--border); border-radius: 8px; padding: 14px; white-space: pre-wrap; line-height: 1.7; max-height: 380px; overflow-y: auto; }

  select, input[type=date] { width: 100%; background: var(--surface2); border: 1px solid var(--border); border-radius: 8px; padding: 11px 12px; color: var(--text); font: 13px 'DM Sans', sans-serif; outline: none; }
  select:focus, input[type=date]:focus { border-color: var(--gold); }
  .task-row { display:flex; align-items:center; gap:12px; padding:13px 2px; border-bottom:1px solid var(--border); }
  .task-row:last-child { border-bottom:0; }
  .task-row input[type=checkbox] { width:18px; height:18px; accent-color:var(--gold); flex-shrink:0; }
  .task-content { flex:1; min-width:0; }
  .task-title { font-size:13px; color:var(--text); line-height:1.5; overflow-wrap:anywhere; }
  .task-done { color:var(--muted); text-decoration:line-through; }
  .task-meta { font-size:10px; color:var(--muted); margin-top:3px; }
  .task-delete { padding:6px 9px; }
  button:disabled { opacity:.45; cursor:not-allowed; }
  button:focus-visible, [role="button"]:focus-visible, input:focus-visible, textarea:focus-visible, select:focus-visible { outline: 2px solid var(--gold-light); outline-offset: 2px; }
  .nav-tab { background: transparent; border-top: 0; border-left: 0; border-right: 0; font-family: inherit; }
  @media (max-width: 600px) {
    .nav { padding: 0 12px; }
    .nav-brand { padding-right: 12px; margin-right: 8px; }
    .nav-right { gap: 6px; padding-left: 8px; }
    .nav-right .btn-ghost { padding: 7px 9px; font-size: 11px; }
    .save-dot { font-size: 10px; }
    .row2,.row3,.status-grid { grid-template-columns: 1fr; }
    .week-grid { grid-template-columns: repeat(4,1fr); }
    .page { padding: 22px 14px 120px; }
    .hero { padding: 26px; }
    .hero-title { font-size: 26px; }
    .sit-row { grid-template-columns: 1fr; }
    .ai-panel { width: calc(100vw - 28px); right: 14px; bottom: 82px; }
    .ai-fab { right: 14px; bottom: 14px; }
  }
`;

// ── DATA ──────────────────────────────────────────────────────────────────────

const LIFE_AREAS = [
  { id: "work", name: "Work & Career", icon: "💼" },
  { id: "health", name: "Health & Energy", icon: "⚡" },
  { id: "relationships", name: "Relationships", icon: "🤝" },
  { id: "finances", name: "Finances", icon: "📊" },
  { id: "growth", name: "Personal Growth", icon: "🌱" },
  { id: "purpose", name: "Purpose & Meaning", icon: "🧭" },
];

// Editable focus areas based on the user's current work, creator and community goals.
const PERSONAL_FOCUSES = [
  { id: "career", title: "Career & professional stability", icon: "💼", prompt: "What is the next meaningful career outcome?" },
  { id: "income", title: "Income & financial independence", icon: "📈", prompt: "What practical step can improve income or financial security?" },
  { id: "stackpen", title: "The Stack Pen & content", icon: "✍️", prompt: "What will you publish, learn or build next?" },
  { id: "gumroad", title: "Gumroad & digital products", icon: "🛍️", prompt: "What product or customer-acquisition milestone matters next?" },
  { id: "pave", title: "PAVE & community development", icon: "🤝", prompt: "What is the next realistic community-impact step?" },
  { id: "wellbeing", title: "Health, relationships & personal growth", icon: "🌿", prompt: "What habit or relationship deserves consistent attention?" },
  { id: "legacy", title: "Purpose, contribution & legacy", icon: "🧭", prompt: "What contribution do you want your work to make?" },
];

const DAYS = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];

const RESET_DAYS = [
  { title: "Clear the Deck", prompt: "What mental clutter — worries, unfinished thoughts, unresolved tensions — is taking up space right now? Write it all out. Get it outside your head." },
  { title: "Name What Matters", prompt: "If this week went really well, what would be true? What 2–3 outcomes would make you feel you moved in the right direction?" },
  { title: "Honest Ground", prompt: "Where are you actually strong right now? Don't perform. Don't minimize. Where do you have real traction, real capability, real momentum — even if small?" },
  { title: "The One Drag", prompt: "What single thing is most responsible for slowing you down? Just the one that, if removed or reduced, would free up the most energy." },
  { title: "Next Right Step", prompt: "Not the full plan. Just the very next step. The smallest, most concrete action you could take tomorrow that would represent real forward movement." },
  { title: "Restate Your Direction", prompt: "In 2–3 sentences, describe where you're headed and why it matters. Write it fresh. Don't reference old goals — just what's true right now." },
  { title: "Set Your Compass", prompt: "What one word or phrase do you want to carry into the coming week? What do you want to be the underlying tone of how you show up?" },
];

const scoreTag = (s) => s >= 8 ? { label: "Strong", cls: "green" } : s >= 5 ? { label: "Steady", cls: "amber" } : { label: "Needs Attention", cls: "red" };

const TAB_CTX = {
  home: "the Navigator home screen",
  scan: "the Life Scan — rating 6 life areas to get an honest 'you are here' snapshot",
  map: "the Life Map — a 'next chapter on one page' document",
  compass: "the Weekly Compass — a 15-minute weekly reset",
  nextmove: "the Next Move Framework — a course-correction tool",
  reset: "the 7-Day Reset — daily reflection prompts to rebuild momentum",
  actions: "the Action Tracker — turning intentions into concrete commitments",
};

const QUICK = {
  home: ["Where should I start?", "How does the system work?"],
  scan: ["Help me interpret my scores", "Which area should I focus on?"],
  map: ["Help me write my chapter statement", "How do I choose my top 3 priorities?"],
  compass: ["Help me set a weekly theme", "What makes a strong Big 3?"],
  nextmove: ["I feel stuck — help me think", "Walk me through the situation analysis"],
  reset: ["Help me start Day 1", "I feel resistant — help me begin"],
  actions: ["Help me choose one action", "How do I keep my action list realistic?"],
};

// ── LOCAL STORAGE HOOK ────────────────────────────────────────────────────────

function usePersisted(key, defaultVal) {
  const [state, setState] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key);
      if (!stored) return defaultVal;
      const parsed = JSON.parse(stored);
      if (Array.isArray(defaultVal)) return Array.isArray(parsed) ? parsed : defaultVal;
      return parsed && typeof parsed === "object" && !Array.isArray(parsed)
        ? { ...defaultVal, ...parsed }
        : defaultVal;
    } catch (error) {
      console.warn(`Could not read saved ${key} data:`, error);
      return defaultVal;
    }
  });
  const [saveStatus, setSaveStatus] = useState("saved");

  useEffect(() => {
    setSaveStatus("saving");
    const timer = window.setTimeout(() => {
      try {
        window.localStorage.setItem(key, JSON.stringify(state));
        setSaveStatus("saved");
      } catch (error) {
        console.error(`Could not save ${key}:`, error);
        setSaveStatus("error");
      }
    }, 450);
    return () => window.clearTimeout(timer);
  }, [key, state]);

  return [state, setState, saveStatus];
}

function isPlainObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function validateBackup(data) {
  if (!isPlainObject(data) || data.app !== "The Navigator" || data.version !== 1) {
    throw new Error("This file is not a supported Navigator backup.");
  }
  for (const key of ["scan", "map", "compass", "nm", "reset"]) {
    if (!isPlainObject(data[key])) throw new Error(`The backup is missing valid ${key} data.`);
  }
  if (!isPlainObject(data.scan.scores) || !isPlainObject(data.scan.notes)) {
    throw new Error("The backup contains invalid Life Scan data.");
  }
  if (data.reset.responses !== undefined && !isPlainObject(data.reset.responses)) throw new Error("The backup contains invalid 7-Day Reset data.");
  if (!Array.isArray(data.tasks) || data.tasks.some(task =>
    !isPlainObject(task) || typeof task.id !== "string" || typeof task.title !== "string" ||
    typeof task.done !== "boolean" || typeof task.area !== "string" || typeof task.due !== "string"
  )) {
    throw new Error("The backup contains invalid action items.");
  }
  const scores = Object.fromEntries(LIFE_AREAS.map(area => {
    const value = Number(data.scan.scores[area.id]);
    return [area.id, Number.isFinite(value) ? Math.min(10, Math.max(1, Math.round(value))) : 5];
  }));
  const notes = Object.fromEntries(LIFE_AREAS.map(area => [area.id,
    typeof data.scan.notes[area.id] === "string" ? data.scan.notes[area.id] : ""
  ]));
  return {
    scan: { ...data.scan, scores, notes },
    map: data.map,
    compass: data.compass,
    nm: data.nm,
    reset: { ...data.reset, responses: Object.fromEntries(RESET_DAYS.map((_, i) => [i,
      typeof data.reset.responses?.[i] === "string" ? data.reset.responses[i] : ""
    ])) },
    tasks: data.tasks.map(task => ({
      id: task.id, title: task.title.trim(), area: LIFE_AREAS.some(a => a.id === task.area) ? task.area : "growth",
      due: task.due, done: task.done, createdAt: typeof task.createdAt === "string" ? task.createdAt : ""
    }))
  };
}

// ── EXPORT ────────────────────────────────────────────────────────────────────

function buildExport(scan, map, compass, nm, reset, tasks = []) {
  const line = () => "─".repeat(52);
  const fld = (l, v) => v ? `${l}:\n${v}\n\n` : "";
  let out = `🧭 NAVIGATOR — LIFE SYSTEM EXPORT\n${new Date().toDateString()}\n\n`;

  const avg = Math.round(Object.values(scan.scores || {}).reduce((a,b)=>a+b,0) / LIFE_AREAS.length);
  out += `${line()}\nLIFE SCAN  (Overall: ${avg}/10)\n${line()}\n`;
  LIFE_AREAS.forEach(a => {
    const s = scan.scores?.[a.id] || 5;
    out += `${a.icon} ${a.name}: ${s}/10 [${scoreTag(s).label}]\n`;
    if (scan.notes?.[a.id]) out += `   ${scan.notes[a.id]}\n`;
  });
  out += fld("\nEnergy Drain", scan.energyDrain);
  out += fld("Strength", scan.proud);
  out += fld("Biggest Ripple", scan.ripple);

  out += `\n${line()}\nLIFE MAP\n${line()}\n`;
  out += fld("Next Chapter", map.chapter);
  out += fld("Why It Matters", map.why);
  [1,2,3].forEach(n => out += fld(`Priority ${n}`, map[`p${n}`]));
  PERSONAL_FOCUSES.forEach(item => {
    const entry = map.focus?.[item.id] || {};
    out += fld(`${item.title} — Desired outcome`, entry.outcome);
    out += fld(`${item.title} — Next action`, entry.next);
  });
  out += fld("Available weekly hours", map.availableHours);
  out += fld("Monthly growth/project budget", map.monthlyBudget);
  out += fld("Current constraints", map.constraints);
  out += fld("Guiding Word", map.word);
  out += fld("Leaving Behind", map.leaving);
  if (map.intentions) {
    out += "Intentions by Area:\n";
    LIFE_AREAS.forEach(a => { if (map.intentions?.[a.id]) out += `  ${a.icon} ${a.name}: ${map.intentions[a.id]}\n`; });
    out += "\n";
  }

  out += `\n${line()}\nWEEKLY COMPASS\n${line()}\n`;
  out += fld("Week", compass.dateRange);
  out += fld("Theme", compass.theme);
  [1,2,3].forEach(n => out += fld(`Big ${n}`, compass[`big${n}`]));
  out += fld("Wins", compass.wins);
  out += fld("Lessons", compass.lessons);
  out += fld("Carry Forward", compass.forward);

  out += `\n${line()}\nNEXT MOVE FRAMEWORK\n${line()}\n`;
  out += fld("Situation", nm.situation);
  out += fld("What's Flowing", nm.flowing);
  out += fld("What's Off", nm.off);
  out += fld("What's Next", nm.next);
  out += fld("Commitment", nm.commit);

  const done = Object.values(reset.responses || {}).filter(value => typeof value === "string" && value.trim()).length;
  out += `\n${line()}\n7-DAY RESET  (${done}/7 complete)\n${line()}\n`;
  RESET_DAYS.forEach((d, i) => {
    if (reset.responses?.[i]?.trim()) out += `Day ${i+1} — ${d.title}:\n${reset.responses[i]}\n\n`;
  });

  out += `\n${line()}\nACTION TRACKER (${tasks.filter(t => t.done).length}/${tasks.length} complete)\n${line()}\n`;
  tasks.forEach(task => {
    const area = LIFE_AREAS.find(a => a.id === task.area);
    out += `${task.done ? "[x]" : "[ ]"} ${task.title}${task.due ? ` — Due ${task.due}` : ""}${area ? ` — ${area.name}` : ""}\n`;
  });
  return out;
}

// ── AI COACH ─────────────────────────────────────────────────────────────────

function AICoach({ tab, scan, map, compass }) {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([
    { role: "ai", content: "I'm your Navigator Guide. I can help you think through priorities and choose a practical next step. This guided version works locally; it does not send your personal entries to an external AI service." }
  ]);
  const [input, setInput] = useState("");
  const endRef = useRef(null);
  useEffect(() => { if (open) endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, open]);

  const send = (value) => {
    const question = (value || input).trim();
    if (!question) return;
    const lower = question.toLowerCase();
    const lowAreas = LIFE_AREAS.filter(a => (scan.scores?.[a.id] || 5) <= 4).map(a => a.name);
    let reply;
    if (/start|begin|first step/.test(lower)) {
      reply = `Start with the Life Scan. Rate each area honestly, then write one sentence about what is creating the most pressure. Your first action should be small enough to complete within 20–30 minutes. ${map.p1 ? `Your first stated priority is: ${map.p1}.` : "After the scan, define one clear priority in your Life Map."}`;
    } else if (/stuck|overwhelm|overwhelmed|confus/.test(lower)) {
      reply = "Pause the planning. Write down the actual problem in one sentence, separate what you control from what you do not, and choose one action that reduces uncertainty. What is the decision or task you are avoiding right now?";
    } else if (/priorit|focus|important/.test(lower)) {
      reply = `Choose the priority with the strongest combination of importance, urgency and positive ripple effect. ${lowAreas.length ? `Your lower-scoring areas are ${lowAreas.join(", ")}; consider whether one deserves attention.` : "Your current scores do not show an obvious low-scoring area."} What outcome would make the next seven days meaningfully better?`;
    } else if (/week|weekly|big 3/.test(lower)) {
      reply = `Your current weekly theme is ${compass.theme || "not set yet"}. Keep the Big 3 outcome-based: each should describe a result, not just an activity. Make sure the three outcomes fit the time and energy you actually have.`;
    } else if (/score|life scan|rating/.test(lower)) {
      const sorted = LIFE_AREAS.map(a => ({ ...a, score: scan.scores?.[a.id] || 5 })).sort((a,b) => a.score-b.score);
      reply = `Your lowest current score is ${sorted[0].name} (${sorted[0].score}/10); your highest is ${sorted[sorted.length-1].name} (${sorted[sorted.length-1].score}/10). Treat these as reflection signals, not judgments. What is one realistic improvement you could make in the lowest area?`;
    } else {
      reply = "Use this simple sequence: (1) describe the situation without judging it, (2) identify what matters most, (3) name the obstacle you can influence, and (4) commit to one next action with a deadline. Which part of that sequence is hardest at the moment?";
    }
    setMsgs(current => [...current, { role: "user", content: question }, { role: "ai", content: reply }]);
    setInput("");
  };

  return (
    <>
      {open && <div className="ai-panel">
        <div className="ai-hdr">
          <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
            <div className="ai-avatar">N</div>
            <div><div className="ai-hdr-title">Navigator Guide</div><div className="ai-hdr-sub">Private, local guided reflection</div></div>
          </div>
          <button className="ai-close" onClick={() => setOpen(false)} aria-label="Close guide">✕</button>
        </div>
        <div className="ai-ctx">📍 {TAB_CTX[tab]}</div>
        <div className="ai-msgs">
          {msgs.map((m, i) => <div key={i} className={`msg ${m.role}`}>{m.content}</div>)}
          <div ref={endRef} />
        </div>
        {msgs.length <= 1 && <div className="ai-quick">{(QUICK[tab] || []).map(q => <button type="button" className="qp" key={q} onClick={() => send(q)}>{q}</button>)}</div>}
        <div className="ai-input-row">
          <textarea className="ai-input" placeholder="Describe what you're working through…" value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }} rows={1} />
          <button className="ai-send" onClick={() => send()} disabled={!input.trim()} aria-label="Send message">↑</button>
        </div>
      </div>}
      <button className={`ai-fab${open ? " open" : ""}`} onClick={() => setOpen(o => !o)} title="Open Navigator Guide" aria-label="Open Navigator Guide">{open ? "✕" : "✦"}</button>
    </>
  );
}

// ── EXPORT MODAL ──────────────────────────────────────────────────────────────

function ExportModal({ onClose, scan, map, compass, nm, reset, tasks }) {
  const text = buildExport(scan, map, compass, nm, reset, tasks);
  const dl = () => {
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `navigator-${new Date().toISOString().slice(0,10)}.txt`; a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-hdr">
          <div className="modal-title">Export Your Navigator</div>
          <button className="ai-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          <p style={{ fontSize: 12, color: "var(--muted)", marginBottom: 14, lineHeight: 1.6 }}>
            All your entries across every tool — formatted as a clean, portable text document.
          </p>
          <div className="export-pre">{text}</div>
        </div>
        <div className="modal-foot">
          <button className="btn-ghost" onClick={() => navigator.clipboard.writeText(text).catch(()=>{})}>📋 Copy</button>
          <button className="btn btn-sm" onClick={dl}>⬇ Download .txt</button>
        </div>
      </div>
    </div>
  );
}

// ── PAGE COMPONENTS ───────────────────────────────────────────────────────────

function Home({ setTab, map }) {
  return (
    <div className="page">
      <div className="hero">
        <div className="hero-eyebrow">🧭 The Navigator</div>
        <div className="hero-title">Your Minimalist<br />Life-Navigation System</div>
        <div className="hero-body">Clarity doesn't stick without a simple structure to return to. One central map. One weekly habit. One decision framework. Your data saves automatically.</div>
        <div className="hero-steps">
          {["Know where you are","Define where you're going","Keep moving forward"].map(s => (
            <div key={s} className="hero-step"><div className="hero-dot"/><span>{s}</span></div>
          ))}
        </div>
      </div>

      <div className="status-grid">
        {[
          { icon:"📋", step:"Step 1", key:"Life Scan", desc:"Where are you now?", tab:"scan" },
          { icon:"🗺️", step:"Step 2", key:"Life Map", desc:"Where are you going?", tab:"map" },
          { icon:"🧭", step:"Step 3", key:"Weekly Compass", desc:"Stay on course", tab:"compass" },
        ].map(c => (
          <button type="button" key={c.tab} className="status-card" onClick={() => setTab(c.tab)} style={{ color:"inherit", font:"inherit", width:"100%", cursor:"pointer" }}>
            <div className="status-icon">{c.icon}</div>
            <div className="status-val">{c.step}</div>
            <div className="status-key">{c.key}</div>
            <div style={{ fontSize:11, color:"var(--muted)", marginTop:4 }}>{c.desc}</div>
          </button>
        ))}
      </div>

      <div className="section">
        <div className="section-title">Your Current Life Priorities</div>
        <div className="section-desc">A practical dashboard for the areas you are building. These are editable in your Life Map; they are focus areas, not obligations to pursue all at once.</div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))", gap:10 }}>
          {PERSONAL_FOCUSES.map(item => {
            const entry = map?.focus?.[item.id] || {};
            const outcome = (entry.outcome || "").trim();
            return <div key={item.id} style={{ background:"var(--surface2)", border:"1px solid var(--border)", borderRadius:9, padding:13 }}>
              <div style={{ fontSize:12, fontWeight:700, color:"var(--text)" }}>{item.icon} {item.title}</div>
              <div style={{ fontSize:11, color:"var(--muted)", marginTop:6, lineHeight:1.5 }}>{outcome || "Add a desired outcome in your Life Map."}</div>
            </div>;
          })}
        </div>
        <div style={{ marginTop:14 }}><button className="btn btn-sm" onClick={() => setTab("map")}>Update my priorities →</button></div>
      </div>

      <div className="section">
        <div className="section-title">The Three Layers</div>
        <div className="section-desc">Use together. Return to often.</div>
        {[
          { icon:"📍", label:"Orientation", tools:"Life Scan + Situation Analysis", desc:"Get honest about your current reality before planning anything." },
          { icon:"🗺️", label:"Direction", tools:"Life Map + Goal Intentions", desc:"Define your destination. Your Life Map is the north star — your next chapter on one page." },
          { icon:"⚓", label:"Navigation", tools:"Weekly Compass + Next Move + 7-Day Reset", desc:"The ongoing operating system. Weekly orientation, calm course-correction when you drift." },
        ].map(l => (
          <div key={l.label} style={{ display:"flex", gap:14, marginBottom:18 }}>
            <div style={{ fontSize:24, flexShrink:0 }}>{l.icon}</div>
            <div>
              <div style={{ fontSize:13, fontWeight:600, color:"var(--text)", marginBottom:3 }}>{l.label} <span style={{ color:"var(--gold)", fontSize:11, fontWeight:400 }}>— {l.tools}</span></div>
              <div style={{ fontSize:12, color:"var(--muted)", lineHeight:1.6 }}>{l.desc}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ background:"var(--surface)", border:"1px solid var(--border)", borderRadius:12, padding:18, display:"flex", gap:14, alignItems:"flex-start" }}>
        <div style={{ fontSize:26 }}>✦</div>
        <div>
          <div style={{ fontSize:13, fontWeight:600, color:"var(--text)", marginBottom:3 }}>Navigator Guide</div>
          <div style={{ fontSize:12, color:"var(--muted)", lineHeight:1.5 }}>Tap the gold ✦ button bottom-right to open your guided thinking partner. It uses your saved Life Scan and priorities to suggest practical reflection steps. It works locally without sending your entries to an external service.</div>
        </div>
      </div>
    </div>
  );
}

function LifeScan({ state, setState }) {
  const avg = Math.round(Object.values(state.scores || {}).reduce((a,b)=>a+b,0) / LIFE_AREAS.length);
  return (
    <div className="page">
      <div className="page-title">Life Scan</div>
      <div className="page-sub">Your honest "you are here" snapshot. Rate each area as it actually is — not where you want it to be.</div>
      <div className="section">
        <div className="section-title">Overall Vitality Score</div>
        <div style={{ display:"flex", alignItems:"center", gap:18 }}>
          <div style={{ fontFamily:"'Playfair Display',serif", fontSize:48, fontWeight:900, color:"var(--gold)" }}>{avg}<span style={{ fontSize:22, color:"var(--muted)" }}>/10</span></div>
          <div style={{ flex:1 }}>
            <div style={{ fontSize:12, color:"var(--muted)", marginBottom:7 }}>Average across all areas</div>
            <div className="prog-bar"><div className="prog-fill" style={{ width:`${avg*10}%` }}/></div>
          </div>
        </div>
      </div>
      <div className="section">
        <div className="section-title">Rate Each Area</div>
        <div className="section-desc">1 = depleted → 10 = thriving</div>
        {LIFE_AREAS.map(area => {
          const s = state.scores?.[area.id] || 5;
          const tag = scoreTag(s);
          return (
            <div key={area.id} className="area-card">
              <div className="area-header">
                <div style={{ display:"flex", alignItems:"center", gap:9 }}><span style={{ fontSize:18 }}>{area.icon}</span><span className="area-name">{area.name}</span></div>
                <span className={`tag ${tag.cls}`}>{tag.label}</span>
              </div>
              <div className="slider-wrap">
                <input type="range" min={1} max={10} value={s} onChange={e => setState(p => ({ ...p, scores:{ ...p.scores, [area.id]:+e.target.value } }))} />
                <div className="score-badge">{s}</div>
              </div>
              <div className="field" style={{ marginTop:10, marginBottom:0 }}>
                <label>What's behind this score?</label>
                <textarea placeholder="Be honest…" style={{ minHeight:50 }} value={state.notes?.[area.id]||""} onChange={e => setState(p => ({ ...p, notes:{ ...p.notes, [area.id]:e.target.value } }))} />
              </div>
            </div>
          );
        })}
      </div>
      <div className="section">
        <div className="section-title">Scan Summary</div>
        <div className="field"><label>Where is most of your energy going right now?</label><textarea placeholder="Which areas are draining the most?" value={state.energyDrain||""} onChange={e=>setState(p=>({...p,energyDrain:e.target.value}))}/></div>
        <div className="field"><label>Where are you most proud?</label><textarea placeholder="Where do you have real traction?" value={state.proud||""} onChange={e=>setState(p=>({...p,proud:e.target.value}))}/></div>
        <div className="field" style={{ marginBottom:0 }}><label>Which area shift would have the biggest ripple effect?</label><textarea placeholder="What single change would most improve your overall picture?" value={state.ripple||""} onChange={e=>setState(p=>({...p,ripple:e.target.value}))}/></div>
      </div>
    </div>
  );
}

function LifeMap({ state, setState }) {
  return (
    <div className="page">
      <div className="page-title">Life Map</div>
      <div className="page-sub">Your next chapter on a single page. Complete once, revisit when your direction shifts.</div>
      <div className="section">
        <div className="section-title">Your Next Chapter</div>
        <div className="field"><label>In one sentence — what does your next chapter look like?</label><textarea placeholder="e.g. 'Building a media business that gives me creative freedom and financial stability…'" value={state.chapter||""} onChange={e=>setState(p=>({...p,chapter:e.target.value}))}/></div>
        <div className="field" style={{ marginBottom:0 }}><label>Why does this matter to you? (your honest reason)</label><textarea placeholder="The real reason — not the inspiring version." value={state.why||""} onChange={e=>setState(p=>({...p,why:e.target.value}))}/></div>
      </div>
      <div className="section">
        <div className="section-title">Your 3 Major Priorities</div>
        <div className="section-desc">What three things, moved forward consistently, would define success in this chapter?</div>
        {[1,2,3].map(n => (
          <div key={n} className="b3">
            <div className="b3-num">{n}</div>
            <input className="b3-input" placeholder={`Priority ${n}…`} value={state[`p${n}`]||""} onChange={e=>setState(p=>({...p,[`p${n}`]:e.target.value}))}/>
          </div>
        ))}
      </div>
      <div className="section">
        <div className="section-title">Life Area Intentions</div>
        <div className="section-desc">One clear intention per area — what you want to be true by the end of this chapter.</div>
        <div className="row2">
          {LIFE_AREAS.map(area => (
            <div key={area.id} className="field" style={{ marginBottom:8 }}>
              <label>{area.icon} {area.name}</label>
              <textarea placeholder="Your intention…" style={{ minHeight:56 }} value={state.intentions?.[area.id]||""} onChange={e=>setState(p=>({...p,intentions:{...(p.intentions||{}),[area.id]:e.target.value}}))}/>
            </div>
          ))}
        </div>
      </div>
      <div className="section">
        <div className="section-title">Your Real-World Priority Areas</div>
        <div className="section-desc">Translate the broad life direction into outcomes and next actions. Keep only the priorities that genuinely matter in this season; you do not need to advance every area every week.</div>
        {PERSONAL_FOCUSES.map(item => {
          const entry = state.focus?.[item.id] || {};
          return <div key={item.id} className="area-card">
            <div className="area-name" style={{ marginBottom:12 }}>{item.icon} {item.title}</div>
            <div className="field">
              <label>{item.prompt}</label>
              <textarea style={{ minHeight:58 }} placeholder="Describe the outcome you want…" value={entry.outcome || ""} onChange={e => setState(p => ({ ...p, focus:{ ...(p.focus || {}), [item.id]:{ ...(p.focus?.[item.id] || {}), outcome:e.target.value } } }))}/>
            </div>
            <div className="field" style={{ marginBottom:0 }}>
              <label>Next visible action</label>
              <input type="text" placeholder="One concrete next step…" value={entry.next || ""} onChange={e => setState(p => ({ ...p, focus:{ ...(p.focus || {}), [item.id]:{ ...(p.focus?.[item.id] || {}), next:e.target.value } } }))}/>
            </div>
          </div>;
        })}
      </div>
      <div className="section">
        <div className="section-title">What I'm Leaving Behind</div>
        <div className="field" style={{ marginBottom:0 }}><label>Habits, beliefs, or patterns you're moving away from</label><textarea placeholder="What no longer belongs in this next chapter?" value={state.leaving||""} onChange={e=>setState(p=>({...p,leaving:e.target.value}))}/></div>
      </div>
      <div className="section">
        <div className="section-title">Operating Conditions</div>
        <div className="section-desc">Plan around your actual capacity, not an ideal schedule.</div>
        <div className="row2">
          <div className="field"><label>Hours realistically available each week</label><input type="text" placeholder="e.g. 10–15 hours" value={state.availableHours || ""} onChange={e=>setState(p=>({...p,availableHours:e.target.value}))}/></div>
          <div className="field"><label>Monthly budget for growth or projects</label><input type="text" placeholder="e.g. ₦20,000" value={state.monthlyBudget || ""} onChange={e=>setState(p=>({...p,monthlyBudget:e.target.value}))}/></div>
        </div>
        <div className="field" style={{ marginBottom:0 }}><label>Current constraints to respect</label><textarea placeholder="Time, tools, energy, responsibilities or other limits…" value={state.constraints || ""} onChange={e=>setState(p=>({...p,constraints:e.target.value}))}/></div>
      </div>
      <div className="section">
        <div className="section-title">Guiding Word</div>
        <div className="field" style={{ marginBottom:0 }}><label>One word that defines how you want to show up in this chapter</label><input type="text" placeholder="e.g. Deliberate, Grounded, Bold, Steady…" value={state.word||""} onChange={e=>setState(p=>({...p,word:e.target.value}))}/></div>
      </div>
    </div>
  );
}

function WeeklyCompass({ state, setState }) {
  return (
    <div className="page">
      <div className="page-title">Weekly Compass</div>
      <div className="page-sub">Your 15-minute weekly reset. Use every Monday morning or Sunday night. An orientation ritual — not a planner.</div>
      <div className="section">
        <div className="row2">
          <div className="field"><label>Date Range</label><input type="text" placeholder="e.g. Mar 17–21, 2025" value={state.dateRange||""} onChange={e=>setState(p=>({...p,dateRange:e.target.value}))}/></div>
          <div className="field"><label>Week Theme</label><input type="text" placeholder="e.g. Deep Work, Outreach…" value={state.theme||""} onChange={e=>setState(p=>({...p,theme:e.target.value}))}/></div>
        </div>
      </div>
      <div className="section">
        <div className="section-title">Your Big 3</div>
        <div className="section-desc">If only three things got done this week — what would they be?</div>
        {[1,2,3].map(n => (
          <div key={n} className="b3">
            <div className="b3-num">{n}</div>
            <input className="b3-input" placeholder={`Outcome ${n}…`} value={state[`big${n}`]||""} onChange={e=>setState(p=>({...p,[`big${n}`]:e.target.value}))}/>
          </div>
        ))}
      </div>
      <div className="section">
        <div className="section-title">Weekly Map</div>
        <div className="section-desc">Key commitments or intentions per day.</div>
        <div className="week-grid">
          {DAYS.map(day => (
            <div key={day} className="day-box">
              <div className="day-lbl">{day}</div>
              <textarea className="day-ta" placeholder="…" value={state.days?.[day]||""} onChange={e=>setState(p=>({...p,days:{...(p.days||{}),[day]:e.target.value}}))}/>
            </div>
          ))}
        </div>
      </div>
      <div className="section">
        <div className="section-title">Weekly Review</div>
        <div className="section-desc">Complete on Friday or the weekend — 5 minutes.</div>
        <div className="row2">
          <div className="field"><label>🏆 Wins</label><textarea placeholder="What went well?" value={state.wins||""} onChange={e=>setState(p=>({...p,wins:e.target.value}))}/></div>
          <div className="field"><label>📚 Lessons</label><textarea placeholder="What would you do differently?" value={state.lessons||""} onChange={e=>setState(p=>({...p,lessons:e.target.value}))}/></div>
        </div>
        <div className="field" style={{ marginBottom:0 }}><label>🔭 Carry Forward</label><textarea placeholder="Unfinished items or priorities rolling to next week." value={state.forward||""} onChange={e=>setState(p=>({...p,forward:e.target.value}))}/></div>
      </div>
    </div>
  );
}

function NextMove({ state, setState }) {
  return (
    <div className="page">
      <div className="page-title">Next Move Framework</div>
      <div className="page-sub">Use when you feel stuck, unclear, or off-track. Three questions. Five minutes. Clear direction.</div>
      <div className="section">
        <div className="section-title">What are you navigating?</div>
        <div className="field" style={{ marginBottom:0 }}><label>Area of life or work</label><input type="text" placeholder="e.g. Client pipeline, health habits, a specific project…" value={state.situation||""} onChange={e=>setState(p=>({...p,situation:e.target.value}))}/></div>
      </div>
      <div className="row3" style={{ marginBottom:22 }}>
        {[
          { key:"flowing", icon:"✅", label:"What's Flowing", q:"Where do you have traction, energy, or momentum — even if small?" },
          { key:"off", icon:"🔧", label:"What's Off", q:"What feels misaligned, stalled, or draining more than it gives?" },
          { key:"next", icon:"➡️", label:"What's Next", q:"The single most useful next step. Not the plan — just the next move." },
        ].map(col => (
          <div key={col.key} className="nrs-col">
            <div className="nrs-icon">{col.icon}</div>
            <div className="nrs-label">{col.label}</div>
            <div className="nrs-q">{col.q}</div>
            <textarea placeholder="…" value={state[col.key]||""} onChange={e=>setState(p=>({...p,[col.key]:e.target.value}))}/>
          </div>
        ))}
      </div>
      <div className="section">
        <div className="section-title">Situation Analysis</div>
        <div className="section-desc">Use before a big decision or new initiative.</div>
        {[
          { key:"strengths", label:"Strengths", q:"What real advantages or resources do you have right now?" },
          { key:"challenges", label:"Challenges", q:"What's genuinely hard, limited, or working against you?" },
          { key:"opportunities", label:"Opportunities", q:"What openings or timing factors are in your favour?" },
          { key:"threats", label:"Threats", q:"What could derail you — externally or internally?" },
          { key:"truth", label:"Hard Truth", q:"What do you know is true that you've been reluctant to acknowledge?" },
        ].map(item => (
          <div key={item.key} className="sit-row">
            <div className="sit-lbl">{item.label}</div>
            <div className="field" style={{ marginBottom:0 }}>
              <label style={{ textTransform:"none", fontSize:12, color:"var(--muted)" }}>{item.q}</label>
              <textarea placeholder="Answer honestly…" style={{ minHeight:56 }} value={state.analysis?.[item.key]||""} onChange={e=>setState(p=>({...p,analysis:{...(p.analysis||{}),[item.key]:e.target.value}}))}/>
            </div>
          </div>
        ))}
      </div>
      <div className="section">
        <div className="section-title">The Commitment</div>
        <div className="field" style={{ marginBottom:0 }}><label>What is the one thing you commit to doing next?</label><textarea placeholder="State it clearly. Give it a deadline." value={state.commit||""} onChange={e=>setState(p=>({...p,commit:e.target.value}))}/></div>
      </div>
    </div>
  );
}

function SevenDayReset({ state, setState }) {
  const [openDay, setOpenDay] = useState(0);
  const done = Object.values(state.responses || {}).filter(value => typeof value === "string" && value.trim()).length;
  return (
    <div className="page">
      <div className="page-title">7-Day Reset</div>
      <div className="page-sub">Use when you've drifted or lost your bearing. One prompt per day. 10–15 minutes. No pressure — just honest reflection.</div>
      <div className="section" style={{ marginBottom:22 }}>
        <div className="section-title">Progress</div>
        <div style={{ display:"flex", gap:7, flexWrap:"wrap", marginBottom:10 }}>
          {RESET_DAYS.map((_,i) => {
            const d = !!(state.responses?.[i]?.trim());
            return (
              <button type="button" key={i} onClick={() => setOpenDay(i)} aria-label={`Open day ${i + 1}${d ? ", completed" : ""}`} aria-pressed={openDay === i} style={{ cursor:"pointer", width:42, height:42, borderRadius:8, background:d?"var(--gold)":"var(--surface2)", border:`1px solid ${d?"var(--gold)":"var(--border)"}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:700, color:d?"#0d1117":"var(--muted)", transition:"all 0.2s" }}>
                {d ? "✓" : i+1}
              </button>
            );
          })}
        </div>
        <div className="prog-bar"><div className="prog-fill" style={{ width:`${(done/7)*100}%` }}/></div>
        <div style={{ fontSize:11, color:"var(--muted)", marginTop:5 }}>{done} of 7 days complete</div>
      </div>
      {RESET_DAYS.map((day, i) => (
        <div key={i} className="day-card">
          <button type="button" className="day-hdr" onClick={() => setOpenDay(openDay === i ? -1 : i)} aria-expanded={openDay === i} style={{ width:"100%", border:0, background:"transparent", color:"inherit", textAlign:"left", padding:0 }}>
            <div className={`day-num${state.responses?.[i]?.trim()?" done":""}`}>{state.responses?.[i]?.trim() ? "✓" : i+1}</div>
            <div style={{ flex:1 }}>
              <div className="day-title-txt">Day {i+1}: {day.title}</div>
              <div style={{ fontSize:11, color:"var(--muted)", marginTop:1 }}>{state.responses?.[i]?.trim() ? "Complete" : "Tap to expand"}</div>
            </div>
            <div style={{ color:"var(--muted)", fontSize:14, marginLeft:8 }}>{openDay === i ? "▲" : "▼"}</div>
          </button>
          {openDay === i && (
            <>
              <div className="prompt-box">{day.prompt}</div>
              <label>Your reflection</label>
              <textarea placeholder="Write freely. No wrong answers." value={state.responses?.[i]||""} onChange={e=>setState(p=>({...p,responses:{...(p.responses||{}),[i]:e.target.value}}))} style={{ minHeight:110 }}/>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

function ActionBoard({ tasks, setTasks }) {
  const [title, setTitle] = useState("");
  const [area, setArea] = useState("growth");
  const [due, setDue] = useState("");
  const addTask = () => {
    const clean = title.trim();
    if (!clean) return;
    setTasks(current => [{ id: `${Date.now()}-${Math.random().toString(36).slice(2,7)}`, title: clean, area, due, done: false, createdAt: new Date().toISOString() }, ...current]);
    setTitle(""); setDue("");
  };
  const toggle = id => setTasks(current => current.map(task => task.id === id ? { ...task, done: !task.done } : task));
  const remove = id => setTasks(current => current.filter(task => task.id !== id));
  const completed = tasks.filter(t => t.done).length;
  return <div className="page">
    <div className="page-title">Action Tracker</div>
    <div className="page-sub">Turn intentions into visible commitments. Keep the list short, practical and connected to the life areas that matter.</div>
    <div className="section">
      <div className="section-title">Add an action</div>
      <div className="field"><label>What specific action will you take?</label><input type="text" value={title} onChange={e => setTitle(e.target.value)} onKeyDown={e => e.key === "Enter" && addTask()} placeholder="e.g. Contact three potential clients" /></div>
      <div className="row2">
        <div className="field"><label>Life area</label><select value={area} onChange={e => setArea(e.target.value)}>{LIFE_AREAS.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}</select></div>
        <div className="field"><label>Target date</label><input type="date" value={due} onChange={e => setDue(e.target.value)} /></div>
      </div>
      <button className="btn" onClick={addTask} disabled={!title.trim()}>＋ Add action</button>
    </div>
    <div className="section">
      <div className="area-header"><div><div className="section-title">Your commitments</div><div className="section-desc" style={{ marginBottom: 0 }}>{completed} of {tasks.length} completed</div></div><span className="tag amber">{tasks.length - completed} remaining</span></div>
      <div className="prog-bar"><div className="prog-fill" style={{ width: `${tasks.length ? completed / tasks.length * 100 : 0}%` }} /></div>
      {!tasks.length && <p style={{ color: "var(--muted)", fontSize: 13, marginTop: 18 }}>No actions yet. Add one small, concrete commitment above.</p>}
      {tasks.map(task => {
        const lifeArea = LIFE_AREAS.find(a => a.id === task.area);
        return <div className="task-row" key={task.id}>
          <input type="checkbox" checked={task.done} onChange={() => toggle(task.id)} aria-label={`Mark ${task.title} ${task.done ? "incomplete" : "complete"}`} />
          <div className="task-content"><div className={`task-title${task.done ? " task-done" : ""}`}>{task.title}</div><div className="task-meta">{lifeArea?.icon} {lifeArea?.name || "General"}{task.due ? ` · Due ${task.due}` : " · No date set"}</div></div>
          <button className="btn-ghost task-delete" onClick={() => remove(task.id)} aria-label={`Delete ${task.title}`}>Delete</button>
        </div>;
      })}
    </div>
  </div>;
}

// ── ROOT ──────────────────────────────────────────────────────────────────────

const TABS = [
  { id:"home", label:"🏠 Home" },
  { id:"scan", label:"📋 Life Scan" },
  { id:"map", label:"🗺️ Life Map" },
  { id:"compass", label:"🧭 Compass" },
  { id:"nextmove", label:"➡️ Next Move" },
  { id:"reset", label:"🔄 7-Day Reset" },
  { id:"actions", label:"✓ Actions" },
];

export default function App() {
  const [tab, setTab] = useState("home");
  const [showExport, setShowExport] = useState(false);
  const [importMessage, setImportMessage] = useState("");
  const [installPrompt, setInstallPrompt] = useState(null);
  const [canUndoRestore, setCanUndoRestore] = useState(() => {
    try { return Boolean(window.localStorage.getItem("nav_pre_restore_backup")); } catch { return false; }
  });

  useEffect(() => {
    const handleInstallPrompt = event => {
      event.preventDefault();
      setInstallPrompt(event);
    };
    const handleInstalled = () => setInstallPrompt(null);
    window.addEventListener("beforeinstallprompt", handleInstallPrompt);
    window.addEventListener("appinstalled", handleInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", handleInstallPrompt);
      window.removeEventListener("appinstalled", handleInstalled);
    };
  }, []);

  const installApp = async () => {
    if (!installPrompt) {
      setImportMessage("To install: open Chrome menu ⋮ and choose Install app or Add to Home screen.");
      return;
    }
    installPrompt.prompt();
    await installPrompt.userChoice;
    setInstallPrompt(null);
  };

  const [scan, setScan, scanStatus] = usePersisted("nav_scan", { scores: Object.fromEntries(LIFE_AREAS.map(a=>[a.id,5])), notes:{} });
  const [map, setMap, mapStatus] = usePersisted("nav_map", {});
  const [compass, setCompass, compassStatus] = usePersisted("nav_compass", {});
  const [nm, setNm, nmStatus] = usePersisted("nav_nm", {});
  const [reset, setReset, resetStatus] = usePersisted("nav_reset", {});
  const [tasks, setTasks, tasksStatus] = usePersisted("nav_tasks", []);

  useEffect(() => {
    if (navigator.storage?.persist) navigator.storage.persist().catch(() => {});
  }, []);

  const saveStatuses = [scanStatus, mapStatus, compassStatus, nmStatus, resetStatus, tasksStatus];
  const storageError = saveStatuses.includes("error");
  const allSaved = saveStatuses.every(status => status === "saved");
  const downloadBackup = () => {
    const backup = { app: "The Navigator", version: 1, exportedAt: new Date().toISOString(), deviceNote: "Local browser backup. Keep this file somewhere safe.", scan, map, compass, nm, reset, tasks };
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = `navigator-backup-${new Date().toISOString().slice(0,10)}.json`; a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const importBackup = async event => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      if (file.size > 10 * 1024 * 1024) throw new Error("Backup is larger than 10 MB. Choose a smaller Navigator backup.");
      const raw = JSON.parse(await file.text());
      const data = validateBackup(raw);
      if (!window.confirm("This backup will replace the information currently saved in this browser. A safety copy of your current information will be created first. Continue?")) return;
      const safetyCopy = { app: "The Navigator", version: 1, exportedAt: new Date().toISOString(), scan, map, compass, nm, reset, tasks };
      try {
        window.localStorage.setItem("nav_pre_restore_backup", JSON.stringify(safetyCopy));
        setCanUndoRestore(true);
      } catch (storageError) {
        throw new Error("Could not create a safety copy because browser storage is full or unavailable. Download a Backup first, then try again.");
      }
      setScan(data.scan); setMap(data.map); setCompass(data.compass); setNm(data.nm); setReset(data.reset); setTasks(data.tasks);
      setImportMessage("Backup validated and restored. A safety copy is available with Undo restore.");
    } catch (error) { setImportMessage(error.message || "Could not read this backup file."); }
    finally { event.target.value = ""; }
  };

  const undoRestore = () => {
    try {
      const saved = window.localStorage.getItem("nav_pre_restore_backup");
      if (!saved) throw new Error("No safety copy is available.");
      const data = validateBackup(JSON.parse(saved));
      if (!window.confirm("Restore the information that was saved immediately before your last restore?")) return;
      setScan(data.scan); setMap(data.map); setCompass(data.compass); setNm(data.nm); setReset(data.reset); setTasks(data.tasks);
      window.localStorage.removeItem("nav_pre_restore_backup");
      setCanUndoRestore(false);
      setImportMessage("Previous information restored successfully.");
    } catch (error) { setImportMessage(error.message || "Could not recover the previous information."); }
  };

  return (
    <>
      <style>{css}</style>
      <div className="app">
        <nav className="nav" aria-label="Main navigation">
          <div className="nav-brand">🧭 Navigator</div>
          {TABS.map(t => (
            <button type="button" key={t.id} className={`nav-tab${tab===t.id?" active":""}`} onClick={() => setTab(t.id)} aria-current={tab===t.id ? "page" : undefined}>{t.label}</button>
          ))}
          <div className="nav-right">
            <span className={`save-dot${allSaved?" ok":""}`} role="status" aria-live="polite" title={storageError ? "Browser storage may be unavailable or full. Download a backup and check browser storage settings." : undefined}>{storageError ? "⚠ Save failed" : allSaved ? "✓ Saved" : "Saving…"}</span>
            <button className="btn-ghost" onClick={installApp}>＋ Install</button>
            <button className="btn-ghost" onClick={downloadBackup}>Backup</button>
            <label className="btn-ghost" style={{ margin: 0, cursor: "pointer" }}>Restore<input type="file" accept="application/json,.json" onChange={importBackup} style={{ display: "none" }} /></label>
            {canUndoRestore && <button className="btn-ghost" onClick={undoRestore}>Undo restore</button>}
            <button className="btn-ghost" onClick={() => setShowExport(true)}>⬇ Export</button>
          </div>
        </nav>

        {tab === "home"     && <Home setTab={setTab} map={map}/> }
        {tab === "scan"     && <LifeScan state={scan} setState={setScan}/>}
        {tab === "map"      && <LifeMap state={map} setState={setMap}/>}
        {tab === "compass"  && <WeeklyCompass state={compass} setState={setCompass}/>}
        {tab === "nextmove" && <NextMove state={nm} setState={setNm}/>}
        {tab === "reset"    && <SevenDayReset state={reset} setState={setReset}/>}
        {tab === "actions"  && <ActionBoard tasks={tasks} setTasks={setTasks}/>}

        {importMessage && <div style={{ position:"fixed", bottom:90, left:16, zIndex:1001, maxWidth:"calc(100vw - 32px)", padding:"10px 14px", background:"var(--surface2)", border:"1px solid var(--border)", borderRadius:8, color:"var(--text)", fontSize:12 }} onClick={() => setImportMessage("")}>{importMessage} · tap to dismiss</div>}
        <AICoach tab={tab} scan={scan} map={map} compass={compass}/>

        {showExport && (
          <ExportModal onClose={() => setShowExport(false)}
            scan={scan} map={map} compass={compass} nm={nm} reset={reset} tasks={tasks}/>
        )}
      </div>
    </>
  );
}
