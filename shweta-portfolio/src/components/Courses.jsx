import { FaArrowRight, FaCertificate } from "react-icons/fa";

import deloitteLogo from "../assets/certificates/deloitte.png";
import infosysLogo from "../assets/certificates/infosys.png";
import tcsLogo from "../assets/certificates/tcs-logo.png";

import deloitteCertificate from "../assets/certificates/deloitte-certificate.jpg";
import infosysCertificate from "../assets/certificates/infosys-certificate.jpg";
import tcsCertificate from "../assets/certificates/tcs-certificate.jpg";
function Courses() {
  return (
    <section
      id="courses"
      className="py-24 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <p className="uppercase tracking-[6px] text-cyan-400">
            Continuous Learning
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Courses &{" "}
            <span className="text-cyan-400">
              Certifications
            </span>
          </h2>

          <p className="text-slate-400 mt-5 max-w-2xl mx-auto">
            I believe in continuous learning. These are some of the
            courses and certifications that are helping me become a
            better software developer.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {/* Card 1 */}
          <div className="group rounded-3xl bg-white/5 backdrop-blur-xl border border-cyan-500/20 p-8 hover:-translate-y-3 hover:shadow-[0_0_40px_rgba(34,211,238,.35)] transition duration-500">

           <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center p-2 mb-6">
    <img
        src={deloitteLogo}
        alt="Deloitte"
        className="w-full h-full object-contain"
    />
</div>

            <h3 className="text-2xl font-bold mb-3">
              Deloitte Data Analytics
            </h3>

            <p className="text-cyan-400 font-medium mb-4">
              Deloitte Virtual Experience Program
            </p>

            <p className="text-slate-400 leading-7">
              Completed Deloitte's Data Analytics job simulation, working
              with real-world business datasets, dashboards and
              data-driven decision making.
            </p>

            <a
            href={deloitteCertificate}
          target="_blank"
          rel="noopener noreferrer"
        className="mt-8 inline-flex items-center gap-2 text-cyan-400 hover:gap-4 transition-all"
              >
  View Certificate
  <FaArrowRight />
</a>

          </div>

          {/* Card 2 */}
          <div className="group rounded-3xl bg-white/5 backdrop-blur-xl border border-purple-500/20 p-8 hover:-translate-y-3 hover:shadow-[0_0_40px_rgba(168,85,247,.35)] transition duration-500">

           <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center p-2 mb-6">
    <img
        src={infosysLogo}
        alt="Infosys"
        className="w-full h-full object-contain"
    />
</div>

            <h3 className="text-2xl font-bold mb-3">
              Infosys Springboard
            </h3>

            <p className="text-purple-400 font-medium mb-4">
              Certified Learning Program
            </p>

            <p className="text-slate-400 leading-7">
              Successfully completed technical courses through Infosys
              Springboard, enhancing programming, software development
              and problem-solving skills.
            </p>

            <a
               href={infosysCertificate}
                 target="_blank"
                   rel="noopener noreferrer"
                     className="mt-8 inline-flex items-center gap-2 text-purple-400 hover:gap-4 transition-all"
                  >
                      View Certificate
                    <FaArrowRight />
                      </a>

          </div>

          {/* Card 3 */}

<div className="group rounded-3xl bg-white/5 backdrop-blur-xl border border-blue-500/20 p-8 hover:-translate-y-3 hover:shadow-[0_0_40px_rgba(37,99,235,.35)] transition duration-500">

  <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center mb-6 p-2">

    <img
      src={tcsLogo}
      alt="TCS Logo"
      className="w-full h-full object-contain"
    />

  </div>

  <h3 className="text-2xl font-bold mb-3">
    TCS iON Career Edge
  </h3>

  <p className="text-blue-400 font-medium mb-4">
    Young Professional Certificate
  </p>

  <p className="text-slate-400 leading-7">
    Successfully completed the TCS iON Career Edge – Young Professional
    certification covering Communication Skills, Presentation Skills,
    Interview Preparation, Business Etiquette, Resume Writing,
    AI Overview and IT Foundation.
  </p>

  <a
  href={tcsCertificate}
  target="_blank"
  rel="noopener noreferrer"
  className="mt-8 inline-flex items-center gap-2 text-blue-400 hover:gap-4 transition-all"
>
  View Certificate
  <FaArrowRight />
</a>
   

</div>
     
        </div>

        {/* Bottom Card */}
        <div className="mt-16 rounded-3xl bg-gradient-to-r from-cyan-500/10 via-slate-900 to-purple-500/10 border border-cyan-500/20 p-10">

          <div className="flex items-center gap-4 mb-5">
            <FaCertificate className="text-4xl text-cyan-400" />

            <h3 className="text-3xl font-bold">
              Learning Never Stops 🚀
            </h3>
          </div>

          <p className="text-slate-300 leading-8">
            Currently expanding my knowledge in React.js, MERN Stack,
            Data Structures & Algorithms and Full Stack Development while
            building real-world projects and preparing for software
            engineering internships.
          </p>

        </div>

      </div>
    </section>
  );
}

export default Courses;