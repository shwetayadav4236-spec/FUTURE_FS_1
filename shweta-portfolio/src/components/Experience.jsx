import {
  FaGraduationCap,
  FaLaptopCode,
  FaTrophy,
  FaCode,
} from "react-icons/fa";

function Experience() {
  return (
    <section
      id="experience"
      className="py-24 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 text-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-20">

          <p className="uppercase tracking-[6px] text-cyan-400">
            My Journey
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Education & <span className="text-cyan-400">Experience</span>
          </h2>

          <p className="text-slate-400 mt-6 max-w-3xl mx-auto">
            My learning journey combines academics, hands-on projects,
            internship experience, and continuous DSA practice to become
            a professional software developer.
          </p>

        </div>

        <div className="relative">

          {/* Timeline Line */}

          <div className="hidden md:block absolute left-1/2 top-0 w-1 h-full bg-cyan-500/30 -translate-x-1/2"></div>

          <div className="space-y-16">

            {/* Education */}

            <div className="grid md:grid-cols-2 gap-10 items-center">

              <div className="bg-white/5 backdrop-blur-xl border border-cyan-500/20 rounded-3xl p-8 hover:-translate-y-2 transition">

                <FaGraduationCap className="text-5xl text-cyan-400 mb-6"/>

                <h3 className="text-3xl font-bold">
                  Bachelor of Technology
                </h3>

                <p className="text-cyan-400 mt-2">
                  Computer Science & Engineering
                </p>

                <p className="text-slate-400 mt-5 leading-8">
                  Currently pursuing my engineering degree while
                  strengthening my programming, DSA and full-stack
                  development skills.
                </p>

                <span className="inline-block mt-6 px-5 py-2 rounded-full bg-cyan-500/20 text-cyan-300">
                  2024 - Present
                </span>

              </div>

              <div></div>

            </div>

            {/* Internship */}

            <div className="grid md:grid-cols-2 gap-10 items-center">

              <div></div>

              <div className="bg-white/5 backdrop-blur-xl border border-purple-500/20 rounded-3xl p-8 hover:-translate-y-2 transition">

                <FaLaptopCode className="text-5xl text-purple-400 mb-6"/>

                <h3 className="text-3xl font-bold">
                  full stack Developer Intern
                </h3>

                <p className="text-purple-400 mt-2">
                  Future Intern
                </p>

                <p className="text-slate-400 mt-5 leading-8">
                  Building responsive web applications using
                  React.js, Tailwind CSS and modern frontend
                  technologies while working on real-world tasks.
                </p>

                <span className="inline-block mt-6 px-5 py-2 rounded-full bg-purple-500/20 text-purple-300">
                  Current Internship
                </span>

              </div>

            </div>

            {/* DSA */}

            <div className="grid md:grid-cols-2 gap-10 items-center">

              <div className="bg-white/5 backdrop-blur-xl border border-pink-500/20 rounded-3xl p-8 hover:-translate-y-2 transition">

                <FaCode className="text-5xl text-pink-400 mb-6"/>

                <h3 className="text-3xl font-bold">
                  DSA Journey
                </h3>

                <p className="text-pink-400 mt-2">
                  LeetCode & Problem Solving
                </p>

                <p className="text-slate-400 mt-5 leading-8">
                  Consistently solving data structures and algorithms
                  problems in C++ to improve logical thinking and
                  coding interview preparation.
                </p>

                <span className="inline-block mt-6 px-5 py-2 rounded-full bg-pink-500/20 text-pink-300">
                  100+ Problems Solved
                </span>

              </div>

              <div></div>

            </div>

            {/* Achievement */}

            <div className="grid md:grid-cols-2 gap-10 items-center">

              <div></div>

              <div className="bg-white/5 backdrop-blur-xl border border-yellow-500/20 rounded-3xl p-8 hover:-translate-y-2 transition">

                <FaTrophy className="text-5xl text-yellow-400 mb-6"/>

                <h3 className="text-3xl font-bold">
                  Continuous Learning
                </h3>

                <p className="text-yellow-400 mt-2">
                  React • MERN • Java • DSA
                </p>

                <p className="text-slate-400 mt-5 leading-8">
                  Focused on building real-world projects,
                  improving frontend development skills and
                  preparing for software engineering internships.
                </p>

                <span className="inline-block mt-6 px-5 py-2 rounded-full bg-yellow-500/20 text-yellow-300">
                  Learning Every Day 🚀
                </span>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Experience;