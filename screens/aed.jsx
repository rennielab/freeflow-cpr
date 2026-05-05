/* AED Map — find the closest defibrillator.
   Visual: detailed editorial street map with you-at-centre, walking-route polyline
   to the selected AED, status badges (24h, business hours, locked-need-staff),
   detail sheet with walking time, access notes, and photo placeholder. */

function AEDMap({ go, back }) {
  const aeds = [
    { id: 1, name: "Surry Hills Library",     x: 32, y: 36, m: 220, walkMin: 3,  status: "24h",   hours: "Open · 24 hours",  access: "Wall-mounted, foyer near entry", route: [[50,52],[44,48],[38,44],[34,40],[32,36]] },
    { id: 2, name: "Bourke St Pharmacy",      x: 70, y: 28, m: 380, walkMin: 5,  status: "open",  hours: "Open until 9:00 pm", access: "Behind counter, ask staff",       route: [[50,52],[58,46],[64,40],[68,34],[70,28]] },
    { id: 3, name: "Crown St Public School",  x: 76, y: 64, m: 540, walkMin: 7,  status: "locked",hours: "Locked · opens 8:00 am", access: "Reception only, school hours", route: [[50,52],[58,54],[66,58],[72,62],[76,64]] },
    { id: 4, name: "Prince Alfred Park Pool", x: 18, y: 72, m: 780, walkMin: 10, status: "open",  hours: "Open until 7:00 pm", access: "Reception desk, shallow end",     route: [[50,52],[42,58],[34,64],[26,68],[18,72]] },
  ];
  const [selected, setSelected] = useState(aeds[0]);
  const [view, setView] = useState("map"); // map | list

  return (
    <div style={{ paddingBottom: 0, height: "100%", display: "flex", flexDirection: "column" }}>
      <ScreenHeader
        eyebrow="EMERGENCY ESSENTIALS"
        title="AEDs near you"
        action={
          <div style={{ display: "flex", gap: 6, padding: 4, borderRadius: 999, background: "var(--ink-06)" }}>
            <SegBtn active={view === "map"}  onClick={() => setView("map")}>Map</SegBtn>
            <SegBtn active={view === "list"} onClick={() => setView("list")}>List</SegBtn>
          </div>
        }
      />

      {view === "map" ? (
        <AedMapView aeds={aeds} selected={selected} setSelected={setSelected} />
      ) : (
        <AedListView aeds={aeds} selected={selected} setSelected={setSelected} />
      )}

      {/* Selected detail sheet — always visible */}
      <SelectedSheet selected={selected} onCoverage={() => go("coverage")} />
    </div>
  );
}

function SegBtn({ active, onClick, children }) {
  return (
    <button onClick={onClick} style={{
      padding: "6px 12px", borderRadius: 999, border: "none",
      background: active ? "var(--ink)" : "transparent",
      color: active ? "var(--cream)" : "var(--fg)",
      fontSize: 12, fontWeight: 600, letterSpacing: "-0.005em",
      cursor: "pointer"
    }}>{children}</button>
  );
}

/* ─────────── MAP VIEW ─────────── */

function AedMapView({ aeds, selected, setSelected }) {
  return (
    <div style={{
      flex: 1, minHeight: 360, margin: "0 16px", borderRadius: 24,
      position: "relative", overflow: "hidden",
      background: "#EDE7D4", // map cream
      border: "1px solid var(--line)"
    }}>
      <DetailedMapBase />

      {/* radius rings */}
      <div style={{
        position: "absolute", left: "50%", top: "52%",
        width: 320, height: 320, borderRadius: 160,
        transform: "translate(-50%,-50%)",
        border: "1.5px dashed rgba(31,29,28,0.18)"
      }}/>
      <div style={{
        position: "absolute", left: "50%", top: "52%",
        width: 200, height: 200, borderRadius: 100,
        transform: "translate(-50%,-50%)",
        border: "1px dashed rgba(31,29,28,0.12)"
      }}/>

      {/* radius labels */}
      <div style={{
        position: "absolute", left: "50%", top: "52%",
        transform: "translate(75px, -100px)",
        fontSize: 9, fontWeight: 700, letterSpacing: "0.14em",
        color: "rgba(31,29,28,0.45)", fontFamily: "var(--font-mono)",
        background: "#EDE7D4", padding: "2px 6px"
      }}>500 M</div>
      <div style={{
        position: "absolute", left: "50%", top: "52%",
        transform: "translate(115px, -160px)",
        fontSize: 9, fontWeight: 700, letterSpacing: "0.14em",
        color: "rgba(31,29,28,0.45)", fontFamily: "var(--font-mono)",
        background: "#EDE7D4", padding: "2px 6px"
      }}>1 KM</div>

      {/* walking route to selected */}
      <RouteOverlay route={selected.route} />

      {/* you-are-here */}
      <div style={{
        position: "absolute", left: "50%", top: "52%",
        transform: "translate(-50%,-50%)", zIndex: 3
      }}>
        <div style={{
          position: "absolute", inset: -20, borderRadius: 50,
          background: "rgba(126,217,225,0.35)",
          animation: "live 2.4s infinite"
        }}/>
        <div style={{
          width: 22, height: 22, borderRadius: 11,
          background: "var(--cyan)", border: "3px solid var(--ink)",
          boxShadow: "0 4px 12px rgba(0,0,0,0.25)"
        }}/>
      </div>

      {/* AED pins */}
      {aeds.map(a => (
        <button key={a.id} onClick={() => setSelected(a)} style={{
          position: "absolute",
          left: `${a.x}%`, top: `${a.y}%`,
          transform: "translate(-50%,-100%)",
          background: "transparent", border: "none", padding: 0, cursor: "pointer",
          zIndex: selected.id === a.id ? 4 : 2
        }}>
          <AEDPin status={a.status} active={selected.id === a.id} walkMin={a.walkMin}/>
        </button>
      ))}

      {/* Top-left chip */}
      <div style={{
        position: "absolute", top: 12, left: 12,
        padding: "8px 12px", borderRadius: 12,
        background: "rgba(255,255,255,0.92)",
        backdropFilter: "blur(8px)",
        boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
        display: "flex", alignItems: "center", gap: 8
      }}>
        <div style={{
          width: 8, height: 8, borderRadius: 4,
          background: "var(--mint-deep)",
          animation: "pulse-dot 1.5s infinite"
        }}/>
        <div className="mono" style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", color: "var(--ink)" }}>
          1 KM · 4 DEVICES
        </div>
      </div>

      {/* Top-right zoom controls */}
      <div style={{
        position: "absolute", top: 12, right: 12,
        display: "flex", flexDirection: "column",
        background: "rgba(255,255,255,0.92)",
        backdropFilter: "blur(8px)",
        borderRadius: 12, overflow: "hidden",
        boxShadow: "0 4px 12px rgba(0,0,0,0.06)"
      }}>
        <button style={{ padding: "10px 12px", border: "none", background: "transparent", borderBottom: "1px solid var(--line)", cursor: "pointer", fontSize: 18, fontWeight: 300 }}>+</button>
        <button style={{ padding: "10px 12px", border: "none", background: "transparent", cursor: "pointer", fontSize: 18, fontWeight: 300 }}>−</button>
      </div>

      {/* Bottom-right recentre */}
      <button style={{
        position: "absolute", bottom: 12, right: 12,
        width: 44, height: 44, borderRadius: 22,
        background: "rgba(255,255,255,0.92)",
        backdropFilter: "blur(8px)",
        border: "none",
        boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
        display: "grid", placeItems: "center", cursor: "pointer"
      }}>
        <IconNav size={18} style={{ color: "var(--cyan-deep, #4BB7C2)" }}/>
      </button>
    </div>
  );
}

function AEDPin({ status, active, walkMin }) {
  const bg = status === "24h"    ? "var(--red)"
           : status === "open"   ? "var(--red)"
           : "var(--ink-30)";
  const ring = active ? "var(--ink)" : "#fff";
  return (
    <div style={{
      display: "flex", flexDirection: "column", alignItems: "center", gap: 0,
      transform: active ? "scale(1.1)" : "scale(1)",
      transition: "transform .2s var(--ease)"
    }}>
      {active && (
        <div style={{
          padding: "4px 8px", borderRadius: 10,
          background: "var(--ink)", color: "var(--cream)",
          fontSize: 10, fontWeight: 700, letterSpacing: "0.06em",
          marginBottom: 4, whiteSpace: "nowrap",
          fontFamily: "var(--font-mono)"
        }}>
          {walkMin} MIN
        </div>
      )}
      <div style={{
        width: 42, height: 42, borderRadius: 14,
        background: bg, color: "#fff",
        border: `3px solid ${ring}`,
        boxShadow: active
          ? "0 8px 24px rgba(230,57,70,0.45)"
          : "0 4px 14px rgba(0,0,0,0.18)",
        display: "grid", placeItems: "center",
        fontWeight: 800, fontSize: 11, letterSpacing: "0.04em",
        position: "relative"
      }}>
        AED
        {status === "24h" && (
          <div style={{
            position: "absolute", top: -4, right: -4,
            width: 16, height: 16, borderRadius: 8,
            background: "var(--mint)", border: "2px solid #fff",
            color: "var(--ink)",
            fontSize: 8, fontWeight: 800,
            display: "grid", placeItems: "center",
            letterSpacing: "0"
          }}>24</div>
        )}
        {status === "locked" && (
          <div style={{
            position: "absolute", top: -4, right: -4,
            width: 16, height: 16, borderRadius: 8,
            background: "var(--ink)", border: "2px solid #fff",
            display: "grid", placeItems: "center"
          }}>
            <IconLock size={9} style={{ color: "#fff" }}/>
          </div>
        )}
      </div>
      <div style={{
        width: 0, height: 0,
        borderLeft: "6px solid transparent",
        borderRight: "6px solid transparent",
        borderTop: `8px solid ${bg}`,
        marginTop: -1
      }}/>
    </div>
  );
}

function RouteOverlay({ route }) {
  // route is array of [x%, y%] points; draw a dashed polyline + animated dot
  const pts = route.map(([x, y]) => `${x},${y}`).join(" ");
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{
      position: "absolute", inset: 0, width: "100%", height: "100%",
      pointerEvents: "none", zIndex: 2
    }}>
      <polyline points={pts}
        fill="none" stroke="var(--ink)" strokeWidth="0.6"
        strokeLinecap="round" strokeLinejoin="round"
        strokeDasharray="1.4 1.4"/>
      <polyline points={pts}
        fill="none" stroke="var(--ink)" strokeWidth="0.6"
        strokeLinecap="round" strokeLinejoin="round"
        strokeDasharray="1.4 1.4" opacity="0.4"
        style={{ animation: "route-dash 1.2s linear infinite" }}/>
    </svg>
  );
}

/* Detailed editorial-feel street base */
function DetailedMapBase() {
  return (
    <svg viewBox="0 0 400 400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} preserveAspectRatio="xMidYMid slice">
      {/* park (NW) */}
      <path d="M0 80 L120 60 L150 130 L80 180 L0 160 Z" fill="rgba(143,229,192,0.4)"/>
      <path d="M0 80 L120 60 L150 130 L80 180 L0 160 Z" fill="none" stroke="rgba(74,167,135,0.4)" strokeWidth="1" strokeDasharray="2 3"/>

      {/* park label */}
      <text x="60" y="120" fontSize="9" fontWeight="700" fill="rgba(74,167,135,0.7)" letterSpacing="1.5" fontFamily="var(--font-mono)">SHANNON RES</text>

      {/* water sliver bottom-left */}
      <path d="M0 360 Q80 350 140 380 L0 400 Z" fill="rgba(126,217,225,0.35)"/>

      {/* major road (horizontal arterial) */}
      <path d="M-10 220 Q200 200 410 230" stroke="#fff" strokeWidth="14" fill="none"/>
      <path d="M-10 220 Q200 200 410 230" stroke="rgba(31,29,28,0.12)" strokeWidth="14.5" fill="none"/>
      <path d="M-10 220 Q200 200 410 230" stroke="rgba(31,29,28,0.4)" strokeWidth="0.5" strokeDasharray="6 6" fill="none"/>

      {/* major road (vertical) */}
      <path d="M260 -10 Q240 200 270 410" stroke="#fff" strokeWidth="14" fill="none"/>
      <path d="M260 -10 Q240 200 270 410" stroke="rgba(31,29,28,0.12)" strokeWidth="14.5" fill="none"/>
      <path d="M260 -10 Q240 200 270 410" stroke="rgba(31,29,28,0.4)" strokeWidth="0.5" strokeDasharray="6 6" fill="none"/>

      {/* secondary streets */}
      <g stroke="#fff" strokeWidth="7" fill="none">
        <path d="M-10 90 L410 105"/>
        <path d="M-10 320 L410 335"/>
        <path d="M120 -10 L130 410"/>
        <path d="M380 -10 L370 410"/>
      </g>
      <g stroke="rgba(31,29,28,0.1)" strokeWidth="7.5" fill="none">
        <path d="M-10 90 L410 105"/>
        <path d="M-10 320 L410 335"/>
        <path d="M120 -10 L130 410"/>
        <path d="M380 -10 L370 410"/>
      </g>

      {/* alleys */}
      <g stroke="#fff" strokeWidth="3" fill="none" opacity="0.85">
        <path d="M-10 155 L410 170"/>
        <path d="M-10 270 L410 280"/>
        <path d="M190 -10 L195 410"/>
        <path d="M325 -10 L320 410"/>
      </g>

      {/* building blocks (subtle) */}
      <g fill="rgba(31,29,28,0.045)">
        <rect x="135" y="105" width="50" height="45" rx="2"/>
        <rect x="200" y="108" width="55" height="45" rx="2"/>
        <rect x="275" y="110" width="45" height="45" rx="2"/>
        <rect x="330" y="112" width="40" height="45" rx="2"/>
        <rect x="135" y="175" width="50" height="40" rx="2"/>
        <rect x="200" y="172" width="55" height="40" rx="2"/>
        <rect x="280" y="170" width="40" height="40" rx="2"/>
        <rect x="328" y="170" width="42" height="40" rx="2"/>
        <rect x="135" y="240" width="50" height="70" rx="2"/>
        <rect x="200" y="245" width="55" height="65" rx="2"/>
        <rect x="280" y="245" width="40" height="65" rx="2"/>
        <rect x="328" y="248" width="42" height="62" rx="2"/>
        <rect x="135" y="330" width="50" height="55" rx="2"/>
        <rect x="200" y="332" width="55" height="55" rx="2"/>
        <rect x="280" y="335" width="40" height="55" rx="2"/>
        <rect x="328" y="335" width="42" height="55" rx="2"/>
      </g>

      {/* street labels */}
      <text x="200" y="216" fontSize="7" fontWeight="600" fill="rgba(31,29,28,0.5)" letterSpacing="2" fontFamily="var(--font-mono)">CLEVELAND ST</text>
      <text x="270" y="160" fontSize="7" fontWeight="600" fill="rgba(31,29,28,0.5)" letterSpacing="2" fontFamily="var(--font-mono)" transform="rotate(89 270 160)">CROWN ST</text>
    </svg>
  );
}

/* ─────────── LIST VIEW ─────────── */

function AedListView({ aeds, selected, setSelected }) {
  return (
    <div style={{
      flex: 1, minHeight: 360, margin: "0 16px", borderRadius: 24,
      background: "var(--surface)", border: "1px solid var(--line)",
      padding: "16px", overflowY: "auto"
    }}>
      <div style={{ display: "grid", gap: 10 }}>
        {aeds.map(a => (
          <button key={a.id} onClick={() => setSelected(a)} style={{
            background: selected.id === a.id ? "var(--ink)" : "var(--cream)",
            color: selected.id === a.id ? "var(--cream)" : "var(--fg)",
            border: selected.id === a.id ? "none" : "1px solid var(--line)",
            borderRadius: 18, padding: "14px 16px",
            display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 14,
            alignItems: "center", textAlign: "left", cursor: "pointer"
          }}>
            <div style={{
              width: 44, height: 44, borderRadius: 12,
              background: a.status === "locked"
                ? (selected.id === a.id ? "rgba(242,235,221,0.15)" : "var(--ink-06)")
                : "var(--red)",
              color: a.status === "locked"
                ? (selected.id === a.id ? "var(--cream)" : "var(--fg-mute)")
                : "#fff",
              display: "grid", placeItems: "center"
            }}>
              <IconAED size={20}/>
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: "-0.005em" }}>{a.name}</div>
              <div style={{ fontSize: 12, opacity: 0.65, marginTop: 2 }}>{a.hours}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div className="mono" style={{ fontSize: 16, fontWeight: 700, letterSpacing: "-0.02em" }}>{a.walkMin}</div>
              <div style={{ fontSize: 10, opacity: 0.55, letterSpacing: "0.08em" }}>MIN WALK</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ─────────── SELECTED SHEET ─────────── */

function SelectedSheet({ selected, onCoverage }) {
  const statusBadge = selected.status === "24h"
    ? { label: "24/7 ACCESS", bg: "var(--mint)", fg: "var(--ink)" }
    : selected.status === "locked"
    ? { label: "STAFF ONLY",  bg: "var(--ink-06)", fg: "var(--fg-mute)" }
    : { label: "OPEN NOW",    bg: "var(--accent)", fg: "var(--ink)" };

  return (
    <div style={{ padding: "16px 16px 120px" }}>
      <div style={{
        background: "var(--ink)", color: "var(--cream)",
        borderRadius: 22, padding: "18px 18px 16px",
        position: "relative", overflow: "hidden"
      }}>
        {/* sand accent bar */}
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, height: 3,
          background: "linear-gradient(90deg, var(--accent) 0%, var(--accent) 60%, transparent 100%)"
        }}/>

        <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
          <div style={{
            width: 56, height: 56, borderRadius: 16,
            background: "var(--red)", color: "#fff",
            display: "grid", placeItems: "center", flexShrink: 0
          }}>
            <IconAED size={28}/>
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{
              display: "inline-block", padding: "3px 8px", borderRadius: 999,
              background: statusBadge.bg, color: statusBadge.fg,
              fontSize: 9, fontWeight: 700, letterSpacing: "0.1em",
              fontFamily: "var(--font-mono)"
            }}>{statusBadge.label}</div>
            <div style={{ fontSize: 18, fontWeight: 700, marginTop: 6, letterSpacing: "-0.02em" }}>
              {selected.name}
            </div>
            <div style={{ fontSize: 12, opacity: 0.65, marginTop: 2 }}>{selected.hours}</div>
          </div>
        </div>

        {/* metric row */}
        <div style={{
          display: "grid", gridTemplateColumns: "1fr 1fr 1fr",
          gap: 1, marginTop: 16,
          background: "rgba(242,235,221,0.12)",
          borderRadius: 14, overflow: "hidden"
        }}>
          {[
            { label: "DISTANCE", value: `${selected.m}`, unit: "m" },
            { label: "WALK",     value: `${selected.walkMin}`, unit: "min" },
            { label: "ACCURACY", value: "±4", unit: "m" },
          ].map(m => (
            <div key={m.label} style={{
              padding: "10px 12px", background: "var(--ink)",
              textAlign: "center"
            }}>
              <div style={{
                fontSize: 9, fontWeight: 700, letterSpacing: "0.12em",
                opacity: 0.55, fontFamily: "var(--font-mono)"
              }}>{m.label}</div>
              <div className="mono" style={{ fontSize: 18, fontWeight: 700, marginTop: 2, letterSpacing: "-0.02em" }}>
                {m.value}<span style={{ fontSize: 11, opacity: 0.55, marginLeft: 2 }}>{m.unit}</span>
              </div>
            </div>
          ))}
        </div>

        {/* access note */}
        <div style={{
          marginTop: 12, padding: "10px 12px", borderRadius: 12,
          background: "rgba(242,235,221,0.06)",
          fontSize: 12, opacity: 0.85, lineHeight: 1.4,
          letterSpacing: "-0.005em"
        }}>
          <span style={{ fontWeight: 600 }}>Access:</span> {selected.access}
        </div>

        {/* CTAs */}
        <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
          <button style={{
            flex: 1, padding: "14px 16px", borderRadius: 14, border: "none",
            background: "var(--cream)", color: "var(--ink)",
            fontSize: 14, fontWeight: 700, letterSpacing: "-0.005em",
            display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            cursor: "pointer"
          }}>
            <IconNav size={16}/> Walking directions
          </button>
          <button style={{
            padding: "14px 16px", borderRadius: 14, border: "none",
            background: "rgba(242,235,221,0.12)", color: "var(--cream)",
            fontSize: 14, fontWeight: 700, cursor: "pointer",
            display: "grid", placeItems: "center"
          }}>
            <IconShare size={16}/>
          </button>
        </div>
      </div>

      <button onClick={onCoverage} style={{
        marginTop: 12, width: "100%", border: "none", cursor: "pointer",
        background: "var(--accent)", color: "var(--ink)",
        padding: "16px 20px", borderRadius: 20,
        display: "flex", justifyContent: "space-between", alignItems: "center"
      }}>
        <div style={{ textAlign: "left" }}>
          <div className="eyebrow" style={{ color: "rgba(31,29,28,0.6)", margin: 0 }}>NATIONAL VIEW</div>
          <div style={{ fontSize: 16, fontWeight: 700, marginTop: 2, letterSpacing: "-0.01em" }}>See coverage across Australia</div>
        </div>
        <IconChevron size={20}/>
      </button>
    </div>
  );
}

Object.assign(window, { AEDMap });
