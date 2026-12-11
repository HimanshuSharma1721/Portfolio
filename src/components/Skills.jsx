const row1 = ["React", "Next.js", "JavaScript", "TypeScript", "Node.js", "Tailwind CSS"]
const row2 = ["MongoDB", "REST APIs", "RAG", "LLMs", "Git"]

function Row({ items, direction }) {
  const list = [...items, ...items, ...items, ...items]
  return (
    <div className="overflow-hidden">
      <div className={`flex w-max gap-4 ${direction}`}>
        {list.map((skill, i) => (
          <span
            key={i}
            className="px-5 py-2.5 text-sm text-neutral-300 border border-neutral-800 bg-neutral-950 rounded-full whitespace-nowrap"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  )
}

function Skills() {
  return (
    <section id="skills" className="bg-black px-6 py-16">
      <div className="max-w-3xl mx-auto text-center mb-10">
        <p className="mb-3 text-sm font-medium tracking-widest text-neutral-400 uppercase">
          Skills
        </p>
        <h2 className="text-4xl font-semibold tracking-tight text-white">
          Tools I work with.
        </h2>
      </div>

      <div
        className="marquee space-y-4"
        style={{
          maskImage: "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
        }}
      >
        <Row items={row1} direction="marquee-left" />
        <Row items={row2} direction="marquee-right" />
      </div>
    </section>
  )
}

export default Skills