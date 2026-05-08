import { useState } from "react";

import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Contact = () => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      setLoading(true);

      const response = await fetch(
        "http://localhost:3000/api/contact",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      alert(data.message);

      setFormData({
        name: "",
        email: "",
        message: "",
      });

      setLoading(false);

    } catch (error) {

      console.log(error);

      alert("Something went wrong");

      setLoading(false);
    }
  };

  return (
    <div id="contact" className="bg-[#f5f5f5] px-4 md:px-6 py-16 md:py-24">

      {/* Heading */}
      <h2 className="text-2xl md:text-4xl font-medium text-gray-400 text-center mb-10 md:mb-12 leading-snug">
        Let’s{" "}
        <span className="italic text-gray-500">connect</span>
      </h2>

      {/* Border */}
      <div className="max-w-6xl mx-auto px-2 md:px-6">
        <div className="border-t border-gray-400 mb-16"></div>
      </div>

      {/* Main Contact Box */}
      <div
        className="max-w-6xl mx-auto relative overflow-hidden
        rounded-[24px] md:rounded-[35px] border border-gray-200 bg-white shadow-sm"
      >

        {/* Background Image */}
        <div
          className="absolute bottom-0 left-0 w-full h-[240px]
          bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2070&auto=format&fit=crop')",
          }}
        ></div>

        <div className="relative grid md:grid-cols-2 gap-10 md:gap-14 p-6 md:p-16">

          {/* LEFT */}
          <div className="z-10">

            <h1 className="text-3xl md:text-5xl font-semibold text-gray-900 mb-6 md:mb-8">
              Get In Touch
            </h1>

            <p className="text-gray-500 leading-7 md:leading-8 text-[15px] md:text-[16px] mb-10 md:mb-14 max-w-lg">
              I’m always open to discussing new opportunities,
              collaborations, freelance projects, or innovative ideas.
              Feel free to connect with me anytime.
            </p>

            {/* Contact Info */}
            <div className="space-y-5 md:space-y-7 mt-14 md:mt-24">

              <div className="flex items-center gap-5 text-white">
                <div className="bg-white/20 backdrop-blur-md p-4 rounded-full">
                  <FaEnvelope size={18} />
                </div>

                <p className="text-sm md:text-lg font-medium break-all">
                  rajakhimanshu.006@gmail.com
                </p>
              </div>

              <div className="flex items-center gap-5 text-white">
                <div className="bg-white/20 backdrop-blur-md p-4 rounded-full">
                  <FaPhoneAlt size={18} />
                </div>

                <p className="text-lg font-medium">
                  +91 9905568856
                </p>
              </div>

              <div className="flex items-center gap-5 text-white">
                <div className="bg-white/20 backdrop-blur-md p-4 rounded-full">
                  <FaMapMarkerAlt size={18} />
                </div>

                <p className="text-lg font-medium">
                  Ranchi, Jharkhand, India
                </p>
              </div>

            </div>

          </div>

          {/* RIGHT FORM */}
          <div
            className="relative z-20 bg-white rounded-[24px] md:rounded-[28px]
            shadow-xl border border-gray-100 p-5 md:p-8 md:-mb-20
            max-w-full md:max-w-[460px] w-full ml-auto"
          >

            {/* Top Accent */}
            <div className="w-28 h-1 bg-green-400 rounded-full mb-8"></div>

            <h2 className="text-2xl md:text-4xl font-semibold text-gray-900 mb-7 md:mb-10">
              Message
            </h2>

            <form
              className="space-y-4 md:space-y-6"
              onSubmit={handleSubmit}
            >

              {/* Name */}
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                required
                className="w-full border border-gray-200 rounded-xl
                px-5 py-3 outline-none text-gray-700 text-sm md:text-lg
                placeholder:text-gray-400
                focus:border-gray-400 transition"
              />

              {/* Email */}
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email address"
                required
                className="w-full border border-gray-200 rounded-xl
                px-5 py-3 outline-none text-gray-700 text-sm md:text-lg
                placeholder:text-gray-400
                focus:border-gray-400 transition"
              />

              {/* Message */}
              <textarea
                rows="5"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Type Message"
                required
                className="w-full border border-gray-200 rounded-xl
                px-5 py-3 outline-none resize-none text-gray-700 text-sm md:text-lg
                placeholder:text-gray-400
                focus:border-gray-400 transition"
              ></textarea>

              {/* Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-green-400 hover:bg-green-500
                transition text-white font-semibold py-3 md:py-4 rounded-full
                text-sm md:text-lg"
              >
                {loading ? "Sending..." : "Send Message"}
              </button>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Contact;