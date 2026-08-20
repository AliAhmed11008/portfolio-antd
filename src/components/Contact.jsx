import React, { useState } from "react";
import { Button, Input, message } from "antd";
import { FiSend, FiMail, FiMapPin } from "react-icons/fi";

const { TextArea } = Input;

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = () => {
    if (!name.trim() || !email.trim() || !note.trim()) {
      message.warning("Please fill in your name, email, and message");
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      message.success("Thank you! Your message has been sent successfully.");
      setName("");
      setEmail("");
      setSubject("");
      setNote("");
    }, 500);
  };

  return (
    <section className="section" id="contact">
      <div className="section-tag">Contact</div>
      <h2 className="section-title">Get in Touch</h2>
      <p className="section-subtitle">
        Feel free to reach out if you have any questions, project ideas, or opportunities.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "0.8fr 1.2fr",
          gap: 32,
          alignItems: "start",
        }}
      >
        <div
          className="clean-card"
          style={{
            padding: 24,
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          <div>
            <div style={{ fontSize: 18, fontWeight: 700, color: "#ffffff", marginBottom: 4 }}>
              Ali Ahmed
            </div>
            <div style={{ color: "var(--text-muted)", fontSize: 14 }}>
              Student &amp; Web Developer
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <FiMail color="var(--primary)" size={16} />
              <div>
                <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Email</div>
                <div style={{ color: "#ffffff", fontSize: 14 }}>aliahmed.dev@gmail.com</div>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <FiMapPin color="var(--primary)" size={16} />
              <div>
                <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Location</div>
                <div style={{ color: "#ffffff", fontSize: 14 }}>Available for Remote Work</div>
              </div>
            </div>
          </div>
        </div>

        <div
          className="clean-card"
          style={{
            padding: 28,
          }}
        >
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
            <div>
              <label style={labelStyle}>Your Name *</label>
              <Input
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div>
              <label style={labelStyle}>Your Email *</label>
              <Input
                placeholder="your.email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div style={{ marginBottom: 14 }}>
            <label style={labelStyle}>Subject</label>
            <Input
              placeholder="Subject (e.g. Project inquiry, feedback)"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            />
          </div>

          <div style={{ marginBottom: 20 }}>
            <label style={labelStyle}>Message *</label>
            <TextArea
              rows={4}
              placeholder="Write your message here..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>

          <Button
            type="primary"
            size="large"
            icon={<FiSend />}
            onClick={handleSubmit}
            loading={submitting}
            style={{ width: "100%", height: 42 }}
          >
            Send Message
          </Button>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #contact > div[style*="grid-template-columns: 0.8fr 1.2fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}

const labelStyle = {
  display: "block",
  marginBottom: 6,
  fontSize: 13,
  fontWeight: 500,
  color: "var(--text)",
};


