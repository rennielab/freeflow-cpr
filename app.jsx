/* App — root component, screen router, course/theme state */

const { useState, useEffect, useRef, useMemo } = React;

const SCREENS_NEEDING_BACK = new Set([
  "lesson", "staysharp", "emergency", "coverage", "stories", "story", "onboarding"
]);

function App() {
  const defaults = window.__FREEFLOW_DEFAULTS__;
  const tweaks = window.useTweaks ? window.useTweaks(defaults) : [defaults, () => {}];
  const [state, setTweak] = tweaks;

  // navigation
  const [screen, setScreen] = useState("onboarding"); // start in onboarding
  const [screenParams, setScreenParams] = useState({});
  const [history, setHistory] = useState([]);

  const go = (next, params = {}) => {
    setHistory(h => [...h, { screen, params: screenParams }]);
    setScreen(next);
    setScreenParams(params);
  };
  const back = () => {
    setHistory(h => {
      if (h.length === 0) return h;
      const last = h[h.length - 1];
      setScreen(last.screen);
      setScreenParams(last.params);
      return h.slice(0, -1);
    });
  };
  const goTab = (tab) => {
    setHistory([]);
    setScreen(tab);
    setScreenParams({});
  };

  // theme + course as data attributes on shell
  const shellRef = useRef(null);
  useEffect(() => {
    if (!shellRef.current) return;
    shellRef.current.dataset.theme = state.dark ? "dark" : "light";
    shellRef.current.dataset.course = state.course || "adult";
  }, [state.dark, state.course]);

  // hide chrome on certain screens
  const hideChrome = screen === "emergency" || screen === "onboarding" || screen === "login";
  const hideTabs = hideChrome || screen === "lesson";

  const renderScreen = () => {
    const ctx = { state, setTweak, go, back, goTab, params: screenParams };
    switch (screen) {
      case "onboarding": return <Onboarding {...ctx} />;
      case "login":      return <Login      {...ctx} />;
      case "home":       return <Home       {...ctx} />;
      case "coach":      return <Coach      {...ctx} />;
      case "learn":      return <Learn      {...ctx} />;
      case "lesson":     return <Lesson     {...ctx} />;
      case "staysharp":  return <StaySharp  {...ctx} />;
      case "emergency":  return <Emergency  {...ctx} />;
      case "aed":        return <AEDMap     {...ctx} />;
      case "coverage":   return <Coverage   {...ctx} />;
      case "stories":    return <Stories    {...ctx} />;
      case "story":      return <Story      {...ctx} />;
      case "progress":   return <Progress   {...ctx} />;
      default:           return <Home       {...ctx} />;
    }
  };

  return (
    <div className="shell" ref={shellRef} data-theme={state.dark ? "dark" : "light"} data-course={state.course || "adult"}>
      {screen !== "onboarding" && screen !== "login" && screen !== "emergency" && screen !== "lesson" && <StatusBar />}

      <div className="screen" key={screen}>
        <div className="screen-anim">
          {renderScreen()}
        </div>
      </div>

      {!hideChrome && (
        <PillNav
          active={["home", "learn", "coach", "aed", "progress"].includes(screen) ? screen : null}
          onChange={goTab}
          onSOS={() => go("emergency")}
          hideTabs={screen === "staysharp" || screen === "lesson"}
        />
      )}

      {window.TweaksPanel && <FreeFlowTweaks state={state} setTweak={setTweak} go={go} />}
    </div>
  );
}

function FreeFlowTweaks({ state, setTweak, go }) {
  return (
    <window.TweaksPanel title="Tweaks" defaultOpen={false}>
      <window.TweakSection title="Course">
        <window.TweakRadio
          value={state.course || "adult"}
          onChange={(v) => setTweak("course", v)}
          options={[
            { value: "adult",  label: "Adult"  },
            { value: "child",  label: "Child"  },
            { value: "infant", label: "Infant" },
          ]}
        />
      </window.TweakSection>

      <window.TweakSection title="Theme">
        <window.TweakToggle
          label="Dark mode"
          value={!!state.dark}
          onChange={(v) => setTweak("dark", v)}
        />
      </window.TweakSection>

      <window.TweakSection title="Jump to mode">
        <div style={{ display: "grid", gap: 8 }}>
          <window.TweakButton onClick={() => go("home")}      label="Learn / Home"  />
          <window.TweakButton onClick={() => go("staysharp")} label="Stay Sharp drill" />
          <window.TweakButton onClick={() => go("emergency")} label="Emergency mode" />
        </div>
      </window.TweakSection>
    </window.TweaksPanel>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
