"use client";

import { useEffect, useState } from "react";

export default function Preloader() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const minDelay = window.setTimeout(() => setLeaving(true), 700);
    return () => window.clearTimeout(minDelay);
  }, []);

  useEffect(() => {
    if (!leaving) return;
    const hide = window.setTimeout(() => setVisible(false), 380);
    return () => window.clearTimeout(hide);
  }, [leaving]);

  if (!visible) return null;

  return (
    <div
      className={`preloader${leaving ? " is-leaving" : ""}`}
      aria-busy="true"
      aria-live="polite"
    >
      <div className="preloader-mark" aria-hidden="true">
        <span className="preloader-ring" />
        <span className="preloader-core" />
      </div>
      <p className="preloader-text">Paulino Multiservices</p>
    </div>
  );
}
