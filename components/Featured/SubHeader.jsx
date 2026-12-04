import React from 'react';

const SERVICES = [
  { title: 'Programming & Query Languages', body: 'Python and SQL.' },
  { title: 'AI & Automation', body: 'n8n, Zapier, and workflow automation.' },
  { title: 'Automation Tools', body: 'Make and Pabbly Connect.' },
  { title: 'Version Control', body: 'Git and GitHub.' },
];

const SubHeader = () => (
  <div className="w-full flex flex-col items-start text-left px-4 md:px-0">
    <div className="w-full text-base md:text-lg lg:text-xl flex flex-col gap-3 md:gap-4 leading-relaxed text-left">
      <p>Hi, I&apos;m Janardhanapuram Vedha Vignesh, a Computer Science Engineering (Artificial Intelligence) student aspiring to build a career in AI Automation and Agentic AI.</p>
      <p>Currently learning Python, SQL, n8n, Zapier, and workflow automation concepts, while exploring how AI agents can automate real-world tasks and connect different applications. Eager to strengthen these skills through hands-on projects and practical experience.</p>
    </div>
    <div className="about-inline-services w-full mt-8 md:mt-12 h-auto">
      <div className="about-inline-services__head"><span className="about-inline-services__label">TECHNICAL SKILLS</span></div>
      <div className="about-inline-services__grid">
        {SERVICES.map((service) => <article key={service.title} className="about-inline-services__item"><h4>{service.title}</h4><p>{service.body}</p></article>)}
      </div>
      <p className="mt-6 text-xs md:text-sm leading-relaxed opacity-70">TECHNICAL INTERESTS · AI Automation · Agentic AI · n8n · Zapier · Generative AI · Prompt Engineering</p>
    </div>
  </div>
);
export default SubHeader;
