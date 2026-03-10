"use client";

/**
 * 모니터 내 프로젝트 목록 화면 -- 카드 그리드 레이아웃
 * API에서 프로젝트를 fetch하여 2열 그리드로 표시하고 상세 화면 전환을 처리한다
 */

import { useState, useEffect, useCallback } from "react";

import { useScreenStore } from "@/store/useScreenStore";

import type { ProjectResponse } from "@/lib/types/project";

import styles from "@/styles/ProjectListScreen.module.css";

export default function ProjectListScreen() {
  const navigateTo = useScreenStore((s) => s.navigateTo);
  const goBack = useScreenStore((s) => s.goBack);
  const isTransitioning = useScreenStore((s) => s.isTransitioning);

  const [projects, setProjects] = useState<ProjectResponse[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProjects = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/projects");
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const data: ProjectResponse[] = await res.json();
      setProjects(data);
    } catch (err) {
      console.error("프로젝트 로드 실패:", err);
      setError("프로젝트를 불러오지 못했습니다.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const handleCardClick = useCallback(
    (projectId: string) => {
      if (isTransitioning) return;
      navigateTo("projectDetail", projectId);
    },
    [navigateTo, isTransitioning]
  );

  const handleGoBack = useCallback(() => {
    if (isTransitioning) return;
    goBack();
  }, [goBack, isTransitioning]);

  const parseTechStack = (techStack: string): string[] => {
    return techStack
      .split(",")
      .map((tech) => tech.trim())
      .filter((tech) => tech.length > 0);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <button
          className={styles.backButton}
          onClick={handleGoBack}
          type="button"
          aria-label="뒤로가기"
        >
          ←
        </button>
        <h1 className={styles.title}>
          <span className={styles.titleAccent}>Projects</span>
        </h1>
      </header>

      {isLoading && (
        <div className={styles.loadingContainer}>
          <div className={styles.spinner} />
          <span className={styles.loadingText}>Loading projects...</span>
        </div>
      )}

      {error && !isLoading && (
        <div className={styles.errorContainer}>
          <span className={styles.errorText}>{error}</span>
          <button
            className={styles.retryButton}
            onClick={fetchProjects}
            type="button"
          >
            Retry
          </button>
        </div>
      )}

      {!isLoading && !error && projects.length === 0 && (
        <div className={styles.emptyContainer}>
          <span className={styles.emptyIcon}>&#128194;</span>
          <span className={styles.emptyText}>
            아직 등록된 프로젝트가 없습니다.
          </span>
        </div>
      )}

      {!isLoading && !error && projects.length > 0 && (
        <div className={styles.grid}>
          {projects.map((project) => (
            <button
              key={project.id}
              className={styles.card}
              onClick={() => handleCardClick(project.id)}
              type="button"
            >
              <div className={styles.thumbnailWrapper}>
                {project.thumbnail ? (
                  <img
                    className={styles.thumbnail}
                    src={project.thumbnail}
                    alt={project.title}
                    loading="lazy"
                  />
                ) : (
                  <div className={styles.thumbnailPlaceholder}>&#128444;</div>
                )}
                <span className={styles.categoryBadge}>
                  {project.category}
                </span>
              </div>
              <div className={styles.cardBody}>
                <h2 className={styles.cardTitle}>{project.title}</h2>
                <p className={styles.cardDescription}>
                  {project.description}
                </p>
                <div className={styles.techStack}>
                  {parseTechStack(project.techStack).map((tech) => (
                    <span key={tech} className={styles.techTag}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
