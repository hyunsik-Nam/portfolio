"use client";

import { useState, useEffect } from "react";

const MOBILE_BREAKPOINT = 768;

/** 모바일 기기 감지 훅 — 화면 너비 768px 이하이면 true */
export function useIsMobile(): boolean {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= MOBILE_BREAKPOINT);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return isMobile;
}
