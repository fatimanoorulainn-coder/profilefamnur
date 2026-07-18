"use client";
import { useEffect, useRef } from "react";
import { Briefcase, GraduationCap, Award } from "lucide-react";

const items = [
  {
    type: "work",
    role: "MERN Stack Intern",
    org: "Dafi Labs × EmpRadar.ai",
    date: "Jun 2026 – Present",
    bullets: [
      "Building a full-stack portfolio platform with Next.js 14, Supabase, and Prisma ORM",
      "Implementing Supabase Auth, admin dashboard, Resend email alerts, and reCAPTCHA v3",
      "Deploying CI/CD pipelines via GitHub and Vercel for production releases",
    ],
    accent: "#FF2D78",
  },
  {
    type: "cert",
    role: "Certifications & Training",
    org: "AWS · Google · AMD · ITU/Meraal",
    date: "2025 – 2026",
    bullets: [
      "AWS Academy Graduate — Data Engineering & Cloud Ops",
      "Google: CI/CD on GCP",
      "AMD: Building AI Agents with MCP & Open-Source Inference",
      "ISO/IEC 27001 (ISMS) Bootcamp — ITU / Meraal",
    ],
    accent: "#FFE600",
  },
  {
    type: "edu",
    role: "BS Software Engineering",
    org: "Information Technology University (ITU), Lahore",
    date: "Aug 2023 – May 2027",
    bullets: [
      "Coursework: Data Structures & Algorithms, Machine Learning, Cloud Computing, Database Systems, OS, Information Security",
      "Software Design & Architecture, Software Project Management, Requirement Engineering, Linear Algebra, Probability & Statistics",
    ],
    accent: "#00F5FF",
  },
  {
    type: "edu",
    role: "A-Levels — Physics, Chemistry, Math",
    org: "The City School, Lahore",
    date: "2021 – 2023",
    bullets: ["Completed A-Levels with a focus on Mathematics and Physical Sciences"],
    accent: "#FF85B3",
  },
  {
    type: "edu",
    role: "O-Levels — Sciences & Math",
    org: "BeaconHouse School System, Lahore",
    date: "2019 – 2021",
    bullets: ["Completed O-Levels with distinction in Sciences and Mathematics"],
    accent: "#FFB3D1",
  },
];

const iconMap: Record<string, React.ReactNode> = {
  work: <Briefcase size={16} />,
  edu:  <GraduationCap size={16} />,
  cert: <Award size={16} />,
};

export default function Experience() {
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
    <section id="experience" className="py-24 px-6" style={{ background: "#150D1A" }}>
      <div className="max-w-4xl mx-auto">
        <div ref={ref} className="opacity-0">
          <p className="mono text-sm text-[#FF85B3] mb-3 tracking-widest">04 / experience</p>
          <h2 className="font-grotesk text-3xl md:text-4xl font-bold mb-12 text-[#FFF0F7]">Journey so far</h2>

          <div className="relative">
            <div className="absolute left-5 top-0 bottom-0 w-px"
              style={{ background: "linear-gradient(to bottom, #FF2D78, #FF85B3, #FFE600, #00F5FF, #2D1B3D)" }} />

            <div className="space-y-8">
              {items.map((item, i) => (
                <div key={i} className="flex gap-8 group">
                  <div className="flex-shrink-0 relative z-10">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all group-hover:scale-110"
                      style={{ background: `${item.accent}15`, borderColor: item.accent, color: item.accent }}>
                      {iconMap[item.type]}
                    </div>
                  </div>

                  <div className="flex-1 bg-[#0D0810] border border-[#2D1B3D] rounded-xl p-5 group-hover:border-[#FF2D78]/30 transition-all">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-3">
                      <div>
                        <h3 className="font-grotesk font-semibold text-[#FFF0F7]">{item.role}</h3>
                        <p className="mono text-sm" style={{ color: item.accent }}>{item.org}</p>
                      </div>
                      <span className="mono text-xs text-[#C9A0BC] whitespace-nowrap">{item.date}</span>
                    </div>
                    <ul className="space-y-1.5">
                      {item.bullets.map((b, j) => (
                        <li key={j} className="text-sm text-[#C9A0BC] flex gap-2">
                          <span style={{ color: item.accent }} className="flex-shrink-0 mt-1">›</span>
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
