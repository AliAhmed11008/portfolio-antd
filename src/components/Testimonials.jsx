import React from "react";
import { Rate } from "antd";

const REVIEWS = [
  {
    name: "Project Teammate",
    role: "Web Development Course Partner",
    rating: 5,
    text: "Ali is very organized and writes clean, well-structured code. Collaborating on group projects with him is always smooth.",
  },
  {
    name: "Peer Reviewer",
    role: "Front-End Study Group",
    rating: 5,
    text: "Great attention to detail when building UI components. His responsive layouts and component structures are always easy to understand.",
  },
  {
    name: "Collaborator",
    role: "Open Source Contributor",
    rating: 4.5,
    text: "Reliable and eager to learn. Always looking for better ways to solve problems and improve user experience.",
  },
];

export default function Testimonials() {
  return (
    <section className="section" id="testimonials">
      <div className="section-tag">Feedback</div>
      <h2 className="section-title">Peer &amp; Collaborator Notes</h2>
      <p className="section-subtitle">
        Feedback from classmates and peers I have collaborated with on academic and coding projects.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 20,
        }}
      >
        {REVIEWS.map((r) => (
          <div
            key={r.name}
            className="clean-card"
            style={{
              padding: 24,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              height: "100%",
            }}
          >
            <div>
              <Rate
                disabled
                allowHalf
                defaultValue={r.rating}
                style={{ fontSize: 13, color: "#eab308", marginBottom: 14 }}
              />
              <p
                style={{
                  margin: "0 0 16px",
                  color: "#f3f4f6",
                  lineHeight: 1.6,
                  fontSize: 14,
                }}
              >
                "{r.text}"
              </p>
            </div>

            <div>
              <div style={{ fontWeight: 600, color: "#ffffff", fontSize: 13.5 }}>
                {r.name}
              </div>
              <div style={{ color: "var(--text-muted)", fontSize: 12 }}>
                {r.role}
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 800px) {
          #testimonials > div[style*="grid-template-columns: repeat(3"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}


