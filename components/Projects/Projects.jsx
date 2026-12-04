"use client";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const PROJECT = {
  name: "FlowForge AI",
  role: "Agentic AI Workflow Automation Platform · In Development",
  note: "Developing a platform concept that aims to help users create AI-powered workflows using natural-language task descriptions. Exploring workflow creation, task automation, AI-agent integration, and connections between applications. Currently defining the product scope and learning the tools and technologies needed for implementation.",
};
const EXPERIENCE = {
  title: "Robotics Intern — Vishishta Innovators Private Limited",
  date: "May 2025 — July 2025",
  points: [
    "Conducted robotics workshops for 4500+ students, delivering technical training and practical demonstrations.",
    "Assisted students in designing, assembling, and testing robotic car projects using sensors, motors, and embedded components.",
    "Supported project troubleshooting and hardware integration during workshop sessions."
  ]
};
const EDUCATION = [
  { title: "B.Tech in Computer Science Engineering (Artificial Intelligence)", year: "2027", place: "Sri Mittapalli College of Engineering, Guntur, Andhra Pradesh, India" },
  { title: "Intermediate (MPC)", year: "2023", place: "Narayana Junior College, Andhra Pradesh, India" },
  { title: "Secondary School (SSC)", year: "2021", place: "VR High School, Andhra Pradesh, India" },
];
const CERTIFICATIONS = [
  "Google Cloud Skill Boost — Generative AI Learning path",
  "NPTEL — Design and Implementation of Human Computer Interface",
  "Python Basics",
];

const SectionHeading = ({ label, title }) => (
  <div className="pj-head"><span className="pj-label">{label}</span><h2 className="pj-title">{title}</h2></div>
);

const Projects = () => {
  const sectionRef = useRef(null);
  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current.querySelectorAll(".pj-row, .resume-card"), {
        opacity: 0, y: 45, duration: 0.85, stagger: 0.08, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 82%", once: true }
      });
    }, sectionRef.current);
    return () => ctx.revert();
  }, []);

  return (
    <section id="projects-section" ref={sectionRef}>
      <SectionHeading label="PROJECT" title="selected work" />
      <ul className="pj-list">
        <li className="pj-row"><div className="pj-link pj-link--static">
          <span className="pj-num">01</span>
          <div className="pj-meta"><span className="pj-name">{PROJECT.name}</span><span className="pj-role">{PROJECT.role}</span><span className="pj-note">{PROJECT.note}</span></div>
          <span className="pj-kind">IN DEVELOPMENT</span>
        </div></li>
      </ul>

      <div className="mt-20 md:mt-28"><SectionHeading label="EXPERIENCE" title="professional journey" /></div>
      <div className="resume-card py-8 md:py-10 border-b border-theme-border">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-5"><h3 className="text-2xl md:text-4xl font-medium tracking-tight">{EXPERIENCE.title}</h3><span className="text-xs md:text-sm tracking-widest opacity-60 uppercase shrink-0">{EXPERIENCE.date}</span></div>
        <ul className="list-disc pl-5 space-y-3 text-sm md:text-base leading-relaxed opacity-80 max-w-4xl">{EXPERIENCE.points.map((point) => <li key={point}>{point}</li>)}</ul>
      </div>

      <div className="mt-20 md:mt-28"><SectionHeading label="EDUCATION" title="academic background" /></div>
      <div className="grid md:grid-cols-3 gap-0 border-b border-theme-border">
        {EDUCATION.map((item, index) => <article key={item.title} className="resume-card py-8 md:py-9 md:px-6 first:md:pl-0 border-b md:border-b-0 md:border-r last:border-0 border-theme-border">
          <span className="text-xs tracking-[0.22em] opacity-50">0{index + 1} / {item.year}</span>
          <h3 className="text-xl md:text-2xl font-medium leading-tight mt-5">{item.title}</h3>
          <p className="text-sm leading-relaxed opacity-65 mt-3">{item.place}</p>
        </article>)}
      </div>

      <div className="mt-20 md:mt-28"><SectionHeading label="CERTIFICATIONS" title="continuous learning" /></div>
      <ul className="pj-list">{CERTIFICATIONS.map((item, index) => <li key={item} className="pj-row resume-card"><div className="pj-link pj-link--static"><span className="pj-num">0{index + 1}</span><div className="pj-meta"><span className="text-xl md:text-2xl font-medium">{item}</span></div><span className="pj-kind">CERTIFICATE</span></div></li>)}</ul>
    </section>
  );
};
export default Projects;
