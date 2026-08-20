import React, { useState } from "react";
import { Carousel, Table, Tag, Button } from "antd";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import ProjectModal from "./ProjectModal";

const FEATURED = [
  {
    key: "helplytics",
    name: "Helplytics AI",
    tags: ["React", "AI Analytics", "Vercel"],
    description:
      "An AI-powered help and analytics dashboard with interactive data visualizations, fast routing, and clean UI components.",
    status: "Live",
  },
  {
    key: "inkwell",
    name: "Inkwell Markdown Notes",
    tags: ["React", "Markdown", "localStorage"],
    description:
      "A distraction-free markdown note-taking web app with split-view live preview, dark/light theme, and offline local storage.",
    status: "Live",
  },
  {
    key: "quiz-app",
    name: "Interactive Quiz Application",
    tags: ["JavaScript", "HTML5", "CSS3"],
    description:
      "A web-based quiz application with question timer, randomized options, real-time score tracking, and detailed result breakdown.",
    status: "Completed",
  },
  {
    key: "task-tracker",
    name: "Task & Habit Tracker",
    tags: ["React", "CSS3", "State Management"],
    description:
      "A minimal productivity application to create, organize, and track daily tasks and habit streaks with persistent state.",
    status: "Completed",
  },
];

const ALL_PROJECTS = [
  { key: 1, name: "Helplytics AI", type: "Web Application", stack: "React, Vercel", year: 2025 },
  { key: 2, name: "Inkwell Markdown Notes", type: "Web Application", stack: "React, LocalStorage", year: 2025 },
  { key: 3, name: "Interactive Quiz App", type: "Web Tool", stack: "JavaScript, CSS", year: 2024 },
  { key: 4, name: "Task & Habit Tracker", type: "Web Application", stack: "React, State", year: 2024 },
  { key: 5, name: "Personal Portfolio v1", type: "Portfolio Website", stack: "HTML, CSS, JS", year: 2024 },
];

const columns = [
  {
    title: "Project",
    dataIndex: "name",
    key: "name",
    render: (text) => <span style={{ fontWeight: 600, color: "#f3f4f6" }}>{text}</span>,
  },
  {
    title: "Type",
    dataIndex: "type",
    key: "type",
  },
  {
    title: "Stack",
    dataIndex: "stack",
    key: "stack",
    render: (stack) =>
      stack.split(", ").map((s) => (
        <Tag key={s} style={{ marginBottom: 2 }}>
          {s}
        </Tag>
      )),
    responsive: ["md"],
  },
  {
    title: "Year",
    dataIndex: "year",
    key: "year",
    render: (y) => <span style={{ color: "var(--text-muted)" }}>{y}</span>,
    responsive: ["sm"],
  },
];

export default function Projects() {
  const carouselRef = React.useRef(null);
  const [selected, setSelected] = useState(null);
  const [open, setOpen] = useState(false);

  const openProject = (project) => {
    setSelected(project);
    setOpen(true);
  };

  return (
    <section className="section" id="projects">
      <div className="section-tag">Featured Work</div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          flexWrap: "wrap",
          gap: 16,
          marginBottom: 24,
        }}
      >
        <div>
          <h2 className="section-title">Projects I've Built</h2>
          <p className="section-subtitle" style={{ marginBottom: 0 }}>
            A collection of web applications and personal tools I built to practice front-end development.
          </p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <Button
            icon={<FiArrowLeft />}
            onClick={() => carouselRef.current?.prev()}
          />
          <Button
            icon={<FiArrowRight />}
            onClick={() => carouselRef.current?.next()}
          />
        </div>
      </div>

      <Carousel
        ref={carouselRef}
        dots={{ className: "carousel-dots" }}
        style={{ marginBottom: 44 }}
      >
        {FEATURED.map((p) => (
          <div key={p.key}>
            <div
              className="clean-card"
              style={{
                padding: "32px 28px",
                minHeight: 220,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
              }}
            >
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 }}>
                {p.tags.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>

              <h3
                style={{
                  fontSize: 22,
                  fontWeight: 700,
                  margin: "0 0 8px",
                  color: "#ffffff",
                }}
              >
                {p.name}
              </h3>
              <p
                style={{
                  color: "var(--text-muted)",
                  maxWidth: 620,
                  lineHeight: 1.6,
                  fontSize: 14.5,
                  marginBottom: 20,
                }}
              >
                {p.description}
              </p>

              <div>
                <Button type="primary" onClick={() => openProject(p)}>
                  View Details
                </Button>
              </div>
            </div>
          </div>
        ))}
      </Carousel>

      <div style={{ marginBottom: 12 }}>
        <h4 style={{ fontSize: 16, fontWeight: 600, color: "#f3f4f6", margin: "0 0 4px" }}>
          All Projects Archive
        </h4>
      </div>

      <Table
        columns={columns}
        dataSource={ALL_PROJECTS}
        pagination={false}
        size="middle"
        scroll={{ x: true }}
      />

      <ProjectModal project={selected} open={open} onClose={() => setOpen(false)} />
    </section>
  );
}


