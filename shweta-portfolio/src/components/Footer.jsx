import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaArrowUp,
  FaHeart,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="relative bg-slate-950 border-t border-cyan-500/20 overflow-hidden">

      {/* Top Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-80 bg-cyan-500/10 blur-[120px] rounded-full"></div>

      <div className="relative max-w-7xl mx-auto px-6 py-16">

        {/* Name */}
        <div className="text-center">

          <h2 className="text-4xl font-bold text-white">
            Shweta <span className="text-cyan-400">Yadav</span>
          </h2>

          <p className="text-slate-400 mt-4 max-w-xl mx-auto leading-8">
            Passionate Frontend Developer creating beautiful,
            responsive and modern web applications using React.js
            and the MERN Stack.
          </p>

        </div>

        {/* Social Icons */}

        <div className="flex justify-center gap-6 mt-10">

          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="w-14 h-14 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center text-2xl text-white hover:bg-cyan-500 hover:scale-110 transition duration-300"
          >
            <FaGithub />
          </a>

          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noreferrer"
            className="w-14 h-14 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center text-2xl text-white hover:bg-cyan-500 hover:scale-110 transition duration-300"
          >
            <FaLinkedin />
          </a>

          <a
            href="https://instagram.com/"
            target="_blank"
            rel="noreferrer"
            className="w-14 h-14 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center text-2xl text-white hover:bg-cyan-500 hover:scale-110 transition duration-300"
          >
            <FaInstagram />
          </a>

        </div>

        {/* Quick Links */}

        <div className="flex flex-wrap justify-center gap-8 mt-12 text-slate-300">

          <a href="#home" className="hover:text-cyan-400 transition">
            Home
          </a>

          <a href="#about" className="hover:text-cyan-400 transition">
            About
          </a>

          <a href="#skills" className="hover:text-cyan-400 transition">
            Skills
          </a>

          <a href="#projects" className="hover:text-cyan-400 transition">
            Projects
          </a>

          <a href="#contact" className="hover:text-cyan-400 transition">
            Contact
          </a>

        </div>

        {/* Divider */}

        <div className="w-full h-px bg-slate-800 my-10"></div>

        {/* Copyright */}

        <div className="flex flex-col md:flex-row justify-between items-center gap-5">

          <p className="text-slate-400 text-center">
            © {new Date().getFullYear()} Shweta Yadav. All Rights Reserved.
          </p>

          <p className="flex items-center gap-2 text-slate-400">
            Made with
            <FaHeart className="text-red-500" />
            using React & Tailwind CSS
          </p>

        </div>

      </div>

      {/* Back To Top */}

      <a
        href="#home"
        className="fixed bottom-8 right-8 w-14 h-14 rounded-full bg-cyan-500 text-white flex items-center justify-center shadow-xl hover:scale-110 transition duration-300"
      >
        <FaArrowUp />
      </a>

    </footer>
  );
}

export default Footer;