import type { Metadata } from "next";

import { ErrorScreen } from "@/components/marketing/error-screen";

export const metadata: Metadata = {
  title: { absolute: "404 - Page Not Found | TVET LMS" },
};

export default function NotFound() {
  return (
    <ErrorScreen
      code="404"
      title="Oh No! Error"
      description="The page you requested could not be found."
      illustration="/brand/error/error-01.svg"
      actionLabel="Go Back"
    />
  );
}
