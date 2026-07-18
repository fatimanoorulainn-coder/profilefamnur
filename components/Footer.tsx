import { GithubIcon, LinkedinIcon } from "./SocialIcons";

export default function Footer() {
  const year = new Date().getFullYear();
  const socials = [
    { icon: <GithubIcon />,   href: "https://github.com/fatimanoorulainn-coder",  label: "GitHub" },
    { icon: <LinkedinIcon />, href: "https://linkedin.com/in/fatimanoorulain",    label: "LinkedIn" },
  ];
  const links = [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <footer className="border-t border-[#2D1B3D] py-10 px-6" style={{ background: "#0D0810" }}>
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <span className="font-grotesk font-bold text-xl text-gradient">FN<span className="text-[#FF2D78]">.</span></span>
            <p className="mono text-xs text-[#C9A0BC] mt-1">Software Engineer · ML & Full-Stack</p>
          </div>
          <ul className="flex gap-6">
            {links.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="mono text-xs text-[#C9A0BC] hover:text-[#FF85B3] transition-colors">{l.label}</a>
              </li>
            ))}
          </ul>
          <div className="flex gap-3">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}
                className="w-9 h-9 rounded-lg border border-[#2D1B3D] flex items-center justify-center text-[#C9A0BC] hover:border-[#FF2D78] hover:text-[#FF85B3] transition-all">
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        <div className="border-t border-[#2D1B3D] mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="mono text-xs text-[#C9A0BC]">&copy; {year} Fatima Noorulain. All rights reserved.</p>
          <p className="mono text-xs text-[#C9A0BC] flex items-center gap-1">
            Built with <span className="text-[#FF2D78]">♥</span> using Next.js & Tailwind
          </p>
        </div>
      </div>
    </footer>
  );
}
