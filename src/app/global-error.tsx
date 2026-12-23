"use client";

import { ErrorFallback } from "@/components/ErrorFallback";

export default function GlobalError() {
  return (
    <html lang="en">
      <body>
        <ErrorFallback />
      </body>
    </html>
  );
}
