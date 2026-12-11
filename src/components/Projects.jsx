import { useEffect, useRef, useState } from 'react'

const projects = [
  {
    no: "01",
    file: "codecompass.ai",
    title: "CodeCompass AI",
    subtitle: "Talk to any codebase.",
    points: [
      "RAG pipeline with LangChain, FAISS, FastEmbed and Gemini for semantic code retrieval.",
      "Answers grounded with exact file path citations and architectural breakdowns.",
    ],
    stack: ["React", "FastAPI", "LangChain", "FAISS", "Gemini"],
    live: "https://code-compass-33t35ok1l-himanshusharma861914-5104s-projects.vercel.app/",
    github: "https://github.com/HimanshuSharma1721/CodeCompass-AI",
  },
  {
    no: "02",
    file: "skill-swap.js",
    title: "Skill-Swap",
    subtitle: "Trade skills, not money.",
    points: [
      "Bidirectional matching on skills offered and wanted, with swap requests and reviews.",
      "JWT auth, bcrypt hashing and 8+ REST endpoints on Express and MongoDB.",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "Tailwind", "DaisyUI"],
    live: "https://skill-swap-p9w91anin-himanshusharma861914-5104s-projects.vercel.app/",
    github: "https://github.com/HimanshuSharma1721/Skill-Swap",
  },
  {
    no: "03",
    file: "trafficpulse.ai",
    title: "TrafficPulse AI",
    subtitle: "Smarter city traffic, predicted.",
    points: [
      "Traffic volume prediction with Gradient Boosting (~88% test accuracy) on the I-94 dataset.",
      "Dashboard with live traffic map, adaptive signal and emergency route recommendations.",
    ],
    stack: ["React", "Node.js", "FastAPI", "Scikit-learn", "Leaflet"],
    live: "#",
    github: "#",
  },
]

function Card({ p, index, visible }) {
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
  }

  return (
    <div
      onMouseMove={move}
      className={`spot flex flex-col rounded-xl border border-neutral-800 hover:border-neutral-600 overflow-hidden transition-all duration-700 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <div className="flex items-center justify-between px-5 py-3 border-b border-neutral-800">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
          <span className="text-xs font-mono text-neutral-500">{p.file}</span>
        </div>
        <span className="text-xs font-mono text-neutral-600">{p.no}</span>
      </div>

      <div className="flex flex-col flex-1 p-6">
        <h3 className="text-2xl font-semibold text-white">{p.title}</h3>
        <p className="mb-5 text-neutral-500">{p.subtitle}</p>

        <ul className="mb-6 space-y-3 text-sm text-neutral-400">
          {p.points.map((pt) => (
            <li key={pt} className="flex gap-3">
              <span className="text-blue-500">›</span>
              <span>{pt}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2 mb-7">
          {p.stack.map((t) => (
            <span key={t} className="px-2.5 py-1 text-xs text-neutral-300 border border-neutral-800 rounded-md">
              {t}
            </span>
          ))}
        </div>

        <div className="flex gap-3 mt-auto">
          <a
            href={p.live}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-black bg-white rounded-md hover:bg-neutral-200 transition-colors"
          >
            Live Demo
            <span className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
          </a>
          <a
            href={p.github}
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 text-sm font-medium text-white border border-neutral-700 rounded-md hover:border-neutral-400 transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>
    </div>
  )
}

function Projects() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.15 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="projects" ref={ref} className="bg-black px-6 py-16">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="mb-3 text-sm font-medium tracking-widest text-neutral-400 uppercase">
            Projects
          </p>
          <h2 className="text-4xl font-semibold tracking-tight text-white">
            Things I've built.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <Card key={p.title} p={p} index={i} visible={visible} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="https://github.com/HimanshuSharma1721"
            target="_blank"
            rel="noreferrer"
            className="text-sm text-neutral-400 hover:text-white transition-colors"
          >
            More on GitHub →
          </a>
        </div>
      </div>
    </section>
  )
}

export default Projects