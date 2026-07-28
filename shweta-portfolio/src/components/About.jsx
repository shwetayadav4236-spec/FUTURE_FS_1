function About() {
  return (
      <section
  id="about"
  className="py-24 px-6 bg-slate-900"
>
  <div className="max-w-6xl mx-auto">

    <h2 className="text-5xl font-bold text-center mb-12">
      About <span className="text-cyan-400">Me</span>
    </h2>

    <div className="grid md:grid-cols-2 gap-12 items-center">

      {/* Left Side */}
      <div className="flex justify-center">
        <div className="w-72 h-72 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center text-8xl shadow-2xl">
          👩‍💻
        </div>
      </div>

      {/* Right Side */}
      <div>

        <h3 className="text-3xl font-semibold mb-5">
          full stack Developer
        </h3>

        <p className="text-slate-300 leading-8 text-lg">
          I enjoy creating clean, responsive, and user-friendly websites
          using modern web technologies. I am continuously improving my
          React.js and MERN Stack skills while solving DSA problems to
          strengthen my programming and problem-solving abilities.
        </p>

        <div className="grid grid-cols-2 gap-6 mt-10">

          <div className="bg-slate-800 rounded-xl p-5">
            <h4 className="text-cyan-400 font-bold text-2xl">15+</h4>
            <p>Projects & Practice</p>
          </div>

          <div className="bg-slate-800 rounded-xl p-5">
            <h4 className="text-cyan-400 font-bold text-2xl">100+</h4>
            <p>DSA Problems</p>
          </div>

        </div>

      </div>

    </div>

  </div>
</section>
  );
}

export default About;