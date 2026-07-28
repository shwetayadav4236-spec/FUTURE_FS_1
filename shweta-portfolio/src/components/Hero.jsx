import profile from "../assets/profile.jpg";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

import { SiLeetcode } from "react-icons/si";
function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-transparent"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute -top-40 -left-32 w-[450px] h-[450px] rounded-full bg-pink-500/20 blur-[140px]"></div>

        <div className="absolute top-10 right-0 w-[400px] h-[400px] rounded-full bg-cyan-500/20 blur-[150px]"></div>

        <div className="absolute bottom-0 left-1/3 w-[450px] h-[450px] rounded-full bg-violet-500/20 blur-[160px]"></div>

      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Side */}

        <div>

          <span className="inline-block px-4 py-2 rounded-full bg-pink-500/10 border border-pink-500/30 text-pink-300 text-sm tracking-widest uppercase">

            Welcome to my portfolio

          </span>

          <h1 className="mt-8 text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight">

            Hi, I'm

            <br />

            <span className="bg-gradient-to-r from-pink-300 via-violet-200 to-cyan-200 bg-clip-text text-transparent">

              Shweta Yadav

            </span>

          </h1>

          <h2 className="mt-6 text-2xl md:text-3xl font-semibold text-slate-300">
            Full Stack Developer
          </h2>

          <p className="mt-8 text-slate-400 text-lg leading-8 max-w-xl">

            Passionate Full Stack Developer focused on creating
            responsive, modern and user-friendly web applications.

            Currently learning React.js, the MERN Stack and improving
            my DSA skills every day.

          </p>

          <div className="flex flex-wrap gap-5 mt-10">

            <a
              href="#projects"
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-pink-500 to-violet-600 font-semibold hover:scale-105 transition duration-300"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="px-8 py-4 rounded-xl border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black transition duration-300"
            >
              Contact Me
            </a>
            <div className="flex items-center gap-5 mt-10">

  {/* GitHub */}
  <a
    href="https://github.com/shwetayadav4236-spec"
    target="_blank"
    rel="noopener noreferrer"
    className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-xl border border-white/10 flex items-center justify-center text-2xl hover:bg-pink-500 hover:scale-110 transition-all duration-300"
  >
    <FaGithub />
  </a>

  {/* LinkedIn */}
  <a
    href="https://www.linkedin.com/in/shweta-yadav-1686a2339"
    target="_blank"
    rel="noopener noreferrer"
    className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-xl border border-white/10 flex items-center justify-center text-2xl hover:bg-blue-600 hover:scale-110 transition-all duration-300"
  >
    <FaLinkedin />
  </a>

  {/* LeetCode */}
  <a
    href="https://leetcode.com/u/SHWETA1yadav/"
    target="_blank"
    rel="noopener noreferrer"
    className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-xl border border-white/10 flex items-center justify-center text-2xl hover:bg-yellow-500 hover:text-black hover:scale-110 transition-all duration-300"
  >
    <SiLeetcode />
  </a>

  {/* Email */}
  <a
    href="mailto:shwetayadav4236@gmail.com"
    className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-xl border border-white/10 flex items-center justify-center text-2xl hover:bg-red-500 hover:scale-110 transition-all duration-300"
  >
    <FaEnvelope />
  </a>

</div>

          </div>
          <div className="grid grid-cols-3 gap-5 mt-14">

            <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl p-5 text-center">
              <h3 className="text-3xl font-bold text-pink-400">100+</h3>
              <p className="text-slate-300 mt-2">DSA</p>
            </div>

            <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl p-5 text-center">
              <h3 className="text-3xl font-bold text-cyan-400">15+</h3>
              <p className="text-slate-300 mt-2">Projects</p>
            </div>

            <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl p-5 text-center">
              <h3 className="text-3xl font-bold text-violet-400">2027</h3>
              <p className="text-slate-300 mt-2">Graduate</p>
            </div>

          </div>

        </div>
                {/* Right Side */}

        <div className="flex justify-center lg:justify-end">

          <div className="relative">

            {/* Glow */}
            <div className="absolute -inset-6 bg-gradient-to-r from-pink-500/30 via-violet-500/30 to-cyan-400/30 rounded-[40px] blur-3xl"></div>
           
            {/* Glass Card */}
            <div className="relative bg-white/10 backdrop-blur-2xl border border-white/20 rounded-[40px] p-5 shadow-2xl hover:-translate-y-2 transition-all duration-500">

              <img
                src={profile}
                alt="Shweta Yadav"
                className="w-[320px] h-[320px] md:w-[380px] md:h-[380px] lg:w-[430px] lg:h-[430px] object-cover rounded-[30px]"
              />

            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-5 -left-5 bg-slate-900/90 backdrop-blur-xl border border-white/10 rounded-2xl px-6 py-4 shadow-xl">

             

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;