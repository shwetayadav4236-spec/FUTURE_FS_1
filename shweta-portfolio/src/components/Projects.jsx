function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-slate-900">
  <div className="max-w-6xl mx-auto">

    <h2 className="text-5xl font-bold text-center mb-14">
      My <span className="text-cyan-400">Projects</span>
    </h2>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

      <div className="bg-slate-800 rounded-2xl p-6 hover:scale-105 transition duration-300">
        <h3 className="text-2xl font-bold text-cyan-400 mb-4">
          Portfolio Website
        </h3>

        <p className="text-slate-300 mb-6">
          Responsive personal portfolio built using React.js and Tailwind CSS
          with smooth scrolling and a modern UI.
        </p>

        <button className="bg-cyan-500 hover:bg-cyan-600 px-5 py-2 rounded-lg">
          View Project
        </button>
      </div>

      <div className="bg-slate-800 rounded-2xl p-6 hover:scale-105 transition duration-300">
        <h3 className="text-2xl font-bold text-cyan-400 mb-4">
          MedCare AI
        </h3>

        <p className="text-slate-300 mb-6">
          Ongoing MERN Stack Hospital Management System with authentication,
          appointments, patient records and doctor management.
        </p>

        <button className="bg-cyan-500 hover:bg-cyan-600 px-5 py-2 rounded-lg">
          Coming Soon
        </button>
      </div>

      <div className="bg-slate-800 rounded-2xl p-6 hover:scale-105 transition duration-300">
        <h3 className="text-2xl font-bold text-cyan-400 mb-4">
          DSA Journey
        </h3>

        <p className="text-slate-300 mb-6">
          Daily LeetCode problem solving with C++ focused on improving
          algorithms and problem-solving skills.
        </p>

        <button className="bg-cyan-500 hover:bg-cyan-600 px-5 py-2 rounded-lg">
          View Progress
        </button>
      </div>

    </div>

  </div>
</section>
  );
}

export default Projects;