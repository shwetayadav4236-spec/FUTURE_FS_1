import { useRef } from "react";
import emailjs from "@emailjs/browser";

function Contact() {
  const form = useRef();

const sendEmail = (e) => {
  e.preventDefault();

  emailjs
    .sendForm(
      "service_@shweta",
      "template_41q7c7p",
      form.current,
      "cJsCHrHpwWMyaHrLh"
    )
    .then(
      () => {
        alert("Message sent successfully!");
        form.current.reset();
      },
      (error) => {
        alert("Failed to send message.");
        console.log(error);
      }
    );
};
  return (
    <section
      id="contact"
      className="py-24 px-6 bg-slate-950 text-white"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-4">
          Contact <span className="text-cyan-400">Me</span>
        </h2>

        <p className="text-center text-slate-400 mb-16">
          Have a project or opportunity? Feel free to connect with me.
        </p>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Left Side */}
          <div className="space-y-6">

            <div className="bg-slate-900 p-6 rounded-2xl">
              <h3 className="text-2xl font-bold text-cyan-400 mb-2">
                📧 Email
              </h3>
              <p className="text-slate-300">
                shwetayadav4236@gmail.com
              </p>
            </div>

            <div className="bg-slate-900 p-6 rounded-2xl">
              <h3 className="text-2xl font-bold text-cyan-400 mb-2">
                📱 Phone
              </h3>
              <p className="text-slate-300">
                +91 XXXXX XXXXX
              </p>
            </div>

            <div className="bg-slate-900 p-6 rounded-2xl">
              <h3 className="text-2xl font-bold text-cyan-400 mb-2">
                📍 Location
              </h3>
              <p className="text-slate-300">
                Greater Noida, India
              </p>
            </div>

          </div>

          {/* Right Side */}
                   <form
                   ref={form}
                   onSubmit={sendEmail}
                     className="bg-slate-900 p-8 rounded-2xl space-y-5"
                    >

            <input
  type="text"
  name="from_name"
  placeholder="Your Name"
  className="w-full p-4 rounded-xl bg-slate-800 outline-none"
/>

<input
  type="email"
  name="from_email"
  placeholder="Your Email"
  className="w-full p-4 rounded-xl bg-slate-800 outline-none"
/>

<textarea
  name="message"
  rows="5"
  placeholder="Your Message"
  className="w-full p-4 rounded-xl bg-slate-800 outline-none"
></textarea>

            <button
              className="w-full py-4 rounded-xl bg-cyan-500 hover:bg-cyan-600 font-bold transition"
            >
              Send Message 🚀
            </button>

          </form>

        </div>

      </div>
    </section>
  );
}

export default Contact;