import React from "react";
import { Modal, Tag, Button } from "antd";
import { FiExternalLink } from "react-icons/fi";

export default function ProjectModal({ project, open, onClose }) {
  if (!project) return null;

  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={[
        <Button key="close" onClick={onClose}>
          Close
        </Button>,
        <Button
          key="visit"
          type="primary"
          icon={<FiExternalLink />}
          onClick={onClose}
        >
          View Project
        </Button>,
      ]}
      title={
        <div style={{ fontSize: 18, fontWeight: 700, color: "#ffffff" }}>
          {project.name}
        </div>
      }
      styles={{
        content: {
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: 8,
        },
        header: {
          background: "var(--surface)",
          borderBottom: "1px solid var(--border)",
          paddingBottom: 12,
        },
        footer: {
          borderTop: "1px solid var(--border)",
          paddingTop: 12,
        },
      }}
    >
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", margin: "14px 0" }}>
        {project.tags?.map((t) => (
          <Tag key={t} color="blue">
            {t}
          </Tag>
        ))}
      </div>

      <p style={{ color: "var(--text-muted)", lineHeight: 1.6, fontSize: 14.5, marginBottom: 14 }}>
        {project.description}
      </p>

      <div
        style={{
          padding: "10px 12px",
          background: "var(--surface-2)",
          borderRadius: 6,
          fontSize: 13,
          color: "var(--text-muted)",
        }}
      >
        Status: <span style={{ color: "#3b82f6", fontWeight: 500 }}>{project.status}</span>
      </div>
    </Modal>
  );
}


