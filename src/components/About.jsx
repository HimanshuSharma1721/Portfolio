import { useEffect, useRef, useState } from "react";
import IdCard from "./IdCard";

function StatBadge({ text }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm text-neutral-300 border border-neutral-800 rounded-full px-4 py-2">
      <span className="text-blue-500">✓</span> {text}
    </span>
  );
}

function About() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.3 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const fadeUp = `transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`;

  return (
    <section
      id="about"
      ref={ref}
      className="relative px-24 py-10 overflow-hidden bg-black"
    >
      <div className="relative grid lg:grid-cols-2 gap-20 items-center">
        <div className={`${fadeUp} flex items-center justify-center`}>
          <IdCard />
        </div>

        {/* Text — right */}
        <div className={fadeUp} style={{ transitionDelay: "150ms" }}>
          <p className="mb-4 text-sm font-medium tracking-widest text-neutral-400 uppercase">
            About Me
          </p>

          <h2 className="text-4xl font-semibold tracking-tight text-white mb-4">
            Crafting digital experiences with code.
          </h2>

          <p className="text-neutral-400 mb-6 max-w-lg">
            I'm a Full Stack Developer passionate about building scalable web
            applications and solving real-world problems. I enjoy creating clean
            user experiences while continuously learning modern technologies
            like AI, RAG, and LLMs.
          </p>

          {/* Philosophy terminal card */}
          <div className="max-w-lg rounded-xl border border-neutral-800 bg-neutral-950 mb-8 overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-2.5 border-b border-neutral-800">
              <span className="w-2.5 h-2.5 rounded-full bg-neutral-700"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-neutral-700"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-neutral-700"></span>
              <span className="ml-2 text-xs text-neutral-500 font-mono">
                philosophy.js
              </span>
            </div>
            <pre className="p-4 text-sm leading-relaxed text-neutral-300 font-mono overflow-x-auto">
              <span className="text-blue-400">const</span> philosophy = {"["}
              {"\n"}
              {"  "}
              <span className="text-emerald-400">
                "Write code that's easy to delete, not just easy to write"
              </span>
              ,{"\n"}
              {"  "}
              <span className="text-emerald-400">
                "Solve the real problem before optimizing the solution"
              </span>
              ,{"\n"}
              {"  "}
              <span className="text-emerald-400">
                "Learn in public, ship often"
              </span>
              ,{"\n"}
              {"]"};
            </pre>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center justify-center px-6 py-3 mb-8 text-sm font-medium text-black bg-white rounded-md transition-colors duration-200 hover:bg-neutral-200"
          >
            Let's Build Something
          </a>

          <div className="flex flex-wrap gap-3">
            <StatBadge text="Full Stack Development" />
            <StatBadge text="Problem Solving" />
            <StatBadge text="AI Enthusiast" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
