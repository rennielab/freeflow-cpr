/* Stay Sharp — visual recall drill: tap where your hands go */

function StaySharp({ go, back, state }) {
  const course = COURSE_META[state.course || "adult"];
  const [phase, setPhase] = useState("ready"); // ready -> drill -> result
  const [tap, setTap] = useState(null);
  const [seconds, setSeconds] = useState(30);
  const [menuOpen, setMenuOpen] = useState(false);

  // correct zone for adult: roughly the lower half of sternum, slightly above center
  const target = state.course === "infant"
    ? { x: 50, y: 38, r: 9 }
    : state.course === "child"
    ? { x: 50, y: 46, r: 11 }
    : { x: 50, y: 48, r: 12 };

  useEffect(() => {
    if (phase !== "drill") return;
    if (seconds <= 0) { setPhase("result"); return; }
    const id = setTimeout(() => setSeconds(s => s - 1), 1000);
    return () => clearTimeout(id);
  }, [phase, seconds]);

  const onTorsoTap = (e) => {
    if (phase !== "drill" || tap) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setTap({ x, y });
    setTimeout(() => setPhase("result"), 600);
  };

  const correct = tap && Math.hypot(tap.x - target.x, tap.y - target.y) < target.r;

  if (phase === "ready") {
    return (
      <div style={{ height: "100%", display: "flex", flexDirection: "column", padding: "24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <button onClick={back} style={{
            width: 40, height: 40, borderRadius: 20, background: "var(--ink-06)",
            display: "grid", placeItems: "center"
          }} aria-label="Back">
            <IconChevronLeft size={20}/>
          </button>
          <button onClick={() => setMenuOpen(true)} style={{
            width: 40, height: 40, borderRadius: 20, background: "var(--ink-06)",
            display: "grid", placeItems: "center"
          }} aria-label="More">
            <IconMore size={20}/>
          </button>
        </div>

        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div className="eyebrow" style={{ color: "var(--brand-deep)" }}>STAY SHARP · DAY 23</div>
          <h1 className="h1" style={{ fontSize: 56, margin: "10px 0 16px", lineHeight: 0.9, letterSpacing: "-0.04em" }}>
            Where do your hands go?
          </h1>
          <p className="body" style={{ fontSize: 17 }}>
            Tap the spot on the body where you'd start chest compressions for an
            <span style={{ color: "var(--fg)", fontWeight: 600 }}> {course.name.toLowerCase()} </span>
            patient.
          </p>
          <div style={{ marginTop: 24, display: "flex", gap: 16, alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <IconClock size={16} style={{ color: "var(--fg-mute)" }} />
              <span className="mono" style={{ fontSize: 13, color: "var(--fg-mute)" }}>30s</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <IconTarget size={16} style={{ color: "var(--fg-mute)" }} />
              <span className="mono" style={{ fontSize: 13, color: "var(--fg-mute)" }}>1 tap</span>
            </div>
          </div>
        </div>

        <button className="btn btn-primary btn-block" onClick={() => setPhase("drill")} style={{ marginBottom: 88 }}>
          Start
        </button>

        {menuOpen && (
          <div className="modal-bg" onClick={() => setMenuOpen(false)}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
              <div className="eyebrow" style={{ marginBottom: 14 }}>STAY SHARP</div>
              <div style={{ display: "grid", gap: 4 }}>
                {[
                  { l: "Skip today",        sub: "Keep your streak frozen" },
                  { l: "Drill history",     sub: "Last 30 days" },
                  { l: "About Stay Sharp",  sub: "Why daily 30-second drills work" },
                  { l: "Reminder time",     sub: "Currently 7:30 am, weekdays" },
                ].map(o => (
                  <button key={o.l} onClick={() => setMenuOpen(false)} style={{
                    width: "100%", textAlign: "left",
                    padding: "14px 0", border: "none", background: "transparent",
                    cursor: "pointer", borderBottom: "1px solid var(--line)"
                  }}>
                    <div style={{ fontSize: 16, fontWeight: 600, letterSpacing: "-0.01em" }}>{o.l}</div>
                    <div style={{ fontSize: 12, color: "var(--fg-mute)", marginTop: 2 }}>{o.sub}</div>
                  </button>
                ))}
              </div>
              <button onClick={() => setMenuOpen(false)} style={{
                width: "100%", marginTop: 18, padding: 16, borderRadius: 999,
                background: "var(--ink-06)", color: "var(--fg)", border: "none",
                cursor: "pointer", fontSize: 15, fontWeight: 600
              }}>Cancel</button>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (phase === "drill") {
    return (
      <div style={{ height: "100%", display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "16px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div className="eyebrow">VISUAL RECALL</div>
          <div className="mono" style={{ fontSize: 16, fontWeight: 600 }}>0:{String(seconds).padStart(2,"0")}</div>
        </div>

        <div style={{ padding: "0 24px", flex: 1, display: "flex", flexDirection: "column" }}>
          <h2 className="h2" style={{ fontSize: 28, margin: 0, letterSpacing: "-0.02em" }}>
            Tap where compressions begin.
          </h2>
          <div style={{ flex: 1, position: "relative", marginTop: 16 }} onClick={onTorsoTap}>
            <Torso course={state.course} />
            {tap && (
              <div style={{
                position: "absolute",
                left: `${tap.x}%`, top: `${tap.y}%`,
                width: 28, height: 28, borderRadius: 14,
                background: correct ? "var(--mint)" : "var(--red)",
                transform: "translate(-50%,-50%)",
                border: "3px solid var(--ink)",
                pointerEvents: "none"
              }}/>
            )}
          </div>
        </div>

        <div style={{ padding: "0 24px 24px", textAlign: "center" }}>
          <div style={{ fontSize: 13, color: "var(--fg-mute)" }}>One tap. Trust your hands.</div>
        </div>
      </div>
    );
  }

  // result
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", padding: "24px" }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div className="eyebrow" style={{ color: correct ? "var(--mint-deep)" : "var(--red)" }}>
          {correct ? "CORRECT · NICE" : "ALMOST"}
        </div>
        <h1 className="h1" style={{ fontSize: 56, margin: "8px 0 0", lineHeight: 0.9 }}>
          {correct ? "Sharp." : "Closer."}
        </h1>
        <p className="body" style={{ fontSize: 17, marginTop: 14 }}>
          {correct
            ? "Centre of the chest, on the lower half of the sternum. That's the spot."
            : "The right spot is the centre of the chest, on the lower half of the sternum — between the nipples."}
        </p>

        <div style={{ position: "relative", aspectRatio: "1/1.2", marginTop: 16 }}>
          <Torso course={state.course} />
          <div style={{
            position: "absolute",
            left: `${target.x}%`, top: `${target.y}%`,
            width: 32, height: 32, borderRadius: 16,
            background: "var(--mint)",
            transform: "translate(-50%,-50%)",
            border: "3px solid var(--ink)",
            boxShadow: "0 0 0 8px rgba(143,229,192,0.35)"
          }}/>
          {tap && !correct && (
            <div style={{
              position: "absolute",
              left: `${tap.x}%`, top: `${tap.y}%`,
              width: 22, height: 22, borderRadius: 11,
              background: "var(--red)", opacity: 0.7,
              transform: "translate(-50%,-50%)"
            }}/>
          )}
        </div>

        <div style={{
          marginTop: 18, padding: "14px 16px", borderRadius: 16,
          background: "var(--ink)", color: "var(--cream)",
          display: "flex", alignItems: "center", gap: 10
        }}>
          <IconFlame size={18} style={{ color: "#E07A4F" }}/>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600 }}>{correct ? "24-day streak" : "Streak protected"}</div>
            <div style={{ fontSize: 11, opacity: 0.7 }}>
              {correct ? "Back tomorrow for day 25" : "Try the explainer below to lock it in"}
            </div>
          </div>
        </div>
      </div>

      <button className="btn btn-primary btn-block" onClick={() => go("home")} style={{ marginBottom: 88 }}>
        Done for today
      </button>
    </div>
  );
}

function Torso({ course }) {
  // simple stylised torso silhouette, course-tinted
  const tint = course === "infant" ? "var(--pink)"
            : course === "child"   ? "var(--mint)"
            : "var(--cyan)";
  return (
    <svg viewBox="0 0 200 240" width="100%" height="100%" style={{ display: "block" }}>
      {/* head */}
      <ellipse cx="100" cy="34" rx={course === "infant" ? 28 : 24} ry={course === "infant" ? 32 : 28} fill={tint} />
      {/* shoulders + torso */}
      <path d={course === "infant"
        ? "M40 90 Q60 70 100 70 Q140 70 160 90 L155 200 Q150 220 130 220 L70 220 Q50 220 45 200 Z"
        : course === "child"
        ? "M44 92 Q66 72 100 72 Q134 72 156 92 L150 210 Q146 226 128 226 L72 226 Q54 226 50 210 Z"
        : "M40 92 Q62 70 100 70 Q138 70 160 92 L156 220 Q150 232 130 232 L70 232 Q50 232 44 220 Z"
      } fill={tint} fillOpacity="0.55" stroke="var(--ink)" strokeWidth="2" />
      {/* sternum guideline */}
      <line x1="100" y1="78" x2="100" y2="160" stroke="var(--ink)" strokeWidth="1.5" strokeDasharray="3 4" opacity="0.5"/>
    </svg>
  );
}

Object.assign(window, { StaySharp });
