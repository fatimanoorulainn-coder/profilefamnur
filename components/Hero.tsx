"use client";
import { useEffect, useState } from "react";
import { GithubIcon, LinkedinIcon, ArrowDownIcon } from "./SocialIcons";

const roles = [
  "Software Engineer",
  "ML & AI Developer",
  "Full-Stack Developer",
  "AWS Cloud Practitioner",
];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const target = roles[roleIdx];
    if (typing) {
      if (displayed.length < target.length) {
        const t = setTimeout(() => setDisplayed(target.slice(0, displayed.length + 1)), 60);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setTyping(false), 1800);
        return () => clearTimeout(t);
      }
    } else {
      if (displayed.length > 0) {
        const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35);
        return () => clearTimeout(t);
      } else {
        setRoleIdx((i) => (i + 1) % roles.length);
        setTyping(true);
      }
    }
  }, [displayed, typing, roleIdx]);

  const scrollTo = (id: string) => document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="min-h-screen flex flex-col justify-center relative overflow-hidden px-6 pt-16">
      {/* Sparkle dot background */}
      <div className="absolute inset-0 sparkle-bg opacity-[0.04]" />

      {/* Glows */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-[#FF2D78]/8 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 w-[400px] h-[400px] rounded-full bg-[#FFE600]/6 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/2 w-[350px] h-[350px] rounded-full bg-[#00F5FF]/6 blur-3xl pointer-events-none" />

      {/* Floating decorative stars */}
      <div className="absolute top-32 right-20 text-[#FF2D78] text-2xl animate-float opacity-60 hidden md:block">✦</div>
      <div className="absolute top-48 right-48 text-[#FFE600] text-sm animate-float opacity-50 hidden md:block" style={{animationDelay:"1s"}}>★</div>
      <div className="absolute top-64 right-32 text-[#00F5FF] text-lg animate-float opacity-40 hidden md:block" style={{animationDelay:"2s"}}>◆</div>
      <div className="absolute bottom-40 left-16 text-[#FF85B3] text-xl animate-float opacity-50 hidden md:block" style={{animationDelay:"0.5s"}}>✦</div>

      <div className="max-w-6xl mx-auto w-full relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div className="animate-fade-up">
            <div className="inline-flex items-center gap-2 bg-[#FF2D78]/10 border border-[#FF2D78]/30 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 rounded-full bg-[#FF2D78] animate-pulse" />
              <span className="mono text-xs text-[#FF85B3]">Based in Lahore, Pakistan</span>
            </div>

            <h1 className="font-grotesk text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-4">
              Hi, I&apos;m{" "}
              <span className="text-gradient">Fatima</span>
              <br />
              <span className="text-gradient">Noorulain</span>
            </h1>

            <div className="h-8 mb-6 flex items-center gap-2">
              <span className="text-[#FFE600] text-sm">✦</span>
              <span className="mono text-lg text-[#C9A0BC]">
                {displayed}
                <span className="animate-pulse text-[#FF2D78]">|</span>
              </span>
            </div>

            <p className="text-[#C9A0BC] text-lg leading-relaxed mb-8 max-w-md">
              BSc Software Engineering student at ITU Lahore. I build intelligent systems —
              from LLM agents and ML pipelines to serverless cloud architectures and full-stack platforms.
            </p>

            <div className="flex flex-wrap gap-4 mb-10">
              <button
                onClick={() => scrollTo("#projects")}
                className="px-6 py-3 rounded-xl font-grotesk font-semibold text-sm text-white transition-all hover:scale-[1.02] active:scale-[0.98] glow-pink"
                style={{ background: "linear-gradient(135deg, #FF2D78, #FF85B3)" }}
              >
                View Projects ✦
              </button>
              <button
                onClick={() => scrollTo("#contact")}
                className="px-6 py-3 rounded-xl font-grotesk font-semibold text-sm border border-[#2D1B3D] text-[#C9A0BC] hover:border-[#FF2D78] hover:text-[#FF85B3] transition-all"
              >
                Contact Me
              </button>
            </div>

            <div className="flex gap-4">
              {[
                { icon: <GithubIcon />, href: "https://github.com/fatimanoorulainn-coder", label: "GitHub" },
                { icon: <LinkedinIcon />, href: "https://linkedin.com/in/fatimanoorulain", label: "LinkedIn" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="w-10 h-10 rounded-lg border border-[#2D1B3D] flex items-center justify-center text-[#C9A0BC] hover:border-[#FF2D78] hover:text-[#FF85B3] transition-all"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Right: code block */}
          <div className="hidden md:block animate-fade-up" style={{ animationDelay: "0.2s", opacity: 0 }}>
            <div className="border-gradient rounded-2xl overflow-hidden glow-pink">
              <div className="bg-[#150D1A] px-4 py-3 flex items-center gap-2 border-b border-[#2D1B3D]">
                <span className="w-3 h-3 rounded-full bg-[#FF2D78]" />
                <span className="w-3 h-3 rounded-full bg-[#FFE600]" />
                <span className="w-3 h-3 rounded-full bg-[#00F5FF]" />
                <span className="mono text-xs text-[#C9A0BC] ml-4">fatima.ts</span>
              </div>
              <div className="bg-[#0D0810] p-6 font-mono text-sm leading-7">
                <p><span className="text-[#FF85B3]">const</span> <span className="text-[#00F5FF]">engineer</span> <span className="text-[#C9A0BC]">=</span> {"{"}</p>
                <p className="pl-4"><span className="text-[#FFF0F7]">name</span><span className="text-[#C9A0BC]">:</span> <span className="text-[#FFE600]">&apos;Fatima Noorulain&apos;</span><span className="text-[#C9A0BC]">,</span></p>
                <p className="pl-4"><span className="text-[#FFF0F7]">focus</span><span className="text-[#C9A0BC]">:</span> <span className="text-[#FFE600]">&apos;ML & Full-Stack&apos;</span><span className="text-[#C9A0BC]">,</span></p>
                <p className="pl-4"><span className="text-[#FFF0F7]">stack</span><span className="text-[#C9A0BC]">:</span> [</p>
                <p className="pl-8"><span className="text-[#FF85B3]">&apos;Python&apos;</span><span className="text-[#C9A0BC]">,</span> <span className="text-[#FF85B3]">&apos;React&apos;</span><span className="text-[#C9A0BC]">,</span></p>
                <p className="pl-8"><span className="text-[#FF85B3]">&apos;FastAPI&apos;</span><span className="text-[#C9A0BC]">,</span> <span className="text-[#FF85B3]">&apos;AWS&apos;</span><span className="text-[#C9A0BC]">,</span></p>
                <p className="pl-8"><span className="text-[#FF85B3]">&apos;PyTorch&apos;</span><span className="text-[#C9A0BC]">,</span> <span className="text-[#FF85B3]">&apos;Docker&apos;</span></p>
                <p className="pl-4">]<span className="text-[#C9A0BC]">,</span></p>
                <p className="pl-4"><span className="text-[#FFF0F7]">available</span><span className="text-[#C9A0BC]">:</span> <span className="text-[#00F5FF]">true</span></p>
                <p>{"}"}</p>
                <p className="mt-2 text-[#C9A0BC] text-xs">{"// "}
                  <span className="text-[#FF2D78]">open to internships & opportunities ✦</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center mt-16">
          <button onClick={() => scrollTo("#about")} aria-label="Scroll to about"
            className="text-[#C9A0BC] hover:text-[#FF2D78] transition-colors animate-bounce">
            <ArrowDownIcon />
          </button>
        </div>
      </div>
    </section>
  );
}
