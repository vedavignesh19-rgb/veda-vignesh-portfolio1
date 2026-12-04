"use client";
import React from "react";
const SiteFooter = () => (
  <footer id="main-footer">
    <div className="footer-top">
      <div className="footer-brand">
        <h1 className="f-logo">VEDA VIGNESH</h1>
        <p className="f-desc">Aspiring AI Automation Engineer.<br />Exploring workflow automation and Agentic AI.</p>
        <div className="f-socials">
          <a href="https://github.com/vedavignesh19-rgb" target="_blank" rel="noreferrer" aria-label="GitHub">GH</a>
          <a href="https://www.linkedin.com/in/veda-vignesh-0a762a352" target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a>
          <a href="mailto:vedavignesh19@gmail.com" aria-label="Email">@</a>
        </div>
      </div>
      <div className="footer-links">
        <div className="f-col"><h3>EXPLORE</h3><a href="#about">About</a><a href="#projects-section">Projects &amp; Experience</a><a href="#contact-section">Contact</a></div>
        <div className="f-col"><h3>CONNECT</h3><a href="mailto:vedavignesh19@gmail.com">Email</a><a href="https://github.com/vedavignesh19-rgb" target="_blank" rel="noreferrer">GitHub</a><a href="https://www.linkedin.com/in/veda-vignesh-0a762a352" target="_blank" rel="noreferrer">LinkedIn</a></div>
      </div>
    </div>
    <div className="footer-bottom"><p>© {new Date().getFullYear()} Veda Vignesh. All rights reserved.</p><p>Built with Next.js &amp; Tailwind CSS</p></div>
  </footer>
);
export default SiteFooter;
