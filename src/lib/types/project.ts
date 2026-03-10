export interface ProjectImageResponse {
  id: string;
  url: string;
  caption: string | null;
  sortOrder: number;
  projectId: string;
}

export interface ProjectResponse {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  liveUrl: string | null;
  githubUrl: string | null;
  techStack: string;
  category: string;
  featured: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
  images: ProjectImageResponse[];
}
