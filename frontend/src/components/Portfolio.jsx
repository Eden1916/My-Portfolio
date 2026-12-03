
import { useState } from "react";
import { Projects } from "./Projects.js";

const skills = [
  { group: "Frontend", items: ["HTML5", "CSS3", "JavaScript", "React", "Tailwind CSS"] },
  { group: "Backend", items: ["Node.js", "Express.js", "REST APIs"] },
  { group: "Databases", items: ["PostgreSQL", "MongoDB"] },
  { group: "Tools", items: ["Git", "GitHub"] },
];

const experience = [
  {
    role: "Full Stack Web Development Intern",
    organization: "Future Interns",
    period: "November – December 2026",
    detail: "Completed a one-month internship program in Full Stack Web Development, working through structured, task-based assignments.",
    type: "Internship",
  },
  {
    role: "Software Development Intern",
    organization: "MESOB Center",
    period: "Project experience",
    detail: "Collaborated in a team of five to develop a Fleet Management System for the organization.",
    type: "Team project",
  },
  {
    role: "Frontend Developer — AgriGuard",
    organization: "Yenegew Ken Hackathon",
    period: "September 2025",
    detail: "Worked with a team to build a responsive interface under a tight deadline. The team secured third place.",
    type: "Achievement",
  },
];

const certificates = [
  {
    title: "Full Stack Web Development",
    issuer: "Future Interns",
    date: "November – December 2026",
    description: "One-month internship completion certificate and letter of recommendation.",
    file: "/Future_Intern_Certificate_and_Recommendation.pdf",
    label: "Certificate + recommendation",
  },
  {
    title: "Programming Fundamentals",
    issuer: "Udacity",
    date: "October 2025",
    description: "Verified certificate of Nanodegree Program Completion.",
    file: "/Other_Certificates.pdf#page=1",
    label: "Certificate",
  },
  {
    title: "48-Hour Hackathon — Finalist",
    issuer: "Ministry of Innovation and Technology / Ethio telecom",
    date: "September 2025",
    description: "Certificate of achievement for the hackathon challenge.",
    file: "/Other_Certificates.pdf#page=2",
    label: "Achievement",
  },
  {
    title: "AgriGuard — 3rd Place",
    issuer: "48-Hour Hackathon",
    date: "September 2025",
    description: "Team achievement recognizing AgriGuard's third-place result.",
    file: "/Other_Certificates.pdf#page=3",
    label: "Team award",
  },
  {
    title: "Bitcoin Lightning Developer Bootcamp",
    issuer: "Africa Free Routing",
    date: "July 27–31, 2026",
    description: "Completed a five-day intensive bootcamp in Addis Ababa, Ethiopia.",
    file: "/Bitcoin_Lightning_Developer_Bootcamp.pdf",
    label: "Certificate",
  },
];

const navItems = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Experience", "#experience"],
  ["Certificates", "#certificates"],
  ["Contact", "#contact"],
];

const panel =
  "rounded-2xl border border-white/10 bg-[#111829]/80 shadow-xl shadow-black/10";

const sectionHeading =
  "mb-10 font-['Space_Grotesk'] text-3xl font-semibold tracking-tight text-[#e8ecf7] sm:text-4xl";

const kicker =
  "font-mono text-[10px] font-medium uppercase tracking-[1.7px] text-[#8fa6ff]";

const buttonPrimary =
  "inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#5579f5] to-[#8669e8] px-5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition duration-200 hover:-translate-y-0.5 hover:shadow-blue-500/40 disabled:cursor-wait disabled:opacity-60";

const buttonSecondary =
  "inline-flex min-h-12 items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-5 text-sm font-semibold text-[#d9e1f2] transition duration-200 hover:-translate-y-0.5 hover:bg-white/[0.08]";

function ArrowUpRight() {
  return (
    <span
      aria-hidden="true"
      className="ml-1 inline-block transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
    >
      ↗
    </span>
  );
}

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  const handleChange = (event) => {
    setFormData((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";

      const response = await fetch(
        `${apiUrl.replace(/\/$/, "")}/api/contact`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          result.message || result.error || "Unable to send your message right now."
        );
      }

      setStatus({
        type: "success",
        message: "Your message has been sent successfully. Thank you for reaching out!",
      });

      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      setStatus({
        type: "error",
        message: `${error.message} You can also email me directly at edensahlie19@gmail.com.`,
      });
    } finally {
      setLoading(false);
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#080b14] font-['DM_Sans'] text-[#e8ecf7] selection:bg-indigo-500/40">
      {/* Ambient background effects */}
      <div className="pointer-events-none absolute -right-56 top-20 h-[460px] w-[460px] rounded-full bg-indigo-600/15 blur-[120px]" />
      <div className="pointer-events-none absolute -left-72 top-[900px] h-[460px] w-[460px] rounded-full bg-violet-600/15 blur-[120px]" />

      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#080b14]/85 backdrop-blur-xl">
        <nav
          className="mx-auto flex h-[72px] w-[min(1160px,calc(100%-36px))] items-center justify-between"
          aria-label="Main navigation"
        >
          <a
            className="flex items-center gap-2.5 font-['Space_Grotesk'] text-[22px] font-bold tracking-tight"
            href="#home"
            onClick={closeMenu}
          >
            <span className="grid h-[34px] w-[34px] place-items-center rounded-xl border border-indigo-400/60 bg-gradient-to-br from-indigo-400/20 to-violet-400/10 text-indigo-200">
              E
            </span>
            <span>
              eden<span className="text-[#6d8cff]">.</span>
            </span>
          </a>

          <button
            className="flex flex-col gap-[5px] rounded-lg border border-white/10 bg-white/[0.03] p-2.5 md:hidden"
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="h-px w-5 bg-white" />
            <span className="h-px w-5 bg-white" />
          </button>

          <div
            className={`${menuOpen ? "flex" : "hidden"} absolute left-0 right-0 top-[72px] flex-col gap-1 border-b border-white/10 bg-[#080b14] px-6 pb-5 pt-3 text-sm text-[#aab4c9] md:static md:flex md:flex-row md:items-center md:gap-6 md:border-0 md:bg-transparent md:p-0`}
          >
            {navItems.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={closeMenu}
                className="py-3 transition-colors hover:text-white md:py-2 md:text-xs"
              >
                {label}
              </a>
            ))}
            <a
              className="group mt-2 rounded-lg border border-indigo-400/40 bg-indigo-400/10 px-4 py-3 text-center text-[#eaf0ff] transition hover:bg-indigo-400/20 md:mt-0 md:py-2.5"
              href="#contact"
              onClick={closeMenu}
            >
              Let's talk <ArrowUpRight />
            </a>
          </div>
        </nav>
      </header>

      <main>
        {/* Hero */}
        <section
          id="home"
          className="relative mx-auto grid min-h-[680px] w-[min(1160px,calc(100%-36px))] items-center gap-12 pb-24 pt-20 md:grid-cols-[1.12fr_.88fr] md:gap-10"
        >
          <div className="relative z-10 text-center md:text-left">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-indigo-400/25 bg-indigo-400/[0.07] px-3 py-2 font-mono text-[10px] tracking-widest text-[#8fa6ff]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,.8)]" />
              OPEN TO OPPORTUNITIES
            </div>

            <p className="mt-9 text-xl text-[#b4bfd2]">Hello, I'm</p>

            <h1 className="mt-1 font-['Space_Grotesk'] text-6xl font-bold leading-none tracking-[-4px] sm:text-7xl lg:text-[92px]">
              Eden <span className="text-[#aabaff]">Sahlie</span>
              <i className="not-italic text-[#6d8cff]">.</i>
            </h1>

            <h2 className="mt-5 font-['Space_Grotesk'] text-lg font-medium text-[#c5cee0] sm:text-xl">
              Full Stack Developer{" "}
              <span className="px-1 text-[#586887]">/</span>
              Software Engineering Student
            </h2>

            <p className="mx-auto mt-5 max-w-[590px] text-sm leading-8 text-[#9aa6bd] md:mx-0 md:text-[15px]">
              I build thoughtful, responsive web experiences and practical software
              solutions. I enjoy turning ideas into useful products through clean
              interfaces and reliable application logic.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
              <a className={`group ${buttonPrimary}`} href="#projects">
                Explore my work <ArrowUpRight />
              </a>
              <a
                className={buttonSecondary}
                href="/Eden_Sahlie_Resume.pdf"
                target="_blank"
                rel="noreferrer"
              >
                View résumé <span>↓</span>
              </a>
            </div>

            <div className="mt-9 flex justify-center gap-6 font-mono text-[11px] text-[#7f8ba3] md:justify-start">
              <a className="transition hover:text-white" href="https://github.com/Eden1916" target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              <a className="transition hover:text-white" href="https://www.linkedin.com/in/eden-sahlie-729b45357/" target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
              <a className="transition hover:text-white" href="mailto:edensahlie19@gmail.com">
                Email ↗
              </a>
            </div>
          </div>

          {/* Portrait */}
          <div className="relative grid min-h-[440px] place-items-center">
            <div className="absolute h-[300px] w-[470px] max-w-full rotate-[-25deg] rounded-[50%] border border-white/[0.08]" />
            <div className="absolute h-[390px] w-[300px] rotate-[30deg] rounded-[50%] border border-white/[0.08]" />

            <div className="relative z-10 aspect-[.79] w-[min(285px,72%)] rotate-2 rounded-t-[190px] rounded-b-[32px] bg-gradient-to-br from-indigo-400/80 via-violet-400/20 to-cyan-300/50 p-[10px] shadow-2xl shadow-black/50 sm:w-[min(350px,78%)]">
              <div className="absolute -inset-9 -z-10 rounded-full bg-indigo-500/20 blur-3xl" />
              <img
                src="/eden-profile.jpg"
                alt="Portrait of Eden Sahlie"
                className="h-full w-full rounded-t-[180px] rounded-b-[25px] object-cover object-[center_36%]"
              />
              <div className="absolute inset-[19px_-17px_-16px_18px] -z-10 rounded-t-[190px] rounded-b-[32px] border border-indigo-300/50" />
            </div>

            <div className="absolute right-0 top-12 z-20 flex items-center gap-3 rounded-xl border border-white/15 bg-[#0f1626]/90 px-4 py-3 shadow-xl backdrop-blur-xl sm:right-0">
              <span className="text-2xl text-violet-300">✳</span>
              <span>
                <strong className="block text-xs">Curious mind</strong>
                <small className="mt-1 block text-[10px] text-[#8996ae]">Always learning</small>
              </span>
            </div>

            <div className="absolute bottom-12 left-0 z-20 flex items-center gap-3 rounded-xl border border-white/15 bg-[#0f1626]/90 px-4 py-3 shadow-xl backdrop-blur-xl sm:left-0">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,.8)]" />
              <span>
                <strong className="block text-xs">Building</strong>
                <small className="mt-1 block text-[10px] text-[#8996ae]">One project at a time</small>
              </span>
            </div>
          </div>

          <a
            className="absolute bottom-7 left-1/2 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap font-mono text-[9px] tracking-widest text-[#68758e]"
            href="#about"
          >
            <span className="h-px w-8 bg-[#667de7]" />
            SCROLL TO EXPLORE
          </a>
        </section>

        {/* About */}
        <section id="about" className="mx-auto w-[min(1160px,calc(100%-36px))] py-20 md:py-28">
          <div className="mb-10">
            <span className={kicker}>01 / A LITTLE ABOUT ME</span>
            <h2 className={`${sectionHeading} mt-3`}>
              Curiosity turns <span className="text-[#91a5ff]">ideas into impact.</span>
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-[1.5fr_1fr]">
            <div className={`${panel} p-6 text-sm leading-8 text-[#aeb9ce] md:p-9`}>
              <p className="mb-5 font-['Space_Grotesk'] text-lg font-medium leading-relaxed text-[#e2e8f6] md:text-xl">
                I'm a motivated developer pursuing a BSc in Software Engineering
                and Management at Haramaya University, with an expected graduation in 2027.
              </p>
              <p className="mb-5">
                I enjoy creating user-friendly, responsive applications and learning
                how the frontend, backend, and database work together. Through personal
                projects, hackathons, and internship experiences, I've been building
                practical skills in full-stack web development and collaborative
                problem-solving.
              </p>
              <p>
                My goal is to contribute to meaningful software products, keep improving
                my engineering skills, and grow alongside teams that value curiosity
                and thoughtful work.
              </p>
            </div>

            <div className="grid gap-3">
              {[
                ["01", "Web development", "Frontend to backend"],
                ["02", "Team collaboration", "Projects and hackathons"],
                ["03", "Continuous learning", "Always exploring new tools"],
              ].map(([number, title, description]) => (
                <div
                  key={number}
                  className="relative rounded-xl border border-white/10 bg-[#111829]/60 p-5 transition duration-300 hover:-translate-y-1 hover:border-indigo-400/30"
                >
                  <span className="absolute right-5 top-4 font-mono text-[10px] text-[#6c7a98]">
                    {number}
                  </span>
                  <strong className="font-['Space_Grotesk'] text-base font-medium">{title}</strong>
                  <small className="mt-2 block text-[11px] text-[#8491a9]">{description}</small>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="border-y border-white/[0.07] bg-gradient-to-b from-[#0e1422]/80 to-[#0b101c]/80 py-20 md:py-28">
          <div className="mx-auto w-[min(1160px,calc(100%-36px))]">
            <div className="mb-10">
              <span className={kicker}>02 / MY TOOLKIT</span>
              <h2 className={`${sectionHeading} mt-3`}>
                Technologies I <span className="text-[#91a5ff]">work with.</span>
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-7 text-[#9aa6bd]">
                The tools I use to design, build, and improve web applications.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {skills.map((category, index) => (
                <article
                  className={`${panel} min-h-[210px] p-6 transition duration-300 hover:-translate-y-1 hover:border-indigo-400/30`}
                  key={category.group}
                >
                  <div className="flex justify-between font-mono text-[10px] text-[#7888ad]">
                    <span>0{index + 1}</span>
                    <span className="text-xl text-violet-300">✳</span>
                  </div>
                  <h3 className="mb-4 mt-7 font-['Space_Grotesk'] text-lg font-semibold">
                    {category.group}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {category.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-indigo-300/15 bg-indigo-400/[0.06] px-2.5 py-1.5 text-[10px] text-[#aebbd5]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="mx-auto w-[min(1160px,calc(100%-36px))] py-20 md:py-28">
          <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <span className={kicker}>03 / SELECTED WORK</span>
              <h2 className={`${sectionHeading} mt-3 mb-0`}>
                Projects with <span className="text-[#91a5ff]">purpose.</span>
              </h2>
            </div>
            <a
              className="group text-xs text-[#a9baff] transition hover:text-white"
              href="https://github.com/Eden1916"
              target="_blank"
              rel="noreferrer"
            >
              More on GitHub <ArrowUpRight />
            </a>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {Projects.map((project, index) => (
              <article
                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#101727]/80 transition duration-300 hover:-translate-y-1.5 hover:border-indigo-400/40 hover:shadow-2xl hover:shadow-black/30"
                key={project.id}
              >
                <a
                  className="relative block h-[220px] overflow-hidden bg-[#111a2c] sm:h-[245px]"
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${project.name}`}
                >
                  <img
                    src={project.img}
                    alt={`${project.name} project preview`}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <span className="absolute left-4 top-4 rounded-md border border-white/20 bg-black/60 px-2 py-1.5 font-mono text-[10px] text-white">
                    0{index + 1}
                  </span>
                  <span className="absolute bottom-4 right-4 grid h-9 w-9 place-items-center rounded-full bg-[#607df1] text-white">
                    ↗
                  </span>
                </a>

                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="font-['Space_Grotesk'] text-xl font-semibold">
                      {project.name}
                    </h3>
                    <a
                      className="text-xl text-[#9eb0ff] transition hover:-translate-y-1 hover:translate-x-1"
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Visit ${project.name}`}
                    >
                      ↗
                    </a>
                  </div>
                  <p className="my-4 min-h-[54px] text-xs leading-7 text-[#98a5bc]">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {(project.technologies || []).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-indigo-300/15 bg-indigo-400/[0.06] px-2 py-1.5 text-[10px] text-[#aebbd5]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="border-y border-white/[0.07] bg-gradient-to-b from-[#0e1422]/80 to-[#0b101c]/80 py-20 md:py-28">
          <div className="mx-auto w-[min(1160px,calc(100%-36px))]">
            <div className="mb-10">
              <span className={kicker}>04 / THE JOURNEY</span>
              <h2 className={`${sectionHeading} mt-3`}>
                Experience & <span className="text-[#91a5ff]">milestones.</span>
              </h2>
            </div>

            <div className="relative grid max-w-[880px] gap-5 before:absolute before:bottom-5 before:left-[19px] before:top-5 before:w-px before:bg-gradient-to-b before:from-indigo-400 before:to-transparent">
              {experience.map((item, index) => (
                <article
                  className="relative grid grid-cols-[40px_1fr] gap-4"
                  key={item.organization}
                >
                  <div className="relative z-10 grid h-[39px] w-[39px] place-items-center rounded-full border border-indigo-400/40 bg-[#11182a] font-mono text-[10px] text-[#b4c1ff]">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <div className={`${panel} p-5 md:p-6`}>
                    <div className="flex flex-wrap justify-between gap-3 font-mono text-[10px] text-[#8997b2]">
                      <span className="text-[#9aabff]">{item.type}</span>
                      <time>{item.period}</time>
                    </div>
                    <h3 className="mt-3 font-['Space_Grotesk'] text-lg font-semibold">
                      {item.role}
                    </h3>
                    <h4 className="mt-1 text-xs font-medium text-[#b6c2d8]">
                      {item.organization}
                    </h4>
                    <p className="mt-3 text-xs leading-7 text-[#929fb6]">
                      {item.detail}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <div className={`${panel} mt-6 flex max-w-[880px] flex-col gap-5 p-6 sm:ml-14 sm:flex-row sm:items-end sm:justify-between`}>
              <div>
                <span className={kicker}>EDUCATION</span>
                <h3 className="mt-3 font-['Space_Grotesk'] text-xl font-semibold">
                  Haramaya University
                </h3>
                <p className="mt-1 text-xs text-[#9ba8bf]">
                  BSc in Software Engineering and Management
                </p>
              </div>
              <span className="font-mono text-[10px] text-[#9caeea]">
                Expected graduation · 2027
              </span>
            </div>
          </div>
        </section>

        {/* Certificates */}
        <section id="certificates" className="mx-auto w-[min(1160px,calc(100%-36px))] py-20 md:py-28">
          <div className="mb-10">
            <span className={kicker}>05 / LEARNING & RECOGNITION</span>
            <h2 className={`${sectionHeading} mt-3`}>
              Certificates & <span className="text-[#91a5ff]">achievements.</span>
            </h2>
            <p className="max-w-xl text-sm leading-7 text-[#9aa6bd]">
              A selection of learning milestones, program completions, and team achievements.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((certificate, index) => (
              <article
                className={`${panel} relative flex min-h-[280px] flex-col overflow-hidden p-6 transition duration-300 hover:-translate-y-1 hover:border-indigo-400/30`}
                key={certificate.title}
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-[34px] w-[34px] place-items-center rounded-xl bg-indigo-400/15 text-lg text-[#b5bfff]">
                    ✳
                  </span>
                  <span className="text-right font-mono text-[9px] text-[#91a5ff]">
                    {certificate.label}
                  </span>
                </div>

                <span className="mt-6 font-mono text-[10px] text-[#687997]">
                  0{index + 1}
                </span>
                <h3 className="mt-2 font-['Space_Grotesk'] text-[17px] font-semibold">
                  {certificate.title}
                </h3>
                <p className="mt-1 text-[11px] text-[#aebbd4]">
                  {certificate.issuer}
                </p>
                <p className="mb-5 mt-3 text-[11px] leading-6 text-[#8795ad]">
                  {certificate.description}
                </p>

                <div className="mt-auto flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <time className="font-mono text-[9px] text-[#74829b]">
                    {certificate.date}
                  </time>
                  <a
                    className="group whitespace-nowrap text-[10px] text-[#aebaff] hover:text-white"
                    href={certificate.file}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View document <ArrowUpRight />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="border-t border-white/[0.08] bg-[radial-gradient(ellipse_at_12%_45%,rgba(85,105,230,.12),transparent_43%),#0b101d] py-20 md:py-28"
        >
          <div className="mx-auto grid w-[min(1160px,calc(100%-36px))] items-center gap-12 md:grid-cols-2 md:gap-16">
            <div>
              <span className={kicker}>06 / GET IN TOUCH</span>
              <h2 className="mt-5 font-['Space_Grotesk'] text-5xl font-semibold leading-tight tracking-tight sm:text-6xl">
                Have an idea?
                <br />
                <span className="text-[#91a5ff]">Let's build it.</span>
              </h2>
              <p className="mb-6 mt-5 max-w-[440px] text-sm leading-8 text-[#9aa7be]">
                I'm open to opportunities, collaborations, and conversations about
                software development. Send me a message and let's connect.
              </p>
              <a
                className="font-['Space_Grotesk'] text-base font-medium text-[#c2ccff] hover:text-white transition-colors"
                href="https://mail.google.com/mail/?view=cm&fs=1&to=edensahlie19@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
              >
               edensahlie19@gmail.com ↗
              </a>

              <div className="mt-9 flex flex-wrap gap-5 text-[11px] text-[#8592aa]">
                <a className="transition hover:text-white" href="https://github.com/Eden1916" target="_blank" rel="noreferrer">GitHub ↗</a>
                <a className="transition hover:text-white" href="https://www.linkedin.com/in/eden-sahlie-729b45357/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
                <a className="transition hover:text-white" href="https://t.me/ed_en_123" target="_blank" rel="noreferrer">Telegram ↗</a>
              </div>
            </div>

            <form
              className={`${panel} flex flex-col p-6 sm:p-8`}
              onSubmit={handleSubmit}
            >
              <label htmlFor="contact-name" className="mb-2 text-[11px] font-semibold text-[#c5cee0]">
                Your name
              </label>
              <input
                id="contact-name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="How should I address you?"
                required
                maxLength={100}
                className="mb-5 w-full rounded-lg border border-white/10 bg-[#050912]/60 px-4 py-3 text-xs text-[#edf1fb] outline-none transition placeholder:text-[#68758e] focus:border-indigo-400/70 focus:ring-4 focus:ring-indigo-400/10"
              />

              <label htmlFor="contact-email" className="mb-2 text-[11px] font-semibold text-[#c5cee0]">
                Email address
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
                maxLength={254}
                className="mb-5 w-full rounded-lg border border-white/10 bg-[#050912]/60 px-4 py-3 text-xs text-[#edf1fb] outline-none transition placeholder:text-[#68758e] focus:border-indigo-400/70 focus:ring-4 focus:ring-indigo-400/10"
              />

              <label htmlFor="contact-message" className="mb-2 text-[11px] font-semibold text-[#c5cee0]">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me a little about what you have in mind..."
                rows={5}
                required
                maxLength={5000}
                className="mb-5 w-full resize-y rounded-lg border border-white/10 bg-[#050912]/60 px-4 py-3 text-xs leading-6 text-[#edf1fb] outline-none transition placeholder:text-[#68758e] focus:border-indigo-400/70 focus:ring-4 focus:ring-indigo-400/10"
              />

              {status.message && (
                <p
                  className={`mb-4 rounded-lg border p-3 text-[11px] leading-6 ${
                    status.type === "success"
                      ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-300"
                      : "border-red-400/20 bg-red-400/10 text-red-300"
                  }`}
                  role="status"
                >
                  {status.message}
                </p>
              )}

              <button
                className={`${buttonPrimary} group w-full border-0`}
                type="submit"
                disabled={loading}
              >
                {loading ? "Sending..." : "Send message"}
                <ArrowUpRight />
              </button>

              <p className="mt-4 text-[10px] leading-6 text-[#75829a]">
                Your message is submitted through the portfolio contact service.
                You can also reach me directly by email.
              </p>
            </form>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#070a12]">
        <div className="mx-auto flex min-h-[85px] w-[min(1160px,calc(100%-36px))] flex-wrap items-center justify-center gap-4 py-5 text-center sm:justify-between sm:text-left">
          <a
            className="flex w-full items-center justify-center gap-2.5 font-['Space_Grotesk'] text-[22px] font-bold sm:w-auto"
            href="#home"
          >
            <span className="grid h-[34px] w-[34px] place-items-center rounded-xl border border-indigo-400/60 bg-indigo-400/10 text-indigo-200">
              E
            </span>
            <span>
              eden<span className="text-[#6d8cff]">.</span>
            </span>
          </a>
          <p className="text-[10px] text-[#6e7b92]">
            Designed & built with care by Eden Sahlie.
          </p>
          <span className="text-[10px] text-[#6e7b92]">
            © {new Date().getFullYear()} · All rights reserved
          </span>
        </div>
      </footer>
    </div>
  );
}
