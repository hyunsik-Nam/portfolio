"use client";

import { useState, useEffect } from "react";
import { useScreenStore } from "@/store/useScreenStore";
import type { ProjectResponse } from "@/lib/types/project";
import styles from "@/styles/LiveDemoScreen.module.css";

/** 외부 URL을 iframe으로 로드하여 라이브 데모를 표시하는 화면 */
export default function LiveDemoScreen() {
  const selectedProjectId = useScreenStore((s) => s.selectedProjectId);
  const goBack = useScreenStore((s) => s.goBack);
  const [liveUrl, setLiveUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [iframeLoaded, setIframeLoaded] = useState(false);

  useEffect(() => {
    if (!selectedProjectId) return;

    const fetchProject = async () => {
      try {
        const res = await fetch(`/api/projects/${selectedProjectId}`);
        const data: ProjectResponse = await res.json();
        setLiveUrl(data.liveUrl);
      } catch (error) {
        console.error("프로젝트 로드 실패:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProject();
  }, [selectedProjectId]);

  const handleIframeLoad = () => {
    setIframeLoaded(true);
  };

  return (
    <div className={styles.container}>
      <button className={styles.closeButton} onClick={goBack} type="button">
        <span className={styles.closeIcon}>✕</span>
        <span className={styles.closeText}>닫기</span>
      </button>

      {isLoading && (
        <div className={styles.loadingContainer}>
          <div className={styles.spinner} />
          <p className={styles.loadingText}>프로젝트 로딩 중...</p>
        </div>
      )}

      {!isLoading && !liveUrl && (
        <div className={styles.errorContainer}>
          <p className={styles.errorText}>라이브 데모 URL이 없습니다.</p>
          <button className={styles.backButton} onClick={goBack} type="button">
            돌아가기
          </button>
        </div>
      )}

      {liveUrl && (
        <div className={styles.iframeWrapper}>
          {!iframeLoaded && (
            <div className={styles.iframeLoading}>
              <div className={styles.spinner} />
              <p className={styles.loadingText}>데모 로딩 중...</p>
            </div>
          )}
          <iframe
            src={liveUrl}
            className={`${styles.iframe} ${iframeLoaded ? styles.iframeVisible : ""}`}
            onLoad={handleIframeLoad}
            title="Live Demo"
            sandbox="allow-scripts allow-same-origin allow-popups"
          />
        </div>
      )}
    </div>
  );
}
