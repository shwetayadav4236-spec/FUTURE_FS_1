function Skills() {
  return (
    <section
      id="skills"
      className="py-24 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <p className="text-cyan-400 uppercase tracking-[6px]">
            MY EXPERTISE
          </p>

          <h2 className="text-5xl font-bold mt-3">
            Skills & <span className="text-cyan-400">Technologies</span>
          </h2>

          <div className="w-24 h-1 bg-cyan-400 mx-auto rounded-full mt-6"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          <div className="bg-white/5 backdrop-blur-xl border border-cyan-500/20 rounded-3xl p-8 hover:-translate-y-3 hover:shadow-[0_0_40px_rgba(34,211,238,.35)] transition duration-500">

            <div className="text-5xl mb-5">💻</div>

            <h3 className="text-2xl font-bold text-cyan-400 mb-5">
              Frontend
            </h3>

            <div className="space-y-3 text-slate-300">
              <p>✔ HTML5</p>
              <p>✔ CSS3</p>
              <p>✔ JavaScript</p>
              <p>✔ React.js</p>
              <p>✔ Tailwind CSS</p>
            </div>

          </div>

          <div className="bg-white/5 backdrop-blur-xl border border-purple-500/20 rounded-3xl p-8 hover:-translate-y-3 hover:shadow-[0_0_40px_rgba(168,85,247,.35)] transition duration-500">

            <div className="text-5xl mb-5">⚙️</div>

            <h3 className="text-2xl font-bold text-purple-400 mb-5">
              Backend
            </h3>

            <div className="space-y-3 text-slate-300">
              <p>✔ Node.js</p>
              <p>✔ Express.js</p>
              <p>✔ REST API</p>
              <p>✔ MongoDB</p>
              <p>✔ MySQL</p>
            </div>

          </div>

          <div className="bg-white/5 backdrop-blur-xl border border-pink-500/20 rounded-3xl p-8 hover:-translate-y-3 hover:shadow-[0_0_40px_rgba(236,72,153,.35)] transition duration-500">

            <div className="text-5xl mb-5">🚀</div>

            <h3 className="text-2xl font-bold text-pink-400 mb-5">
              Tools
            </h3>

            <div className="space-y-3 text-slate-300">
              <p>✔ Git & GitHub</p>
              <p>✔ VS Code</p>
              <p>✔ Postman</p>
              <p>✔ Figma</p>
              <p>✔ LeetCode</p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default Skills;