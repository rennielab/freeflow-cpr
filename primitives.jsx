/* Primitives — small shared pieces */

const StatusBar = ({ time = "9:41", dark }) => (
  <div className="statusbar">
    <span>{time}</span>
    <span className="indicators">
      <svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor">
        <rect x="0"  y="8" width="3" height="4"/>
        <rect x="5"  y="5" width="3" height="7"/>
        <rect x="10" y="2" width="3" height="10"/>
        <rect x="15" y="0" width="3" height="12"/>
      </svg>
      <svg width="26" height="12" viewBox="0 0 26 12" fill="none" stroke="currentColor" strokeWidth="1">
        <rect x="0.5" y="0.5" width="22" height="11" rx="3"/>
        <rect x="2"   y="2"   width="18" height="8"  rx="2" fill="currentColor" stroke="none"/>
        <rect x="23.5" y="4" width="2" height="4" rx="1" fill="currentColor" stroke="none"/>
      </svg>
    </span>
  </div>
);

/* PillNav — floating tab pill + separate floating SOS circle */
const PillNav = ({ active, onChange, onSOS, hideTabs }) => {
  const tabs = [
    { id: "home",     label: "Home",  Icon: IconHome  },
    { id: "learn",    label: "Learn", Icon: IconLearn },
    { id: "coach",    label: "Coach", Icon: IconCoach },
    { id: "aed",      label: "AED",   Icon: IconMap   },
    { id: "progress", label: "You",   Icon: IconUser, avatar: "https://i.pravatar.cc/96?img=12" },
  ];
  const HOLD_MS = 1500;
  const [holding, setHolding] = useState(false);
  const [progress, setProgress] = useState(0);
  const startRef = useRef(0);
  const rafRef = useRef(0);
  const triggeredRef = useRef(false);

  const tick = () => {
    const elapsed = performance.now() - startRef.current;
    const p = Math.min(1, elapsed / HOLD_MS);
    setProgress(p);
    if (p >= 1 && !triggeredRef.current) {
      triggeredRef.current = true;
      setHolding(false);
      setProgress(0);
      onSOS();
      return;
    }
    rafRef.current = requestAnimationFrame(tick);
  };
  const start = (e) => {
    e.preventDefault();
    triggeredRef.current = false;
    startRef.current = performance.now();
    setHolding(true);
    rafRef.current = requestAnimationFrame(tick);
  };
  const end = () => {
    cancelAnimationFrame(rafRef.current);
    setHolding(false);
    setProgress(0);
  };

  return (
    <div className="pillnav-wrap">
      {!hideTabs && (
        <div className="pillnav">
          {tabs.map(t => (
            <button key={t.id} className="pillnav-tab" data-active={active === t.id} onClick={() => onChange(t.id)} aria-label={t.label}>
              {t.avatar
                ? <div className="avatar" style={{ backgroundImage: `url(${t.avatar})` }} />
                : <t.Icon size={26}/>}
              <span className="pillnav-tab-label">{t.label.toUpperCase()}</span>
            </button>
          ))}
        </div>
      )}

      <button
        className="sos-fab"
        data-holding={holding}
        onPointerDown={start}
        onPointerUp={end}
        onPointerLeave={end}
        onPointerCancel={end}
        aria-label="SOS — hold to call 000"
      >
        <svg className="sos-fab-ring" viewBox="0 0 64 64">
          <circle cx="32" cy="32" r="29" fill="none" stroke="rgba(255,255,255,0.30)" strokeWidth="3"/>
          <circle cx="32" cy="32" r="29" fill="none" stroke="#fff" strokeWidth="3"
                  strokeDasharray={`${progress * 182} 182`}
                  strokeLinecap="round"
                  transform="rotate(-90 32 32)"/>
        </svg>
        <span className="sos-fab-label">SOS</span>
      </button>

      <div className="sos-fab-hint" data-active={holding}>
        {holding
          ? `Hold ${Math.max(0, Math.ceil((1 - progress) * 1.5).toFixed(0))}s to call 000`
          : "Hold for emergency"}
      </div>
    </div>
  );
};

const ScreenHeader = ({ eyebrow, title, action, onBack }) => (
  <div style={{ padding: "8px 24px 16px" }}>
    {onBack && (
      <button onClick={onBack} className="btn-ghost" style={{
        width: 40, height: 40, borderRadius: 20, display: "grid", placeItems: "center",
        background: "var(--ink-06)", marginBottom: 16
      }}>
        <IconChevronLeft size={20} />
      </button>
    )}
    {eyebrow && <div className="eyebrow" style={{ marginBottom: 8 }}>{eyebrow}</div>}
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 16 }}>
      <h1 className="h1" style={{ margin: 0 }}>{title}</h1>
      {action}
    </div>
  </div>
);

const Pill = ({ children, color, onClick }) => (
  <button className="chip" onClick={onClick} style={color ? { background: color, color: "var(--ink)" } : null}>
    {children}
  </button>
);

const Sparkline = ({ values = [3,5,4,7,6,8,5,9,7,10,8,11], height = 56, color = "var(--ink)" }) => {
  const w = 280;
  const max = Math.max(...values);
  const min = Math.min(...values);
  const range = max - min || 1;
  const stepX = w / (values.length - 1);
  const pts = values.map((v, i) => [i * stepX, height - ((v - min) / range) * (height - 8) - 4]);
  const path = pts.map((p, i) => (i === 0 ? `M ${p[0]} ${p[1]}` : `L ${p[0]} ${p[1]}`)).join(" ");
  const area = path + ` L ${w} ${height} L 0 ${height} Z`;
  return (
    <svg viewBox={`0 0 ${w} ${height}`} width="100%" preserveAspectRatio="none" style={{ display: "block" }}>
      <path d={area} fill={color} fillOpacity="0.10" />
      <path d={path} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {pts.map((p, i) => i === pts.length - 1 ? <circle key={i} cx={p[0]} cy={p[1]} r="4" fill={color} /> : null)}
    </svg>
  );
};

const COURSE_META = {
  adult:  { name: "Adult",  age: "9+",        color: "var(--cyan)",  hex: "#7ED9E1" },
  child:  { name: "Child",  age: "1\u20138",  color: "var(--mint)",  hex: "#8FE5C0" },
  infant: { name: "Infant", age: "<1",        color: "var(--pink)",  hex: "#F4B8CC" },
};

/* CourseBand — full-bleed audience identity. Tapping the band header expands an
   action drawer (Start training / Continue / Stay Sharp). */
const CourseBand = ({ course, onChange, onAction, eyebrow = "TRAINING TO SAVE", compact = false, expandable = true }) => {
  const meta = COURSE_META[course] || COURSE_META.adult;
  const [open, setOpen] = useState(true);

  return (
    <div style={{
      background: meta.hex,
      color: "var(--ink)",
      padding: compact ? "16px 24px 14px" : "18px 24px 16px",
      transition: "background .35s var(--ease)",
      position: "relative",
      overflow: "hidden",
    }}>
      <svg viewBox="0 0 400 80" preserveAspectRatio="none"
           style={{ position: "absolute", right: -20, top: 0, height: "100%", width: "60%", opacity: 0.18, pointerEvents: "none" }}>
        <path d="M0 40 L60 40 L75 18 L95 62 L115 8 L135 72 L155 40 L400 40"
              fill="none" stroke="var(--ink)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>

      <div style={{ position: "relative" }}>
        <div className="eyebrow" style={{ color: "var(--ink)", opacity: 0.7, marginBottom: 6 }}>{eyebrow}</div>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 12 }}>
          <div style={{ fontSize: compact ? 36 : 44, fontWeight: 700, letterSpacing: "-0.035em", lineHeight: 0.95 }}>
            {meta.name === "Adult" ? "an adult" : meta.name === "Child" ? "a child" : "an infant"}
          </div>
          <div className="mono" style={{ fontSize: 12, fontWeight: 600, opacity: 0.7, letterSpacing: "0.04em" }}>
            AGE {meta.age}
          </div>
        </div>

        <div style={{ display: "flex", gap: 6, marginTop: 14 }}>
          {Object.entries(COURSE_META).map(([k, v]) => {
            const active = k === course;
            return (
              <button key={k} onClick={() => { onChange(k); if (expandable) setOpen(true); }} style={{
                flex: 1,
                padding: "10px 8px",
                borderRadius: 999,
                background: active ? "var(--ink)" : "rgba(26,26,26,0.10)",
                color: active ? meta.hex : "var(--ink)",
                fontSize: 13, fontWeight: 600, letterSpacing: "-0.005em",
                transition: "background .2s var(--ease), color .2s var(--ease)"
              }}>{v.name}</button>
            );
          })}
        </div>

        {expandable && open && onAction && (
          <div style={{
            marginTop: 14,
            display: "grid", gap: 8,
            animation: "fadein .25s var(--ease) both"
          }}>
            <CourseAction onClick={() => onAction("start")}    label="Start training"        sub={`${meta.name} CPR · 7 units, ~70 min`} solid/>
            <CourseAction onClick={() => onAction("continue")} label="Pick up where you left" sub="Unit 5 · Two-rescuer CPR · 57%"/>
            <CourseAction onClick={() => onAction("staysharp")} label="Stay Sharp"           sub="30s daily drill · Day 23"/>
          </div>
        )}
      </div>
    </div>
  );
};

const CourseAction = ({ label, sub, onClick, solid }) => (
  <button onClick={onClick} style={{
    width: "100%", textAlign: "left",
    background: solid ? "var(--ink)" : "rgba(26,26,26,0.10)",
    color: solid ? "var(--cream)" : "var(--ink)",
    padding: "14px 16px",
    borderRadius: 16,
    border: "none", cursor: "pointer",
    display: "flex", alignItems: "center", gap: 12,
    transition: "transform .15s var(--ease)"
  }}>
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{ fontSize: 16, fontWeight: 600, letterSpacing: "-0.01em" }}>{label}</div>
      <div style={{ fontSize: 12, opacity: 0.7, marginTop: 2 }}>{sub}</div>
    </div>
    <IconChevron size={18} style={{ opacity: 0.7 }}/>
  </button>
);

Object.assign(window, {
  StatusBar, PillNav, ScreenHeader, Pill, Sparkline, COURSE_META, CourseBand
});
