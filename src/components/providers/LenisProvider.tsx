"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { useAlliedAxisAnimations } from "@/hooks/useAlliedAxisAnimations";

export default function LenisProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 991px)");
    let lenis: Lenis | null = null;
    let rafId = 0;

    const start = () => {
      if (lenis) return;
      lenis = new Lenis({
        lerp: 0.1,
        wheelMultiplier: 1,
      });
      const raf = (time: number) => {
        lenis?.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    };

    const stop = () => {
      cancelAnimationFrame(rafId);
      lenis?.destroy();
      lenis = null;
    };

    if (!mq.matches) start();

    const onMq = () => {
      if (mq.matches) stop();
      else start();
    };
    mq.addEventListener("change", onMq);

    return () => {
      mq.removeEventListener("change", onMq);
      stop();
    };
  }, []);

  const pathname = usePathname();
  useAlliedAxisAnimations(pathname);

  return <>{children}</>;
}
