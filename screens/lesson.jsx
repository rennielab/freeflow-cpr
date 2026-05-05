/* Lesson — full-bleed vertical video (TikTok/Story style).
   Video fills the viewport. Content scrolls UP over the video.
   Top status + tab bar are hidden on this screen via app.jsx. */

function Lesson({ go, back, state, params }) {
  const course = COURSE_META[state.course || "adult"];
  const unit = params.unit || 5;

  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0.34);
  const [scrolled, setScrolled] = useState(0); // 0..1 how far user has pulled content up

  // Fake video progress
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setProgress(p => (p >= 1 ? 0 : p + 0.004)), 120);
    return () => clearInterval(id);
  }, [playing]);

  const onScroll = (e) => {
    const t = e.currentTarget.scrollTop;
    // 0..1 as user pulls content up across the first 60% of viewport
    const h = e.currentTarget.clientHeight;
    setScrolled(Math.min(1, t / (h * 0.6)));
  };

  return (
    <div style={{
      position: "absolute", inset: 0,
      background: "#000",
      overflow: "hidden",
    }}>
      {/* FULL-BLEED VIDEO LAYER (vertical, fills entire shell) */}
      <div style={{
        position: "absolute", inset: 0,
        background: `linear-gradient(180deg, var(--ink) 0%, ${course.hex} 100%)`,
        transform: `scale(${1 - scrolled * 0.04})`,
        transition: "transform 0.2s var(--ease)"
      }}>
        {/* Animated waveform "video" stand-in */}
        <svg viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice"
             style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.35 }}>
          <path d="M0 400 L80 400 L100 320 L130 520 L160 220 L185 600 L210 400 L260 400 L280 340 L310 480 L340 380 L400 400"
                fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>

        {/* Centered demonstration figure */}
        <div style={{
          position: "absolute", left: "50%", top: "42%",
          transform: "translate(-50%,-50%)",
          width: "70%", aspectRatio: "1/1.1",
          opacity: 1 - scrolled * 0.6
        }}>
          <DemoTorso course={state.course} pulse={playing} />
        </div>

        {/* Vignette */}
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(180deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.85) 100%)",
          pointerEvents: "none"
        }}/>
      </div>

      {/* Top chrome — back, unit chip, progress bar */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0,
        padding: "44px 16px 0",
        zIndex: 4,
        opacity: 1 - scrolled,
        transition: "opacity 0.15s var(--ease)",
        pointerEvents: scrolled > 0.9 ? "none" : "auto"
      }}>
        {/* progress segments (Stories style) */}
        <div style={{ display: "flex", gap: 4, padding: "0 4px" }}>
          {[0,1,2,3,4,5,6].map(i => (
            <div key={i} style={{ flex: 1, height: 3, borderRadius: 2, background: "rgba(255,255,255,0.25)", overflow: "hidden" }}>
              <div style={{
                height: "100%",
                width: i < unit - 1 ? "100%" : i === unit - 1 ? `${progress * 100}%` : "0%",
                background: "#fff"
              }}/>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 14, color: "#fff" }}>
          <button onClick={back} style={{
            width: 40, height: 40, borderRadius: 20,
            background: "rgba(0,0,0,0.35)", backdropFilter: "blur(12px)",
            display: "grid", placeItems: "center", color: "#fff"
          }}>
            <IconChevronLeft size={20}/>
          </button>
          <div style={{
            display: "flex", alignItems: "center", gap: 10,
            padding: "8px 14px", borderRadius: 999,
            background: "rgba(0,0,0,0.35)", backdropFilter: "blur(12px)",
          }}>
            <div className="dot" style={{ width: 8, height: 8, borderRadius: 4, background: course.hex }}/>
            <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.06em" }}>
              UNIT {String(unit).padStart(2,"0")} · {course.name.toUpperCase()}
            </span>
          </div>
          <button style={{
            width: 40, height: 40, borderRadius: 20,
            background: "rgba(0,0,0,0.35)", backdropFilter: "blur(12px)",
            display: "grid", placeItems: "center", color: "#fff"
          }}>
            <IconShare size={18}/>
          </button>
        </div>
      </div>

      {/* Right side action rail (TikTok-style) */}
      <div style={{
        position: "absolute", right: 12, bottom: 240,
        display: "flex", flexDirection: "column", gap: 22,
        alignItems: "center", zIndex: 4,
        color: "#fff",
        opacity: 1 - scrolled,
        transition: "opacity 0.15s var(--ease)"
      }}>
        <RailBtn icon={<IconHeart size={22}/>} label="2.4k" />
        <RailBtn icon={<IconCheck size={22}/>} label="Save" />
        <RailBtn icon={<IconShare size={20}/>} label="Share" />
        <RailBtn icon={<IconBolt size={22}/>} label="Drill" onClick={() => go("staysharp")} />
      </div>

      {/* Tap to play/pause */}
      <button onClick={() => setPlaying(p => !p)} style={{
        position: "absolute", left: 0, right: 0, top: "20%", height: "45%",
        zIndex: 2,
        opacity: playing ? 0 : 1,
        transition: "opacity 0.2s var(--ease)",
        display: "grid", placeItems: "center"
      }}>
        <div style={{
          width: 80, height: 80, borderRadius: 40,
          background: "rgba(0,0,0,0.5)", backdropFilter: "blur(12px)",
          display: "grid", placeItems: "center", color: "#fff"
        }}>
          <IconPlay size={28}/>
        </div>
      </button>

      {/* Scrollable content layer — full-height; first viewport is transparent so video shows through */}
      <div onScroll={onScroll} style={{
        position: "absolute", inset: 0,
        overflowY: "auto", overflowX: "hidden",
        zIndex: 3,
      }} className="lesson-scroll">
        {/* Spacer = exactly one viewport height. Video shows through. */}
        <div style={{ height: "100%", position: "relative", pointerEvents: "none" }}>
          {/* Bottom captions over video — title + creator */}
          <div style={{
            position: "absolute", bottom: 24, left: 20, right: 80,
            color: "#fff",
            opacity: 1 - scrolled * 1.5,
            pointerEvents: "auto"
          }}>
            <div className="eyebrow" style={{ color: course.hex }}>NOW PLAYING · 11:24</div>
            <h1 style={{
              fontSize: 32, fontWeight: 700, letterSpacing: "-0.025em",
              margin: "6px 0 8px", lineHeight: 1.0,
              textShadow: "0 2px 16px rgba(0,0,0,0.5)"
            }}>
              Two-rescuer CPR
            </h1>
            <div style={{ fontSize: 13, opacity: 0.85, display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 24, height: 24, borderRadius: 12, background: course.hex, display: "grid", placeItems: "center", color: "var(--ink)", fontSize: 11, fontWeight: 700 }}>WF</div>
              Winner Foundation · with Dr Sarah Kim
            </div>
            <div style={{
              display: "flex", alignItems: "center", gap: 10,
              marginTop: 16,
              padding: "10px 14px", borderRadius: 999,
              background: "rgba(255,255,255,0.15)", backdropFilter: "blur(12px)",
              width: "fit-content",
              animation: "bob 2.4s ease-in-out infinite"
            }}>
              <span style={{ fontSize: 12, fontWeight: 600 }}>Swipe up for unit details</span>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 11 V3 M3 7 L7 3 L11 7"/>
              </svg>
            </div>
          </div>
        </div>

        {/* Real content — appears as user scrolls up */}
        <div style={{
          background: "var(--bg)",
          borderRadius: "28px 28px 0 0",
          marginTop: -28,
          padding: "8px 0 140px",
          minHeight: "100%",
          position: "relative"
        }}>
          {/* drag handle */}
          <div style={{ width: 48, height: 5, borderRadius: 3, background: "var(--ink-12)", margin: "8px auto 18px" }}/>

          <div style={{ padding: "0 24px" }}>
            <div className="eyebrow">UNIT {String(unit).padStart(2,"0")} · IN PROGRESS</div>
            <h2 style={{ fontSize: 36, fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 0.98, margin: "8px 0 14px" }}>
              Two-rescuer CPR
            </h2>
            <p style={{ fontSize: 16, lineHeight: 1.45, color: "var(--fg-soft)", margin: 0 }}>
              When you've got help nearby, the rhythm changes. Switch every two minutes,
              keep compressions going through the swap, and call the count out loud.
            </p>

            {/* meta row */}
            <div style={{ display: "flex", gap: 8, marginTop: 18 }}>
              <div className="chip"><IconClock size={14}/> 11 min</div>
              <div className="chip"><IconStar size={14} style={{ color: "#E0B445" }}/> 4.9</div>
              <div className="chip">214k learners</div>
            </div>
          </div>

          {/* Chapter list */}
          <div style={{ padding: "28px 24px 0" }}>
            <div className="eyebrow" style={{ marginBottom: 12 }}>CHAPTERS</div>
            <div style={{ display: "grid", gap: 6 }}>
              {[
                { t: "When to switch from solo to two-rescuer", at: "0:00", done: true },
                { t: "Counting out loud — 'one and two and...'",  at: "2:14", done: true },
                { t: "The two-minute swap, without breaking rhythm", at: "5:48", current: true },
                { t: "Coordinating breaths when trained to give them", at: "8:22" },
              ].map((c, i) => (
                <button key={i} style={{
                  width: "100%", textAlign: "left",
                  background: c.current ? "var(--ink)" : "var(--surface)",
                  color: c.current ? "var(--cream)" : "var(--fg)",
                  border: "1px solid var(--line)",
                  borderRadius: 16, padding: "14px 16px",
                  display: "flex", alignItems: "center", gap: 12
                }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: 10,
                    background: c.done ? course.hex : c.current ? course.hex : "var(--ink-06)",
                    color: "var(--ink)",
                    display: "grid", placeItems: "center",
                    flexShrink: 0
                  }}>
                    {c.done ? <IconCheck size={16}/> : <IconPlay size={14}/>}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: "-0.005em" }}>{c.t}</div>
                    <div className="mono" style={{ fontSize: 11, opacity: 0.6, marginTop: 2 }}>{c.at}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div style={{ padding: "24px 24px 0", display: "grid", gap: 8 }}>
            <button className="btn btn-primary btn-block" onClick={() => setPlaying(true)}>
              <IconPlay size={16}/> Resume from 5:48
            </button>
            <button className="btn btn-ghost btn-block" onClick={() => go("staysharp")}>
              Skip — drill it instead
            </button>
          </div>

          {/* Up next */}
          <div style={{ padding: "28px 24px 0" }}>
            <div className="eyebrow" style={{ marginBottom: 10 }}>UP NEXT</div>
            <div style={{ display: "grid", gap: 10 }}>
              {[
                { n: 6, t: "Using an AED",        m: 10 },
                { n: 7, t: "When help arrives",   m: 7  },
              ].map(u => (
                <div key={u.n} style={{
                  display: "flex", alignItems: "center", gap: 12,
                  background: "var(--surface)", border: "1px solid var(--line)",
                  borderRadius: 16, padding: 12
                }}>
                  <div style={{
                    width: 64, height: 64, borderRadius: 12,
                    background: `linear-gradient(135deg, var(--ink) 0%, ${course.hex} 130%)`,
                    flexShrink: 0,
                    display: "grid", placeItems: "center", color: "#fff"
                  }}>
                    <IconPlay size={18}/>
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="eyebrow">UNIT {String(u.n).padStart(2,"0")}</div>
                    <div style={{ fontSize: 15, fontWeight: 600, marginTop: 2 }}>{u.t}</div>
                    <div style={{ fontSize: 11, color: "var(--fg-mute)", marginTop: 2 }}>{u.m} min</div>
                  </div>
                  <IconChevron size={18} style={{ opacity: 0.5 }}/>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function RailBtn({ icon, label, onClick }) {
  return (
    <button onClick={onClick} style={{
      display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
      color: "#fff"
    }}>
      <div style={{
        width: 46, height: 46, borderRadius: 23,
        background: "rgba(0,0,0,0.35)", backdropFilter: "blur(12px)",
        display: "grid", placeItems: "center"
      }}>{icon}</div>
      <div style={{ fontSize: 11, fontWeight: 600, textShadow: "0 1px 4px rgba(0,0,0,0.6)" }}>{label}</div>
    </button>
  );
}

function DemoTorso({ course, pulse }) {
  const tint = course === "infant" ? "var(--pink)"
            : course === "child"   ? "var(--mint)"
            : "var(--cyan)";
  return (
    <svg viewBox="0 0 200 220" width="100%" height="100%" style={{ display: "block" }}>
      <ellipse cx="100" cy="34" rx="24" ry="28" fill={tint}/>
      <path d="M40 92 Q62 70 100 70 Q138 70 160 92 L156 200 Q150 212 130 212 L70 212 Q50 212 44 200 Z"
            fill={tint} fillOpacity="0.5" stroke="#fff" strokeWidth="2"/>
      {/* hands at compression point */}
      <g transform="translate(100 132)">
        <ellipse cx="0" cy="0" rx="22" ry="14" fill="#fff" opacity="0.95"
          style={pulse ? { animation: "compress 0.55s var(--ease) infinite" } : null}/>
        <ellipse cx="0" cy="-4" rx="20" ry="11" fill="#fff" opacity="0.7"
          style={pulse ? { animation: "compress 0.55s var(--ease) infinite" } : null}/>
      </g>
    </svg>
  );
}

Object.assign(window, { Lesson });
