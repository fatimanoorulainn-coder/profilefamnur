"use client";
import { useEffect, useRef } from "react";

type Skill = { name: string; level: number; color: string };
type Category = { label: string; emoji: string; skills: Skill[] };

const categories: Category[] = [
  {
    label: "Languages", emoji: "💻",
    skills: [
      { name: "Python",                   level: 95, color: "#FF2D78" },
      { name: "TypeScript / JavaScript",  level: 88, color: "#FF2D78" },
      { name: "C / C++",                  level: 80, color: "#FF2D78" },
      { name: "SQL / PHP",                level: 78, color: "#FF2D78" },
    ],
  },
  {
    label: "Frameworks & Libraries", emoji: "🌸",
    skills: [
      { name: "React / Next.js",          level: 88, color: "#FF85B3" },
      { name: "FastAPI / Flask / Express", level: 85, color: "#FF85B3" },
      { name: "PyTorch / Scikit-Learn",   level: 87, color: "#FF85B3" },
      { name: "OpenCV / MediaPipe",       level: 80, color: "#FF85B3" },
    ],
  },
  {
    label: "AI / ML", emoji: "🤖",
    skills: [
      { name: "LLM Agents & Tool Calling",          level: 90, color: "#00F5FF" },
      { name: "RAG & Prompt Engineering",           level: 88, color: "#00F5FF" },
      { name: "XGBoost / SMOTE",                   level: 85, color: "#00F5FF" },
      { name: "Groq API / sentence-transformers",  level: 83, color: "#00F5FF" },
    ],
  },
  {
    label: "Cloud & Tools", emoji: "☁️",
    skills: [
      { name: "AWS (Lambda, DynamoDB, EC2…)", level: 88, color: "#FFE600" },
      { name: "Docker / Kubernetes",         level: 82, color: "#FFE600" },
      { name: "Git / CI-CD / Jenkins",       level: 90, color: "#FFE600" },
      { name: "PostgreSQL / MongoDB",        level: 85, color: "#FFE600" },
    ],
  },
];

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) ref.current?.classList.add("animate-fade-up"); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="py-24 px-6" style={{ background: "#150D1A" }}>
      <div className="max-w-6xl mx-auto">
        <div ref={ref} className="opacity-0">
          <p className="mono text-sm text-[#FF85B3] mb-3 tracking-widest">02 / skills</p>
          <h2 className="font-grotesk text-3xl md:text-4xl font-bold mb-4 text-[#FFF0F7]">Tech stack</h2>
          <p className="text-[#C9A0BC] mb-12 max-w-xl">
            Technologies I use to build production-ready ML systems, cloud architectures, and full-stack applications.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {categories.map((cat) => (
              <div key={cat.label}
                className="bg-[#0D0810] border border-[#2D1B3D] rounded-2xl p-6 hover:border-[#FF2D78]/30 transition-all">
                <h3 className="font-grotesk font-semibold text-[#FFF0F7] mb-5 flex items-center gap-2">
                  <span>{cat.emoji}</span>
                  {cat.label}
                  <span className="w-2 h-2 rounded-full ml-1" style={{ background: cat.skills[0].color }} />
                </h3>
                <div className="space-y-4">
                  {cat.skills.map((s) => (
                    <div key={s.name}>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="mono text-sm text-[#FFF0F7]">{s.name}</span>
                        <span className="mono text-xs text-[#C9A0BC]">{s.level}%</span>
                      </div>
                      <div className="h-1.5 bg-[#2D1B3D] rounded-full overflow-hidden">
                        <div className="h-full rounded-full transition-all duration-1000"
                          style={{ width: `${s.level}%`, background: s.color }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
