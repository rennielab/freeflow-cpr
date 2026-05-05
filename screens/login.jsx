/* Login — focused sign-in screen */

function Login({ go, back }) {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [showPass, setShowPass] = useState(false);
  const valid = email.includes("@") && pass.length >= 4;

  return (
    <div style={{
      flex: 1, minHeight: "100%",
      display: "flex", flexDirection: "column",
      padding: "32px 24px 28px", boxSizing: "border-box"
    }}>
      {/* Top — back + label */}
      <div style={{
        display: "flex", justifyContent: "space-between", alignItems: "center",
        marginBottom: 36
      }}>
        <button onClick={back} style={{
          width: 44, height: 44, borderRadius: 22, border: "none",
          background: "var(--ink-06)", display: "grid", placeItems: "center",
          color: "var(--fg)", cursor: "pointer", padding: 0
        }}>
          <IconChevronLeft size={20}/>
        </button>
        <div style={{
          fontFamily: "var(--font-mono)", fontSize: 11, fontWeight: 600,
          letterSpacing: "0.14em", color: "var(--fg-mute)"
        }}>SIGN IN</div>
        <div style={{ width: 44 }}/>
      </div>

      {/* Hero */}
      <div style={{ marginBottom: 32 }}>
        <h1 style={{
          fontSize: 44, margin: 0, lineHeight: 0.94,
          letterSpacing: "-0.04em", fontWeight: 700
        }}>
          Welcome<br/>back.
        </h1>
        <p style={{
          fontSize: 15, color: "var(--fg-soft)", margin: "12px 0 0",
          letterSpacing: "-0.005em", lineHeight: 1.4
        }}>
          Pick up where you left off. Your streak's waiting.
        </p>
      </div>

      {/* Form */}
      <div style={{ display: "flex", flexDirection: "column", gap: 14, flex: 1 }}>
        <Field label="EMAIL">
          <input
            type="email"
            inputMode="email"
            autoComplete="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="login-input"
          />
        </Field>

        <Field label="PASSWORD">
          <div style={{ position: "relative" }}>
            <input
              type={showPass ? "text" : "password"}
              autoComplete="current-password"
              value={pass}
              onChange={e => setPass(e.target.value)}
              placeholder="••••••••"
              className="login-input"
              style={{ paddingRight: 70 }}
            />
            <button onClick={() => setShowPass(s => !s)} style={{
              position: "absolute", right: 6, top: 6,
              height: 42, padding: "0 14px", borderRadius: 12,
              background: "transparent", color: "var(--fg-mute)",
              fontSize: 11, fontWeight: 600, letterSpacing: "0.08em",
              border: "none", cursor: "pointer"
            }}>{showPass ? "HIDE" : "SHOW"}</button>
          </div>
        </Field>

        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <button style={{
            background: "transparent", border: "none", cursor: "pointer",
            fontSize: 13, fontWeight: 500,
            color: "var(--fg-soft)", padding: "4px 0",
            letterSpacing: "-0.005em"
          }}>
            Forgot password?
          </button>
        </div>
      </div>

      {/* Bottom */}
      <div style={{ display: "flex", flexDirection: "column", marginTop: 24 }}>
        <button
          disabled={!valid}
          onClick={() => valid && go("home")}
          className="ob-cta ob-cta--primary"
          style={{ opacity: valid ? 1 : 0.35, cursor: valid ? "pointer" : "default" }}>
          Sign in
        </button>

        <div style={{
          display: "flex", alignItems: "center", gap: 12, margin: "18px 0"
        }}>
          <div style={{ flex: 1, height: 1, background: "var(--line)" }}/>
          <div style={{
            fontSize: 11, color: "var(--fg-mute)",
            letterSpacing: "0.14em", fontWeight: 600,
            fontFamily: "var(--font-mono)"
          }}>OR</div>
          <div style={{ flex: 1, height: 1, background: "var(--line)" }}/>
        </div>

        <button onClick={() => go("home")} className="ob-cta ob-cta--ghost" style={{
          display: "flex", alignItems: "center", justifyContent: "center", gap: 10
        }}>
          <AppleMark/> Continue with Apple
        </button>

        <div style={{
          textAlign: "center", marginTop: 18,
          fontSize: 13, color: "var(--fg-soft)", letterSpacing: "-0.005em"
        }}>
          New here?{" "}
          <button onClick={back} style={{
            background: "transparent", border: "none", cursor: "pointer",
            color: "var(--ink)", fontWeight: 600, textDecoration: "underline",
            fontSize: 13, padding: 0, fontFamily: "inherit"
          }}>
            Create account
          </button>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label style={{ display: "block" }}>
      <span style={{
        display: "block", marginBottom: 8,
        fontSize: 11, fontFamily: "var(--font-mono)", fontWeight: 600,
        letterSpacing: "0.14em", color: "var(--fg-mute)"
      }}>{label}</span>
      {children}
    </label>
  );
}

function AppleMark() {
  return (
    <svg width="15" height="17" viewBox="0 0 16 18" fill="currentColor">
      <path d="M13.3 9.6c0-2.4 2-3.6 2.1-3.6-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.6.9s-1.9-.9-3.1-.8C3.5 4.2 2 5.2 1.2 6.7-.5 9.7.7 14.2 2.4 16.6c.8 1.2 1.7 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8s1.9.8 3.1.8c1.3 0 2.1-1.2 2.9-2.4.9-1.4 1.3-2.7 1.3-2.8 0 0-2.5-1-2.5-3.8M11.1 2.6c.6-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.1 1.8-1 2.9 1.1.1 2.2-.6 2.8-1.4"/>
    </svg>
  );
}

Object.assign(window, { Login });
