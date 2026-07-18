"use client";
import { useState, useRef, useEffect } from "react";
import { Send, Mail, MapPin, Phone, CheckCircle } from "lucide-react";

type FormData = { name: string; email: string; subject: string; message: string };
type Errors   = Partial<Record<keyof FormData, string>>;

const validate = (data: FormData): Errors => {
  const errs: Errors = {};
  if (!data.name.trim())    errs.name    = "Name is required.";
  else if (data.name.trim().length < 2) errs.name = "Name must be at least 2 characters.";
  if (!data.email.trim())   errs.email   = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errs.email = "Enter a valid email address.";
  if (!data.subject.trim()) errs.subject = "Subject is required.";
  else if (data.subject.trim().length < 4) errs.subject = "Subject must be at least 4 characters.";
  if (!data.message.trim()) errs.message = "Message is required.";
  else if (data.message.trim().length < 20) errs.message = "Message must be at least 20 characters.";
  return errs;
};

const EMPTY: FormData = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [form, setForm]     = useState<FormData>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormData, boolean>>>({});
  const [status, setStatus] = useState<"idle"|"loading"|"success"|"error">("idle");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) ref.current?.classList.add("animate-fade-up"); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const live: Errors = {};
    (Object.keys(touched) as (keyof FormData)[]).forEach((k) => {
      if (touched[k]) { const r = validate(form); if (r[k]) live[k] = r[k]; }
    });
    setErrors(live);
  }, [form, touched]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleBlur = (e: React.FocusEvent<HTMLInputElement|HTMLTextAreaElement>) =>
    setTouched(t => ({ ...t, [e.target.name]: true }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, email: true, subject: true, message: true });
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setStatus("loading");
    await new Promise(r => setTimeout(r, 1500));
    setStatus("success");
    setForm(EMPTY);
    setTouched({});
  };

  const info = [
    { icon: <Mail size={16} />,  label: "Email",    value: "fatimausman19481948@gmail.com", color: "#FF2D78" },
    { icon: <Phone size={16} />, label: "Phone",    value: "03203447878",                  color: "#FFE600" },
    { icon: <MapPin size={16} />,label: "Location", value: "Lahore, Pakistan",             color: "#00F5FF" },
  ];

  const ic = (k: keyof FormData) => `field ${errors[k] ? "field-error" : ""}`;

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div ref={ref} className="opacity-0">
          <p className="mono text-sm text-[#FF85B3] mb-3 tracking-widest">05 / contact</p>
          <h2 className="font-grotesk text-3xl md:text-4xl font-bold mb-4 text-[#FFF0F7]">Get in touch</h2>
          <p className="text-[#C9A0BC] mb-12 max-w-xl">
            Open to internships, research roles, and collaborations in ML, cloud, or full-stack engineering.
          </p>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <div className="space-y-5 mb-10">
                {info.map((item) => (
                  <div key={item.label} className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center border"
                      style={{ background: `${item.color}10`, borderColor: `${item.color}30`, color: item.color }}>
                      {item.icon}
                    </div>
                    <div>
                      <p className="mono text-xs text-[#C9A0BC]">{item.label}</p>
                      <p className="text-[#FFF0F7] text-sm font-medium">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-gradient rounded-2xl p-6 bg-[#150D1A]">
                <p className="font-grotesk font-semibold text-[#FFF0F7] mb-2">
                  Let&apos;s build something intelligent ✦
                </p>
                <p className="text-[#C9A0BC] text-sm leading-relaxed">
                  Whether you have a research problem, an engineering challenge, or an opportunity to collaborate —
                  I&apos;d love to hear about it.
                </p>
              </div>
            </div>

            <div>
              {status === "success" ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16 gap-4">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center mb-2"
                    style={{ background: "#FF2D7820", color: "#FF2D78" }}>
                    <CheckCircle size={32} />
                  </div>
                  <h3 className="font-grotesk font-semibold text-xl text-[#FFF0F7]">Message sent! ✦</h3>
                  <p className="text-[#C9A0BC] text-sm max-w-xs">Thanks for reaching out. I&apos;ll get back to you soon.</p>
                  <button onClick={() => setStatus("idle")} className="mt-4 mono text-sm text-[#FF85B3] hover:underline">
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="mono text-xs text-[#C9A0BC] block mb-1.5">Name <span className="text-[#FF2D78]">*</span></label>
                      <input name="name" value={form.name} onChange={handleChange} onBlur={handleBlur}
                        placeholder="Your name" className={ic("name")} aria-invalid={!!errors.name} />
                      {errors.name && <p className="mt-1 text-xs text-[#FF2D78] mono">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="mono text-xs text-[#C9A0BC] block mb-1.5">Email <span className="text-[#FF2D78]">*</span></label>
                      <input name="email" type="email" value={form.email} onChange={handleChange} onBlur={handleBlur}
                        placeholder="you@example.com" className={ic("email")} aria-invalid={!!errors.email} />
                      {errors.email && <p className="mt-1 text-xs text-[#FF2D78] mono">{errors.email}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="mono text-xs text-[#C9A0BC] block mb-1.5">Subject <span className="text-[#FF2D78]">*</span></label>
                    <input name="subject" value={form.subject} onChange={handleChange} onBlur={handleBlur}
                      placeholder="Internship opportunity / Research collaboration"
                      className={ic("subject")} aria-invalid={!!errors.subject} />
                    {errors.subject && <p className="mt-1 text-xs text-[#FF2D78] mono">{errors.subject}</p>}
                  </div>

                  <div>
                    <label className="mono text-xs text-[#C9A0BC] block mb-1.5">Message <span className="text-[#FF2D78]">*</span></label>
                    <textarea name="message" value={form.message} onChange={handleChange} onBlur={handleBlur}
                      rows={5} placeholder="Tell me about your project or opportunity..."
                      className={`${ic("message")} resize-none`} aria-invalid={!!errors.message} />
                    <div className="flex justify-between items-start mt-1">
                      {errors.message ? <p className="text-xs text-[#FF2D78] mono">{errors.message}</p> : <span />}
                      <span className={`mono text-xs ${form.message.length < 20 ? "text-[#C9A0BC]" : "text-[#FF85B3]"}`}>
                        {form.message.length} / 20 min
                      </span>
                    </div>
                  </div>

                  <button type="submit" disabled={status === "loading"}
                    className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-xl font-grotesk font-semibold text-sm text-white transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100 glow-pink"
                    style={{ background: "linear-gradient(135deg, #FF2D78, #FF85B3, #FF2D78)" }}>
                    {status === "loading" ? (
                      <><svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/>
                      </svg> Sending…</>
                    ) : <> Send message ✦ <Send size={15} /> </>}
                  </button>

                  <p className="mono text-xs text-[#C9A0BC] text-center">
                    No spam. I&apos;ll only use this to reply to your message.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
