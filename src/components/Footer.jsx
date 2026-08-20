import React from "react";
import { Tag } from "antd";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--border)",
        background: "var(--bg)",
        padding: "28px 24px",
        marginTop: 40,
      }}
    >
      <div
        style={{
          maxWidth: 1040,
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 16,
        }}
      >
        <div style={{ fontSize: 13.5, color: "var(--text-muted)" }}>
          © {new Date().getFullYear()} Ali Ahmed · Student Portfolio
        </div>

        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            style={{ textDecoration: "none" }}
          >
            <Tag icon={<FiGithub size={13} />} style={iconTagStyle}>
              GitHub
            </Tag>
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            style={{ textDecoration: "none" }}
          >
            <Tag icon={<FiLinkedin size={13} />} style={iconTagStyle}>
              LinkedIn
            </Tag>
          </a>
          <a href="mailto:aliahmed.dev@gmail.com" style={{ textDecoration: "none" }}>
            <Tag icon={<FiMail size={13} />} style={iconTagStyle}>
              Email
            </Tag>
          </a>
        </div>
      </div>
    </footer>
  );
}

const iconTagStyle = {
  display: "inline-flex",
  alignItems: "center",
  gap: 5,
  cursor: "pointer",
  fontSize: 12,
  padding: "3px 8px",
};


