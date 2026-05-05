/* National coverage — editorial dot-density "lit up" map of trained Australians.
   Visual: ink-black hero panel with proper Australia outline, layered glow density,
   pulsing 'you are here' marker over Sydney, hero counter, then an infographic
   row of national stats and a personal contribution card. */

function Coverage({ back }) {
  return (
    <div style={{ paddingBottom: 120 }}>
      <div style={{ padding: "8px 24px 0" }}>
        <button onClick={back} style={{
          width: 40, height: 40, borderRadius: 20, background: "var(--ink-06)",
          display: "grid", placeItems: "center", marginBottom: 12,
          border: "none", cursor: "pointer"
        }}><IconChevronLeft size={20}/></button>
      </div>
      <ScreenHeader eyebrow="NATIONAL COVERAGE · LIVE" title={<span>Your suburb,<br/>lit up.</span>} />

      {/* Hero map panel */}
      <div style={{ padding: "16px 16px 0" }}>
        <div style={{
          background: "var(--ink)", color: "var(--cream)",
          borderRadius: 28, padding: 20,
          aspectRatio: "1/1.18",
          position: "relative", overflow: "hidden"
        }}>
          {/* subtle starfield wash */}
          <div style={{
            position: "absolute", inset: 0,
            background: "radial-gradient(circle at 70% 35%, rgba(212,184,116,0.08) 0%, transparent 50%)"
          }}/>

          <AustraliaMap />

          {/* live chip */}
          <div style={{
            position: "absolute", top: 16, left: 16,
            display: "flex", gap: 8, alignItems: "center",
            padding: "6px 10px", borderRadius: 999,
            background: "rgba(242,235,221,0.08)",
            border: "1px solid rgba(242,235,221,0.12)"
          }}>
            <span className="live-dot"/>
            <span style={{
              fontSize: 10, fontWeight: 700, letterSpacing: "0.14em",
              fontFamily: "var(--font-mono)"
            }}>LIVE · UPDATES EVERY 60s</span>
          </div>

          {/* counter quadrant - bottom-left */}
          <div style={{ position: "absolute", bottom: 20, left: 20, right: 20 }}>
            <div className="eyebrow" style={{ color: "var(--brand)" }}>WITHIN 5 KM OF YOU</div>
            <div className="mono" style={{
              fontSize: 64, fontWeight: 700, letterSpacing: "-0.05em",
              lineHeight: 0.9, marginTop: 8
            }}>
              <Ticker target={4128}/>
            </div>
            <div style={{
              fontSize: 13, opacity: 0.7, marginTop: 6,
              letterSpacing: "-0.005em", lineHeight: 1.35,
              maxWidth: 240
            }}>
              trained Australians ready to respond around you
            </div>
          </div>

          {/* legend - top right */}
          <div style={{
            position: "absolute", top: 16, right: 16,
            padding: "10px 12px", borderRadius: 14,
            background: "rgba(242,235,221,0.06)",
            border: "1px solid rgba(242,235,221,0.1)"
          }}>
            <div style={{
              fontSize: 9, fontWeight: 700, letterSpacing: "0.14em",
              opacity: 0.55, fontFamily: "var(--font-mono)", marginBottom: 8
            }}>DENSITY</div>
            {[
              { c: "var(--brand)", l: "High" },
              { c: "rgba(212,184,116,0.55)", l: "Medium" },
              { c: "rgba(212,184,116,0.25)", l: "Low" }
            ].map(r => (
              <div key={r.l} style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 4 }}>
                <div style={{ width: 8, height: 8, borderRadius: 4, background: r.c }}/>
                <div style={{ fontSize: 11, opacity: 0.85 }}>{r.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Big numbers strip */}
      <div style={{ padding: "20px 16px 0" }}>
        <div style={{
          display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 1,
          background: "var(--line)", borderRadius: 22, overflow: "hidden",
          border: "1px solid var(--line)"
        }}>
          <BigStat big="742K" label="Trained" sub="nationally" tone="default"/>
          <BigStat big="89%"  label="Suburbs"  sub="with cover"  tone="accent"/>
          <BigStat big="14"   label="Saves"    sub="this week"  tone="mint"/>
        </div>
      </div>

      {/* Progress to a million */}
      <div style={{ padding: "16px 16px 0" }}>
        <div style={{
          padding: "18px 18px 16px",
          background: "var(--surface)", border: "1px solid var(--line)",
          borderRadius: 22
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <div className="eyebrow">ROAD TO ONE MILLION</div>
            <div className="mono" style={{ fontSize: 12, fontWeight: 700, color: "var(--fg-mute)" }}>74%</div>
          </div>
          <div style={{
            marginTop: 10, height: 14, borderRadius: 7,
            background: "var(--ink-06)", overflow: "hidden",
            position: "relative"
          }}>
            <div style={{
              width: "74%", height: "100%",
              background: "linear-gradient(90deg, var(--brand) 0%, var(--brand-deep) 100%)",
              borderRadius: 7,
              position: "relative"
            }}>
              <div style={{
                position: "absolute", right: 0, top: 0, bottom: 0,
                width: 24,
                background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.4))"
              }}/>
            </div>
          </div>
          <div style={{
            display: "flex", justifyContent: "space-between", marginTop: 10,
            fontSize: 11, color: "var(--fg-mute)",
            fontFamily: "var(--font-mono)", letterSpacing: "0.04em"
          }}>
            <span>742,318</span>
            <span>1,000,000</span>
          </div>
          <div style={{
            fontSize: 13, color: "var(--fg)", marginTop: 12,
            letterSpacing: "-0.005em", lineHeight: 1.4, textWrap: "pretty"
          }}>
            Every Aussie should know how to save a life by 2030. FreeFlow is the fastest way there.
          </div>
        </div>
      </div>

      {/* Suburb leaderboard */}
      <div style={{ padding: "20px 16px 0" }}>
        <div className="eyebrow" style={{ paddingLeft: 6 }}>SUBURBS NEAR YOU</div>
        <div style={{
          marginTop: 8, background: "var(--surface)",
          border: "1px solid var(--line)", borderRadius: 22, overflow: "hidden"
        }}>
          {[
            { name: "Surry Hills",       trained: 612, pop: 8200,  pct: 75, you: true },
            { name: "Darlinghurst",      trained: 489, pop: 9800,  pct: 50, you: false },
            { name: "Redfern",           trained: 342, pop: 7100,  pct: 48, you: false },
            { name: "Paddington",        trained: 256, pop: 5400,  pct: 47, you: false },
          ].map((s, i, arr) => (
            <div key={s.name} style={{
              display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 14,
              alignItems: "center", padding: "14px 18px",
              borderBottom: i < arr.length - 1 ? "1px solid var(--line)" : "none",
              background: s.you ? "rgba(212,184,116,0.08)" : "transparent"
            }}>
              <div className="mono" style={{
                fontSize: 14, fontWeight: 700, color: "var(--fg-mute)",
                width: 18
              }}>{i + 1}</div>
              <div style={{ minWidth: 0 }}>
                <div style={{
                  fontSize: 15, fontWeight: 600, letterSpacing: "-0.005em",
                  display: "flex", alignItems: "center", gap: 8
                }}>
                  {s.name}
                  {s.you && (
                    <span style={{
                      padding: "2px 8px", borderRadius: 999,
                      background: "var(--ink)", color: "var(--cream)",
                      fontSize: 9, fontWeight: 700, letterSpacing: "0.1em",
                      fontFamily: "var(--font-mono)"
                    }}>YOU</span>
                  )}
                </div>
                <div style={{ marginTop: 6, height: 4, borderRadius: 2, background: "var(--ink-06)", overflow: "hidden" }}>
                  <div style={{ width: `${s.pct}%`, height: "100%", background: s.you ? "var(--brand)" : "var(--ink-30)" }}/>
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div className="mono" style={{ fontSize: 14, fontWeight: 700, letterSpacing: "-0.02em" }}>{s.trained}</div>
                <div style={{ fontSize: 10, color: "var(--fg-mute)", letterSpacing: "0.04em" }}>{s.pct}% covered</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Your contribution */}
      <div style={{ padding: "20px 16px 0" }}>
        <div style={{
          background: "var(--ink)", color: "var(--cream)",
          padding: "20px 20px 18px",
          borderRadius: 22, position: "relative", overflow: "hidden"
        }}>
          <div style={{
            position: "absolute", top: 0, left: 0, right: 0, height: 3,
            background: "var(--brand)"
          }}/>
          <div className="eyebrow" style={{ color: "var(--brand)" }}>YOUR CONTRIBUTION</div>
          <div style={{
            fontSize: 24, fontWeight: 700, letterSpacing: "-0.025em",
            marginTop: 8, lineHeight: 1.1, textWrap: "pretty"
          }}>
            You're <span className="mono" style={{ color: "var(--brand)" }}>1 of 8</span> in your block.<br/>
            Bring a neighbour and the dot doubles.
          </div>
          <button style={{
            marginTop: 16, width: "100%", padding: "16px 18px",
            background: "var(--cream)", color: "var(--ink)",
            borderRadius: 16, border: "none", cursor: "pointer",
            fontSize: 15, fontWeight: 700, letterSpacing: "-0.005em",
            display: "flex", alignItems: "center", justifyContent: "center", gap: 8
          }}>
            <IconShare size={16}/> Invite a neighbour
          </button>
        </div>
      </div>
    </div>
  );
}

function BigStat({ big, label, sub, tone }) {
  const accentColor = tone === "accent" ? "var(--accent)" : tone === "mint" ? "var(--mint-deep)" : "var(--fg)";
  return (
    <div style={{
      padding: "18px 12px", background: "var(--surface)",
      textAlign: "center"
    }}>
      <div className="mono" style={{
        fontSize: 28, fontWeight: 700, letterSpacing: "-0.03em",
        color: accentColor, lineHeight: 1
      }}>{big}</div>
      <div style={{
        fontSize: 12, fontWeight: 600, marginTop: 6, letterSpacing: "-0.005em"
      }}>{label}</div>
      <div style={{
        fontSize: 10, color: "var(--fg-mute)", marginTop: 1,
        letterSpacing: "0.02em"
      }}>{sub}</div>
    </div>
  );
}

function Ticker({ target }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let raf;
    const start = performance.now();
    const dur = 1200;
    const tick = (t) => {
      const k = Math.min(1, (t - start) / dur);
      const e = 1 - Math.pow(1 - k, 3);
      setN(Math.floor(target * e));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return <>{n.toLocaleString()}</>;
}

function AustraliaMap() {
  // Layered density: a lot of sparse dots across the whole continent,
  // medium clusters around every capital, dense glow at Sydney (you).
  const dots = useMemo(() => {
    const rand = (s) => { let x = Math.sin(s) * 10000; return x - Math.floor(x); };
    const out = [];
    // Dense cluster around capitals
    const capitals = [
      { x: 322, y: 218, r: 32, n: 60 }, // Sydney (you)
      { x: 268, y: 268, r: 26, n: 45 }, // Melbourne
      { x: 320, y: 162, r: 22, n: 35 }, // Brisbane
      { x: 110, y: 218, r: 22, n: 30 }, // Perth
      { x: 244, y: 240, r: 16, n: 18 }, // Adelaide
      { x: 268, y: 324, r: 12, n: 12 }, // Hobart
    ];
    capitals.forEach((c, ci) => {
      for (let i = 0; i < c.n; i++) {
        const a = rand(ci*100 + i) * Math.PI * 2;
        const dr = rand(ci*100 + i + 0.3) * c.r;
        out.push({ x: c.x + Math.cos(a) * dr, y: c.y + Math.sin(a) * dr, big: false });
      }
    });
    // Sparse continental scatter
    for (let i = 0; i < 180; i++) {
      const x = 80 + rand(i*1.3) * 280;
      const y = 90 + rand(i*2.7) * 200;
      out.push({ x, y, big: false, faint: true });
    }
    return out;
  }, []);

  return (
    <svg viewBox="0 0 400 400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
      <defs>
        <radialGradient id="cityGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.7"/>
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0"/>
        </radialGradient>
        <radialGradient id="youGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="1"/>
          <stop offset="50%" stopColor="var(--accent)" stopOpacity="0.4"/>
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0"/>
        </radialGradient>
        <clipPath id="ozClip">
          <path d="M126 142 L142 130 L168 122 L188 116 L210 116 L234 110 L256 108 L274 104 L296 110 L312 116 L328 130 L342 144 L348 162 L348 184 L340 200 L334 218 L334 240 L326 256 L312 270 L296 282 L276 286 L254 282 L232 286 L210 290 L188 286 L168 282 L150 274 L132 262 L118 246 L108 226 L106 204 L110 184 L116 164 Z"/>
        </clipPath>
      </defs>

      {/* Outer glow halo */}
      <path d="M126 142 L142 130 L168 122 L188 116 L210 116 L234 110 L256 108 L274 104 L296 110 L312 116 L328 130 L342 144 L348 162 L348 184 L340 200 L334 218 L334 240 L326 256 L312 270 L296 282 L276 286 L254 282 L232 286 L210 290 L188 286 L168 282 L150 274 L132 262 L118 246 L108 226 L106 204 L110 184 L116 164 Z"
        fill="rgba(212,184,116,0.04)"
        stroke="rgba(212,184,116,0.18)"
        strokeWidth="1"/>

      {/* Australia outline (slightly stylized but recognisable) */}
      <path d="M126 142 L142 130 L168 122 L188 116 L210 116 L234 110 L256 108 L274 104 L296 110 L312 116 L328 130 L342 144 L348 162 L348 184 L340 200 L334 218 L334 240 L326 256 L312 270 L296 282 L276 286 L254 282 L232 286 L210 290 L188 286 L168 282 L150 274 L132 262 L118 246 L108 226 L106 204 L110 184 L116 164 Z"
        fill="rgba(242,235,221,0.025)"
        stroke="rgba(242,235,221,0.3)"
        strokeWidth="1.2"/>

      {/* Tasmania */}
      <path d="M268 314 L286 318 L290 332 L278 340 L262 336 L258 322 Z"
        fill="rgba(242,235,221,0.025)"
        stroke="rgba(242,235,221,0.3)"
        strokeWidth="1.2"/>

      {/* City glow halos */}
      <g clipPath="url(#ozClip)">
        <circle cx="322" cy="218" r="50" fill="url(#youGlow)"/>
        <circle cx="268" cy="268" r="36" fill="url(#cityGlow)"/>
        <circle cx="320" cy="162" r="32" fill="url(#cityGlow)"/>
        <circle cx="110" cy="218" r="32" fill="url(#cityGlow)"/>
        <circle cx="244" cy="240" r="22" fill="url(#cityGlow)"/>
      </g>

      {/* Density dots */}
      <g clipPath="url(#ozClip)">
        {dots.map((d, i) => (
          <circle key={i} cx={d.x} cy={d.y} r={d.faint ? 1.1 : 1.6}
            fill="var(--accent)"
            opacity={d.faint ? 0.35 : 0.85}/>
        ))}
      </g>

      {/* You pulse - Sydney */}
      <g>
        <circle cx="322" cy="218" r="6" fill="var(--accent)">
          <animate attributeName="r" values="5;9;5" dur="2s" repeatCount="indefinite"/>
        </circle>
        <circle cx="322" cy="218" r="3" fill="#fff"/>
        <circle cx="322" cy="218" r="14" fill="none" stroke="var(--accent)" strokeWidth="1" opacity="0.6">
          <animate attributeName="r" values="6;22;6" dur="2s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0.6;0;0.6" dur="2s" repeatCount="indefinite"/>
        </circle>
      </g>

      {/* City labels */}
      {[
        ["SYDNEY",    332, 222, "you"],
        ["MELBOURNE", 278, 272],
        ["BRISBANE",  330, 166],
        ["PERTH",     120, 222],
        ["ADELAIDE",  254, 244],
        ["HOBART",    278, 328],
      ].map(([n, x, y, mode]) => (
        <g key={n}>
          <text x={x + 4} y={y + 3}
            fill={mode === "you" ? "var(--accent)" : "rgba(242,235,221,0.5)"}
            fontSize="8" fontWeight="700"
            fontFamily="var(--font-mono)"
            letterSpacing="1.2">{n}</text>
        </g>
      ))}
    </svg>
  );
}

Object.assign(window, { Coverage });
