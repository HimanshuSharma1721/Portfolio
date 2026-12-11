import { useEffect, useRef, useState } from 'react'

const EMAIL = "himanshusharma861914@gmail.com" 
const LINKEDIN = "https://www.linkedin.com/in/himanshu-sharma-5654b4252/"
const GITHUB = "https://github.com/HimanshuSharma1721"
const RESUME = "/Himanshu-CV.pdf"

const HELP = [
  "available commands:",
  "  email      copy my email",
  "  linkedin   open my LinkedIn",
  "  github     open my GitHub",
  "  resume     open my resume",
  "  skills     what I work with",
  "  hire       the short pitch",
  "  clear      clear the terminal",
]

const chips = ["help", "email", "github", "linkedin", "resume", "hire"]

function Forager({ color, food, dir, to, duration, delay = 0 }) {
  const t = { animationDuration: `${duration}s`, animationDelay: `${delay}s` }
  const foodPos = dir === "r" ? `calc(${to} + 30px)` : `calc(${to} - 26px)`

  return (
    <>
      <div
        className={`${dir === "r" ? "forage-r" : "forage-l"} absolute top-0 w-7 h-7`}
        style={{ ...t, "--to": to }}
      >
        <svg className="pet-bob" viewBox="0 0 16 16" width="28" height="28" shapeRendering="crispEdges">
          <g fill={color}>
            <rect x="2" y="8" width="10" height="4" />
            <rect x="12" y="7" width="2" height="2" />
            <rect x="13" y="5" width="1" height="2" />
            <rect x="3" y="12" width="2" height="2" />
            <rect x="9" y="12" width="2" height="2" />
          </g>
          <g className="pet-munch" style={t}>
            <g fill={color}>
              <rect x="3" y="2" width="2" height="2" />
              <rect x="9" y="2" width="2" height="2" />
              <rect x="3" y="4" width="8" height="4" />
            </g>
            <rect x="5" y="5" width="1" height="1" fill="#000" />
            <rect x="8" y="5" width="1" height="1" fill="#000" />
          </g>
        </svg>
      </div>

      <svg
        className="food-show absolute bottom-1"
        style={{ ...t, left: foodPos }}
        viewBox="0 0 12 8" width="24" height="16" shapeRendering="crispEdges"
      >
        <rect x="2" y="2" width="1" height="1" fill={food} />
        <rect x="5" y="1" width="1" height="1" fill={food} />
        <rect x="8" y="2" width="1" height="1" fill={food} />
        <rect x="3" y="3" width="6" height="1" fill={food} />
        <rect x="1" y="4" width="10" height="3" fill="#525252" />
      </svg>
    </>
  )
}

function Contact() {
  const ref = useRef(null)
  const boxRef = useRef(null)
  const inputRef = useRef(null)
  const [visible, setVisible] = useState(false)
  const [value, setValue] = useState("")
  const [history, setHistory] = useState([])
  const [hIndex, setHIndex] = useState(-1)
  const [lines, setLines] = useState([
    { t: "out", text: "Welcome. Type 'help' to see what you can do." },
  ])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.25 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (boxRef.current) boxRef.current.scrollTop = boxRef.current.scrollHeight
  }, [lines])

  const run = (raw) => {
    const cmd = raw.trim().toLowerCase()
    if (!cmd) return
    setHistory((h) => [...h, cmd])
    setHIndex(-1)

    if (cmd === "clear") {
      setLines([])
      return
    }

    let out = []
    switch (cmd) {
      case "help":
        out = HELP
        break
      case "email":
        navigator.clipboard.writeText(EMAIL)
        out = [`${EMAIL}`, "copied to clipboard ✓"]
        break
      case "linkedin":
        window.open(LINKEDIN, "_blank")
        out = ["opening LinkedIn..."]
        break
      case "github":
        window.open(GITHUB, "_blank")
        out = ["opening GitHub..."]
        break
      case "resume":
        window.open(RESUME, "_blank")
        out = ["opening resume..."]
        break
      case "skills":
        out = ["React, Next.js, Node.js, TypeScript, MongoDB, RAG, LLMs"]
        break
      case "hire":
        out = [
          "Fresher, fast learner, ships real projects.",
          "Open to internships and entry-level roles.",
          "Type 'email' and say hello.",
        ]
        break
      default:
        out = [`command not found: ${cmd}. Type 'help'.`]
    }
    setLines((l) => [
      ...l,
      { t: "in", text: cmd },
      ...out.map((text) => ({ t: "out", text })),
    ])
  }

  const onSubmit = (e) => {
    e.preventDefault()
    run(value)
    setValue("")
  }

  const onKeyDown = (e) => {
    if (e.key === "ArrowUp" && history.length) {
      e.preventDefault()
      const i = hIndex === -1 ? history.length - 1 : Math.max(0, hIndex - 1)
      setHIndex(i)
      setValue(history[i])
    }
    if (e.key === "ArrowDown" && hIndex !== -1) {
      e.preventDefault()
      const i = hIndex + 1
      if (i >= history.length) {
        setHIndex(-1)
        setValue("")
      } else {
        setHIndex(i)
        setValue(history[i])
      }
    }
  }

  const fadeUp = `transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`

  return (
    <section id="contact" ref={ref} className="bg-black px-6 py-20">
      <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
        {/* Left: pitch */}
        <div className={fadeUp}>
          <p className="mb-4 text-sm font-medium tracking-widest text-neutral-400 uppercase">
            Contact
          </p>
          <h2 className="mb-5 text-4xl md:text-5xl font-semibold tracking-tight text-white leading-tight">
            Got an idea?
            <br />
            <span className="text-neutral-500">Let's build it.</span>
          </h2>
          <p className="max-w-md mb-8 text-neutral-400">
            I'm open to internships, entry-level roles and interesting projects. Try the terminal on the right, or just say hello.
          </p>
          <a
  href={`https://mail.google.com/mail/?view=cm&to=${EMAIL}&su=${encodeURIComponent("Hello from your portfolio")}`}
  target="_blank"
  rel="noreferrer"
  className="group inline-flex items-center gap-1.5 px-6 py-3 text-sm font-medium text-black bg-white rounded-md hover:bg-neutral-200 transition-colors"
>
  Say Hello
  <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
</a>
        </div>

        {/* Right: interactive terminal */}
        <div className={fadeUp} style={{ transitionDelay: '150ms' }}>
          <div
            onClick={() => inputRef.current?.focus({ preventScroll: true })}
            className="rounded-xl border border-neutral-800 bg-neutral-950 shadow-[0_8px_30px_rgba(255,255,255,0.03)] overflow-hidden cursor-text"
          >
            <div className="flex items-center gap-2 px-4 py-3 border-b border-neutral-800">
              <span className="w-2.5 h-2.5 rounded-full bg-neutral-700"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-neutral-700"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-neutral-700"></span>
              <span className="ml-3 text-xs font-mono text-neutral-500">contact.sh</span>
            </div>

            <div ref={boxRef} className="h-64 overflow-y-auto p-5 font-mono text-sm space-y-1">
              {lines.map((l, i) =>
                l.t === "in" ? (
                  <p key={i} className="text-neutral-200">
                    <span className="text-emerald-400">$</span> {l.text}
                  </p>
                ) : (
                  <p key={i} className="text-neutral-500 whitespace-pre-wrap">
                    {l.text}
                  </p>
                )
              )}

              <form onSubmit={onSubmit} className="flex items-center gap-2 pt-1">
                <span className="text-emerald-400">$</span>
                <input
                  ref={inputRef}
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  onKeyDown={onKeyDown}
                  spellCheck={false}
                  autoComplete="off"
                  autoCapitalize="off"
                  placeholder="type a command..."
                  className="flex-1 bg-transparent outline-none text-neutral-200 caret-white placeholder:text-neutral-700"
                />
              </form>
            </div>

            <div className="flex flex-wrap gap-2 px-5 py-3 border-t border-neutral-800">
              {chips.map((c) => (
                <button
                  key={c}
                  onClick={(e) => {
                    e.stopPropagation()
                    run(c)
                  }}
                  className="px-2.5 py-1 text-xs font-mono text-neutral-400 border border-neutral-800 rounded-md hover:border-blue-500 hover:text-white transition-colors"
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Pets foraging below the terminal */}
          <div className="relative mt-4 h-8 pointer-events-none">
            <Forager color="#a3a3a3" food="#fb923c" dir="r" to="28%" duration={14} delay={0} />
            <Forager color="#fb923c" food="#a3a3a3" dir="l" to="64%" duration={17} delay={-6} />
          </div>
        </div>
      </div>

      <p className="mt-20 text-center text-xs text-neutral-600">
        © 2026 Himanshu Sharma. Built with React and Tailwind.
      </p>
    </section>
  )
}

export default Contact