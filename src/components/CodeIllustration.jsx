function Pet({ color, duration, delay }) {
  return (
    <div
      className="pet-walk absolute top-0 w-7 h-7"
      style={{ animationDuration: `${duration}s`, animationDelay: `${delay}s` }}
    >
      <svg className="pet-bob" viewBox="0 0 16 16" width="28" height="28" shapeRendering="crispEdges">
        <g fill={color}>
          <rect x="3" y="2" width="2" height="2" />
          <rect x="9" y="2" width="2" height="2" />
          <rect x="3" y="4" width="8" height="4" />
          <rect x="2" y="8" width="10" height="4" />
          <rect x="12" y="7" width="2" height="2" />
          <rect x="13" y="5" width="1" height="1" />
          <rect x="3" y="12" width="2" height="2" />
          <rect x="9" y="12" width="2" height="2" />
        </g>
        <rect x="5" y="5" width="1" height="1" fill="#000" />
        <rect x="8" y="5" width="1" height="1" fill="#000" />
      </svg>
    </div>
  )
}

function CodeIllustration() {
  return (
    <div className="relative w-full max-w-md pt-6">
      {/* Pets */}
      <div className="absolute top-0 left-0 w-full h-7 pointer-events-none">
        <Pet color="#0096fa" duration={14} delay={0} />
        <Pet color="#fb923c" duration={19} delay={-9} />
      </div>

      <div className="rounded-xl border border-neutral-800 bg-neutral-950 shadow-[0_8px_30px_rgba(255,255,255,0.03)] overflow-hidden">
        <div className="flex items-center gap-2 px-4 py-3 border-b border-neutral-800">
          <span className="w-2.5 h-2.5 rounded-full bg-neutral-700"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-neutral-700"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-neutral-700"></span>
          <span className="ml-3 text-xs text-neutral-500 font-mono">developer.js</span>
        </div>

        <pre className="p-5 text-[13px] leading-6 font-mono text-neutral-300 overflow-x-auto">
          <code>
            <span className="text-blue-400">const</span> developer = {"{"}
            {"\n"}  name: <span className="text-emerald-400">"Himanshu Sharma"</span>,
            {"\n"}  role: <span className="text-emerald-400">"Full Stack Developer"</span>,
            {"\n"}  stack: [<span className="text-emerald-400">"React"</span>, <span className="text-emerald-400">"Node"</span>, <span className="text-emerald-400">"MongoDB"</span>],
            {"\n"}  available: <span className="text-blue-400">true</span>
            {"\n"}{"}"};
            {"\n\n"}<span className="text-neutral-500">$ </span>
            <span className="inline-block w-2 h-4 align-middle bg-neutral-300 animate-blink"></span>
          </code>
        </pre>
      </div>

      <div className="absolute -bottom-4 -left-4 flex items-center gap-2 rounded-lg border border-neutral-800 bg-neutral-900 px-3 py-2">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
        <span className="text-xs text-neutral-300">Open to opportunities</span>
      </div>
    </div>
  )
}

export default CodeIllustration