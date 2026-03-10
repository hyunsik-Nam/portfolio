"use client";

import { useScreenStore } from "@/store/useScreenStore";
import styles from "@/styles/AboutScreen.module.css";

/** 모니터 내 About Me 화면 — 자기소개, 스킬, 경력, 연락처 정보를 표시한다 */
export default function AboutScreen() {
  const goBack = useScreenStore((s) => s.goBack);

  const skills = [
    { name: "React / Next.js", level: 90 },
    { name: "TypeScript", level: 85 },
    { name: "Three.js / R3F", level: 75 },
    { name: "Node.js", level: 80 },
    { name: "PostgreSQL / Prisma", level: 70 },
    { name: "Docker / CI-CD", level: 65 },
  ];

  const careers = [
    {
      period: "2023 — Present",
      role: "Frontend Developer",
      company: "Tech Company",
      description: "React, Next.js 기반 웹 애플리케이션 개발",
    },
    {
      period: "2021 — 2023",
      role: "Full-Stack Developer",
      company: "Startup Inc.",
      description: "풀스택 개발 및 3D 시각화 프로젝트 리드",
    },
    {
      period: "2019 — 2021",
      role: "Junior Developer",
      company: "Dev Studio",
      description: "웹/모바일 개발 및 UI/UX 구현",
    },
  ];

  return (
    <div className={styles.container}>
      <button className={styles.backButton} onClick={goBack} type="button">
        ← Back
      </button>

      <div className={styles.content}>
        <section className={styles.profileSection}>
          <div className={styles.avatar}>
            <span className={styles.avatarText}>D</span>
          </div>
          <h1 className={styles.name}>Developer</h1>
          <p className={styles.bio}>
            인터랙티브 웹과 3D 시각화에 열정을 가진 풀스택 개발자입니다.
            사용자 경험을 최우선으로 생각하며, 기술을 통해 창의적인 솔루션을 만듭니다.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Skills</h2>
          <div className={styles.skillList}>
            {skills.map((skill) => (
              <div key={skill.name} className={styles.skillItem}>
                <div className={styles.skillHeader}>
                  <span className={styles.skillName}>{skill.name}</span>
                  <span className={styles.skillLevel}>{skill.level}%</span>
                </div>
                <div className={styles.skillBarBg}>
                  <div
                    className={styles.skillBarFill}
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Career</h2>
          <div className={styles.timeline}>
            {careers.map((career) => (
              <div key={career.period} className={styles.timelineItem}>
                <div className={styles.timelineDot} />
                <div className={styles.timelineContent}>
                  <span className={styles.timelinePeriod}>{career.period}</span>
                  <h3 className={styles.timelineRole}>{career.role}</h3>
                  <span className={styles.timelineCompany}>{career.company}</span>
                  <p className={styles.timelineDesc}>{career.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Contact</h2>
          <div className={styles.contactList}>
            <a href="mailto:dev@example.com" className={styles.contactItem}>
              <span className={styles.contactIcon}>@</span>
              <span>dev@example.com</span>
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactItem}
            >
              <span className={styles.contactIcon}>GH</span>
              <span>GitHub</span>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactItem}
            >
              <span className={styles.contactIcon}>in</span>
              <span>LinkedIn</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
