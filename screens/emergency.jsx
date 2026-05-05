/* Emergency — hands-free CPR coaching.
   Visual language: ink black background, single red beat ring as the focal point,
   one massive eyes-up instruction at a time, paramedic ETA + 000 status persistent at top,
   one-handed action rail at bottom. Designed to be readable from arms-length while compressing. */

function Emergency({ go, back }) {
  const [phase, setPhase] = useState("arming"); // arming -> calling -> coaching -> resolved
  const [armSec, setArmSec] = useState(3);
  const [bpm] = useState(110);
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(0);
  const [callElapsed, setCallElapsed] = useState(0); // seconds since 000 connected
  const [eta, setEta] = useState(7 * 60 + 42); // paramedic ETA seconds
  const [voice, setVoice] = useState(true);
  const [aedDispatched, setAedDispatched] = useState(false);

  // arming countdown
  useEffect(() => {
    if (phase !== "arming") return;
    if (armSec <= 0) { setPhase("calling"); return; }
    const id = setTimeout(() => setArmSec(s => s - 1), 800);
    return () => clearTimeout(id);
  }, [phase, armSec]);

  // calling 000 connect delay
  useEffect(() => {
    if (phase !== "calling") return;
    const id = setTimeout(() => setPhase("coaching"), 2200);
    return () => clearTimeout(id);
  }, [phase]);

  // metronome
  useEffect(() => {
    if (phase !== "coaching") return;
    const interval = 60_000 / bpm;
    const id = setInterval(() => setCount(c => c + 1), interval);
    return () => clearInterval(id);
  }, [phase, bpm]);

  // call timer + ETA countdown
  useEffect(() => {
    if (phase !== "coaching") return;
    const id = setInterval(() => {
      setCallElapsed(t => t + 1);
      setEta(t => Math.max(0, t - 1));
    }, 1000);
    return () => clearInterval(id);
  }, [phase]);

  // walk through coach steps every 30 beats
  useEffect(() => {
    if (phase !== "coaching") return;
    if (count > 0 && count % 30 === 0) setStep(s => Math.min(s + 1, COACH_STEPS.length - 1));
  }, [count, phase]);

  if (phase === "arming")  return <Arming  armSec={armSec} onCancel={back} />;
  if (phase === "calling") return <Calling />;
  return (
    <Coaching
      bpm={bpm}
      count={count}
      step={step}
      callElapsed={callElapsed}
      eta={eta}
      voice={voice}
      onToggleVoice={() => setVoice(v => !v)}
      aedDispatched={aedDispatched}
      onSendForAED={() => setAedDispatched(true)}
      onResolve={() => go("home")}
    />
  );
}

/* ─────────── ARMING ─────────── */

function Arming({ armSec, onCancel }) {
  return (
    <div style={{
      height: "100%", background: "var(--red)", color: "#fff",
      display: "flex", flexDirection: "column", padding: "44px 24px 32px",
      position: "relative", overflow: "hidden"
    }}>
      {/* breathing rings */}
      <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", pointerEvents: "none" }}>
        <ArmingRings />
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", position: "relative", zIndex: 1 }}>
        <button onClick={onCancel} style={{
          padding: "12px 20px", borderRadius: 999, border: "none",
          background: "rgba(255,255,255,0.22)", color: "#fff",
          fontWeight: 700, fontSize: 14, letterSpacing: "-0.005em",
          backdropFilter: "blur(10px)", cursor: "pointer"
        }}>Cancel</button>
        <div style={{
          display: "flex", alignItems: "center", gap: 10,
          padding: "10px 16px", borderRadius: 999,
          background: "rgba(0,0,0,0.3)", backdropFilter: "blur(10px)"
        }}>
          <span className="live-dot" style={{ background: "#fff", animation: "pulse-dot 1s infinite" }}/>
          <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.12em" }}>ARMING</span>
        </div>
      </div>

      <div style={{
        flex: 1, display: "flex", flexDirection: "column",
        justifyContent: "center", alignItems: "center", textAlign: "center",
        position: "relative", zIndex: 1
      }}>
        <div className="mono" style={{
          fontSize: 280, fontWeight: 700, lineHeight: 0.85,
          letterSpacing: "-0.07em",
          textShadow: "0 8px 40px rgba(0,0,0,0.3)"
        }}>
          {armSec || "GO"}
        </div>
        <div style={{
          fontSize: 26, fontWeight: 700, marginTop: 24, maxWidth: 320,
          letterSpacing: "-0.02em", lineHeight: 1.15
        }}>
          Calling 000.<br/>Starting hands-free coaching.
        </div>
      </div>

      <div style={{
        position: "relative", zIndex: 1,
        textAlign: "center", padding: "16px 20px",
        borderRadius: 18, background: "rgba(0,0,0,0.25)",
        backdropFilter: "blur(10px)"
      }}>
        <div style={{ fontSize: 13, fontWeight: 600, letterSpacing: "-0.005em", lineHeight: 1.4 }}>
          Press <span style={{ background: "rgba(255,255,255,0.2)", padding: "2px 8px", borderRadius: 6 }}>Cancel</span> if this was an accident.
        </div>
      </div>
    </div>
  );
}

function ArmingRings() {
  return (
    <svg viewBox="0 0 600 600" width="120%" height="120%">
      {[0, 1, 2].map(i => (
        <circle key={i}
          cx="300" cy="300" r={120 + i * 90}
          fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="2">
          <animate attributeName="r" values={`${120 + i*90};${180 + i*90};${120 + i*90}`} dur="2s" repeatCount="indefinite" begin={`${i * 0.3}s`}/>
          <animate attributeName="opacity" values="0.3;0;0.3" dur="2s" repeatCount="indefinite" begin={`${i * 0.3}s`}/>
        </circle>
      ))}
    </svg>
  );
}

/* ─────────── CALLING ─────────── */

function Calling() {
  return (
    <div style={{
      height: "100%", background: "var(--ink)", color: "var(--cream)",
      display: "flex", flexDirection: "column", padding: "44px 24px 32px"
    }}>
      <div className="eyebrow" style={{ color: "var(--red)" }}>EMERGENCY</div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{
          width: 140, height: 140, margin: "0 auto", borderRadius: 70,
          background: "var(--red)", display: "grid", placeItems: "center",
          boxShadow: "0 0 0 0 rgba(230,57,70,0.6)",
          animation: "pulse-call 1.4s infinite"
        }}>
          <IconPhone size={56} style={{ color: "#fff" }}/>
        </div>
        <div style={{
          fontSize: 40, fontWeight: 700, marginTop: 32, letterSpacing: "-0.03em",
          textAlign: "center", lineHeight: 1
        }}>Calling 000</div>
        <div style={{
          fontSize: 16, opacity: 0.65, marginTop: 10, letterSpacing: "-0.005em",
          textAlign: "center"
        }}>Sending location to dispatch…</div>

        <div style={{
          marginTop: 32, padding: "16px 18px", borderRadius: 18,
          background: "rgba(242,235,221,0.06)",
          border: "1px solid rgba(242,235,221,0.12)",
          display: "flex", alignItems: "center", gap: 14
        }}>
          <div style={{
            width: 40, height: 40, borderRadius: 12,
            background: "rgba(242,235,221,0.1)",
            display: "grid", placeItems: "center"
          }}>
            <IconNav size={20}/>
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 14, fontWeight: 600, letterSpacing: "-0.005em" }}>
              123 Crown St, Surry Hills NSW
            </div>
            <div className="mono" style={{ fontSize: 11, opacity: 0.55, marginTop: 2 }}>±4 m · GPS LOCK</div>
          </div>
          <div style={{
            width: 8, height: 8, borderRadius: 4, background: "var(--mint)",
            animation: "pulse-dot 1.2s infinite"
          }}/>
        </div>
      </div>
    </div>
  );
}

/* ─────────── COACHING ─────────── */

const COACH_STEPS = [
  { eyebrow: "STEP 01",  title: "Heel of hand on chest", body: "Centre, lower half of sternum. Other hand on top, fingers laced." },
  { eyebrow: "STEP 02",  title: "Push hard. Push fast.", body: "5 cm deep. Lock elbows. Let the chest fully recoil between beats." },
  { eyebrow: "STEP 03",  title: "Keep going",            body: "Even if they gasp or twitch. Don't stop until paramedics arrive." },
  { eyebrow: "STEP 04",  title: "Get the AED",            body: "Send someone for it. If alone, keep compressing — every beat counts." },
];

function Coaching({ bpm, count, step, callElapsed, eta, voice, onToggleVoice, aedDispatched, onSendForAED, onResolve }) {
  const cs = COACH_STEPS[step];
  const beatPhase = count % 2;
  const beatMs = 60_000 / bpm;
  const inSet = (count % 30);
  const setIndex = Math.floor(count / 30);

  const fmtTime = (s) => `${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`;

  return (
    <div style={{
      height: "100%", background: "var(--ink)", color: "var(--cream)",
      display: "flex", flexDirection: "column", overflow: "hidden"
    }}>
      {/* Top status strip */}
      <div style={{ padding: "16px 16px 0" }}>
        <div style={{
          display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8
        }}>
          <StatusCard
            color="var(--red)"
            label="000 CONNECTED"
            value={fmtTime(callElapsed)}
            icon={<IconPhone size={14}/>}
          />
          <StatusCard
            color="var(--accent)"
            label="PARAMEDIC ETA"
            value={fmtTime(eta)}
            icon={<IconNav size={14}/>}
          />
        </div>
      </div>

      {/* The beat ring — focal point. Bigger now that we have the room. */}
      <div style={{
        flex: 1, display: "grid", placeItems: "center",
        position: "relative", padding: "24px 16px 8px"
      }}>
        {/* outer pulse ring */}
        <div style={{
          position: "absolute",
          width: 380, height: 380, borderRadius: 190,
          border: "1px solid rgba(230,57,70,0.3)",
          transform: beatPhase ? "scale(1.08)" : "scale(0.94)",
          opacity: beatPhase ? 0.2 : 0.55,
          transition: `transform ${beatMs/2}ms var(--ease), opacity ${beatMs/2}ms var(--ease)`,
        }}/>
        <div style={{
          position: "absolute",
          width: 340, height: 340, borderRadius: 170,
          border: "1px solid rgba(230,57,70,0.5)",
          transform: beatPhase ? "scale(1.04)" : "scale(0.96)",
          transition: `transform ${beatMs/2}ms var(--ease)`,
          opacity: 0.65
        }}/>

        {/* core */}
        <div style={{
          width: 300, height: 300, borderRadius: 150,
          background: "var(--red)",
          display: "grid", placeItems: "center",
          transform: beatPhase ? "scale(1)" : "scale(0.88)",
          transition: `transform ${beatMs/2}ms cubic-bezier(.2,.9,.4,1)`,
          boxShadow: beatPhase
            ? "0 24px 70px rgba(230,57,70,0.6), inset 0 0 0 0 rgba(0,0,0,0)"
            : "0 12px 36px rgba(230,57,70,0.4), inset 0 0 60px rgba(0,0,0,0.25)"
        }}>
          <div style={{ textAlign: "center", color: "#fff" }}>
            <div className="mono" style={{
              fontSize: 112, fontWeight: 700, lineHeight: 0.9,
              letterSpacing: "-0.05em",
              textShadow: "0 4px 20px rgba(0,0,0,0.3)"
            }}>{bpm}</div>
            <div style={{
              fontSize: 12, fontWeight: 700, opacity: 0.85,
              letterSpacing: "0.2em", marginTop: 8
            }}>PUSH · BPM</div>
          </div>
        </div>

        {/* "stayin' alive" hint, anchored at top of ring zone */}
        <div style={{
          position: "absolute", top: 16, left: "50%",
          transform: "translateX(-50%)",
          fontSize: 10, fontWeight: 600, letterSpacing: "0.18em",
          color: "rgba(242,235,221,0.45)"
        }}>
          ♥ TO THE BEAT OF "STAYIN' ALIVE"
        </div>

        {/* depth/rate twin meters flanking the ring */}
        <SideMeter side="left"  label="DEPTH" value="5cm" tick={beatPhase}/>
        <SideMeter side="right" label="RATE"  value={`${bpm}`} unit="bpm" tick={beatPhase}/>
      </div>

      {/* Set progress dots */}
      <div style={{ padding: "0 24px" }}>
        <div style={{
          display: "flex", gap: 5, justifyContent: "center"
        }}>
          {Array.from({length: 30}).map((_, i) => {
            const lit = i < inSet;
            const tens = (i + 1) % 10 === 0;
            return (
              <div key={i} style={{
                width: tens ? 9 : 6,
                height: tens ? 9 : 6,
                borderRadius: 5,
                background: lit
                  ? (tens ? "var(--accent)" : "rgba(242,235,221,0.85)")
                  : "rgba(242,235,221,0.14)",
                transition: "background .15s var(--ease)"
              }}/>
            );
          })}
        </div>
        <div style={{
          textAlign: "center", marginTop: 10,
          fontSize: 11, color: "rgba(242,235,221,0.5)",
          letterSpacing: "0.14em", fontFamily: "var(--font-mono)"
        }}>
          BEAT {String(inSet + 1).padStart(2,"0")}/30 · SET {setIndex + 1}
        </div>
      </div>

      {/* Coach instruction — eyes up, single message */}
      <div style={{ padding: "24px 24px 16px" }}>
        <div style={{
          display: "flex", alignItems: "center", gap: 10, marginBottom: 8
        }}>
          <div className="eyebrow" style={{ color: "var(--accent)", margin: 0 }}>{cs.eyebrow}</div>
          <div style={{
            display: "flex", gap: 4
          }}>
            {COACH_STEPS.map((_, i) => (
              <div key={i} style={{
                width: 18, height: 3, borderRadius: 2,
                background: i <= step ? "var(--accent)" : "rgba(242,235,221,0.18)",
                transition: "background .2s var(--ease)"
              }}/>
            ))}
          </div>
        </div>
        <div style={{
          fontSize: 36, fontWeight: 700, letterSpacing: "-0.03em",
          lineHeight: 1.0
        }}>{cs.title}</div>
        <div style={{
          fontSize: 15, color: "rgba(242,235,221,0.72)", marginTop: 10,
          letterSpacing: "-0.005em", lineHeight: 1.45,
          textWrap: "pretty"
        }}>{cs.body}</div>
      </div>

      {/* Action rail — fixed bottom, big tap targets, no nav */}
      <div style={{
        padding: "8px 16px 24px",
        display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8
      }}>
        <ActionTile
          icon={<IconMic size={20}/>}
          label={voice ? "Voice on" : "Voice off"}
          active={voice}
          onClick={onToggleVoice}
        />
        <ActionTile
          icon={<IconAED size={20}/>}
          label={aedDispatched ? "AED sent" : "Send for AED"}
          accent={!aedDispatched}
          dispatched={aedDispatched}
          onClick={onSendForAED}
        />
        <ActionTile
          icon={<IconCheck size={20}/>}
          label="They woke up"
          variant="ghost"
          onClick={onResolve}
        />
      </div>
    </div>
  );
}

function SideMeter({ side, label, value, unit, tick }) {
  return (
    <div style={{
      position: "absolute",
      [side]: 20,
      top: "50%",
      transform: "translateY(-50%)",
      display: "flex", flexDirection: "column", alignItems: side === "left" ? "flex-start" : "flex-end",
      gap: 4
    }}>
      <div style={{
        fontSize: 9, fontWeight: 700, letterSpacing: "0.16em",
        color: "rgba(242,235,221,0.45)", fontFamily: "var(--font-mono)"
      }}>{label}</div>
      <div className="mono" style={{
        fontSize: 22, fontWeight: 700, color: "var(--cream)",
        letterSpacing: "-0.02em", lineHeight: 1
      }}>{value}{unit && <span style={{ fontSize: 11, opacity: 0.55, marginLeft: 2 }}>{unit}</span>}</div>
      {/* tick bars */}
      <div style={{
        display: "flex", flexDirection: "column", gap: 3, marginTop: 6
      }}>
        {[0,1,2,3,4].map(i => (
          <div key={i} style={{
            width: 22, height: 2, borderRadius: 1,
            background: tick && i < 4 ? "rgba(230,57,70,0.7)" : "rgba(242,235,221,0.14)",
            transition: "background .12s var(--ease)"
          }}/>
        ))}
      </div>
    </div>
  );
}

function StatusCard({ color, label, value, icon }) {
  return (
    <div style={{
      padding: "12px 14px", borderRadius: 16,
      background: "rgba(242,235,221,0.06)",
      border: "1px solid rgba(242,235,221,0.12)",
      display: "flex", alignItems: "center", gap: 12
    }}>
      <div style={{
        width: 32, height: 32, borderRadius: 10,
        background: color, color: color === "var(--accent)" ? "var(--ink)" : "#fff",
        display: "grid", placeItems: "center", flexShrink: 0
      }}>{icon}</div>
      <div style={{ minWidth: 0 }}>
        <div style={{
          fontSize: 9, fontWeight: 700, letterSpacing: "0.12em",
          color: "rgba(242,235,221,0.55)", fontFamily: "var(--font-mono)"
        }}>{label}</div>
        <div className="mono" style={{
          fontSize: 18, fontWeight: 700, marginTop: 2, letterSpacing: "-0.02em"
        }}>{value}</div>
      </div>
    </div>
  );
}

function ActionTile({ icon, label, active, accent, dispatched, variant, onClick }) {
  const styles = (() => {
    if (accent) return { background: "var(--accent)", color: "var(--ink)" };
    if (dispatched) return { background: "rgba(143,229,192,0.15)", color: "var(--mint)", border: "1px solid rgba(143,229,192,0.3)" };
    if (active) return { background: "rgba(242,235,221,0.16)", color: "var(--cream)" };
    if (variant === "ghost") return { background: "rgba(242,235,221,0.06)", color: "var(--cream)" };
    return { background: "rgba(242,235,221,0.1)", color: "var(--cream)" };
  })();

  return (
    <button onClick={onClick} style={{
      ...styles,
      padding: "16px 8px",
      borderRadius: 18,
      display: "flex", flexDirection: "column", alignItems: "center", gap: 6,
      fontSize: 12, fontWeight: 600, letterSpacing: "-0.005em",
      border: styles.border || "none", cursor: "pointer",
      minHeight: 76,
      transition: "transform .12s var(--ease)"
    }}>
      {icon}
      <div style={{ textAlign: "center", lineHeight: 1.15 }}>{label}</div>
    </button>
  );
}

Object.assign(window, { Emergency });
