"use client";

import type { PWAInstallElement } from "@khmyznikov/pwa-install";
import { useEffect, useState } from "react";

declare module "react/jsx-runtime" {
  namespace JSX {
    interface IntrinsicElements {
      "pwa-install": Partial<PWAInstallElement> &
        React.HTMLAttributes<HTMLElement>;
    }
  }
}

export function PWAInstall() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Only import on client side after mount
    void import("@khmyznikov/pwa-install").then(() => {
      setMounted(true);
    });
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <pwa-install
      manifest-url="/manifest.webmanifest"
      install-description="Install NextJs 16 PWA Install for a better experience!"
    />
  );
}
