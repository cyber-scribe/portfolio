import "./App.css";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, ExternalLink, ArrowUp, Mail } from "lucide-react";
import {
  personal,
  socials,
  skills,
  experience,
  education,
  certifications,
  achievements,
  projects,
} from "./data/profile";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(true);
  const [showMore, setShowMore] = useState(false);
  const [showGoToTop, setShowGoToTop] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("https://formspree.io/f/xnpvzbjr", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  useEffect(() => {
    const updateGoToTopVisibility = () => {
      setShowGoToTop(window.scrollY > 300);
    };

    updateGoToTopVisibility();

    window.addEventListener("scroll", updateGoToTopVisibility, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", updateGoToTopVisibility);
    };
  }, []);

  const theme = {
    bg: dark ? "bg-zinc-900" : "bg-white",
    text: dark ? "text-amber-500" : "text-amber-700",
    textAlt: dark ? "text-amber-200" : "text-amber-600",
    border: dark ? "border-amber-400/30" : "border-amber-600/30",
    hover: dark ? "hover:bg-amber-500/20" : "hover:bg-amber-200/70",
    cardBg: dark ? "bg-zinc-800/60" : "bg-amber-50",
    glow: dark ? "shadow-amber-400/40" : "shadow-amber-600/40",
    input: dark
      ? "bg-zinc-900/70 text-amber-100 border-amber-400/30 placeholder:text-amber-200/40"
      : "bg-white text-amber-900 border-amber-600/30 placeholder:text-amber-700/50",
  };

  return (
    <div
      className={`min-h-screen ${theme.bg} ${
        dark ? "text-gray-100" : "text-gray-900"
      } font-mono overflow-x-hidden`}
    >
      {/* SKIP LINK */}
      <a
        href="#about"
        className="absolute left-2 top-2 z-[60] -translate-y-20 rounded-lg bg-amber-500 px-4 py-2 font-semibold text-zinc-950 transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>

      {/* NAVBAR */}
      <header
        className={`sticky top-0 z-50 ${theme.bg}/90 backdrop-blur-md border-b ${theme.border}`}
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <a
            href="#hero"
            className={`${theme.text} font-bold text-base sm:text-lg tracking-widest whitespace-nowrap`}
          >
            &lt;VaidehiDubey/&gt;
          </a>

          <nav className="hidden md:flex gap-8 text-sm items-center">
            {[
              "About",
              "Skills",
              "Experience",
              "Projects",
              "Education",
              // "Achievements",
              "Contact",
            ].map((label) => (
                <a
                  key={label}
                  href={`#${label.toLowerCase()}`}
                  className="relative after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-amber-400 hover:after:w-full after:transition-all"
                >
                  {label}
                </a>
              ),
            )}

            <button
              onClick={() => setDark(!dark)}
              className={`px-3 py-2 rounded-full border ${theme.border} ${theme.textAlt} ${theme.hover}`}
              aria-label="Toggle theme"
            >
              {dark ? "☀" : "☾"}
            </button>
          </nav>

          {/* MOBILE MENU BUTTON */}
          <div className="md:hidden">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex flex-col gap-1.5 z-50 relative"
              aria-label="Toggle menu"
            >
              <motion.span
                animate={menuOpen ? { rotate: 45, y: 9 } : { rotate: 0, y: 0 }}
                className={`block h-0.5 w-6 rounded bg-current ${theme.text}`}
              />

              <motion.span
                animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
                className={`block h-0.5 w-6 rounded bg-current ${theme.text}`}
              />

              <motion.span
                animate={
                  menuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }
                }
                className={`block h-0.5 w-6 rounded bg-current ${theme.text}`}
              />
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: menuOpen ? 0 : "100%" }}
          transition={{ duration: 0.3 }}
          className={`fixed top-14 h-fit w-full md:hidden overflow-hidden backdrop-blur-sm opacity-85 ${theme.bg} shadow-lg`}
        >
          <div className="flex flex-col items-center py-4 gap-4">
            {[
              "About",
              "Skills",
              "Experience",
              "Projects",
              "Education",
              "Achievements",
              "Contact",
            ].map((label) => (
                <a
                  key={label}
                  href={`#${label.toLowerCase()}`}
                  onClick={() => setMenuOpen(false)}
                  className={`${theme.text} hover:text-amber-400 transition`}
                >
                  {label}
                </a>
              ),
            )}

            <button
              onClick={() => setDark(!dark)}
              className={`px-2 py-1 rounded-full border ${theme.border} ${theme.textAlt} ${theme.hover}`}
              aria-label="Toggle theme"
            >
              {dark ? "☀" : "☾"}
            </button>
          </div>
        </motion.div>
      </header>

      <main id="about" tabIndex={-1} className="max-w-6xl mx-auto px-6 pb-16 focus:outline-none">
        {/* ABOUT / HERO */}
        <section
          id="hero"
          className="mt-8 sm:mt-10 md:mt-12 grid md:grid-cols-2 gap-12 items-center scroll-mt-24"
        >
          <div>
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className={`text-4xl font-extrabold whitespace-nowrap ${theme.text}`}
            >
              &gt; {personal.name}
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 1 }}
              className={`mt-4 text-lg ${theme.textAlt}`}
            >
              <h2 className="font-bold text-xl mb-2">{personal.role}</h2>

              <p>{personal.tagline}</p>
            </motion.div>

            <a
              href={personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-6 inline-block px-6 py-2 rounded-lg border ${theme.border} ${theme.textAlt} ${theme.hover} transition`}
            >
              Download Resume
            </a>
          </div>

          <div className="flex justify-center">
            <div className="w-64 h-64 flex items-center justify-center text-gray-400">
              <img
                src="pfp.webp"
                width={256}
                height={256}
                className="rounded-full"
                alt="Vaidehi Dubey"
              />
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="mt-24 scroll-mt-24">
          <h2 className={`text-3xl font-bold ${theme.text} text-center`}>
            Skills
          </h2>

          <div className="mt-12 max-w-3xl mx-auto space-y-6">
            {Object.entries(skills).map(([category, list]) => (
              <div
                key={category}
                className={`flex flex-col sm:flex-row sm:items-center gap-4 p-5 rounded-2xl ${theme.cardBg} border ${theme.border} shadow-sm`}
              >
                <h3
                  className={`text-sm font-semibold uppercase tracking-wider sm:w-32 shrink-0 ${theme.text}`}
                >
                  {category}
                </h3>

                <div className="flex flex-1 min-w-0 flex-wrap gap-2">
                  {list.map((skill) => (
                    <span
                      key={skill}
                      className={`px-3 py-1.5 text-sm rounded-full border ${theme.border} ${theme.bg} ${theme.textAlt}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="mt-24 scroll-mt-24">
          <h2 className={`text-2xl font-bold ${theme.text} text-center mb-10`}>
            Experience
          </h2>

          <div className="space-y-8">
            {experience.map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{
                  scale: 1.02,
                  boxShadow: `5px 5px 10px ${dark ? "#f59e0b" : "#b45309"}`,
                }}
                className={`p-6 rounded-xl ${theme.cardBg} border ${theme.border} shadow`}
              >
                <h3 className={`text-xl font-semibold ${theme.text}`}>
                  {exp.company}
                </h3>

                <h3
                  className={`text-md font-bold whitespace-nowrap ${theme.text}`}
                >
                  {exp.role}
                </h3>

                <p className={`text-sm mb-4 ${theme.textAlt}`}>
                  {exp.duration}
                </p>

                <ul className="list-disc list-inside space-y-2">
                  {exp.details.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>

        {/* EDUCATION & CERTIFICATIONS */}
        <section id="education" className="mt-24 scroll-mt-24">
          <h2 className={`text-3xl font-bold ${theme.text} text-center`}>
            Education
          </h2>

          <div className="mt-10 max-w-2xl mx-auto">
            {education.map((edu, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{
                  scale: 1.02,
                  boxShadow: `5px 5px 10px ${dark ? "#f59e0b" : "#b45309"}`,
                }}
                className={`p-6 rounded-xl ${theme.cardBg} border ${theme.border} shadow`}
              >
                <h3 className={`text-lg font-semibold ${theme.text}`}>
                  {edu.degree}
                </h3>
                <p className={`text-sm ${theme.textAlt}`}>{edu.institution}</p>
                <p className={`text-sm mt-2 ${theme.textAlt}`}>
                  {edu.duration} · {edu.score}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ACHIEVEMENTS */}
        {achievements.length > 0 && (
          <section id="achievements" className="mt-24 scroll-mt-24">
            <h2 className={`text-3xl font-bold ${theme.text} text-center`}>
              Achievements & Certifications
            </h2>

            <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {achievements.map((ach, idx) => (
                <motion.a
                  key={idx}
                  href={ach.link || undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className={`p-6 rounded-xl ${theme.cardBg} border ${theme.border} shadow ${theme.hover} transition`}
                >
                  <p className={`text-xs ${theme.textAlt}`}>{ach.year}</p>
                  <h3 className={`text-lg font-semibold ${theme.text} mt-1`}>
                    {ach.title}
                  </h3>
                  <p className={`text-sm mt-2 ${theme.textAlt}`}>
                    {ach.description}
                  </p>
                </motion.a>
              ))}
            </div>
            {certifications.length > 0 && (
            <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {certifications.map((cert, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-lg ${theme.cardBg} border ${theme.border}`}
                >
                  <h4 className={`font-semibold ${theme.text}`}>{cert.title}</h4>
                  <p className={`text-sm ${theme.textAlt}`}>
                    {cert.issuer} · {cert.year}
                  </p>
                </div>
              ))}
            </div>
          )}
          </section>
        )}

        {/* PROJECTS */}

        <section id="projects" className="mt-24 scroll-mt-24">
          <h2 className={`text-3xl font-bold ${theme.text} text-center`}>
            Projects
          </h2>

          <p
            className={`mt-3 text-center text-sm ${
              dark ? "text-zinc-400" : "text-zinc-600"
            }`}
          >
            A selection of projects I've built and deployed.
          </p>

          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.slice(0, showMore ? projects.length : 3).map((p, idx) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (idx % 3) * 0.1 }}
                whileHover={{
                  y: -5,
                  boxShadow: `0 8px 24px ${
                    dark ? "rgba(245, 158, 11, 0.15)" : "rgba(180, 83, 9, 0.15)"
                  }`,
                }}
                className={`group overflow-hidden rounded-xl border ${theme.border} ${theme.cardBg} transition-colors`}
              >
                {/* Project image */}
                <div className="overflow-hidden">
                  <img
                    src={p.img}
                    alt={`${p.title} project preview`}
                    width={400}
                    height={192}
                    loading="lazy"
                    className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Project details */}
                <div className="flex flex-col p-5">
                  <h3 className={`text-lg font-bold ${theme.text}`}>
                    {p.title}
                  </h3>

                  {/* Technology stack */}
                  {p.technologies?.length > 0 && (
                    <div className="mt-4">
                      <p
                        className={`mb-2 text-xs font-semibold uppercase tracking-wider ${
                          dark ? "text-zinc-400" : "text-zinc-600"
                        }`}
                      >
                        Tech Stack
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {p.technologies.map((tech) => (
                          <span
                            key={tech}
                            className={`rounded-md border ${theme.border} px-2.5 py-1 text-xs ${theme.textAlt} ${
                              dark ? "bg-zinc-900/70" : "bg-white"
                            }`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Project links */}
                  <div className="mt-6 flex items-center gap-3">
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 rounded-lg border ${theme.border} px-3 py-2 text-sm ${theme.textAlt} ${theme.hover} transition`}
                      aria-label={`${p.title} GitHub repository`}
                    >
                      <Github className="h-4 w-4" />
                    </a>

                    <a
                      href={p.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-3 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-amber-400"
                      aria-label={`${p.title} live demo`}
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {projects.length > 3 && (
            <div className="mt-10 text-center">
              <button
                onClick={() => setShowMore(!showMore)}
                className={`rounded-lg border ${theme.border} px-6 py-2.5 font-medium ${theme.textAlt} ${theme.hover} transition`}
              >
                {showMore ? "Show Less ↑" : "View All Projects →"}
              </button>
            </div>
          )}
        </section>

        {/* CONTACT */}
        <section id="contact" className="mt-24 scroll-mt-24">
          <h2 className={`text-3xl font-bold ${theme.text} text-center`}>
            Contact
          </h2>

          <p className={`mt-3 text-center mb-10 ${theme.textAlt}`}>
            Let's connect and collaborate!
          </p>

          <div className="grid md:grid-cols-2 gap-10 items-center max-w-3xl mx-auto">
            <div className="flex flex-col items-center gap-4 text-center">
              <div className="flex gap-7">
                <a
                  href={socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-3 rounded-full ${theme.cardBg} ${theme.hover}`}
                  aria-label="GitHub"
                >
                  <Github className={`w-6 h-6 ${theme.text}`} />
                </a>

                <a
                  href={socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-3 rounded-full ${theme.cardBg} ${theme.hover}`}
                  aria-label="LinkedIn"
                >
                  <Linkedin className={`w-6 h-6 ${theme.text}`} />
                </a>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <input
                type="text"
                required
                placeholder="Your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className={`p-3 rounded-lg border ${theme.input} outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400/50 transition`}
              />
              <input
                type="email"
                required
                placeholder="Your email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className={`p-3 rounded-lg border ${theme.input} outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400/50 transition`}
              />
              <textarea
                required
                rows="4"
                placeholder="Your message"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className={`p-3 rounded-lg border ${theme.input} outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400/50 transition resize-none`}
              />
              <button
                type="submit"
                disabled={status === "sending"}
                className="rounded-lg bg-amber-500 px-6 py-3 font-semibold text-zinc-950 transition hover:bg-amber-400 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === "sending" ? "Sending..." : "Send Message"}
              </button>

              {status === "success" && (
                <p className="text-sm text-emerald-400">
                  Thanks! Your message was sent.
                </p>
              )}
              {status === "error" && (
                <p className="text-sm text-red-400">
                  Something went wrong. Please try again.
                </p>
              )}
            </form>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer
        className={`py-6 text-center text-xs ${theme.text} border-t ${theme.border}`}
      >
        &copy; {new Date().getFullYear()} {personal.name}. All rights reserved.
      </footer>

      {/* GO TO TOP BUTTON */}
      {showGoToTop && (
        <motion.button
          type="button"
          aria-label="Go to top"
          title="Go to Top"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            })
          }
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 300 }}
          className={`fixed bottom-5 right-5 z-50 flex h-11 w-11 items-center justify-center rounded-full border bg-gray-950 ${theme.border} ${theme.text} hover:border-amber-400/70 transition-colors`}
        >
          <ArrowUp className="h-5 w-5" aria-hidden="true" />
        </motion.button>
      )}
    </div>
  );
}
