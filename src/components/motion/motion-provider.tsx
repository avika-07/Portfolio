"use client";

import { usePathname } from "next/navigation";
import { type ReactNode, useEffect, useRef } from "react";

import { RevealController } from "@/lib/motion/reveal";

interface MotionProviderProps {
  children: ReactNode;
}

export function MotionProvider({ children }: MotionProviderProps) {
  const controllerRef = useRef<RevealController | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const controller = new RevealController();
    controllerRef.current = controller;
    controller.init();

    return () => {
      controller.destroy();
      controllerRef.current = null;
    };
  }, []);

  // Re-scan DOM on route navigation
  useEffect(() => {
    if (controllerRef.current) {
      // Allow DOM mount before scanning new page elements
      const timer = setTimeout(() => {
        controllerRef.current?.scan();
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [pathname]);

  return <>{children}</>;
}
