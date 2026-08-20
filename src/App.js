import React from "react";
import { ConfigProvider, theme } from "antd";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./App.css";

const themeConfig = {
  algorithm: theme.darkAlgorithm,
  token: {
    colorPrimary: "#3b82f6",
    colorBgBase: "#0b0f19",
    colorBgContainer: "#111827",
    colorBgElevated: "#1f2937",
    colorBorder: "#374151",
    colorBorderSecondary: "#2d3748",
    colorText: "#f9fafb",
    colorTextSecondary: "#9ca3af",
    fontFamily: "'Inter', sans-serif",
    borderRadius: 8,
  },
  components: {
    Button: {
      fontWeight: 500,
    },
    Table: {
      headerBg: "#1f2937",
    },
  },
};

function App() {
  return (
    <ConfigProvider theme={themeConfig}>
      <div className="app-shell">
        <Navbar />
        <main>
          <Hero />
          <div className="divider-line" />
          <About />
          <div className="divider-line" />
          <Projects />
          <div className="divider-line" />
          <Testimonials />
          <div className="divider-line" />
          <Contact />
        </main>
        <Footer />
      </div>
    </ConfigProvider>
  );
}

export default App;
