import React, { useState } from "react";
import { QRCode, Button, message } from "antd";
import { FiCopy, FiCheck } from "react-icons/fi";

const PORTFOLIO_URL = window.location.origin || "https://aliahmed.dev";

export default function ShareQRCode() {
  const [copied, setCopied] = useState(false);

  const copyLink = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    message.success("Link copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="section section--tight">
      <div
        className="clean-card"
        style={{
          padding: 28,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 32,
            flexWrap: "wrap",
            justifyContent: "space-between",
          }}
        >
          <div style={{ maxWidth: 500 }}>
            <div className="section-tag">Share</div>
            <h3
              style={{
                fontSize: 20,
                fontWeight: 700,
                marginBottom: 8,
                color: "#ffffff",
              }}
            >
              View on Mobile
            </h3>
            <p style={{ color: "var(--text-muted)", lineHeight: 1.6, fontSize: 14.5, marginBottom: 18 }}>
              Scan the QR code to open this portfolio on your phone, or copy the link directly.
            </p>
            <Button
              type="primary"
              icon={copied ? <FiCheck /> : <FiCopy />}
              onClick={copyLink}
            >
              {copied ? "Copied" : "Copy Link"}
            </Button>
          </div>

          <div
            style={{
              background: "#ffffff",
              padding: 12,
              borderRadius: 8,
            }}
          >
            <QRCode
              value={window.location.href || PORTFOLIO_URL}
              size={120}
              bordered={false}
              color="#0b0f19"
            />
          </div>
        </div>
      </div>
    </section>
  );
}


