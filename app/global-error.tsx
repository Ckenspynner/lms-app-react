"use client";

import { ErrorScreen } from "@/components/marketing/error-screen";
import "./globals.css";

export default function GlobalError() {
  return (
    <html lang="en">
      <body>
        <ErrorScreen
          code="500"
          title="Oops! Internal Server Error"
          description="We apologise and are fixing the problem. Please try again at a later stage."
          illustration="/brand/error/error-02.svg"
          actionLabel="Try Again"
          action="reload"
        />
      </body>
    </html>
  );
}
