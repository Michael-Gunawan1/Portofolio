import { useState } from "react";
import { motion } from "framer-motion";

// ---------- CONFIG ----------
const PROFILE = {
  name: "Michael Immanuel Gunawan",
  role: "Computer Science Student · Aspiring UI/UX Engineer",
  tagline:
    "Hi! I’m Michael Immanuel Gunawan — a 5th semester Computer Science student who’s eager to learn, grow, and connect through design. It’s a pleasure to meet you!",
  location: "Semarang, Indonesia",
  email: "michaelgunawan964@gmail.com",
  resumeUrl: "",
  avatarUrl:
    "https://i.ibb.co.com/zWsTWfcS/Michael-Immanuel-Gunawan-Pas-Foto.jpg",
};

// ---------- CASE STUDIES ----------
const CASE_STUDIES = [
  {
    slug: "mobile-topup-ui",
    title: "Mobile Top-Up Game Online App",
    category: "work",
    role: "UI/UX Designer (Team Project)",
    problem:
      "Dalam proyek tim ini, kami menemukan bahwa banyak pengguna kesulitan melakukan top-up game karena alur yang panjang dan tampilan yang kurang responsif di perangkat mobile.",
    outcome:
      "Bersama tim, saya berkontribusi dalam merancang alur top-up yang lebih efisien dan antarmuka yang intuitif, fokus pada kemudahan navigasi dan pengalaman pengguna yang menyenangkan.",
    metrics: ["Fast Checkout Flow", "Clean Mobile UI", "Collaborative Design Process"],
    tools: ["Figma", "FigJam", "Prototyping"],
    cover: "https://i.ibb.co.com/b5r9F3H4/Screenshot-2025-10-29-184023.png",
    link: "https://www.figma.com/design/N94Ivfsmy8MhblzsgsYgT2/mobile-top-up-game-online?node-id=0-1",
    process: [
      {
        step: "01",
        title: "Research",
        description:
          "Conducted user research and analyzed other top-up apps to identify pain points such as complex flows and unclear navigation.",
      },
      {
        step: "02",
        title: "Design",
        description:
          "Created user flows, wireframes, and high-fidelity mobile designs in Figma, focusing on clean visuals and intuitive interactions.",
      },
      {
        step: "03",
        title: "Prototype & Test",
        description:
          "Developed an interactive prototype and conducted usability tests with peers to refine button placement and flow clarity.",
      },
    ],
  },

  {
    slug: "unity-role-story-maker",
    title: "Riveria – Story-Based 2D Game",
    category: "work",
    role: "Game UI Designer · Unity Developer",
    problem:
      "Players needed an engaging and intuitive 2D experience with simple controls and clear objectives.",
    outcome:
      "Designed and built a story-based pixel game interface with responsive menus and seamless level transitions.",
    metrics: ["Improved UI flow", "Pixel Art UI", "Smooth Navigation"],
    tools: ["Unity", "C#"],
    cover: "https://i.ibb.co.com/wfWM9x6/Screenshot-2025-10-29-165355.png",
    link: "https://drive.google.com/file/d/10c1nYz4YOc8DV9pFIhzGACWYXxli2v91/view?usp=sharing",
    process: [
      {
        step: "01",
        title: "Concept & Story",
        description:
          "Developed a short narrative-driven gameplay concept and defined UI layout for dialogues, inventory, and transitions.",
      },
      {
        step: "02",
        title: "Design & Build",
        description:
          "Designed 2D pixel art assets and implemented responsive UI menus in Unity using C# scripts.",
      },
      {
        step: "03",
        title: "Testing & Polish",
        description:
          "Tested control flow and menu navigation for clarity, ensuring smooth performance and bug-free transitions between levels.",
      },
    ],
  },

  {
    slug: "padka-fire-detection",
    title: "PADKA – Fire Detection & Risk Prediction Dashboard",
    category: "code",
    role: "UI/UX Engineer · Machine Learning Developer",
    problem:
      "Existing fire detection systems lack clarity and real-time interpretability for users monitoring multiple factors.",
    outcome:
      "Built an interactive Streamlit dashboard combining Fuzzy Logic and RNN to predict and visualize fire risks with clear feedback indicators.",
    metrics: ["Real-time prediction", "Interactive UI", "AI Explainability"],
    tools: ["Python", "Streamlit", "scikit-fuzzy", "TensorFlow", "Matplotlib"],
    cover: "https://i.ibb.co.com/ZpzR258C/Screenshot-224.png",
    link: "https://github.com/Michael-Gunawan1/Padka",
    process: [
      {
        step: "01",
        title: "Concept & Data Preparation",
        description:
          "Defined project goals and collected fire-related datasets, preparing them for ML model training and fuzzy logic input.",
      },
      {
        step: "02",
        title: "Development",
        description:
          "Implemented prediction models using Fuzzy Logic and RNN, then visualized real-time results using Streamlit components.",
      },
      {
        step: "03",
        title: "Evaluation & Optimization",
        description:
          "Compared both models using performance metrics like MAE and accuracy, refining visualization and responsiveness for clarity.",
      },
    ],
  },
];

const SKILLS = {
  ux: ["User Research", "Journey Mapping", "IA & Wireframing", "Prototyping", "Usability Testing"],
  ui: ["Design Tokens", "Responsive UI", "Accessibility (WCAG)", "Micro-interactions"],
  tools: ["Figma", "FigJam", "Notion", "Jira"],
  code: ["HTML", "CSS", "Tailwind", "React", "TypeScript"],
};

const EXPERIENCES = [
  {
    company: "Product Co.",
    role: "UI/UX Engineer",
    period: "2023 — Present",
    bullets: [
      "Led design for booking domain; shipped React UI with accessibility best practices.",
      "Partnered with PM/Eng to define KPIs; improved conversion by 18%.",
    ],
  },
  {
    company: "Startup XYZ",
    role: "Product Designer",
    period: "2021 — 2023",
    bullets: [
      "Built component library; reduced time-to-ship by 35% across 5 squads.",
      "Ran 12+ moderated tests to validate onboarding redesign.",
    ],
  },
];

export default function App() {
  const [active, setActive] = useState("work");
  const [hoveredSlug, setHoveredSlug] = useState("mobile-topup-ui");

  const activeProcess = CASE_STUDIES.find((cs) => cs.slug === hoveredSlug)?.process || [];

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      {/* Navbar */}
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-neutral-950/60 border-b border-white/5">
        <nav className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <a href="#home" className="font-semibold tracking-tight">
            {PROFILE.name}
          </a>
          <div className="hidden sm:flex gap-6 text-sm">
  <a href="#work" className="hover:opacity-80">Work</a>
  <a href="#process" className="hover:opacity-80">Process</a>
  <a href="#skills" className="hover:opacity-80">Skills</a>
  <a href="#about" className="hover:opacity-80">About</a>
  <a
  href="https://wa.me/6281373418978?text=Hi%20Michael%2C%20I%20saw%20your%20portfolio!"
  target="_blank"
  rel="noopener noreferrer"
  className="hover:opacity-80 hover:text-green-400 transition"
>
  Contact
</a>

</div>

          <a
            href={PROFILE.resumeUrl}
            className="rounded-xl border border-white/10 px-3 py-1.5 text-sm hover:bg-white/5"
          >
            Download Resume
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section id="home" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/10 via-transparent to-transparent" />
        <div className="max-w-6xl mx-auto px-4 py-20 sm:py-24 grid md:grid-cols-5 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="md:col-span-3"
          >
            <h1 className="text-3xl sm:text-5xl font-semibold leading-tight tracking-tight">
              {PROFILE.role}
            </h1>
            <p className="mt-4 text-neutral-300 max-w-2xl">{PROFILE.tagline}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#work"
                className="rounded-2xl bg-white text-neutral-900 px-4 py-2 text-sm font-medium"
              >
                View Case Studies
              </a>
              <a
              
  href="https://wa.me/6281373418978?text=Hi%20Michael%2C%20I%20saw%20your%20portfolio!"
  target="_blank"
  rel="noopener noreferrer"
  className="relative z-10 cursor-pointer rounded-2xl border border-white/10 px-4 py-2 text-sm hover:bg-white/5 hover:text-green-400 transition"
>
  Get in Touch
</a>


            </div>
            <div className="mt-6 text-sm text-neutral-400">
              {PROFILE.location} ·{" "}
              <a
  onClick={() => {
    window.open("https://mail.google.com/mail/?view=cm&fs=1&to=michaelgunawan964@gmail.com", "_blank");
    setTimeout(() => {
      window.location.href = "mailto:michaelgunawan964@gmail.com";
    }, 1000);
  }}
  className="relative z-10 cursor-pointer underline decoration-dotted hover:text-rose-400 transition"
>
  michaelgunawan964@gmail.com
</a>


            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-2"
          >
            <div className="relative aspect-square overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
              <img src={PROFILE.avatarUrl} alt="Avatar" className="h-full w-full object-cover" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Work */}
      <section id="work" className="max-w-6xl mx-auto px-4 py-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Selected Work</h2>
            <p className="text-neutral-400 mt-1 text-sm">
              Hover a card to preview its process below.
            </p>
          </div>
          <div className="flex rounded-xl border border-white/10 p-1 text-xs">
            {[
              { key: "work", label: "Case Studies" },
              { key: "code", label: "UI Code" },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActive(tab.key)}
                className={`px-3 py-1 rounded-lg transition ${
                  active === tab.key ? "bg-white text-neutral-900" : "hover:bg-white/5"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CASE_STUDIES.filter((cs) => cs.category === active).map((cs, i) => (
            <CaseStudyCard
              key={cs.slug}
              cs={cs}
              index={i}
              onHover={() => setHoveredSlug(cs.slug)}
            />
          ))}
        </div>
      </section>

      {/* Process (dynamic hover) */}
      <section id="process" className="max-w-6xl mx-auto px-4 py-16 transition-all duration-500">
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Process</h2>
        <p className="text-neutral-400 mt-1 text-sm">
          Hover a project card to see its process.
        </p>

        <ol className="mt-6 grid md:grid-cols-3 gap-6 list-none">
          {activeProcess.map((step, i) => (
            <motion.li
              key={step.title}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl border border-white/10 p-6 hover:bg-white/5 transition"
            >
              <div className="text-sm text-neutral-400">{step.step}</div>
              <div className="mt-2 text-lg font-medium">{step.title}</div>
              <p className="mt-2 text-sm text-neutral-300">{step.description}</p>
            </motion.li>
          ))}
        </ol>
      </section>

      {/* Skills */}
      <section id="skills" className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Skills</h2>
        <div className="mt-6 grid md:grid-cols-4 gap-6">
          {Object.entries(SKILLS).map(([title, items]) => (
            <SkillCard key={title} title={title.toUpperCase()} items={items} />
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="max-w-6xl mx-auto px-4 py-16">
  <div className="grid md:grid-cols-5 gap-8 items-start">
    {/* Deskripsi */}
    <div className="md:col-span-3 space-y-4">
      <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
        About
      </h2>
      <p className="text-neutral-300 leading-relaxed">
        I’m a <span className="text-white font-medium">Computer Science student</span> who bridges 
        creativity and logic — exploring how design and technology come together 
        to build meaningful digital experiences.
      </p>
      <p className="text-neutral-400 text-sm">
        My focus lies in <span className="text-white">UI/UX design, front-end engineering</span>, 
        and learning how thoughtful interaction design improves user satisfaction.
      </p>
      <ul className="space-y-2 text-sm text-neutral-300 list-disc pl-5">
        <li>Combines analytical problem-solving with creative thinking.</li>
        <li>Values teamwork, open feedback, and continuous improvement.</li>
        <li>Always learning new tools and staying curious about technology trends.</li>
      </ul>
    </div>

    {/* Card samping */}
    <div className="md:col-span-2">
      <div className="rounded-2xl border border-white/10 p-6 bg-white/[0.03] hover:bg-white/[0.05] transition">
        <div className="text-sm text-neutral-400">Currently</div>
        <div className="mt-1 font-medium text-white">
          Exploring opportunities in <span className="text-emerald-400">UI/UX</span> and 
          <span className="text-indigo-400"> Frontend Development</span>.
        </div>
        <a
          href=""
          className=""
        >
        </a>
      </div>
    </div>
  </div>
</section>


      {/* Footer */}
      <footer className="border-t border-white/5 py-10 text-sm text-neutral-400">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-6">

          {/* Left side: Copyright */}
          <div>
            © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
          </div>

          {/* Right side: Social links */}
          <div className="flex items-center gap-6">

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/michael-gunawan-288690285"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-sky-400 transition group"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 16 16"
                className="w-5 h-5 group-hover:scale-110 transition-transform"
              >
                <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zM4.943 13.569V6.169H2.542v7.4h2.401zm-1.2-8.434c.837 0 1.358-.554 1.358-1.248-.015-.71-.521-1.248-1.342-1.248C3.001 2.639 2.5 3.177 2.5 3.887c0 .694.52 1.248 1.228 1.248h.015zM13.458 13.569v-4.2c0-2.24-1.193-3.28-2.785-3.28-1.284 0-1.857.71-2.176 1.213V6.169H6.095c.03.7 0 7.4 0 7.4h2.401v-4.137c0-.22.016-.44.08-.6.176-.44.577-.9 1.25-.9.88 0 1.233.68 1.233 1.68v3.957h2.4z" />
              </svg>
              <span className="font-medium">LinkedIn</span>
            </a>

            {/* Gmail */}
<a
  onClick={() =>
    window.open(
      "https://mail.google.com/mail/?view=cm&fs=1&to=michaelgunawan964@gmail.com",
      "_blank"
    )
  }
  className="flex items-center gap-2 hover:text-rose-400 transition group cursor-pointer"
>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="currentColor"
    viewBox="0 0 24 24"
    className="w-5 h-5 group-hover:scale-110 transition-transform"
  >
    <path d="M12 13.065L0 6V4l12 7.065L24 4v2l-12 7.065z" />
    <path d="M22 20H2a2 2 0 0 1-2-2V6l12 7 12-7v12a2 2 0 0 1-2 2z" />
  </svg>
  <span className="font-medium">Gmail</span>
</a>


            {/* GitHub */}
            <a
              href="https://github.com/Michael-Gunawan1"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-emerald-400 transition group"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 16 16"
                className="w-5 h-5 group-hover:scale-110 transition-transform"
              >
                <path d="M8 0C3.58 0 0 3.58 0 8a8 8 0 0 0 5.47 7.59c.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2 .37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.03 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.19 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
              </svg>
              <span className="font-medium">GitHub</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function CaseStudyCard({ cs, index, onHover }) {
  return (
    <motion.a
      href={cs.link}
      onMouseEnter={onHover}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group rounded-2xl overflow-hidden border border-white/10 bg-white/[0.02] hover:bg-white/[0.04] transition block"
    >
      <div className="aspect-[16/10] overflow-hidden">
        <img
          src={cs.cover}
          alt="cover"
          className="h-full w-full object-cover group-hover:scale-[1.03] transition"
        />
      </div>
      <div className="p-4">
        <div className="font-medium leading-snug">{cs.title}</div>
        <div className="text-xs text-neutral-400 mt-1">{cs.role}</div>
      </div>
    </motion.a>
  );
}

function SkillCard({ title, items }) {
  return (
    <div className="rounded-2xl border border-white/10 p-6">
      <div className="text-sm text-neutral-400">{title}</div>
      <ul className="mt-3 space-y-2 text-sm text-neutral-300">
        {items.map((i) => (
          <li key={i} className="flex items-start gap-2">
            <span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-white/70" />
            <span>{i}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
