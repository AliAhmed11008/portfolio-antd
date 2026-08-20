import React from "react";
import { Card, Progress } from "antd";
import { FiCode, FiLayout, FiBookOpen } from "react-icons/fi";

const SKILLS = [
  { label: "React / JavaScript", value: 80 },
  { label: "HTML5 / CSS3 / Responsive Layouts", value: 85 },
  { label: "UI Components & Styling", value: 75 },
  { label: "Git & Version Control", value: 75 },
];

const HIGHLIGHTS = [
  {
    icon: <FiCode size={20} color="var(--primary)" />,
    title: "Frontend Focus",
    text: "Passionate about building responsive, functional user interfaces using modern React and clean CSS.",
  },
  {
    icon: <FiLayout size={20} color="var(--primary)" />,
    title: "Clean Design",
    text: "Focused on readability, smooth navigation, and clean layouts that work seamlessly across devices.",
  },
  {
    icon: <FiBookOpen size={20} color="var(--primary)" />,
    title: "Continuous Learning",
    text: "Constantly expanding knowledge through hands-on coding, documentation, and building real-world projects.",
  },
];

export default function About() {
  return (
    <section className="section" id="about">
      <div className="section-tag">About Me</div>
      <h2 className="section-title">Background &amp; Skills</h2>
      <p className="section-subtitle">
        I am a dedicated student with a strong interest in web development. I enjoy learning
        new technologies, solving problems, and building projects from scratch.
      </p>

      {/* Highlights Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 20,
          marginBottom: 36,
        }}
      >
        {HIGHLIGHTS.map((h) => (
          <div
            key={h.title}
            className="clean-card"
            style={{
              padding: 24,
            }}
          >
            <div style={{ marginBottom: 12 }}>{h.icon}</div>
            <div
              style={{
                fontWeight: 600,
                fontSize: 16,
                marginBottom: 8,
                color: "#ffffff",
              }}
            >
              {h.title}
            </div>
            <div style={{ color: "var(--text-muted)", fontSize: 14, lineHeight: 1.6 }}>
              {h.text}
            </div>
          </div>
        ))}
      </div>

      {/* Skills Matrix Card */}
      <Card
        className="clean-card"
        title="Technical Skills"
        style={{ width: "100%" }}
      >
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px 36px" }}>
          {SKILLS.map((s) => (
            <div key={s.label}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: 6,
                  fontSize: 14,
                }}
              >
                <span style={{ color: "#f3f4f6" }}>{s.label}</span>
                <span style={{ color: "var(--text-muted)", fontSize: 13 }}>
                  {s.value}%
                </span>
              </div>
              <Progress
                percent={s.value}
                showInfo={false}
                strokeColor="#3b82f6"
                trailColor="var(--surface-2)"
              />
            </div>
          ))}
        </div>
      </Card>

      <style>{`
        @media (max-width: 800px) {
          #about > div[style*="grid-template-columns: repeat(3"] { grid-template-columns: 1fr !important; }
          #about div[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}


