"use client";
import { useEffect, useRef } from "react";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "./SocialIcons";

const projects = [
  {
    title: "RunBookAI — Autonomous SRE Incident Agent",
    description: "An LLM agent (Groq Llama-3.3, FastAPI, Next.js) that investigates service incidents by querying infrastructure metadata, searching logs, and retrieving SRE runbooks — returning a grounded root-cause verdict with a confidence score.",
    stack: ["Groq Llama-3.3", "FastAPI", "Next.js", "RAG", "sentence-transformers"],
    github: "https://github.com/fatimanoorulainn-coder",
    live: "",
    accent: "#FF2D78",
    icon: "🤖",
    highlights: ["Defense-in-depth SQL safety layer validated against 15 adversarial attacks", "Benchmarked 3 chunking strategies across 76-doc runbook corpus (Recall@1/3/5)"],
  },
  {
    title: "AWS Serverless Event Ticketing System",
    description: "A scalable serverless ticketing platform on AWS Lambda, API Gateway, and DynamoDB, with a DynamoDB-backed virtual queue to regulate high-traffic demand and ensure fair, ordered user access.",
    stack: ["AWS Lambda", "DynamoDB", "API Gateway", "React", "Docker", "ECR"],
    github: "https://github.com/fatimanoorulainn-coder",
    live: "",
    accent: "#FFE600",
    icon: "☁",
    highlights: ["Stateless RESTful APIs; containerized React frontend via Docker/ECR/EC2", "CloudWatch monitoring to absorb traffic spikes without load balancing"],
  },
  {
    title: "Predictive Maintenance ML System",
    description: "An end-to-end ML pipeline predicting equipment failures 24 hours in advance using XGBoost on 532 balanced samples and 80 multi-domain features.",
    stack: ["XGBoost", "FastAPI", "SMOTE", "Docker", "AWS Elastic Beanstalk", "MLflow"],
    github: "https://github.com/fatimanoorulainn-coder",
    live: "",
    accent: "#00F5FF",
    icon: "⚙",
    highlights: ["89.4% accuracy, 87.6% recall, 0.93 ROC-AUC with stratified 5-fold CV", "Real-time predictions <50ms latency; deployed on AWS Elastic Beanstalk"],
  },
  {
    title: "SkillConnect — Peer Tutoring & Job Platform",
    description: "A full-stack platform in PHP/MySQL connecting tutors, learners, employers, and job seekers with bcrypt-hashed auth and Role-Based Access Control across 4 user roles.",
    stack: ["PHP", "MySQL", "bcrypt", "RBAC", "HTML/CSS", "JavaScript"],
    github: "https://github.com/fatimanoorulainn-coder",
    live: "",
    accent: "#FF85B3",
    icon: "🎓",
    highlights: ["4 user roles: student, tutor, employer, admin — each with distinct permissions", "Session-based authentication with bcrypt password hashing"],
  },
  {
    title: "Cognitive Load Estimation System",
    description: "A multimodal cognitive-load estimation system using keyboard, mouse, and webcam data with MediaPipe Face Mesh (478 landmarks) in a Scikit-learn pipeline.",
    stack: ["Python", "MediaPipe", "OpenCV", "Scikit-Learn", "Random Forest", "SVM"],
    github: "https://github.com/fatimanoorulainn-coder",
    live: "",
    accent: "#FFB3D1",
    icon: "🧠",
    highlights: ["78.2% accuracy on three-level cognitive-load classification", "Live dashboard with real-time inference and facial landmark tracking"],
  },
];

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) ref.current?.classList.add("animate-fade-up"); },
      { threshold: 0.05 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div ref={ref} className="opacity-0">
          <p className="mono text-sm text-[#FF85B3] mb-3 tracking-widest">03 / projects</p>
          <h2 className="font-grotesk text-3xl md:text-4xl font-bold mb-4 text-[#FFF0F7]">Featured work</h2>
          <p className="text-[#C9A0BC] mb-12 max-w-xl">
            End-to-end projects spanning LLM agents, ML pipelines, serverless cloud, and full-stack platforms.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((p, i) => (
              <div key={p.title}
                className="group bg-[#150D1A] border border-[#2D1B3D] rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 flex flex-col"
                style={{ "--accent": p.accent } as React.CSSProperties}
              >
                <div className="h-28 flex items-center justify-center text-5xl relative overflow-hidden"
                  style={{ background: `${p.accent}12` }}>
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: `radial-gradient(circle at center, ${p.accent}25, transparent 70%)` }} />
                  <span className="relative z-10">{p.icon}</span>
                  <span className="absolute top-3 right-3 mono text-xs text-[#C9A0BC]">0{i + 1}</span>
                  {/* Pink star decoration */}
                  <span className="absolute top-3 left-3 text-xs opacity-50" style={{ color: p.accent }}>✦</span>
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-grotesk font-semibold text-[#FFF0F7] mb-2 leading-tight text-sm">{p.title}</h3>
                  <p className="text-[#C9A0BC] text-xs leading-relaxed mb-3">{p.description}</p>

                  <ul className="mb-4 space-y-1 flex-1">
                    {p.highlights.map((h) => (
                      <li key={h} className="text-xs text-[#C9A0BC] flex gap-2">
                        <span style={{ color: p.accent }} className="flex-shrink-0">›</span>
                        {h}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {p.stack.map((t) => (
                      <span key={t} className="mono text-[10px] px-2 py-0.5 rounded-md border"
                        style={{ borderColor: `${p.accent}40`, color: p.accent, background: `${p.accent}10` }}>
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <a href={p.github} target="_blank" rel="noreferrer"
                      className="flex items-center gap-1.5 text-xs text-[#C9A0BC] hover:text-[#FFF0F7] transition-colors">
                      <GithubIcon size={14} /> Code
                    </a>
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noreferrer"
                        className="flex items-center gap-1.5 text-xs hover:opacity-80 transition-opacity"
                        style={{ color: p.accent }}>
                        <ExternalLink size={14} /> Live demo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <a href="https://github.com/fatimanoorulainn-coder" target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 mono text-sm text-[#C9A0BC] hover:text-[#FF2D78] transition-colors">
              <GithubIcon size={16} /> View all repositories ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
