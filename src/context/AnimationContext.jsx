import React, { createContext, useContext, useEffect, useState } from "react";

const AnimationContext = createContext({
  paused: false,
  reducedMotion: false,
  togglePaused: () => {},
});

const STORAGE_KEY = "portfolio-animations-paused";

export function AnimationProvider({ children }) {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    try {
      if (window.sessionStorage.getItem(STORAGE_KEY) === "true") {
        setUserPaused(true);
      }
    } catch {
      // Ignore storage restrictions
    }

    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const paused = reducedMotion || userPaused;

  const togglePaused = () => {
    if (reducedMotion) return;
    setUserPaused((prev) => {
      const next = !prev;
      try {
        window.sessionStorage.setItem(STORAGE_KEY, next ? "true" : "false");
      } catch {
        // Ignore storage restrictions
      }
      return next;
    });
  };

  return (
    <AnimationContext.Provider value={{ paused, reducedMotion, togglePaused }}>
      <div className={paused ? "is-paused" : "is-running"}>{children}</div>
    </AnimationContext.Provider>
  );
}

export function useAnimationControl() {
  return useContext(AnimationContext);
}
