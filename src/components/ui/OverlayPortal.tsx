"use client";

import { useEffect, useCallback } from "react";
import { useScreenStore } from "@/store/useScreenStore";

/**
 * 전체 화면 오버레이 포탈
 * viewMode가 "monitor"일 때 화면 위에 오버레이를 렌더링한다
 */
interface OverlayPortalProps {
  children: React.ReactNode;
  isOpen: boolean;
  onClose?: () => void;
}

export default function OverlayPortal({ children, isOpen, onClose }: OverlayPortalProps) {
  const goBack = useScreenStore((s) => s.goBack);

  const handleClose = useCallback(() => {
    if (onClose) {
      onClose();
    } else {
      goBack();
    }
  }, [onClose, goBack]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
      }
    },
    [handleClose]
  );

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      return () => document.removeEventListener("keydown", handleKeyDown);
    }
  }, [isOpen, handleKeyDown]);

  if (!isOpen) return null;

  return (
    <div className="overlay-container" onClick={handleClose}>
      <div className="overlay-content" onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>
  );
}
