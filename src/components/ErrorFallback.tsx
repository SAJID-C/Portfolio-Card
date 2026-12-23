"use client";

import React, { useEffect, useState } from "react";

const RETRY_KEY = "sajid-portfolio-reloaded-at";

// Reload once when the page breaks: a new deploy can leave an old copy of the page
// pointing at script files that have changed. The time limit prevents a reload loop.
function reloadOnce(): boolean {
  try {
    const last = Number(sessionStorage.getItem(RETRY_KEY) || 0);
    if (Date.now() - last < 60_000) return false;
    sessionStorage.setItem(RETRY_KEY, String(Date.now()));
  } catch {
    return false; // storage is blocked, so a loop could not be detected
  }
  window.location.reload();
  return true;
}

export function ErrorFallback() {
  const [reloading, setReloading] = useState(true);

  useEffect(() => {
    if (!reloadOnce()) setReloading(false);
  }, []);

  // Readable content, so visitors and search engines never see a bare error message.
  return (
    <main style={{ maxWidth: 560, margin: "0 auto", padding: "96px 24px", fontFamily: "system-ui, sans-serif" }}>
      <h1>Md Sajid Chowdhury</h1>
      <p>Software Engineer &amp; Lecturer at ICT Bangladesh.</p>
      {!reloading && (
        <p>
          This page did not load completely.{" "}
          <a href="/" style={{ color: "#BA4A29", fontWeight: 600 }}>
            Reload the page
          </a>
        </p>
      )}
    </main>
  );
}
