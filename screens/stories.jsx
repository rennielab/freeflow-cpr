/* Stories — editorial feed of opt-in real saves.
   Visual: hero featured story (full-bleed colour with portrait + audio waveform),
   varied card sizes (large hero, magazine-style stack, mini quotes),
   filter chips, "this week" stat, and a write-your-own prompt at the end. */

const STORY_DATA = [
  {
    id: 1,
    name: "Dave Winner, 71",
    place: "Coledale, NSW",
    headline: "I'm the reason this app exists. I'm also the reason it works.",
    when: "Featured",
    tint: "var(--cyan)",
    accent: "var(--cyan-deep, #4BB7C2)",
    audioMin: 7,
    listens: "12.4k",
    saved: 1,
    role: "CPR trainer & survivor",
    image: "media/dave-portrait.jpg",
    heroImage: "media/dave-balcony.jpg",
    body: "I went down on a Tuesday. No warning. My wife started compressions before the ambo arrived — she'd done a course six years earlier and almost forgot it. Almost. That word is why we built FreeFlow. Now I run sessions at the surf club every fortnight. Nine people on the coast can do CPR because of those sessions. One of them used it last summer. The chain keeps going."
  },
  {
    id: 2,
    name: "Priya, 28",
    place: "Carlton, VIC",
    heroImage: "media/cpr-training-mat.jpg",
    headline: "The drill on day 47 of my streak was hand placement on an infant.",
    when: "1 week ago",
    tint: "var(--pink)",
    accent: "#D8757F",
    audioMin: 6,
    listens: "1.8k",
    saved: 1,
    role: "Aunt · midwife in training",
    body: "I almost skipped it. Then my niece stopped breathing four days later at a family lunch. Two fingers. Centre of the chest. She started crying mid-compression. Best sound I've ever heard. The drill saved her — full stop."
  },
  {
    id: 3,
    name: "Dale, 51",
    place: "Newcastle, NSW",
    heroImage: "media/cpr-aed-trainer.jpg",
    headline: "FreeFlow called the ambulance for me. I just kept pushing.",
    when: "3 weeks ago",
    tint: "var(--mint)",
    accent: "var(--mint-deep)",
    audioMin: 5,
    listens: "3.1k",
    saved: 1,
    role: "Tradie",
    body: "I hit the SOS. The phone took over — voice in my ear, beat in my hands. I didn't have to think about anything except the man on the floor. Six minutes felt like six seconds. Paramedics took over. He made it."
  },
  {
    id: 4,
    name: "Mei, 41",
    place: "Adelaide, SA",
    heroImage: "media/coast-aerial.jpg",
    headline: "My dad. The kitchen floor. I knew exactly what to do.",
    when: "1 month ago",
    tint: "var(--accent)",
    accent: "var(--accent-deep)",
    audioMin: 3,
    listens: "5.6k",
    saved: 1,
    role: "Daughter",
    body: "He survived. I didn't freeze. That's the gift FreeFlow gave me — not freezing."
  },
];

function Stories({ go, back }) {
  const [filter, setFilter] = useState("all");
  const featured = STORY_DATA[0];
  const rest = STORY_DATA.slice(1);

  return (
    <div style={{ paddingBottom: 120 }}>
      <div style={{ padding: "8px 24px 0" }}>
        <button onClick={back} style={{
          width: 40, height: 40, borderRadius: 20, background: "var(--ink-06)",
          display: "grid", placeItems: "center", marginBottom: 12,
          border: "none", cursor: "pointer"
        }}><IconChevronLeft size={20}/></button>
      </div>

      {/* Header with live counter */}
      <div style={{ padding: "0 24px 16px" }}>
        <div className="eyebrow" style={{ marginBottom: 10 }}>
          <span className="live-dot" style={{ marginRight: 8, display: "inline-block", verticalAlign: "middle" }}/>
          REAL EMERGENCIES · OPT-IN
        </div>
        <h1 className="h1" style={{ margin: 0, lineHeight: 0.95, letterSpacing: "-0.04em" }}>
          Stories
        </h1>
        <div style={{
          display: "flex", alignItems: "baseline", gap: 12, marginTop: 12,
          fontSize: 14, color: "var(--fg-soft)", letterSpacing: "-0.005em"
        }}>
          <span className="mono" style={{ fontSize: 20, fontWeight: 700, color: "var(--fg)", letterSpacing: "-0.02em" }}>14</span>
          <span>saves this week. Names changed where requested.</span>
        </div>
      </div>

      {/* Filter chips */}
      <div style={{
        padding: "0 24px 16px", display: "flex", gap: 8, overflowX: "auto",
        scrollbarWidth: "none"
      }}>
        {[
          { id: "all",    label: "All", n: 47 },
          { id: "adult",  label: "Adult", n: 32 },
          { id: "child",  label: "Child", n: 9 },
          { id: "infant", label: "Infant", n: 4 },
          { id: "audio",  label: "Audio", n: 18 },
        ].map(f => (
          <button key={f.id} onClick={() => setFilter(f.id)} style={{
            padding: "8px 14px", borderRadius: 999, border: "none", cursor: "pointer",
            background: filter === f.id ? "var(--ink)" : "var(--ink-06)",
            color: filter === f.id ? "var(--cream)" : "var(--fg)",
            fontSize: 13, fontWeight: 600, letterSpacing: "-0.005em",
            display: "flex", alignItems: "center", gap: 6, whiteSpace: "nowrap",
            flexShrink: 0
          }}>
            {f.label}
            <span className="mono" style={{
              fontSize: 11,
              opacity: filter === f.id ? 0.6 : 0.5
            }}>{f.n}</span>
          </button>
        ))}
      </div>

      {/* Featured hero card */}
      <div style={{ padding: "0 16px" }}>
        <FeaturedCard story={featured} onOpen={() => go("story", { id: featured.id })} />
      </div>

      {/* Section divider */}
      <div style={{ padding: "28px 24px 12px", display: "flex", alignItems: "center", gap: 12 }}>
        <div className="eyebrow" style={{ margin: 0 }}>MORE THIS MONTH</div>
        <div style={{ flex: 1, height: 1, background: "var(--line)" }}/>
      </div>

      {/* Story stack — varied sizes */}
      <div style={{ padding: "0 16px", display: "grid", gap: 12 }}>
        {rest.map((s, i) => (
          <StoryCard key={s.id} story={s} variant={i % 2 === 0 ? "wide" : "split"} onOpen={() => go("story", { id: s.id })} />
        ))}
      </div>

      {/* Pull-quote feature */}
      <div style={{ padding: "28px 16px 0" }}>
        <div style={{
          background: "var(--ink)", color: "var(--cream)",
          borderRadius: 28, padding: "32px 24px 28px",
          position: "relative", overflow: "hidden"
        }}>
          <div style={{
            position: "absolute", top: -20, left: 16,
            fontSize: 200, fontWeight: 700, opacity: 0.06,
            fontFamily: "var(--font-display, var(--font-sans))",
            lineHeight: 1, color: "var(--accent)"
          }}>"</div>
          <div className="eyebrow" style={{ color: "var(--accent)" }}>WHAT SURVIVORS SAY</div>
          <div style={{
            fontSize: 26, fontWeight: 700, letterSpacing: "-0.025em",
            marginTop: 12, lineHeight: 1.2, position: "relative",
            textWrap: "pretty"
          }}>
            The people who saved me weren't paramedics.<br/>
            They were a barista, a neighbour, and a stranger on a bus.
          </div>
          <div style={{
            display: "flex", alignItems: "center", gap: 10, marginTop: 20,
            fontSize: 12, opacity: 0.7, fontFamily: "var(--font-mono)",
            letterSpacing: "0.06em"
          }}>
            <div style={{ width: 24, height: 1, background: "var(--accent)" }}/>
            COMPILED FROM 41 SURVIVOR INTERVIEWS
          </div>
        </div>
      </div>

      {/* Share your story CTA */}
      <div style={{ padding: "20px 16px 0" }}>
        <button style={{
          width: "100%", textAlign: "left", border: "1px dashed var(--ink-30)",
          background: "var(--surface)", borderRadius: 22, padding: "20px 22px",
          display: "flex", gap: 16, alignItems: "center", cursor: "pointer"
        }}>
          <div style={{
            width: 52, height: 52, borderRadius: 16,
            background: "var(--accent)", color: "var(--ink)",
            display: "grid", placeItems: "center", flexShrink: 0
          }}>
            <IconHeart size={24}/>
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="eyebrow" style={{ marginBottom: 4 }}>SHARE YOURS</div>
            <div style={{ fontSize: 16, fontWeight: 700, letterSpacing: "-0.01em", lineHeight: 1.2 }}>
              If FreeFlow helped, tell the next million.
            </div>
            <div style={{ fontSize: 12, color: "var(--fg-mute)", marginTop: 4 }}>
              Anonymous by default. Audio or text. Takes 5 minutes.
            </div>
          </div>
          <IconChevron size={20} style={{ color: "var(--fg-mute)" }}/>
        </button>
      </div>
    </div>
  );
}

/* ─────────── FEATURED HERO CARD ─────────── */

function FeaturedCard({ story, onOpen }) {
  return (
    <button onClick={onOpen} style={{
      width: "100%", textAlign: "left", border: "none", cursor: "pointer",
      background: story.tint, color: "var(--ink)",
      borderRadius: 28, padding: 0, overflow: "hidden",
      position: "relative",
      boxShadow: "0 12px 40px rgba(0,0,0,0.08)"
    }}>
      {/* Hero photo */}
      {story.heroImage && (
        <div style={{
          position: "relative",
          width: "100%",
          aspectRatio: "4/5",
          overflow: "hidden",
          background: "var(--ink)"
        }}>
          <img src={story.heroImage} alt="" style={{
            position: "absolute", inset: 0, width: "100%", height: "100%",
            objectFit: "cover"
          }}/>
          {/* Top scrim */}
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(180deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0) 25%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.85) 100%)"
          }}/>

          {/* Top metadata strip */}
          <div style={{
            position: "absolute", top: 16, left: 20, right: 20,
            display: "flex", justifyContent: "space-between", alignItems: "center"
          }}>
            <div style={{
              padding: "5px 11px", borderRadius: 999,
              background: "var(--accent)", color: "var(--ink)",
              fontSize: 9, fontWeight: 700, letterSpacing: "0.14em",
              fontFamily: "var(--font-mono)"
            }}>★ FEATURED · {story.when.toUpperCase()}</div>
            <div style={{
              display: "flex", alignItems: "center", gap: 4,
              fontSize: 11, fontWeight: 600,
              color: "rgba(255,255,255,0.95)",
              padding: "4px 10px", borderRadius: 999,
              background: "rgba(0,0,0,0.4)",
              backdropFilter: "blur(8px)"
            }}>
              <IconHeart size={12} style={{ color: "var(--red)" }}/>
              <span className="mono">{story.listens}</span>
            </div>
          </div>

          {/* Headline + name overlay */}
          <div style={{
            position: "absolute", left: 0, right: 0, bottom: 0,
            padding: "20px 20px 18px", color: "var(--cream)"
          }}>
            <div style={{
              fontSize: 11, fontWeight: 700, letterSpacing: "0.12em",
              fontFamily: "var(--font-mono)", opacity: 0.9, marginBottom: 8,
              color: "var(--accent)"
            }}>
              {story.place.toUpperCase()}
            </div>
            <div style={{
              fontSize: 26, fontWeight: 700, letterSpacing: "-0.03em",
              lineHeight: 1.05, textWrap: "pretty"
            }}>
              "{story.headline}"
            </div>
            <div style={{
              fontSize: 13, opacity: 0.85, marginTop: 10,
              letterSpacing: "-0.005em"
            }}>
              <strong style={{ fontWeight: 700 }}>{story.name}</strong>
              <span style={{ opacity: 0.7 }}> · {story.role}</span>
            </div>
          </div>
        </div>
      )}

      {/* Audio strip — below photo */}
      <div style={{
        padding: "14px 18px",
        background: "rgba(31,29,28,0.08)",
        display: "flex", alignItems: "center", gap: 12,
        borderTop: "1px solid rgba(31,29,28,0.1)"
      }}>
        <div style={{
          width: 40, height: 40, borderRadius: 20,
          background: "var(--ink)", color: story.tint,
          display: "grid", placeItems: "center", flexShrink: 0
        }}>
          <IconPlay size={16} style={{ marginLeft: 2 }}/>
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            fontSize: 10, fontWeight: 700, letterSpacing: "0.1em",
            fontFamily: "var(--font-mono)", opacity: 0.65, marginBottom: 4
          }}>
            IN THEIR OWN WORDS · 0{story.audioMin}:24
          </div>
          <Waveform color="var(--ink)" />
        </div>
        <div style={{
          padding: "8px 12px", borderRadius: 10,
          background: "var(--ink)", color: "var(--cream)",
          fontSize: 11, fontWeight: 700,
          display: "flex", alignItems: "center", gap: 4
        }}>
          Read <IconChevron size={12}/>
        </div>
      </div>
    </button>
  );
}

/* ─────────── REGULAR STORY CARD ─────────── */

function StoryCard({ story, variant, onOpen }) {
  if (variant === "split") {
    return (
      <button onClick={onOpen} style={{
        width: "100%", textAlign: "left", border: "1px solid var(--line)",
        background: "var(--surface)", borderRadius: 22, padding: 0,
        cursor: "pointer", overflow: "hidden",
        display: "grid", gridTemplateColumns: "112px 1fr"
      }}>
        <div style={{
          background: story.tint, padding: 0,
          position: "relative", overflow: "hidden"
        }}>
          {story.heroImage ? (
            <>
              <img src={story.heroImage} alt="" style={{
                position: "absolute", inset: 0, width: "100%", height: "100%",
                objectFit: "cover"
              }}/>
              <div style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(180deg, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.55) 100%)"
              }}/>
              <div className="mono" style={{
                position: "absolute", left: 12, bottom: 10,
                fontSize: 9, fontWeight: 700, letterSpacing: "0.1em",
                color: "var(--cream)"
              }}>{story.when.toUpperCase()}</div>
            </>
          ) : (
            <div style={{
              padding: 14, height: "100%",
              display: "flex", flexDirection: "column", justifyContent: "space-between"
            }}>
              <div style={{
                width: 38, height: 38, borderRadius: 19,
                background: "var(--ink)", color: story.tint,
                display: "grid", placeItems: "center",
                fontSize: 14, fontWeight: 700
              }}>{story.name[0]}</div>
              <div className="mono" style={{
                fontSize: 9, fontWeight: 700, letterSpacing: "0.1em",
                color: "var(--ink)", opacity: 0.7
              }}>{story.when.toUpperCase()}</div>
            </div>
          )}
        </div>
        <div style={{ padding: "16px 18px" }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: "var(--fg-mute)", letterSpacing: "0.02em" }}>
            {story.name} · {story.place}
          </div>
          <div style={{
            fontSize: 17, fontWeight: 700, letterSpacing: "-0.015em",
            marginTop: 6, lineHeight: 1.2, textWrap: "pretty"
          }}>
            "{story.headline}"
          </div>
          <div style={{
            display: "flex", alignItems: "center", gap: 14, marginTop: 12,
            fontSize: 11, color: "var(--fg-mute)"
          }}>
            <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <IconPlay size={11}/> 0{story.audioMin}:24
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <IconHeart size={11}/> {story.listens}
            </span>
          </div>
        </div>
      </button>
    );
  }

  // wide variant — photo-led card with overlay
  return (
    <button onClick={onOpen} style={{
      width: "100%", textAlign: "left", border: "none", cursor: "pointer",
      background: story.tint, color: "var(--cream)",
      borderRadius: 22, padding: 0, overflow: "hidden",
      position: "relative",
      aspectRatio: story.heroImage ? "16/10" : "auto",
      minHeight: story.heroImage ? 0 : 180
    }}>
      {story.heroImage && (
        <>
          <img src={story.heroImage} alt="" style={{
            position: "absolute", inset: 0, width: "100%", height: "100%",
            objectFit: "cover"
          }}/>
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.05) 35%, rgba(0,0,0,0.85) 100%)"
          }}/>
        </>
      )}

      <div style={{
        position: story.heroImage ? "absolute" : "static",
        inset: 0, padding: "20px 22px 18px",
        display: "flex", flexDirection: "column", justifyContent: "space-between",
        color: story.heroImage ? "var(--cream)" : "var(--ink)"
      }}>
        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: "center"
        }}>
          <div style={{
            padding: "5px 11px", borderRadius: 999,
            background: story.heroImage ? "rgba(0,0,0,0.45)" : "var(--ink)",
            color: "var(--cream)",
            backdropFilter: story.heroImage ? "blur(8px)" : "none",
            fontSize: 9, fontWeight: 700, letterSpacing: "0.12em",
            fontFamily: "var(--font-mono)"
          }}>
            {story.place.toUpperCase()} · {story.when.toUpperCase()}
          </div>
          <div style={{
            padding: "5px 9px", borderRadius: 8,
            background: story.heroImage ? "rgba(0,0,0,0.45)" : "var(--ink)",
            color: "var(--cream)",
            backdropFilter: story.heroImage ? "blur(8px)" : "none",
            fontSize: 9, fontWeight: 700, letterSpacing: "0.1em",
            fontFamily: "var(--font-mono)",
            display: "flex", alignItems: "center", gap: 4
          }}>
            <IconPlay size={9}/> 0{story.audioMin}:24
          </div>
        </div>

        <div>
          <div style={{
            fontSize: 19, fontWeight: 700, letterSpacing: "-0.02em",
            lineHeight: 1.15, textWrap: "pretty",
            textShadow: story.heroImage ? "0 1px 12px rgba(0,0,0,0.45)" : "none"
          }}>
            "{story.headline}"
          </div>
          <div style={{
            fontSize: 12, marginTop: 8,
            opacity: story.heroImage ? 0.95 : 0.75,
            letterSpacing: "-0.005em"
          }}>
            <strong style={{ fontWeight: 700 }}>{story.name}</strong>
            <span style={{ opacity: 0.75 }}> · {story.role}</span>
          </div>
        </div>
      </div>
    </button>
  );
}

/* ─────────── WAVEFORM ─────────── */

function Waveform({ color = "var(--ink)" }) {
  const bars = useMemo(() => {
    const out = [];
    for (let i = 0; i < 44; i++) {
      const phase = Math.sin(i * 0.45) * 0.4 + Math.sin(i * 1.3) * 0.3 + Math.cos(i * 0.6) * 0.3;
      out.push(Math.max(0.15, Math.abs(phase) * 0.9 + 0.2));
    }
    return out;
  }, []);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 2, height: 32 }}>
      {bars.map((h, i) => (
        <div key={i} style={{
          width: 3, height: `${h * 100}%`, borderRadius: 1.5,
          background: i < 8 ? color : `${color}66`,
          opacity: i < 8 ? 1 : 0.45
        }}/>
      ))}
    </div>
  );
}

/* ─────────── STORY READER ─────────── */

function Story({ back, params }) {
  const s = STORY_DATA.find(x => x.id === params.id) || STORY_DATA[0];
  const [playing, setPlaying] = useState(false);

  return (
    <div style={{ paddingBottom: 120 }}>
      {/* Hero with portrait photo */}
      <div style={{
        background: s.tint, color: "var(--cream)",
        padding: 0,
        position: "relative",
        minHeight: 420,
        overflow: "hidden"
      }}>
        {s.heroImage && (
          <>
            <img src={s.heroImage} alt="" style={{
              position: "absolute", inset: 0, width: "100%", height: "100%",
              objectFit: "cover"
            }}/>
            <div style={{
              position: "absolute", inset: 0,
              background: "linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.05) 25%, rgba(0,0,0,0.05) 45%, rgba(0,0,0,0.85) 100%)"
            }}/>
          </>
        )}

        <div style={{ position: "relative", zIndex: 1, padding: "16px 16px 28px" }}>
          <button onClick={back} style={{
            width: 40, height: 40, borderRadius: 20,
            background: "rgba(0,0,0,0.45)", border: "none", cursor: "pointer",
            backdropFilter: "blur(8px)",
            color: "var(--cream)",
            display: "grid", placeItems: "center"
          }}><IconChevronLeft size={20}/></button>

          <div style={{ padding: "180px 8px 0" }}>
            <div className="eyebrow" style={{ margin: 0, color: "var(--accent)" }}>
              {s.place.toUpperCase()} · {s.when.toUpperCase()}
            </div>
            <div style={{
              fontSize: 36, fontWeight: 700, letterSpacing: "-0.035em",
              lineHeight: 1.0, marginTop: 14, textWrap: "pretty",
              textShadow: "0 1px 16px rgba(0,0,0,0.45)"
            }}>
              "{s.headline}"
            </div>

            {/* Author row */}
            <div style={{
              display: "flex", alignItems: "center", gap: 12, marginTop: 24,
              paddingTop: 16, borderTop: "1px solid rgba(242,235,221,0.25)"
            }}>
              <div style={{
                width: 48, height: 48, borderRadius: 24,
                background: s.accent, color: "#fff",
                display: "grid", placeItems: "center",
                fontSize: 18, fontWeight: 700,
                border: "2px solid var(--cream)"
              }}>{s.name[0]}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "-0.005em" }}>{s.name}</div>
                <div style={{ fontSize: 12, opacity: 0.85, marginTop: 1 }}>{s.role}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Audio player card — overlapping the hero */}
      <div style={{ padding: "0 16px", marginTop: -22, position: "relative", zIndex: 2 }}>
        <div style={{
          background: "var(--ink)", color: "var(--cream)",
          borderRadius: 22, padding: "16px 18px",
          display: "flex", alignItems: "center", gap: 14,
          boxShadow: "0 12px 32px rgba(0,0,0,0.18)"
        }}>
          <button onClick={() => setPlaying(p => !p)} style={{
            width: 52, height: 52, borderRadius: 26,
            background: "var(--accent)", color: "var(--ink)",
            border: "none", cursor: "pointer",
            display: "grid", placeItems: "center", flexShrink: 0
          }}>
            {playing
              ? <div style={{ display: "flex", gap: 3 }}><div style={{ width: 4, height: 16, background: "var(--ink)", borderRadius: 1 }}/><div style={{ width: 4, height: 16, background: "var(--ink)", borderRadius: 1 }}/></div>
              : <IconPlay size={20} style={{ marginLeft: 2 }}/>}
          </button>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 11, opacity: 0.65, letterSpacing: "0.04em", marginBottom: 6, fontFamily: "var(--font-mono)" }}>
              IN THEIR OWN WORDS · 0{s.audioMin}:24
            </div>
            <Waveform color="var(--cream)" />
          </div>
        </div>
      </div>

      {/* Body copy with drop-cap */}
      <div style={{ padding: "32px 28px 0" }}>
        <p style={{
          fontSize: 19, lineHeight: 1.55, color: "var(--fg)",
          margin: 0, letterSpacing: "-0.005em", textWrap: "pretty"
        }}>
          <span style={{
            float: "left",
            fontSize: 64, lineHeight: 0.85,
            fontWeight: 700, color: s.accent,
            marginRight: 10, marginTop: 4,
            letterSpacing: "-0.04em",
            fontFamily: "var(--font-display, var(--font-sans))"
          }}>{s.body[0]}</span>
          {s.body.slice(1)}
        </p>
      </div>

      {/* FreeFlow stat block */}
      <div style={{ padding: "28px 16px 0" }}>
        <div style={{
          padding: "20px 22px", borderRadius: 22,
          background: "var(--surface)", border: "1px solid var(--line)",
          display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16
        }}>
          {[
            { v: "6 min", l: "From SOS to medics" },
            { v: "112",   l: "Compressions / min" },
            { v: "100%",  l: "Survival" },
          ].map((x, i) => (
            <div key={i} style={{
              borderLeft: i > 0 ? "1px solid var(--line)" : "none",
              paddingLeft: i > 0 ? 16 : 0
            }}>
              <div className="mono" style={{
                fontSize: 22, fontWeight: 700, letterSpacing: "-0.025em",
                color: s.accent
              }}>{x.v}</div>
              <div style={{
                fontSize: 11, color: "var(--fg-mute)", marginTop: 4,
                letterSpacing: "-0.005em", lineHeight: 1.3
              }}>{x.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Reaction strip */}
      <div style={{ padding: "20px 16px 0" }}>
        <div style={{
          padding: "16px 20px", borderRadius: 22,
          background: "var(--ink)", color: "var(--cream)",
          display: "flex", alignItems: "center", gap: 14,
          position: "relative", overflow: "hidden"
        }}>
          <IconHeart size={20} style={{ color: "var(--red)", flexShrink: 0 }}/>
          <div style={{ flex: 1, minWidth: 0, fontSize: 13, lineHeight: 1.4, letterSpacing: "-0.005em" }}>
            <span className="mono" style={{ fontSize: 16, fontWeight: 700, color: "var(--accent)", marginRight: 6 }}>
              2,341
            </span>
            people said this is why they keep training.
          </div>
          <button style={{
            padding: "8px 14px", borderRadius: 999, border: "none", cursor: "pointer",
            background: "rgba(242,235,221,0.12)", color: "var(--cream)",
            fontSize: 12, fontWeight: 700
          }}>
            +1
          </button>
        </div>
      </div>

      {/* Action bar */}
      <div style={{
        padding: "20px 16px 0",
        display: "grid", gridTemplateColumns: "1fr auto", gap: 8
      }}>
        <button style={{
          padding: "16px 20px", borderRadius: 16, border: "none", cursor: "pointer",
          background: "var(--accent)", color: "var(--ink)",
          fontSize: 15, fontWeight: 700, letterSpacing: "-0.005em",
          display: "flex", alignItems: "center", justifyContent: "center", gap: 8
        }}>
          <IconShare size={16}/> Share story
        </button>
        <button style={{
          padding: "16px", borderRadius: 16, border: "1px solid var(--line)",
          background: "var(--surface)", color: "var(--fg)", cursor: "pointer",
          display: "grid", placeItems: "center"
        }}>
          <IconHeart size={18}/>
        </button>
      </div>
    </div>
  );
}

Object.assign(window, { Stories, Story });
