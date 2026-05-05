/* Home — daily entry point. Stay Sharp + course filter + Foundation Story + About/Donate. */

function Home({ go, state, setTweak }) {
  const course = COURSE_META[state.course || "adult"];
  const today = new Date().toLocaleDateString("en-AU", { weekday: "long", day: "numeric", month: "long" });
  const streak = 23;
  const [story, setStory] = useState(null); // "dave" | "about" | null

  return (
    <div style={{ paddingBottom: 120 }}>
      {/* Top row */}
      <div style={{ padding: "8px 24px 0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div className="eyebrow">{today.toUpperCase()}</div>
          <div style={{ fontSize: 16, fontWeight: 600, marginTop: 4 }}>Hi, Ben</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", borderRadius: 999, background: "var(--ink-06)" }}>
          <IconFlame size={16} style={{ color: "#E07A4F" }} />
          <span className="mono" style={{ fontWeight: 600, fontSize: 14 }}>{streak}</span>
        </div>
      </div>

      {/* COURSE BAND — full-bleed audience identity + action drawer */}
      <div style={{ marginTop: 16 }}>
        <window.CourseBand
          course={state.course || "adult"}
          onChange={(k) => setTweak("course", k)}
          onAction={(a) => {
            if (a === "start" || a === "continue") go("learn");
            else if (a === "staysharp") go("staysharp");
          }}
        />
      </div>

      {/* HERO — Stay Sharp */}
      <div style={{ padding: "16px 16px 0" }}>
        <button onClick={() => go("staysharp")} style={{
          width: "100%", textAlign: "left",
          background: "var(--ink)", color: "var(--cream)",
          borderRadius: 28, padding: "26px 24px 24px",
          position: "relative", overflow: "hidden",
        }}>
          <div style={{ position: "absolute", inset: 0, opacity: 0.18, pointerEvents: "none" }}>
            <BgPulse color="var(--brand)" />
          </div>
          <div style={{ position: "relative" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div className="eyebrow" style={{ color: "var(--brand)" }}>TODAY · STAY SHARP</div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, opacity: 0.7 }}>
                <IconClock size={14} /> 30s
              </div>
            </div>
            <div style={{ fontSize: 40, fontWeight: 700, letterSpacing: "-0.035em", lineHeight: 0.95, marginTop: 18 }}>
              Where do<br/>your hands go?
            </div>
            <div style={{ fontSize: 14, opacity: 0.7, marginTop: 12, letterSpacing: "-0.005em" }}>
              Visual recall — {course.name.toLowerCase()} compressions
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 32 }}>
              <div style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                background: "var(--brand)", color: "var(--ink)",
                padding: "12px 18px", borderRadius: 999,
                fontSize: 15, fontWeight: 600
              }}>
                <IconPlay size={14} /> Start drill
              </div>
              <span className="waveform" style={{ color: "var(--brand)", height: 36 }}>
                {Array.from({length:8}).map((_,i) => <span key={i}/>)}
              </span>
            </div>
          </div>
        </button>
      </div>

      {/* DAVE'S STORY — full-bleed video card */}
      <div style={{ padding: "16px 16px 0" }}>
        <button onClick={() => setStory("dave")} style={{
          width: "100%", textAlign: "left",
          background: "#0d0d0d", color: "#fff",
          borderRadius: 28, padding: 0,
          aspectRatio: "4/5",
          position: "relative", overflow: "hidden"
        }}>
          {/* video poster — Dave portrait */}
          <div style={{ position: "absolute", inset: 0 }}>
            <img src="media/dave-portrait.jpg" alt="" style={{
              position: "absolute", inset: 0, width: "100%", height: "100%",
              objectFit: "cover"
            }}/>
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.05) 30%, rgba(0,0,0,0.05) 50%, rgba(0,0,0,0.92) 100%)" }}/>
          </div>

          {/* top */}
          <div style={{ position: "absolute", top: 16, left: 16, right: 16, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ padding: "6px 12px", borderRadius: 999, background: "rgba(255,255,255,0.18)", backdropFilter: "blur(10px)", fontSize: 11, fontWeight: 700, letterSpacing: "0.06em" }}>
              THE WINNER FOUNDATION STORY
            </div>
            <div className="mono" style={{ fontSize: 11, opacity: 0.85 }}>4:12</div>
          </div>

          {/* play */}
          <div style={{
            position: "absolute", left: "50%", top: "50%",
            transform: "translate(-50%,-50%)",
            width: 76, height: 76, borderRadius: 38,
            background: "var(--brand)", color: "var(--ink)",
            display: "grid", placeItems: "center",
            boxShadow: "0 16px 40px rgba(0,0,0,0.5)"
          }}>
            <IconPlay size={28}/>
          </div>

          {/* bottom */}
          <div style={{ position: "absolute", bottom: 18, left: 20, right: 20 }}>
            <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: "-0.025em", lineHeight: 1.05 }}>
              Why we built this.<br/>Dave's story.
            </div>
            <div style={{ fontSize: 13, opacity: 0.8, marginTop: 6, letterSpacing: "-0.005em" }}>
              He was 41. His daughter was nine. The bystander knew CPR.
            </div>
          </div>
        </button>
      </div>

      {/* Continue learning */}
      <div style={{ padding: "20px 24px 0" }}>
        <div className="eyebrow" style={{ marginBottom: 8 }}>{course.name.toUpperCase()} CPR · 4 OF 7</div>
        <button onClick={() => go("lesson", { unit: 5 })} style={{
          width: "100%",
          background: "var(--surface)", borderRadius: 24, padding: 18,
          border: "1px solid var(--line)",
          textAlign: "left",
          display: "flex", alignItems: "center", gap: 14
        }}>
          <div style={{
            width: 56, height: 56, borderRadius: 18, background: "var(--brand)",
            display: "grid", placeItems: "center", color: "var(--ink)", flexShrink: 0
          }}>
            <IconPlay size={20} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="eyebrow">CONTINUE LEARNING</div>
            <div style={{ fontSize: 18, fontWeight: 600, letterSpacing: "-0.015em", marginTop: 2 }}>
              Unit 5 · Two-rescuer CPR
            </div>
            <div style={{ marginTop: 10 }}>
              <div className="bar"><i style={{ width: "57%" }} /></div>
            </div>
          </div>
          <IconChevron size={20} />
        </button>
      </div>

      {/* ABOUT + DONATE — short video */}
      <div style={{ padding: "20px 16px 0" }}>
        <button onClick={() => setStory("about")} style={{
          width: "100%", textAlign: "left",
          background: "var(--brand)", color: "var(--ink)",
          borderRadius: 28, padding: "20px 22px",
          position: "relative", overflow: "hidden",
          display: "flex", gap: 16, alignItems: "stretch"
        }}>
          {/* video thumb */}
          <div style={{
            width: 96, flexShrink: 0,
            borderRadius: 18, background: "var(--ink)",
            position: "relative", overflow: "hidden"
          }}>
            <img src="media/coast-aerial.jpg" alt="" style={{
              position: "absolute", inset: 0, width: "100%", height: "100%",
              objectFit: "cover"
            }}/>
            <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.35)" }}/>
            <div style={{
              position: "absolute", inset: 0,
              display: "grid", placeItems: "center"
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: 18,
                background: "var(--brand)", color: "var(--ink)",
                display: "grid", placeItems: "center"
              }}>
                <IconPlay size={14}/>
              </div>
            </div>
            <div className="mono" style={{ position: "absolute", bottom: 6, right: 8, fontSize: 10, color: "#fff", opacity: 0.9 }}>1:48</div>
          </div>
          <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <div className="eyebrow" style={{ color: "var(--ink)", opacity: 0.7 }}>ABOUT &amp; DONATE</div>
              <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.025em", marginTop: 6, lineHeight: 1.05 }}>
                Where every<br/>dollar goes.
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
              <div style={{
                display: "inline-flex", alignItems: "center", gap: 6,
                padding: "8px 14px", borderRadius: 999,
                background: "var(--ink)", color: "var(--cream)",
                fontSize: 13, fontWeight: 600
              }}>
                <IconHeart size={12}/> Donate
              </div>
              <IconChevron size={18}/>
            </div>
          </div>
        </button>
      </div>

      {/* Live mission strip */}
      <div style={{ padding: "20px 24px 0" }}>
        <div className="eyebrow" style={{ marginBottom: 8 }}>LIVE MISSION</div>
        <button onClick={() => go("coverage")} style={{
          width: "100%", textAlign: "left",
          background: "var(--cream)", border: "1px solid var(--line)",
          borderRadius: 24, padding: "18px 20px",
          position: "relative", overflow: "hidden"
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1 }} className="mono">
                742,318
              </div>
              <div style={{ fontSize: 13, color: "var(--fg-soft)", marginTop: 4, letterSpacing: "-0.005em" }}>
                Australians trained · 74% to a million
              </div>
            </div>
            <IconChevron size={20} style={{ marginTop: 6 }} />
          </div>
          <div style={{ marginTop: 14 }}>
            <div className="bar" style={{ height: 8 }}><i style={{ width: "74%", background: "var(--ink)" }} /></div>
          </div>
          <div style={{ marginTop: 10, display: "flex", justifyContent: "space-between", fontSize: 11, color: "var(--fg-mute)", fontFamily: "var(--font-mono)" }}>
            <span>2024</span><span>2030</span>
          </div>
        </button>
      </div>

      {/* Quick links */}
      <div style={{ padding: "20px 24px 0", display: "grid", gap: 10, gridTemplateColumns: "1fr 1fr" }}>
        <QuickTile onClick={() => go("aed")} icon={<IconAED size={22} />} title="AEDs near me" sub="3 within 800m" tint="var(--brand)" />
        <QuickTile onClick={() => go("stories")} icon={<IconHeart size={20} />} title="Stories" sub="14 saves this week" tint="var(--cream)" />
      </div>

      {/* This week */}
      <div style={{ padding: "20px 24px 0" }}>
        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <div>
              <div className="eyebrow">YOUR WEEK</div>
              <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.02em", marginTop: 2 }}>6 days · 4m 12s</div>
            </div>
            <div style={{ fontSize: 12, color: "var(--fg-mute)" }}>S M T W T F S</div>
          </div>
          <div style={{ marginTop: 8 }}>
            <Sparkline values={[2,4,3,5,4,6,7]} color="var(--brand-deep)" />
          </div>
        </div>
      </div>

      {story && <VideoOverlay kind={story} onClose={() => setStory(null)} />}
    </div>
  );
}

function QuickTile({ icon, title, sub, tint, onClick }) {
  return (
    <button onClick={onClick} style={{
      background: "var(--surface)", borderRadius: 22, padding: 16,
      border: "1px solid var(--line)", textAlign: "left",
      display: "flex", flexDirection: "column", gap: 14, minHeight: 120
    }}>
      <div style={{
        width: 40, height: 40, borderRadius: 12,
        background: tint, color: "var(--ink)",
        display: "grid", placeItems: "center"
      }}>{icon}</div>
      <div>
        <div style={{ fontSize: 16, fontWeight: 600, letterSpacing: "-0.01em" }}>{title}</div>
        <div style={{ fontSize: 12, color: "var(--fg-mute)", marginTop: 2 }}>{sub}</div>
      </div>
    </button>
  );
}

function BgPulse({ color }) {
  return (
    <svg viewBox="0 0 400 240" preserveAspectRatio="none" width="100%" height="100%">
      <path d="M0 120 L80 120 L100 80 L130 160 L160 40 L185 200 L210 120 L400 120"
            fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function VideoOverlay({ kind, onClose }) {
  const isAbout = kind === "about";
  return (
    <div style={{
      position: "absolute", inset: 0, zIndex: 30,
      background: "#000", color: "#fff",
      display: "flex", flexDirection: "column",
      animation: "fadein .25s var(--ease) both"
    }}>
      {/* video stage */}
      <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
        <img
          src={isAbout ? "media/coast-aerial.jpg" : "media/dave-portrait.jpg"}
          alt=""
          style={{
            position: "absolute", inset: 0, width: "100%", height: "100%",
            objectFit: "cover"
          }}
        />
        {/* gradient scrim for legibility */}
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.05) 22%, rgba(0,0,0,0.05) 50%, rgba(0,0,0,0.85) 100%)"
        }}/>

        {/* top bar */}
        <div style={{ position: "absolute", top: 44, left: 16, right: 16, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <button onClick={onClose} style={{
            width: 40, height: 40, borderRadius: 20,
            background: "rgba(0,0,0,0.4)", backdropFilter: "blur(10px)",
            display: "grid", placeItems: "center", color: "#fff"
          }}><IconClose size={20}/></button>
          <div style={{ padding: "6px 12px", borderRadius: 999, background: "rgba(0,0,0,0.4)", backdropFilter: "blur(10px)", fontSize: 11, fontWeight: 700, letterSpacing: "0.06em" }}>
            {isAbout ? "ABOUT THE FOUNDATION" : "DAVE'S STORY"}
          </div>
          <button style={{ width: 40, height: 40, borderRadius: 20, background: "rgba(0,0,0,0.4)", backdropFilter: "blur(10px)", display: "grid", placeItems: "center", color: "#fff" }}>
            <IconShare size={18}/>
          </button>
        </div>

        {/* play */}
        <div style={{
          position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)",
          width: 88, height: 88, borderRadius: 44,
          background: "rgba(255,255,255,0.18)", backdropFilter: "blur(14px)",
          display: "grid", placeItems: "center", color: "#fff"
        }}>
          <IconPlay size={32}/>
        </div>

        {/* caption */}
        <div style={{ position: "absolute", bottom: 24, left: 20, right: 20 }}>
          <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: "-0.025em", lineHeight: 1.05 }}>
            {isAbout ? "Where every dollar goes." : "He was 41. She was nine."}
          </div>
          <div style={{ fontSize: 14, opacity: 0.85, marginTop: 8, letterSpacing: "-0.005em" }}>
            {isAbout ? "1:48 · Winner Foundation 2026" : "4:12 · The Winner Foundation Story"}
          </div>
        </div>
      </div>

      {/* bottom — different per video */}
      {isAbout ? (
        <div style={{ padding: "20px 20px 32px", background: "#000" }}>
          <div style={{ display: "grid", gap: 10, gridTemplateColumns: "1fr 1fr 1fr", marginBottom: 16 }}>
            {[["89¢", "to programs"], ["7¢", "to ops"], ["4¢", "to growth"]].map(([n,l],i) => (
              <div key={i} style={{ background: "rgba(255,255,255,0.06)", borderRadius: 16, padding: "12px 14px" }}>
                <div className="mono" style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.02em" }}>{n}</div>
                <div style={{ fontSize: 11, opacity: 0.7, marginTop: 2 }}>{l}</div>
              </div>
            ))}
          </div>
          <button style={{
            width: "100%", padding: "18px", borderRadius: 999,
            background: "var(--brand)", color: "var(--ink)",
            fontSize: 16, fontWeight: 600, letterSpacing: "-0.005em",
            display: "flex", alignItems: "center", justifyContent: "center", gap: 8
          }}>
            <IconHeart size={16}/> Donate to Winner Foundation
          </button>
        </div>
      ) : (
        <div style={{ padding: "16px 20px 32px", background: "#000" }}>
          <div style={{ display: "flex", gap: 8 }}>
            <button style={{ flex: 1, padding: "14px", borderRadius: 999, background: "rgba(255,255,255,0.1)", color: "#fff", fontSize: 14, fontWeight: 600 }}>
              Share Dave's story
            </button>
            <button style={{ flex: 1, padding: "14px", borderRadius: 999, background: "var(--brand)", color: "var(--ink)", fontSize: 14, fontWeight: 600 }}>
              <IconHeart size={14}/> Donate
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

Object.assign(window, { Home });
