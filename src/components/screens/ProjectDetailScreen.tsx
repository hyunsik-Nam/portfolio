"use client";

/**
 * 모니터 내 프로젝트 상세 화면 - 선택된 프로젝트의 상세 정보,
 * 이미지 갤러리, 기술 스택 태그, Live Demo/GitHub 액션 버튼을 표시한다.
 */
import { useState, useEffect, useCallback } from "react";

import { useScreenStore } from "@/store/useScreenStore";

import type { ProjectResponse } from "@/lib/types/project";

import styles from "@/styles/ProjectDetailScreen.module.css";

export default function ProjectDetailScreen() {
  const selectedProjectId = useScreenStore((s) => s.selectedProjectId);
  const navigateTo = useScreenStore((s) => s.navigateTo);
  const goBack = useScreenStore((s) => s.goBack);

  const [project, setProject] = useState<ProjectResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const fetchProject = useCallback(async () => {
    if (!selectedProjectId) {
      setErrorMessage("프로젝트 ID가 없습니다.");
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);

    try {
      const res = await fetch(`/api/projects/${selectedProjectId}`);

      if (!res.ok) {
        const errorData = await res.json().catch(() => null);
        throw new Error(
          errorData?.error ?? `서버 오류 (${res.status})`
        );
      }

      const data: ProjectResponse = await res.json();
      setProject(data);
      setCurrentImageIndex(0);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "프로젝트를 불러올 수 없습니다.";
      console.error("프로젝트 상세 조회 실패:", error);
      setErrorMessage(message);
    } finally {
      setIsLoading(false);
    }
  }, [selectedProjectId]);

  useEffect(() => {
    fetchProject();
  }, [fetchProject]);

  const handlePrevImage = useCallback(() => {
    if (!project) return;
    const total = project.images.length;
    setCurrentImageIndex((prev) => (prev - 1 + total) % total);
  }, [project]);

  const handleNextImage = useCallback(() => {
    if (!project) return;
    const total = project.images.length;
    setCurrentImageIndex((prev) => (prev + 1) % total);
  }, [project]);

  const handleDotClick = useCallback((index: number) => {
    setCurrentImageIndex(index);
  }, []);

  const handleLiveDemo = useCallback(() => {
    navigateTo("liveDemo", selectedProjectId ?? undefined);
  }, [navigateTo, selectedProjectId]);

  const handleGoBack = useCallback(() => {
    goBack();
  }, [goBack]);

  if (isLoading) {
    return <div className={styles.loading}>Loading...</div>;
  }

  if (errorMessage || !project) {
    return (
      <div className={styles.error}>
        <span>{errorMessage ?? "프로젝트를 찾을 수 없습니다."}</span>
        <button className={styles.errorRetry} onClick={fetchProject}>
          다시 시도
        </button>
        <button className={styles.errorRetry} onClick={handleGoBack}>
          뒤로가기
        </button>
      </div>
    );
  }

  const techStackList = project.techStack
    .split(",")
    .map((tag) => tag.trim())
    .filter((tag) => tag.length > 0);

  const hasImages = project.images.length > 0;
  const currentImage = hasImages ? project.images[currentImageIndex] : null;

  return (
    <div className={styles.container}>
      {/* Header: Back + Category */}
      <div className={styles.header}>
        <button
          className={styles.backButton}
          onClick={handleGoBack}
          aria-label="뒤로가기"
        >
          &#8592;
        </button>
        <span className={styles.categoryBadge}>{project.category}</span>
      </div>

      {/* Title */}
      <h1 className={styles.title}>{project.title}</h1>

      {/* Image Gallery */}
      {hasImages && currentImage && (
        <div className={styles.gallery}>
          <img
            className={styles.galleryImage}
            src={currentImage.url}
            alt={currentImage.caption ?? project.title}
          />

          {project.images.length > 1 && (
            <>
              <button
                className={`${styles.galleryArrow} ${styles.galleryArrowLeft}`}
                onClick={handlePrevImage}
                aria-label="이전 이미지"
              >
                &#8249;
              </button>
              <button
                className={`${styles.galleryArrow} ${styles.galleryArrowRight}`}
                onClick={handleNextImage}
                aria-label="다음 이미지"
              >
                &#8250;
              </button>
              <div className={styles.galleryDots}>
                {project.images.map((img, idx) => (
                  <button
                    key={img.id}
                    className={`${styles.galleryDot} ${
                      idx === currentImageIndex ? styles.galleryDotActive : ""
                    }`}
                    onClick={() => handleDotClick(idx)}
                    aria-label={`이미지 ${idx + 1}`}
                  />
                ))}
              </div>
            </>
          )}

          {currentImage.caption && (
            <div className={styles.galleryCaption}>{currentImage.caption}</div>
          )}
        </div>
      )}

      {/* Description */}
      <p className={styles.description}>{project.description}</p>

      {/* Tech Stack */}
      {techStackList.length > 0 && (
        <div className={styles.techSection}>
          <div className={styles.sectionLabel}>Tech Stack</div>
          <div className={styles.techTags}>
            {techStackList.map((tag) => (
              <span key={tag} className={styles.techTag}>
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className={styles.actions}>
        {project.liveUrl && (
          <button
            className={`${styles.actionButton} ${styles.liveDemoButton}`}
            onClick={handleLiveDemo}
          >
            Live Demo
          </button>
        )}
        {project.githubUrl && (
          <a
            className={`${styles.actionButton} ${styles.githubButton}`}
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        )}
      </div>
    </div>
  );
}
