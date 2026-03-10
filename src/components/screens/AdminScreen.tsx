"use client";

/**
 * Admin 프로젝트 관리 UI
 * 프로젝트 CRUD 기능을 제공하는 관리자 화면
 */
import { useState, useEffect, useCallback } from "react";
import styles from "@/styles/AdminScreen.module.css";
import type { ProjectResponse } from "@/lib/types/project";

interface ProjectFormState {
  title: string;
  description: string;
  thumbnail: string;
  techStack: string;
  category: string;
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
  sortOrder: number;
}

const INITIAL_FORM: ProjectFormState = {
  title: "",
  description: "",
  thumbnail: "",
  techStack: "",
  category: "web",
  liveUrl: "",
  githubUrl: "",
  featured: false,
  sortOrder: 0,
};

export default function AdminScreen() {
  const [projects, setProjects] = useState<ProjectResponse[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<ProjectFormState>(INITIAL_FORM);

  const fetchProjects = useCallback(async () => {
    try {
      setIsLoading(true);
      const res = await fetch("/api/projects");
      if (res.ok) {
        const data = await res.json();
        setProjects(data);
      }
    } catch (err) {
      console.error("프로젝트 목록 조회 실패:", err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const handleOpenCreate = () => {
    setFormData(INITIAL_FORM);
    setEditingId(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (project: ProjectResponse) => {
    setFormData({
      title: project.title,
      description: project.description,
      thumbnail: project.thumbnail,
      techStack: project.techStack,
      category: project.category,
      liveUrl: project.liveUrl ?? "",
      githubUrl: project.githubUrl ?? "",
      featured: project.featured,
      sortOrder: project.sortOrder,
    });
    setEditingId(project.id);
    setIsFormOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("정말 삭제하시겠습니까?")) return;
    try {
      const res = await fetch(`/api/projects/${id}`, { method: "DELETE" });
      if (res.ok) {
        fetchProjects();
      }
    } catch (err) {
      console.error("삭제 실패:", err);
    }
  };

  const handleSubmit = async () => {
    try {
      const url = editingId ? `/api/projects/${editingId}` : "/api/projects";
      const method = editingId ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setIsFormOpen(false);
        fetchProjects();
      }
    } catch (err) {
      console.error("저장 실패:", err);
    }
  };

  const handleChange = (field: keyof ProjectFormState, value: string | boolean | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>Project Admin</h2>
        <button className={styles.addButton} onClick={handleOpenCreate}>
          + New Project
        </button>
      </div>

      {isLoading ? (
        <div className={styles.loading}>Loading...</div>
      ) : projects.length === 0 ? (
        <div className={styles.empty}>No projects yet. Create one!</div>
      ) : (
        <div className={styles.projectList}>
          {projects.map((project) => (
            <div key={project.id} className={styles.projectItem}>
              <div className={styles.projectInfo}>
                <span className={styles.projectTitle}>{project.title}</span>
                <span className={styles.projectMeta}>
                  {project.category} | {project.techStack}
                </span>
              </div>
              <div className={styles.actions}>
                <button
                  className={styles.editButton}
                  onClick={() => handleOpenEdit(project)}
                >
                  Edit
                </button>
                <button
                  className={styles.deleteButton}
                  onClick={() => handleDelete(project.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {isFormOpen && (
        <div className={styles.formOverlay} onClick={() => setIsFormOpen(false)}>
          <div className={styles.formContainer} onClick={(e) => e.stopPropagation()}>
            <h3 className={styles.formTitle}>
              {editingId ? "Edit Project" : "New Project"}
            </h3>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Title</label>
              <input
                className={styles.formInput}
                value={formData.title}
                onChange={(e) => handleChange("title", e.target.value)}
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Description</label>
              <textarea
                className={styles.formTextarea}
                value={formData.description}
                onChange={(e) => handleChange("description", e.target.value)}
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Thumbnail URL</label>
              <input
                className={styles.formInput}
                value={formData.thumbnail}
                onChange={(e) => handleChange("thumbnail", e.target.value)}
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Tech Stack (comma separated)</label>
              <input
                className={styles.formInput}
                value={formData.techStack}
                onChange={(e) => handleChange("techStack", e.target.value)}
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Category</label>
              <input
                className={styles.formInput}
                value={formData.category}
                onChange={(e) => handleChange("category", e.target.value)}
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Live URL</label>
              <input
                className={styles.formInput}
                value={formData.liveUrl}
                onChange={(e) => handleChange("liveUrl", e.target.value)}
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>GitHub URL</label>
              <input
                className={styles.formInput}
                value={formData.githubUrl}
                onChange={(e) => handleChange("githubUrl", e.target.value)}
              />
            </div>

            <div className={styles.formActions}>
              <button
                className={styles.cancelButton}
                onClick={() => setIsFormOpen(false)}
              >
                Cancel
              </button>
              <button className={styles.saveButton} onClick={handleSubmit}>
                {editingId ? "Update" : "Create"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
