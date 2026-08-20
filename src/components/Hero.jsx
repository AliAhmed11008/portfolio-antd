import React from "react";
import { Button } from "antd";
import { HiArrowRight } from "react-icons/hi";
import { FiMail, FiBookOpen, FiCode, FiCompass, FiSmile } from "react-icons/fi";

export default function Hero() {
  return (
    <section
      className="section"
      id="home"
      style={{
        display: "grid",
        gridTemplateColumns: "1.2fr 0.8fr",
        gap: 48,
        alignItems: "center",
        paddingTop: 64,
        paddingBottom: 64,
      }}
    >
      <div>
        <div className="section-tag">Student &amp; Web Developer</div>
        <h1
          style={{
            fontSize: "clamp(32px, 4.5vw, 48px)",
            fontWeight: 800,
            lineHeight: 1.15,
            margin: "0 0 16px 0",
            color: "#ffffff",
            letterSpacing: "-0.02em",
          }}
        >
          Hi, I'm Ali Ahmed.
        </h1>
        <p
          style={{
            color: "var(--text-muted)",
            fontSize: 17,
            lineHeight: 1.7,
            maxWidth: 520,
            marginBottom: 32,
          }}
        >
          I'm a student developer interested in building clean, responsive, and user-friendly
          web interfaces. I love learning modern frontend tools and turning ideas into functioning projects.
        </p>

        <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          <Button
            type="primary"
            size="large"
            icon={<HiArrowRight />}
            iconPosition="end"
            onClick={() =>
              document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })
            }
            style={{ height: 44, padding: "0 22px" }}
          >
            View My Projects
          </Button>
          <Button
            size="large"
            icon={<FiMail />}
            style={{ height: 44, padding: "0 20px" }}
            onClick={() =>
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Contact Me
          </Button>
        </div>
      </div>

      <div
        className="clean-card"
        style={{
          padding: 26,
          borderRadius: 12,
        }}
      >
        <div
          style={{
            fontWeight: 600,
            fontSize: 16,
            color: "#ffffff",
            marginBottom: 18,
          }}
        >
          Quick Overview
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: 12, color: "var(--text)" }}>
            <FiBookOpen color="var(--primary)" size={18} style={{ marginTop: 2, flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: 11.5, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.04em" }}>
                Education
              </div>
              <div style={{ fontSize: 14, color: "#ffffff", fontWeight: 500 }}>
                Computer Science Student
              </div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "flex-start", gap: 12, color: "var(--text)" }}>
            <FiCode color="var(--primary)" size={18} style={{ marginTop: 2, flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: 11.5, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.04em" }}>
                Interest
              </div>
              <div style={{ fontSize: 14, color: "#ffffff", fontWeight: 500 }}>
                Frontend Web Development
              </div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "flex-start", gap: 12, color: "var(--text)" }}>
            <FiCompass color="var(--primary)" size={18} style={{ marginTop: 2, flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: 11.5, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.04em" }}>
                Focus
              </div>
              <div style={{ fontSize: 14, color: "#ffffff", fontWeight: 500 }}>
                Learning &amp; Building Practice Projects
              </div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "flex-start", gap: 12, color: "var(--text)" }}>
            <FiSmile color="var(--primary)" size={18} style={{ marginTop: 2, flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: 11.5, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.04em" }}>
                Availability
              </div>
              <div style={{ fontSize: 14, color: "#ffffff", fontWeight: 500 }}>
                Open for internships &amp; collaboration
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 800px) {
          #home { grid-template-columns: 1fr !important; gap: 32px !important; }
        }
      `}</style>
    </section>
  );
}
