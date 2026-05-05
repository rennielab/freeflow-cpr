/* Learn — course overview + 7 unit grid */

function Learn({ go, state, setTweak }) {
  // Expose a stable setter so course tabs can change course
  useEffect(() => {
    window.__setFreeFlowCourse = (k) => setTweak("course", k);
    return () => { delete window.__setFreeFlowCourse; };
  }, [setTweak]);
  const course = COURSE_META[state.course || "adult"];
  const units = [
    { n: 1, t: "Recognise an emergency", min: 8,  done: true,  poster: "media/community-talk.jpg" },
    { n: 2, t: "Check, call, care",      min: 9,  done: true,  poster: "media/lifeguards-beach.jpg" },
    { n: 3, t: "Open the airway",        min: 10, done: true },
    { n: 4, t: "Compressions",           min: 12, done: true,  poster: "media/cpr-training-mat.jpg" },
    { n: 5, t: "Two-rescuer CPR",        min: 11, done: false, current: true, progress: 0.57, poster: "media/cpr-aed-trainer.jpg" },
    { n: 6, t: "Using an AED",           min: 10, done: false, poster: "media/aed-pads-hands.jpg" },
    { n: 7, t: "When help arrives",      min: 7,  done: false },
  ];

  return (
    <div style={{ paddingBottom: 120 }}>
      <ScreenHeader eyebrow="LEARN IN FULL" title={`${course.name} CPR`} />

      {/* COURSE BAND — full-bleed audience identity */}
      <div style={{ marginBottom: 8 }}>
        <window.CourseBand course={state.course || "adult"} onChange={(k) => setTweak("course", k)} eyebrow="LEARNING TO SAVE" compact />
      </div>

      {/* Big progress block */}
      <div style={{ padding: "24px 24px 0" }}>
        <div style={{
          background: course.hex,
          color: "var(--ink)",
          borderRadius: 28,
          padding: "24px",
          position: "relative",
          overflow: "hidden"
        }}>
          <div className="eyebrow" style={{ color: "var(--ink)" }}>YOUR PROGRESS</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginTop: 6 }}>
            <div className="mono" style={{ fontSize: 64, fontWeight: 700, letterSpacing: "-0.04em", lineHeight: 0.9 }}>4</div>
            <div style={{ fontSize: 22, fontWeight: 600, opacity: 0.6 }}>/ 7</div>
          </div>
          <div style={{ fontSize: 14, marginTop: 8, opacity: 0.8 }}>
            Finish 3 more to unlock your certificate
          </div>
          <div style={{ marginTop: 18, display: "flex", gap: 4 }}>
            {Array.from({length: 7}).map((_, i) => (
              <div key={i} style={{
                flex: 1, height: 4, borderRadius: 2,
                background: i < 4 ? "var(--ink)" : "rgba(26,26,26,0.18)"
              }}/>
            ))}
          </div>
        </div>
      </div>

      {/* Continue card with real footage */}
      <div style={{ padding: "20px 24px 0" }}>
        <div className="eyebrow" style={{ marginBottom: 10 }}>CONTINUE WHERE YOU LEFT OFF</div>
        <button
          onClick={() => go("lesson", { unit: 5 })}
          style={{
            width: "100%", textAlign: "left", border: "none", cursor: "pointer",
            borderRadius: 24, overflow: "hidden", padding: 0,
            position: "relative", aspectRatio: "16/10",
            background: "var(--ink)"
          }}>
          <img src="media/cpr-aed-trainer.jpg" alt="" style={{
            position: "absolute", inset: 0, width: "100%", height: "100%",
            objectFit: "cover"
          }}/>
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(180deg, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.05) 35%, rgba(0,0,0,0.85) 100%)"
          }}/>

          {/* Play button - center */}
          <div style={{
            position: "absolute", top: "50%", left: "50%",
            transform: "translate(-50%, -50%)",
            width: 76, height: 76, borderRadius: 38,
            background: "rgba(255,255,255,0.95)",
            display: "grid", placeItems: "center",
            boxShadow: "0 8px 32px rgba(0,0,0,0.35)"
          }}>
            <IconPlay size={32} style={{ color: "var(--ink)", marginLeft: 4 }}/>
          </div>

          {/* Top-left chip */}
          <div style={{
            position: "absolute", top: 16, left: 16,
            display: "flex", gap: 6,
            padding: "6px 12px", borderRadius: 999,
            background: "rgba(0,0,0,0.5)", color: "var(--cream)",
            backdropFilter: "blur(8px)",
            fontSize: 10, fontWeight: 700, letterSpacing: "0.12em",
            fontFamily: "var(--font-mono)"
          }}>
            UNIT 05 · 11 MIN
          </div>

          {/* Bottom-left content */}
          <div style={{
            position: "absolute", left: 20, right: 20, bottom: 18,
            color: "var(--cream)"
          }}>
            <div style={{
              fontSize: 22, fontWeight: 700, letterSpacing: "-0.025em",
              lineHeight: 1.1, textShadow: "0 1px 12px rgba(0,0,0,0.45)"
            }}>
              Two-rescuer CPR
            </div>
            <div style={{ marginTop: 10, height: 4, borderRadius: 2, background: "rgba(255,255,255,0.25)", overflow: "hidden" }}>
              <div style={{ width: "57%", height: "100%", background: "var(--brand)" }}/>
            </div>
            <div style={{
              fontSize: 11, opacity: 0.85, marginTop: 6,
              fontFamily: "var(--font-mono)", letterSpacing: "0.04em"
            }}>
              57% · 5 MIN LEFT
            </div>
          </div>
        </button>
      </div>

      {/* Units list */}
      <div style={{ padding: "24px 24px 0" }}>
        <div className="eyebrow" style={{ marginBottom: 12 }}>SEVEN UNITS · ~70 MIN TOTAL</div>
        <div style={{ display: "grid", gap: 8 }}>
          {units.map(u => (
            <button key={u.n}
              onClick={() => go("lesson", { unit: u.n })}
              style={{
                width: "100%", textAlign: "left",
                background: u.current ? "var(--ink)" : "var(--surface)",
                color: u.current ? "var(--cream)" : "var(--fg)",
                border: "1px solid var(--line)",
                borderRadius: 20, padding: "16px 18px",
                display: "flex", alignItems: "center", gap: 14
              }}>
              <div style={{
                width: 44, height: 44, borderRadius: 14,
                background: u.done ? course.hex : (u.current ? "var(--accent)" : "var(--ink-06)"),
                color: "var(--ink)",
                display: "grid", placeItems: "center", flexShrink: 0,
                fontWeight: 700,
                position: "relative", overflow: "hidden"
              }}>
                {u.poster ? (
                  <>
                    <img src={u.poster} alt="" style={{
                      position: "absolute", inset: 0, width: "100%", height: "100%",
                      objectFit: "cover"
                    }}/>
                    <div style={{
                      position: "absolute", inset: 0,
                      background: u.done
                        ? `linear-gradient(180deg, rgba(0,0,0,0.3), rgba(0,0,0,0.55))`
                        : (u.current ? "rgba(212,184,116,0.55)" : "rgba(0,0,0,0.35)")
                    }}/>
                    <div style={{
                      position: "relative", zIndex: 1,
                      color: u.current ? "var(--ink)" : "var(--cream)"
                    }}>
                      {u.done ? <IconCheck size={20} /> : (
                        u.current ? <IconPlay size={18} style={{ marginLeft: 2 }}/> :
                        <span className="mono" style={{ fontSize: 14, fontWeight: 700 }}>{String(u.n).padStart(2,"0")}</span>
                      )}
                    </div>
                  </>
                ) : (
                  u.done ? <IconCheck size={20} /> : (
                    <span className="mono" style={{ fontSize: 16 }}>{String(u.n).padStart(2,"0")}</span>
                  )
                )}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 17, fontWeight: 600, letterSpacing: "-0.01em" }}>{u.t}</div>
                <div style={{ fontSize: 12, opacity: 0.65, marginTop: 2 }}>
                  {u.done ? "Complete" : u.current ? `In progress · ${Math.round(u.progress*100)}%` : `${u.min} min`}
                </div>
              </div>
              {u.current ? <IconPlay size={18} /> : <IconChevron size={18} style={{ opacity: 0.5 }} />}
            </button>
          ))}
        </div>
      </div>

      {/* Cert preview */}
      <div style={{ padding: "20px 24px 0" }}>
        <div className="card" style={{ display: "flex", gap: 14, alignItems: "center" }}>
          <div style={{ width: 48, height: 48, borderRadius: 14, background: "var(--ink-06)", display: "grid", placeItems: "center" }}>
            <IconShield size={22} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 15, fontWeight: 600 }}>Certificate of completion</div>
            <div style={{ fontSize: 12, color: "var(--fg-mute)" }}>Recognised by Australian Resus Council</div>
          </div>
          <IconLock size={18} style={{ opacity: 0.5 }}/>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { Learn });
