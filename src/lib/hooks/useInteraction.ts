"use client";

import { useState, useCallback } from "react";

/**
 * 3D 오브젝트 클릭/호버 인터랙션 훅
 * 호버 시 커서 변경, 클릭 시 콜백 실행
 */
interface UseInteractionOptions {
  onHoverStart?: () => void;
  onHoverEnd?: () => void;
  onClick?: () => void;
}

interface InteractionHandlers {
  onPointerEnter: () => void;
  onPointerLeave: () => void;
  onClick: () => void;
  isHovered: boolean;
}

export function useInteraction(options: UseInteractionOptions = {}): InteractionHandlers {
  const [isHovered, setIsHovered] = useState(false);

  const onPointerEnter = useCallback(() => {
    setIsHovered(true);
    document.body.style.cursor = "pointer";
    options.onHoverStart?.();
  }, [options]);

  const onPointerLeave = useCallback(() => {
    setIsHovered(false);
    document.body.style.cursor = "default";
    options.onHoverEnd?.();
  }, [options]);

  const onClick = useCallback(() => {
    options.onClick?.();
  }, [options]);

  return { onPointerEnter, onPointerLeave, onClick, isHovered };
}
