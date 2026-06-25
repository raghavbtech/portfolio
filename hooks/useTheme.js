"use client";

import { useEffect } from "react";

export function useTheme() {
  useEffect(() => {
    localStorage.removeItem("theme");
    document.documentElement.classList.remove("dark");
  }, []);
}
