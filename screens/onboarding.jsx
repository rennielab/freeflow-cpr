/* Onboarding — bold welcome → mission framing → course pick.
   System: 28px corners on all primary cards/CTAs, 24px content padding,
   uniform letter-spacing, consistent vertical rhythm, register/login at hero bottom. */

const PAD_X = 24;
const RADIUS = 28;
const RADIUS_SM = 18;

function Onboarding({ go, state, setTweak }) {
  const [step, setStep] = useState(0);

  const slides = [
    {
      key: "hero",
      render: () => (
        <div className="ob-page" style={{
          padding: 0, position: "absolute", inset: 0, overflow: "hidden",
          background: "var(--ink)"
        }}>
          {/* Full-bleed coastal hero photo */}
          <img src="media/coast-aerial.jpg" alt="" style={{
            position: "absolute", inset: 0, width: "100%", height: "100%",
            objectFit: "cover", opacity: 0.75
          }}/>
          {/* Cream→transparent→ink gradient for legibility + brand connection */}
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(180deg, rgba(242,235,221,0.0) 0%, rgba(242,235,221,0.0) 35%, rgba(31,29,28,0.55) 60%, rgba(31,29,28,0.95) 100%)"
          }}/>
          {/* Subtle vignette top */}
          <div style={{
            position: "absolute", top: 0, left: 0, right: 0, height: 120,
            background: "linear-gradient(180deg, rgba(31,29,28,0.5) 0%, transparent 100%)"
          }}/>

          <div style={{
            position: "relative", zIndex: 1,
            display: "flex", flexDirection: "column",
            justifyContent: "flex-end",
            height: "100%", minHeight: "100%",
            padding: "20px 24px 28px",
            gap: 24
          }}>
            <div style={{
              position: "absolute", top: 20, left: 24, right: 24,
              display: "flex", justifyContent: "flex-start"
            }}>
              <img src="media/winner-logo.png" alt="Winner Foundation"
                style={{
                  height: 22, width: "auto", display: "block",
                  opacity: 0.85
                }}/>
            </div>

            <div style={{ color: "var(--cream)" }}>
              <h1 style={{
                fontSize: 64, lineHeight: 0.9, margin: 0,
                letterSpacing: "-0.045em", fontWeight: 700,
                color: "var(--cream)",
                whiteSpace: "nowrap"
              }}>
                FreeFlow <span style={{ color: "var(--brand)" }}>CPR</span>
              </h1>
              <div style={{
                fontSize: 11, fontFamily: "var(--font-mono)",
                letterSpacing: "0.16em", marginTop: 14,
                opacity: 0.7, color: "var(--cream)",
                textTransform: "uppercase"
              }}>
                A Winner Foundation initiative
              </div>
              <p style={{
                fontSize: 24, margin: "22px 0 0",
                letterSpacing: "-0.018em", lineHeight: 1.15, maxWidth: 340,
                color: "var(--cream)", textShadow: "0 1px 12px rgba(0,0,0,0.35)"
              }}>
                Learn CPR once.<br/>
                <span style={{ color: "var(--brand)" }}>Keep it alive.</span>
              </p>
              <div style={{
                fontSize: 12, fontFamily: "var(--font-mono)",
                letterSpacing: "0.14em", marginTop: 18,
                opacity: 0.7, color: "var(--cream)"
              }}>
                COLEDALE · NSW
              </div>
            </div>

            <div style={{ marginTop: 4, display: "grid", gap: 10 }}>
              <button className="ob-cta"
                onClick={() => setStep(1)}
                style={{ background: "var(--brand)", color: "var(--ink)" }}>
                Create account
              </button>
              <button className="ob-cta ob-cta--ghost"
                onClick={() => go("login")}
                style={{
                  background: "rgba(242,235,221,0.1)",
                  color: "var(--cream)",
                  backdropFilter: "blur(8px)",
                  border: "1px solid rgba(242,235,221,0.2)"
                }}>
                I already have an account
              </button>
              <p style={{
                fontSize: 11, lineHeight: 1.4,
                color: "rgba(242,235,221,0.65)",
                textAlign: "center", margin: "4px 8px 0",
                letterSpacing: "-0.005em"
              }}>
                By continuing you agree to our Terms and Privacy Policy.
              </p>
            </div>
          </div>
        </div>
      )
    },

    {
      key: "mission",
      render: () => (
        <div className="ob-page">
          <div className="ob-top"><div className="eyebrow">THE MISSION</div></div>
          <div className="ob-mid" style={{ gap: 32 }}>
            <h2 style={{
              fontSize: 46, margin: 0, lineHeight: 0.94,
              letterSpacing: "-0.035em", fontWeight: 700
            }}>
              One million Australians.<br/>
              <span style={{ color: "var(--brand-deep)" }}>Trained by 2030.</span>
            </h2>
            <div style={{ display: "grid", gap: 14 }}>
              <FactRow n="71%"  t="of cardiac arrests happen at home" />
              <FactRow n="3×"   t="survival when CPR starts in the first minute" />
              <FactRow n="12mo" t="until most people forget what they learned" />
            </div>
          </div>
          <div className="ob-bot">
            <button className="ob-cta" onClick={() => setStep(2)}
              style={{ background: "var(--brand)", color: "var(--ink)" }}>
              That's why we're here
            </button>
          </div>
        </div>
      )
    },

    {
      key: "course",
      render: () => (
        <div className="ob-page">
          <div className="ob-top">
            <div className="eyebrow">START WITH</div>
            <h2 style={{
              fontSize: 40, margin: "10px 0 0", lineHeight: 0.96,
              letterSpacing: "-0.035em", fontWeight: 700
            }}>
              Who do you<br/>want to be ready for?
            </h2>
          </div>
          <div className="ob-mid" style={{ gap: 12, justifyContent: "flex-start", paddingTop: 20 }}>
            {Object.entries(COURSE_META).map(([k, v]) => (
              <button key={k}
                onClick={() => { setTweak("course", k); setStep(3); }}
                style={{
                  background: state.course === k ? v.hex : "var(--surface)",
                  borderRadius: RADIUS,
                  padding: "20px 22px",
                  border: "1px solid var(--line)",
                  textAlign: "left",
                  display: "flex", alignItems: "center", gap: 16,
                  color: state.course === k ? "var(--ink)" : "var(--fg)",
                  transition: "all 0.25s var(--ease)",
                }}>
                <CourseGlyph kind={k} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.025em", lineHeight: 1.05 }}>{v.name}</div>
                  <div style={{ fontSize: 13, opacity: 0.7, marginTop: 4, letterSpacing: "-0.005em" }}>
                    {v.age === "9+" ? "Ages 9 and up" : v.age === "1\u20138" ? "Ages 1\u20138" : "Under 1 year"}
                  </div>
                </div>
                <IconChevron size={20} />
              </button>
            ))}
          </div>
          <div className="ob-bot">
            <p style={{ fontSize: 13, textAlign: "center", margin: 0, color: "var(--fg-mute)", letterSpacing: "-0.005em" }}>
              You can take all three. Start with whoever's nearest.
            </p>
          </div>
        </div>
      )
    },

    {
      key: "ready",
      render: () => (
        <div className="ob-page">
          <div className="ob-top"><div className="eyebrow">YOU'RE IN</div></div>
          <div className="ob-mid" style={{ gap: 24 }}>
            <h2 style={{
              fontSize: 48, margin: 0, lineHeight: 0.94,
              letterSpacing: "-0.04em", fontWeight: 700
            }}>
              Two modes.<br/>One ritual.
            </h2>

            <div style={{ display: "grid", gap: 10 }}>
              <ModeRow eyebrow="MODE 01" title="Learn in full"
                       body="Seven 10-minute units. Video, drills, certificate." />
              <ModeRow eyebrow="MODE 02 — DAILY" title="Stay Sharp"
                       body="A 30-second prompt, every day. So it sticks." dark />
            </div>

            <div style={{
              display: "flex", alignItems: "center", gap: 14,
              padding: "14px 16px", borderRadius: RADIUS_SM,
              background: "rgba(230,57,70,0.10)",
              border: "1px solid rgba(230,57,70,0.25)"
            }}>
              <div style={{
                width: 40, height: 40, borderRadius: 20,
                background: "var(--red)", display: "grid", placeItems: "center",
                color: "#fff", fontWeight: 800, fontSize: 12, letterSpacing: "0.06em"
              }}>SOS</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 14, letterSpacing: "-0.005em" }}>And one button. Always.</div>
                <div style={{ fontSize: 12, color: "var(--fg-soft)", marginTop: 2, letterSpacing: "-0.005em" }}>
                  Hands-free emergency mode. Hold to activate, anywhere.
                </div>
              </div>
            </div>
          </div>
          <div className="ob-bot">
            <button className="ob-cta" onClick={() => go("home")}
              style={{ background: "var(--brand)", color: "var(--ink)" }}>
              Open FreeFlow
            </button>
          </div>
        </div>
      )
    },
  ];

  return (
    <div style={{ height: "100%", minHeight: "100%", display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", gap: 6, padding: "16px 24px 0", flexShrink: 0 }}>
        {slides.map((_, i) => (
          <div key={i} style={{
            flex: 1, height: 3, borderRadius: 2,
            background: i <= step ? "var(--ink)" : "var(--ink-12)",
            transition: "background .3s var(--ease)"
          }} />
        ))}
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column" }}>
        {slides[step].render()}
      </div>
      </div>
    </div>
  );
}

function BigPulseMark() {
  return (
    <svg viewBox="0 0 320 120" width="100%" style={{ display: "block", maxWidth: 320, overflow: "visible" }}>
      <defs>
        <linearGradient id="pulseTrail" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%"   stopColor="var(--brand)" stopOpacity="0"/>
          <stop offset="60%"  stopColor="var(--brand)" stopOpacity="0.35"/>
          <stop offset="100%" stopColor="var(--brand)" stopOpacity="1"/>
        </linearGradient>
      </defs>

      {/* Faint baseline so the path reads even when not drawing */}
      <path d="M 0 60 L 60 60 L 80 60 L 95 30 L 110 90 L 125 20 L 140 100 L 158 60 L 320 60"
            fill="none" stroke="var(--cream)" strokeOpacity="0.18"
            strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>

      {/* Animated trace — draws left to right, then resets */}
      <path d="M 0 60 L 60 60 L 80 60 L 95 30 L 110 90 L 125 20 L 140 100 L 158 60 L 320 60"
            fill="none" stroke="var(--brand)"
            strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"
            pathLength="100" strokeDasharray="22 100" strokeDashoffset="100">
        <animate attributeName="stroke-dashoffset"
                 values="100;-22" dur="2.6s" repeatCount="indefinite"/>
      </path>

      {/* Glowing dot riding the QRS spike */}
      <circle r="4.5" fill="var(--brand)">
        <animate attributeName="r" values="3.5;6;3.5" dur="0.9s" repeatCount="indefinite"/>
        <animateMotion dur="2.6s" repeatCount="indefinite" rotate="0"
          path="M 0 60 L 60 60 L 80 60 L 95 30 L 110 90 L 125 20 L 140 100 L 158 60 L 320 60"/>
      </circle>
    </svg>
  );
}

function FactRow({ n, t }) {
  return (
    <div style={{
      display: "flex", alignItems: "baseline", gap: 18,
      paddingBottom: 16, borderBottom: "1px solid var(--line)"
    }}>
      <div style={{
        fontSize: 36, fontWeight: 700, letterSpacing: "-0.04em",
        color: "var(--accent-deep)", minWidth: 88, lineHeight: 1
      }}>{n}</div>
      <div style={{ fontSize: 16, color: "var(--fg-soft)", lineHeight: 1.3, letterSpacing: "-0.005em" }}>{t}</div>
    </div>
  );
}

function ModeRow({ eyebrow, title, body, dark }) {
  return (
    <div style={{
      borderRadius: RADIUS_SM, padding: "16px 18px",
      background: dark ? "var(--ink)" : "var(--accent)",
      color: dark ? "var(--cream)" : "var(--ink)"
    }}>
      <div style={{
        fontFamily: "var(--font-mono)", fontSize: 10, fontWeight: 600,
        letterSpacing: "0.14em", opacity: 0.65
      }}>{eyebrow}</div>
      <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.025em", marginTop: 4, lineHeight: 1.1 }}>{title}</div>
      <div style={{ fontSize: 14, opacity: 0.8, marginTop: 4, letterSpacing: "-0.005em", lineHeight: 1.35 }}>{body}</div>
    </div>
  );
}

function CourseGlyph({ kind }) {
  const sz = 44;
  if (kind === "adult")  return (
    <svg width={sz} height={sz} viewBox="0 0 44 44">
      <circle cx="22" cy="14" r="6"  fill="var(--ink)" />
      <path d="M10 38 V32 a12 12 0 0 1 24 0 V38" fill="var(--ink)" />
    </svg>
  );
  if (kind === "child")  return (
    <svg width={sz} height={sz} viewBox="0 0 44 44">
      <circle cx="22" cy="16" r="6.5" fill="var(--ink)" />
      <path d="M12 38 V32 a10 10 0 0 1 20 0 V38" fill="var(--ink)" />
    </svg>
  );
  return (
    <svg width={sz} height={sz} viewBox="0 0 44 44">
      <circle cx="22" cy="20" r="7" fill="var(--ink)" />
      <path d="M14 38 V34 a8 8 0 0 1 16 0 V38" fill="var(--ink)" />
    </svg>
  );
}

Object.assign(window, { Onboarding });
