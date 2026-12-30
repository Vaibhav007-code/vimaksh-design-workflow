"use client";

import { useEffect } from "react";

export default function BareMode() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("bare") === "1") {
      document.body.setAttribute("data-bare", "true");
    }
  }, []);
  return null;
}
