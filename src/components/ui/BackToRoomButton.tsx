"use client";

import { useCallback } from "react";
import { useScreenStore } from "@/store/useScreenStore";
import styles from "@/styles/BackToRoomButton.module.css";

/**
 * 모니터 줌인 상태에서 방 전체 뷰로 돌아가는 버튼
 * viewMode가 "monitor"일 때만 표시된다
 */
export default function BackToRoomButton() {
  const viewMode = useScreenStore((s) => s.viewMode);
  const setViewMode = useScreenStore((s) => s.setViewMode);
  const setTransitioning = useScreenStore((s) => s.setTransitioning);
  const isTransitioning = useScreenStore((s) => s.isTransitioning);

  const handleClick = useCallback(() => {
    if (!isTransitioning) {
      setTransitioning(true);
      setViewMode("room");
    }
  }, [isTransitioning, setViewMode, setTransitioning]);

  if (viewMode !== "monitor") return null;

  return (
    <button
      className={styles.button}
      onClick={handleClick}
      type="button"
      aria-label="방 전체 보기로 돌아가기"
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M10 12L6 8L10 4"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span>Back to Room</span>
    </button>
  );
}
