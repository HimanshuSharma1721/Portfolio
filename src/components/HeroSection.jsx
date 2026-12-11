import CodeIllustration from './CodeIllustration'

function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-black">
      <div className="relative grid max-w-screen-xl px-6 py-8 mx-auto lg:gap-8 lg:grid-cols-12 w-full">
        <div className="mr-auto place-self-center lg:col-span-7">
          <p className="mb-5 text-sm font-medium tracking-widest text-neutral-400 uppercase">
            Full Stack Developer
          </p>

          <h1 className="max-w-2xl mb-5 text-4xl font-semibold tracking-tight leading-tight text-white md:text-5xl xl:text-6xl">
            Hi, I'm Himanshu Sharma.
            <br />
            <span className="text-neutral-400">I build reliable web applications.</span>
          </h1>

          <p className="max-w-xl mb-8 text-neutral-400 md:text-lg">
            Computer Science student focused on clean, scalable code and thoughtful user experience.
          </p>

          <div className="flex flex-wrap gap-3 mb-10">
            <a
              href="#projects"
              className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-black bg-white rounded-md transition-colors duration-200 hover:bg-neutral-200"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-white border border-neutral-700 rounded-md transition-colors duration-200 hover:border-neutral-400 hover:bg-neutral-900"
            >
              Contact Me
            </a>
          </div>

          <div>
            <p className="mb-3 text-xs font-medium tracking-widest text-neutral-500 uppercase">
              Tech Stack
            </p>
            <div className="flex gap-2 flex-wrap">
              {["React", "Next.js", "JavaScript", "TypeScript", "Node.js", "MongoDB", "Prisma", "Tailwind"].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 text-xs text-neutral-300 border border-neutral-800 rounded-md transition-colors duration-200 hover:border-blue-500 hover:text-white"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="hidden lg:col-span-5 lg:flex items-center justify-center">
          <CodeIllustration />
        </div>
      </div>
    </section>
  )
}

export default HeroSection