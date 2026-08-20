import React, { useState } from "react";
import { Button, Drawer } from "antd";
import { HiMenuAlt3 } from "react-icons/hi";

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#testimonials", label: "Feedback" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const handleNav = (href) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: "rgba(11, 15, 25, 0.9)",
        backdropFilter: "blur(8px)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <div
        style={{
          maxWidth: 1040,
          margin: "0 auto",
          padding: "16px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNav("#home");
          }}
          style={{
            textDecoration: "none",
            color: "#ffffff",
            fontWeight: 700,
            fontSize: 18,
            letterSpacing: "-0.01em",
          }}
        >
          Ali Ahmed
        </a>

        <nav
          className="nav-links-desktop"
          style={{ display: "flex", gap: 24, alignItems: "center" }}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNav(link.href);
              }}
              href={link.href}
              style={{
                color: "var(--text-muted)",
                fontSize: 14.5,
                textDecoration: "none",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) => (e.target.style.color = "#ffffff")}
              onMouseLeave={(e) => (e.target.style.color = "var(--text-muted)")}
            >
              {link.label}
            </a>
          ))}
          <Button
            type="primary"
            onClick={() => handleNav("#contact")}
          >
            Contact Me
          </Button>
        </nav>

        <Button
          className="nav-burger"
          type="text"
          icon={<HiMenuAlt3 size={22} color="var(--text)" />}
          onClick={() => setOpen(true)}
          style={{ display: "none" }}
        />
      </div>

      <Drawer
        title="Ali Ahmed"
        placement="right"
        onClose={() => setOpen(false)}
        open={open}
        styles={{
          body: { background: "var(--bg)", padding: 20 },
          header: { background: "var(--surface)", borderBottom: "1px solid var(--border)" },
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNav(link.href);
              }}
              href={link.href}
              style={{
                padding: "10px 0",
                borderBottom: "1px solid var(--border)",
                color: "var(--text)",
                textDecoration: "none",
                fontSize: 15,
              }}
            >
              {link.label}
            </a>
          ))}
          <Button
            type="primary"
            size="large"
            style={{ marginTop: 16 }}
            onClick={() => handleNav("#contact")}
          >
            Contact Me
          </Button>
        </div>
      </Drawer>

      <style>{`
        @media (max-width: 768px) {
          .nav-links-desktop { display: none !important; }
          .nav-burger { display: inline-flex !important; }
        }
      `}</style>
    </header>
  );
}

