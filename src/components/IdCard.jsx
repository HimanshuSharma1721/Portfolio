import face from '../assets/face.png'

const bars = [2,1,3,1,2,2,1,3,2,1,1,3,2,1,2,3,1,1,2,3,1,2,1,3,2,1,2,2,1,3]

function IdCard() {
  return (
    <div className="w-full max-w-sm rounded-xl border border-neutral-800 bg-neutral-950 overflow-hidden shadow-[0_8px_30px_rgba(255,255,255,0.04)]">
      <div className="flex items-center justify-between px-5 py-3 border-b border-neutral-800">
        <span className="text-[10px] tracking-[0.25em] text-neutral-500 uppercase">Developer ID</span>
        <span className="flex items-center gap-1.5 text-[10px] text-emerald-400">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> OPEN TO WORK
        </span>
      </div>

      <div className="flex gap-5 p-5">
        <div className="w-32 h-40 shrink-0 rounded-md overflow-hidden border border-neutral-800 bg-black">
          <img src={face} alt="Himanshu Sharma" className="w-full h-full object-cover object-top" />
        </div>

        <div className="flex flex-col justify-between text-xs">
          {[
            ["Name", "Himanshu Sharma"],
            ["ID No.", "HS-2026"],
            ["Role", "Full Stack Developer"],
            ["Focus", "Full-Stack, Web , AI"],
            ["Charges", "Over-engineering side projects"],
          ].map(([label, value]) => (
            <div key={label}>
              <p className="text-[9px] uppercase tracking-widest text-neutral-500">{label}</p>
              <p className="text-neutral-200">{value}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-end justify-between gap-4 px-5 py-3 border-t border-neutral-800">
        <div className="flex items-end h-8 gap-[2px]">
          {bars.map((w, i) => (
            <span key={i} className="h-full bg-neutral-400" style={{ width: `${w}px` }}></span>
          ))}
        </div>
        <span className="text-[10px] font-mono text-neutral-500">VALID: ALWAYS LEARNING</span>
      </div>
    </div>
  )
}

export default IdCard