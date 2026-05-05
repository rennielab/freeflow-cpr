/* Coach — AI CPR coach (Dave). Conversational. */

function Coach({ go, state }) {
  const [messages, setMessages] = useState([
    { from: "dave", text: "Hi, I'm Dave. Ask me anything about CPR — compressions, AEDs, what to do if a kid is choking, anything." },
  ]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const scrollRef = useRef(null);

  const suggested = [
    "How fast should I press?",
    "When do I use an AED?",
    "What if they vomit?",
    "Infant vs adult — what changes?",
  ];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, thinking]);

  const send = async (text) => {
    const q = (text ?? input).trim();
    if (!q) return;
    setInput("");
    setMessages(m => [...m, { from: "you", text: q }]);
    setThinking(true);
    try {
      const reply = await window.claude.complete({
        messages: [
          { role: "user", content:
`You are Dave, a calm, plain-speaking Australian CPR coach for the FreeFlow CPR app, a Winner Foundation initiative.
The person is currently studying ${state.course || "adult"} CPR.
Answer their question in 2–4 short sentences. No markdown, no lists, no bold. Conversational.
If it's an emergency right now, tell them to call 000 first and then the steps.

Q: ${q}` }
        ]
      });
      setMessages(m => [...m, { from: "dave", text: reply }]);
    } catch (e) {
      setMessages(m => [...m, { from: "dave", text: "Lost connection for a sec — try that again?" }]);
    } finally {
      setThinking(false);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", paddingBottom: 120 }}>
      {/* Header */}
      <div style={{ padding: "8px 24px 12px", display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{
          position: "relative",
          width: 56, height: 56, borderRadius: 28,
          background: "var(--brand)",
          overflow: "hidden", flexShrink: 0,
          border: "2px solid var(--ink)",
        }}>
          <img src="media/dave-portrait.jpg" alt="Dave"
               style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}/>
          <div style={{
            position: "absolute", right: -2, bottom: -2,
            width: 16, height: 16, borderRadius: 8,
            background: "var(--mint-deep)", border: "2px solid var(--bg)"
          }}/>
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="eyebrow" style={{ marginBottom: 2 }}>YOUR AI COACH</div>
          <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1 }}>
            Dave
          </div>
          <div style={{ fontSize: 12, color: "var(--fg-mute)", marginTop: 2 }}>
            Online · trained on ARC guidelines
          </div>
        </div>
      </div>

      {/* Conversation */}
      <div ref={scrollRef} style={{ flex: 1, minHeight: 0, overflowY: "auto", padding: "8px 20px 8px" }}>
        {messages.map((m, i) => (
          <CoachBubble key={i} from={m.from} text={m.text}/>
        ))}
        {thinking && <CoachBubble from="dave" thinking/>}
      </div>

      {/* Suggested chips (only when fresh) */}
      {messages.length <= 1 && (
        <div style={{ padding: "0 20px 8px", display: "flex", gap: 8, flexWrap: "wrap" }}>
          {suggested.map((s, i) => (
            <button key={i} onClick={() => send(s)} style={{
              padding: "10px 14px", borderRadius: 999,
              background: "var(--surface)", color: "var(--fg)",
              border: "1px solid var(--line)", cursor: "pointer",
              fontSize: 13, fontWeight: 500, letterSpacing: "-0.005em",
              fontFamily: "var(--font-display)"
            }}>{s}</button>
          ))}
        </div>
      )}

      {/* Input */}
      <div style={{ padding: "8px 16px 20px" }}>
        <form onSubmit={(e) => { e.preventDefault(); send(); }} style={{
          display: "flex", gap: 8, alignItems: "center",
          background: "var(--surface)", border: "1px solid var(--line)",
          borderRadius: 999, padding: "6px 6px 6px 18px"
        }}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask Dave anything…"
            style={{
              flex: 1, minWidth: 0, border: "none", outline: "none",
              background: "transparent", color: "var(--fg)",
              fontSize: 15, padding: "10px 0",
              fontFamily: "var(--font-display)"
            }}
          />
          <button type="submit" disabled={!input.trim() || thinking} style={{
            width: 40, height: 40, borderRadius: 20, border: "none",
            background: input.trim() ? "var(--ink)" : "var(--ink-12)",
            color: input.trim() ? "var(--cream)" : "var(--fg-mute)",
            display: "grid", placeItems: "center",
            cursor: input.trim() ? "pointer" : "default",
            transition: "background .2s var(--ease)"
          }} aria-label="Send">
            <IconArrow size={18}/>
          </button>
        </form>
      </div>
    </div>
  );
}

function CoachBubble({ from, text, thinking }) {
  const isYou = from === "you";
  return (
    <div style={{
      display: "flex",
      justifyContent: isYou ? "flex-end" : "flex-start",
      marginBottom: 10
    }}>
      <div style={{
        maxWidth: "82%",
        padding: "12px 16px",
        borderRadius: isYou ? "20px 20px 6px 20px" : "20px 20px 20px 6px",
        background: isYou ? "var(--ink)" : "var(--surface)",
        color: isYou ? "var(--cream)" : "var(--fg)",
        border: isYou ? "none" : "1px solid var(--line)",
        fontSize: 15, lineHeight: 1.45, letterSpacing: "-0.005em",
        textWrap: "pretty"
      }}>
        {thinking ? (
          <span style={{ display: "inline-flex", gap: 4, alignItems: "center", padding: "2px 0" }}>
            <Dot/><Dot d="0.15s"/><Dot d="0.3s"/>
          </span>
        ) : text}
      </div>
    </div>
  );
}

function Dot({ d = "0s" }) {
  return (
    <span style={{
      width: 7, height: 7, borderRadius: 4,
      background: "var(--fg-mute)",
      animation: "bob 1s infinite var(--ease)",
      animationDelay: d,
      display: "inline-block"
    }}/>
  );
}

Object.assign(window, { Coach });
