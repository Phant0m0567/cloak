"use client";

import { useEffect, useState, useCallback } from "react";

function parse(): { path: string; anchor: string } {
  if (typeof window === "undefined") return { path: "/", anchor: "" };
  const raw = window.location.hash.replace(/^#/, "");
  if (raw === "") return { path: "/", anchor: "" };
  const [path, anchor = ""] = raw.split("#");
  return { path: path || "/", anchor };
}

/**
 * Hash-based router so the single-page district site can present
 * multiple "designated pages" while remaining on the / route.
 * Supports sub-anchors like "#/about#leadership".
 */
export function useHashRoute() {
  const [state, setState] = useState(parse());

  useEffect(() => {
    const onChange = () => setState(parse());
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  // Scroll behavior: to top on page change, or to anchor if provided
  useEffect(() => {
    const { anchor } = state;
    if (anchor) {
      // wait a tick for view render
      const t = setTimeout(() => {
        const el = document.getElementById(anchor);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          window.scrollTo({ top: 0 });
        }
      }, 120);
      return () => clearTimeout(t);
    }
    window.scrollTo({ top: 0 });
  }, [state.path, state.anchor]);

  const navigate = useCallback((to: string) => {
    if (to.startsWith("#")) to = to.slice(1);
    const target = `#${to}`;
    if (window.location.hash === target) {
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    } else {
      window.location.hash = target;
    }
  }, []);

  return { path: state.path, anchor: state.anchor, navigate };
}
