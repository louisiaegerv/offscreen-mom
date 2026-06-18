"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/atoms/Button";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) setVisible(true);
  }, []);

  function accept() {
    localStorage.setItem("cookie-consent", "true");
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-white p-4 shadow-lg">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 md:flex-row">
        <p className="text-sm text-muted-foreground">
          We use cookies to improve your experience and serve personalized content.
          By continuing, you agree to our use of cookies.
        </p>
        <Button onClick={accept}>Accept</Button>
      </div>
    </div>
  );
}
