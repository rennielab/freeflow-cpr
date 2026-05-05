/* You — streak + certifications + readiness profile.
   Visual: ink-black "readiness" hero with score gauge, streak heatmap,
   premium certificate card with metallic ring (PDF-style preview),
   reminder cadence picker, lifetime stats grid, and recent drill log. */

function Progress({ go, state }) {
  const course = COURSE_META[state.course || "adult"];
  const streak = 23;
  const readiness = 87;

  return (
    <div style={{ paddingBottom: 120 }}>
      {/* Hero card with avatar + readiness score */}
      <div style={{ padding: "8px 16px 0" }}>
        <div style={{
          background: "var(--ink)", color: "var(--cream)",
          borderRadius: 28, padding: "24px 22px 20px",
          position: "relative", overflow: "hidden"
        }}>
          {/* Subtle radial glow */}
          <div style={{
            position: "absolute", top: -40, right: -40,
            width: 220, height: 220, borderRadius: 110,
            background: "radial-gradient(circle, rgba(212,184,116,0.18) 0%, transparent 65%)"
          }}/>

          {/* Top row */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", position: "relative" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{
                width: 56, height: 56, borderRadius: 28,
                backgroundImage: "url(https://i.pravatar.cc/96?img=12)",
                backgroundSize: "cover", backgroundPosition: "center",
                border: "2px solid var(--brand)"
              }}/>
              <div>
                <div className="eyebrow" style={{ color: "var(--brand)", margin: 0 }}>RESPONDER · L2</div>
                <div style={{ fontSize: 22, fontWeight: 700, marginTop: 2, letterSpacing: "-0.025em" }}>
                  Ben Rennie
                </div>
                <div style={{ fontSize: 12, opacity: 0.6, marginTop: 1 }}>
                  Surry Hills · Member since Mar 2026
                </div>
              </div>
            </div>
            <button style={{
              width: 36, height: 36, borderRadius: 18,
              background: "rgba(242,235,221,0.1)", border: "none", cursor: "pointer",
              color: "var(--cream)", display: "grid", placeItems: "center"
            }}>
              <IconShare size={16}/>
            </button>
          </div>

          {/* Readiness gauge */}
          <div style={{ marginTop: 28, display: "flex", alignItems: "center", gap: 22 }}>
            <ReadinessRing value={readiness}/>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="eyebrow" style={{ color: "var(--brand)", margin: 0 }}>READINESS</div>
              <div className="mono" style={{
                fontSize: 56, fontWeight: 700, letterSpacing: "-0.05em", lineHeight: 0.85, marginTop: 4
              }}>{readiness}<span style={{ fontSize: 22, opacity: 0.5 }}>/100</span></div>
              <div style={{
                fontSize: 13, opacity: 0.7, marginTop: 8, letterSpacing: "-0.005em",
                lineHeight: 1.4, textWrap: "pretty"
              }}>
                You'd respond inside 8 seconds. <span style={{ color: "var(--brand)", fontWeight: 600 }}>Top 12%</span> of trained Aussies.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Streak + heatmap */}
      <div style={{ padding: "16px 16px 0" }}>
        <div style={{
          background: "var(--surface)", border: "1px solid var(--line)",
          borderRadius: 24, padding: "18px 20px"
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
            <div>
              <div className="eyebrow">STREAK</div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginTop: 4 }}>
                <IconFlame size={28} style={{ color: "#E07A4F", marginRight: -2 }}/>
                <div className="mono" style={{ fontSize: 44, fontWeight: 700, letterSpacing: "-0.04em", lineHeight: 1 }}>{streak}</div>
                <div style={{ fontSize: 14, fontWeight: 600, color: "var(--fg-mute)" }}>days</div>
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 11, color: "var(--fg-mute)", letterSpacing: "0.04em", fontFamily: "var(--font-mono)" }}>BEST</div>
              <div className="mono" style={{ fontSize: 18, fontWeight: 700, marginTop: 2 }}>47</div>
            </div>
          </div>

          {/* 12-week heatmap */}
          <Heatmap />

          <div style={{
            display: "flex", justifyContent: "space-between", alignItems: "center",
            marginTop: 14, fontSize: 11, color: "var(--fg-mute)",
            fontFamily: "var(--font-mono)", letterSpacing: "0.04em"
          }}>
            <span>12 WEEKS</span>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span>Less</span>
              {[0.15, 0.4, 0.65, 0.9, 1].map((o, i) => (
                <div key={i} style={{ width: 9, height: 9, borderRadius: 2, background: `rgba(212,184,116,${o})` }}/>
              ))}
              <span>More</span>
            </div>
            <span>TODAY</span>
          </div>
        </div>
      </div>

      {/* Certificate (premium) */}
      <div style={{ padding: "20px 16px 0" }}>
        <div className="eyebrow" style={{ paddingLeft: 8, marginBottom: 8 }}>ACTIVE CERTIFICATE</div>
        <CertificatePremium course="adult" />
      </div>

      {/* Other certs */}
      <div style={{ padding: "16px 16px 0" }}>
        <div className="eyebrow" style={{ paddingLeft: 8, marginBottom: 8 }}>OTHER COURSES</div>
        <div style={{ display: "grid", gap: 10 }}>
          <CertCard course="child"  status="progress" pct={57} />
          <CertCard course="infant" status="locked" />
        </div>
      </div>

      {/* Reminder cadence */}
      <div style={{ padding: "20px 16px 0" }}>
        <div style={{
          background: "var(--surface)", border: "1px solid var(--line)",
          borderRadius: 22, padding: "18px 20px"
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div className="eyebrow">DRILL REMINDERS</div>
              <div style={{ fontSize: 16, fontWeight: 700, marginTop: 4, letterSpacing: "-0.01em" }}>
                Every <span style={{ color: "var(--accent-deep)" }}>weekday</span>, 7:30 am
              </div>
            </div>
            <button style={{
              padding: "8px 14px", borderRadius: 999,
              background: "var(--ink)", color: "var(--cream)",
              fontSize: 12, fontWeight: 600, border: "none", cursor: "pointer"
            }}>Edit</button>
          </div>
          {/* Cadence picker */}
          <div style={{
            display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, marginTop: 14
          }}>
            {[
              { id: "daily",   label: "Daily" },
              { id: "weekday", label: "Weekday", active: true },
              { id: "weekly",  label: "Weekly" },
              { id: "off",     label: "Off" },
            ].map(o => (
              <button key={o.id} style={{
                padding: "12px 8px", borderRadius: 14, border: "none", cursor: "pointer",
                background: o.active ? "var(--accent)" : "var(--ink-06)",
                color: o.active ? "var(--ink)" : "var(--fg)",
                fontSize: 12, fontWeight: 700, letterSpacing: "-0.005em"
              }}>{o.label}</button>
            ))}
          </div>
        </div>
      </div>

      {/* Lifetime stats */}
      <div style={{ padding: "20px 16px 0" }}>
        <div className="eyebrow" style={{ paddingLeft: 8, marginBottom: 8 }}>LIFETIME</div>
        <div style={{
          display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1,
          background: "var(--line)", borderRadius: 22, overflow: "hidden",
          border: "1px solid var(--line)"
        }}>
          <BigStat big="184"   label="DRILLS"        sub="completed"/>
          <BigStat big="91m"   label="TRAINED"       sub="lifetime"/>
          <BigStat big="12"    label="RE-CERTS"      sub="all on time"/>
          <BigStat big="6"     label="INVITES SENT"  sub="3 joined"/>
        </div>
      </div>

      {/* Recent drills log */}
      <div style={{ padding: "20px 16px 0" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", paddingLeft: 8, marginBottom: 8 }}>
          <div className="eyebrow">RECENT DRILLS</div>
          <button style={{
            background: "transparent", border: "none", color: "var(--fg-mute)",
            fontSize: 12, fontWeight: 600, cursor: "pointer", letterSpacing: "-0.005em"
          }}>See all</button>
        </div>
        <div style={{
          background: "var(--surface)", border: "1px solid var(--line)",
          borderRadius: 22, overflow: "hidden"
        }}>
          {[
            { day: "Today",      type: "Visual recall · Hand placement",   score: 100, time: "0:24", tone: "mint" },
            { day: "Yesterday",  type: "Tempo tap · 110 BPM",              score: 92,  time: "0:31", tone: "mint" },
            { day: "Thu 26",     type: "Scenario · Toddler · Choking",     score: 78,  time: "1:12", tone: "amber" },
            { day: "Wed 25",     type: "Visual recall · Recovery position", score: 100, time: "0:18", tone: "mint" },
          ].map((d, i, arr) => (
            <div key={i} style={{
              padding: "14px 18px",
              borderBottom: i < arr.length - 1 ? "1px solid var(--line)" : "none",
              display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 14, alignItems: "center"
            }}>
              <div style={{ minWidth: 78 }}>
                <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: "-0.005em" }}>{d.day}</div>
                <div className="mono" style={{ fontSize: 10, color: "var(--fg-mute)", marginTop: 1, letterSpacing: "0.04em" }}>{d.time}</div>
              </div>
              <div style={{ fontSize: 13, color: "var(--fg)", letterSpacing: "-0.005em" }}>
                {d.type}
              </div>
              <div style={{
                padding: "4px 10px", borderRadius: 999,
                background: d.tone === "mint" ? "rgba(143,229,192,0.25)" : "rgba(212,184,116,0.25)",
                color: d.tone === "mint" ? "var(--mint-deep)" : "var(--accent-deep)",
                fontSize: 12, fontWeight: 800, fontFamily: "var(--font-mono)"
              }}>{d.score}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Stories link */}
      <div style={{ padding: "20px 16px 0" }}>
        <button onClick={() => go("stories")} style={{
          width: "100%", textAlign: "left", border: "none", cursor: "pointer",
          background: "var(--brand)", color: "var(--ink)",
          padding: "18px 20px", borderRadius: 22,
          display: "flex", alignItems: "center", gap: 14
        }}>
          <div style={{
            width: 44, height: 44, borderRadius: 14,
            background: "var(--ink)", color: "var(--brand)",
            display: "grid", placeItems: "center"
          }}>
            <IconHeart size={20}/>
          </div>
          <div style={{ flex: 1 }}>
            <div className="eyebrow" style={{ margin: 0, color: "rgba(31,29,28,0.6)" }}>WHY IT MATTERS</div>
            <div style={{ fontSize: 16, fontWeight: 700, marginTop: 2, letterSpacing: "-0.01em" }}>
              Read what your training's done
            </div>
          </div>
          <IconChevron size={20}/>
        </button>
      </div>
    </div>
  );
}

/* ─────────── READINESS RING ─────────── */

function ReadinessRing({ value }) {
  const r = 44, c = 2 * Math.PI * r;
  const dash = c * (value / 100);
  return (
    <svg width="110" height="110" viewBox="0 0 110 110">
      <circle cx="55" cy="55" r={r} fill="none" stroke="rgba(242,235,221,0.12)" strokeWidth="6"/>
      <circle cx="55" cy="55" r={r} fill="none"
        stroke="var(--brand)" strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray={`${dash} ${c}`}
        transform="rotate(-90 55 55)"/>
      {/* heart inside */}
      <g transform="translate(55 55)">
        <path d="M 0 8 C -10 0, -14 -8, -7 -12 C -3 -14, -1 -10, 0 -7 C 1 -10, 3 -14, 7 -12 C 14 -8, 10 0, 0 8 Z"
          fill="var(--brand)"/>
      </g>
    </svg>
  );
}

/* ─────────── HEATMAP ─────────── */

function Heatmap() {
  const data = useMemo(() => {
    const rand = (s) => { let x = Math.sin(s) * 10000; return x - Math.floor(x); };
    const out = [];
    for (let w = 0; w < 12; w++) {
      const week = [];
      for (let d = 0; d < 7; d++) {
        const r = rand(w * 7 + d);
        // bias recent weeks higher
        const recencyBoost = w / 12 * 0.4;
        const v = r + recencyBoost - 0.3;
        const level = v < 0 ? 0 : v < 0.3 ? 1 : v < 0.55 ? 2 : v < 0.8 ? 3 : 4;
        week.push(level);
      }
      out.push(week);
    }
    // ensure today is on (last column, last row visible)
    out[11][6] = 4;
    return out;
  }, []);

  return (
    <div style={{
      display: "grid", gridTemplateColumns: "repeat(12, 1fr)",
      gap: 4
    }}>
      {data.map((week, wi) => (
        <div key={wi} style={{ display: "grid", gridTemplateRows: "repeat(7, 1fr)", gap: 4 }}>
          {week.map((level, di) => (
            <div key={di} style={{
              aspectRatio: "1/1",
              borderRadius: 3,
              background: level === 0 ? "var(--ink-06)"
                       : level === 1 ? "rgba(212,184,116,0.22)"
                       : level === 2 ? "rgba(212,184,116,0.45)"
                       : level === 3 ? "rgba(212,184,116,0.7)"
                       : "var(--accent)",
              border: wi === 11 && di === 6 ? "1.5px solid var(--ink)" : "none"
            }}/>
          ))}
        </div>
      ))}
    </div>
  );
}

/* ─────────── PREMIUM CERTIFICATE ─────────── */

function CertificatePremium({ course }) {
  const c = COURSE_META[course];
  return (
    <div style={{
      background: "linear-gradient(160deg, #1F1D1C 0%, #2A2725 100%)",
      color: "var(--cream)",
      borderRadius: 24, padding: 0,
      position: "relative", overflow: "hidden",
      border: "1px solid rgba(212,184,116,0.25)",
      boxShadow: "0 12px 36px rgba(0,0,0,0.18)"
    }}>
      {/* Sand stripe top */}
      <div style={{
        height: 4,
        background: "linear-gradient(90deg, transparent 0%, var(--accent) 30%, var(--accent) 70%, transparent 100%)"
      }}/>

      {/* Guilloche pattern bg */}
      <svg viewBox="0 0 400 200" style={{
        position: "absolute", inset: 0, width: "100%", height: "100%",
        opacity: 0.08, pointerEvents: "none"
      }}>
        <defs>
          <pattern id="guilloche" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <circle cx="20" cy="20" r="18" fill="none" stroke="var(--accent)" strokeWidth="0.5"/>
            <circle cx="20" cy="20" r="12" fill="none" stroke="var(--accent)" strokeWidth="0.5"/>
            <circle cx="20" cy="20" r="6"  fill="none" stroke="var(--accent)" strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect width="400" height="200" fill="url(#guilloche)"/>
      </svg>

      <div style={{ padding: "20px 22px 18px", position: "relative" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div className="eyebrow" style={{ color: "var(--brand)", margin: 0 }}>CERTIFICATE OF COMPLETION</div>
            <div style={{
              fontSize: 24, fontWeight: 700, marginTop: 6, letterSpacing: "-0.025em", lineHeight: 1.05
            }}>
              {c.name} CPR
            </div>
            <div style={{ fontSize: 13, opacity: 0.6, marginTop: 4 }}>
              Awarded to <span style={{ color: "var(--cream)", fontWeight: 600 }}>Ben Rennie</span>
            </div>
          </div>

          {/* Wax-seal style mark */}
          <div style={{
            width: 64, height: 64, borderRadius: 32,
            background: "radial-gradient(circle at 35% 35%, var(--accent), var(--accent-deep))",
            display: "grid", placeItems: "center", flexShrink: 0,
            boxShadow: "0 4px 12px rgba(212,184,116,0.4), inset 0 -3px 8px rgba(0,0,0,0.2)"
          }}>
            <IconShield size={28} style={{ color: "var(--ink)" }}/>
          </div>
        </div>

        {/* Cert metadata */}
        <div style={{
          marginTop: 18, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 1,
          background: "rgba(212,184,116,0.18)",
          borderRadius: 12, overflow: "hidden",
          border: "1px solid rgba(212,184,116,0.18)"
        }}>
          {[
            { l: "ISSUED",     v: "MAR 2026" },
            { l: "EXPIRES",    v: "MAR 2027" },
            { l: "CERT NO.",   v: "PL-7842" },
          ].map(x => (
            <div key={x.l} style={{
              padding: "10px 12px", background: "#221F1D",
              textAlign: "center"
            }}>
              <div style={{
                fontSize: 9, fontWeight: 700, letterSpacing: "0.12em",
                opacity: 0.55, fontFamily: "var(--font-mono)"
              }}>{x.l}</div>
              <div className="mono" style={{
                fontSize: 13, fontWeight: 700, marginTop: 2, letterSpacing: "-0.01em"
              }}>{x.v}</div>
            </div>
          ))}
        </div>

        {/* CTA row */}
        <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
          <button style={{
            flex: 1, padding: "12px 14px", borderRadius: 12,
            background: "var(--brand)", color: "var(--ink)",
            border: "none", cursor: "pointer",
            fontSize: 13, fontWeight: 700, letterSpacing: "-0.005em",
            display: "flex", alignItems: "center", justifyContent: "center", gap: 6
          }}>
            <IconShare size={14}/> Share PDF
          </button>
          <button style={{
            flex: 1, padding: "12px 14px", borderRadius: 12,
            background: "rgba(212,184,116,0.14)", color: "var(--cream)",
            border: "1px solid rgba(212,184,116,0.3)", cursor: "pointer",
            fontSize: 13, fontWeight: 700, letterSpacing: "-0.005em"
          }}>
            Add to Wallet
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─────────── SMALL COMPONENTS ─────────── */

function CertCard({ course, status, pct }) {
  const c = COURSE_META[course];
  return (
    <div style={{
      borderRadius: 20, padding: "16px 18px",
      background: "var(--surface)",
      color: "var(--fg)",
      border: "1px solid var(--line)",
      display: "flex", alignItems: "center", gap: 14
    }}>
      <div style={{
        width: 44, height: 44, borderRadius: 14,
        background: status === "locked" ? "var(--ink-06)" : c.hex,
        color: status === "locked" ? "var(--fg-mute)" : "var(--ink)",
        display: "grid", placeItems: "center"
      }}>
        {status === "locked" ? <IconLock size={18}/> : <IconShield size={20}/>}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "-0.005em" }}>{c.name} CPR</div>
        {status === "progress" && (
          <>
            <div style={{ fontSize: 12, color: "var(--fg-mute)", marginTop: 2 }}>In progress · {pct}%</div>
            <div className="bar" style={{ marginTop: 8 }}><i style={{ width: `${pct}%` }}/></div>
          </>
        )}
        {status === "locked" && (
          <div style={{ fontSize: 12, color: "var(--fg-mute)", marginTop: 2 }}>Locked · finish Adult first</div>
        )}
      </div>
      {status !== "locked" && <IconChevron size={18}/>}
    </div>
  );
}

function BigStat({ big, label, sub }) {
  return (
    <div style={{
      padding: "16px 18px", background: "var(--surface)"
    }}>
      <div className="mono" style={{ fontSize: 26, fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1 }}>{big}</div>
      <div style={{
        fontSize: 11, fontWeight: 700, marginTop: 8, letterSpacing: "0.08em",
        fontFamily: "var(--font-mono)", color: "var(--fg)"
      }}>{label}</div>
      <div style={{ fontSize: 11, color: "var(--fg-mute)", marginTop: 1, letterSpacing: "-0.005em" }}>{sub}</div>
    </div>
  );
}

Object.assign(window, { Progress });
