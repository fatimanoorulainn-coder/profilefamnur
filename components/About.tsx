"use client";
import { useEffect, useRef } from "react";
import { Code2, Rocket, Users, Coffee } from "lucide-react";

const highlights = [
  { icon: <Code2 size={20} />, label: "6 Projects",     sub: "ML, cloud & full-stack", color: "#FF2D78" },
  { icon: <Rocket size={20} />, label: "AWS Certified",  sub: "Data Eng & Cloud Ops",   color: "#FFE600" },
  { icon: <Users size={20} />, label: "ITU Lahore",      sub: "BSc Software Eng, 2027", color: "#00F5FF" },
  { icon: <Coffee size={20} />, label: "Open to Work",   sub: "internships & roles",    color: "#FF85B3" },
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) ref.current?.classList.add("animate-fade-up"); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div ref={ref} className="opacity-0">
          <p className="mono text-sm text-[#FF85B3] mb-3 tracking-widest">01 / about</p>
          <h2 className="font-grotesk text-3xl md:text-4xl font-bold mb-12 text-[#FFF0F7]">Who I am</h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="flex justify-center md:justify-start">
              <div className="relative">
                <div className="w-56 h-56 rounded-2xl flex items-center justify-center glow-pink border-gradient">
                  <div className="w-full h-full rounded-2xl bg-[#150D1A] flex flex-col items-center justify-center gap-2">
                    <span className="font-grotesk text-6xl font-bold text-gradient">FN</span>
                    <div className="flex gap-1">
                      <span className="text-[#FF2D78]">✦</span>
                      <span className="text-[#FFE600]">✦</span>
                      <span className="text-[#00F5FF]">✦</span>
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-4 -right-4 bg-[#150D1A] border border-[#FF2D78]/40 rounded-xl px-4 py-2">
                  <span className="mono text-xs text-[#FF85B3]">● Open to opportunities</span>
                </div>
              </div>
            </div>

            <div>
              <p className="text-[#C9A0BC] text-lg leading-relaxed mb-6">
                I&apos;m a Software Engineering student at Information Technology University (ITU), Lahore,
                passionate about building intelligent, production-ready systems at the intersection of
                machine learning and full-stack development.
              </p>
              <p className="text-[#C9A0BC] leading-relaxed mb-8">
                From LLM agents and ML pipelines to serverless AWS architectures, I love solving hard
                engineering problems end-to-end. I hold AWS certifications in Data Engineering and Cloud Operations.
              </p>
              <a href="/resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#FF2D78] text-[#FF2D78] hover:bg-[#FF2D78]/10 transition-all mono text-sm glow-pink">
                Download CV ↗
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
            {highlights.map((h) => (
              <div key={h.label}
                className="bg-[#150D1A] border border-[#2D1B3D] rounded-xl p-5 hover:border-opacity-60 transition-all group"
                style={{ "--accent": h.color } as React.CSSProperties}
              >
                <div className="mb-3 group-hover:scale-110 transition-transform inline-block" style={{ color: h.color }}>
                  {h.icon}
                </div>
                <p className="font-grotesk font-semibold text-[#FFF0F7] text-sm">{h.label}</p>
                <p className="mono text-xs text-[#C9A0BC] mt-1">{h.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
