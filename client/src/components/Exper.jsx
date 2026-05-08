const experiences = [
  {
    company: "WeAreWebsite Designer",
    logo: "/weare.png",
    role: "Frontend Developer Intern",
    duration: "Feb 2026 - April 2026",
    location: "Remote",
    industry: "Web Development",

    description1:
      "Worked on responsive frontend interfaces and modern UI components using React.js and Tailwind CSS while collaborating on real-world client projects.",

    description2:
      "Focused on building scalable and visually clean user experiences with attention to responsiveness, animations, and performance.",
  },

  {
    company: "Thiranex",
    logo: "/thiranex.png",
    role: "Full Stack Development Intern",
    duration: "May 2026 - Present",
    location: "Remote",
    industry: "Software & Cloud",

    description1:
      "Contributed to frontend and backend development tasks while learning industry-level development workflows and deployment practices.",

    description2:
      "Worked with MERN stack technologies and explored cloud concepts, APIs, and scalable application structures.",
  },
];

const Exper = () => {
  return (
    <div id="experience" className="bg-[#f5f5f5] px-4 md:px-6 py-16 md:py-24">

      {/* Top Heading */}
      <h2 className="text-2xl md:text-4xl font-medium text-gray-400 text-center mb-10 md:mb-12 leading-snug">
        Professional{" "}
        <span className="italic text-gray-500">experience</span>
      </h2>

      {/* Border */}
      <div className="max-w-6xl mx-auto px-6">
        <div className="border-t border-gray-400 mb-16"></div>
      </div>

      {/* Main Box */}
      <div
        className="max-w-6xl mx-auto bg-white border border-gray-200
        rounded-[24px] md:rounded-[35px] p-6 md:p-14 shadow-sm"
      >

        {/* Main Heading */}
        <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-gray-700 mb-5">
          Work Timeline
        </h1>

        <div className="border-t border-gray-200 mb-16"></div>

        {/* Experience Cards */}
        <div className="space-y-16 md:space-y-24">

          {experiences.map((exp, index) => (
            <div
              key={index}
              className="grid md:grid-cols-3 gap-10 md:gap-16 items-start"
            >

              {/* LEFT */}
              <div className="text-left">

                {/* Fixed Logo Area */}
                <div className="h-[80px] md:h-[110px] flex items-center mb-6 md:mb-8">
                  <img
                    src={exp.logo}
                    alt={exp.company}
                    className="max-h-full w-auto object-contain"
                  />
                </div>

                {/* Company */}
                <h2 className="text-[24px] md:text-[30px] leading-[28px] md:leading-[30px] font-semibold text-gray-800 mb-4 md:mb-6">
                  {exp.company}
                </h2>

                {/* Duration */}
                <p className="text-gray-500 text-[15px] md:text-[18px]">
                  {exp.duration}
                </p>

              </div>

              {/* MIDDLE */}
              <div className="space-y-5 text-left pt-2">

                <div>
                  <p className="text-gray-400 text-xs uppercase tracking-[2px] mb-3">
                    Position
                  </p>

                  <p className="text-gray-900 text-[17px] md:text-[20px] font-medium leading-[28px] md:leading-[30px]">
                    {exp.role}
                  </p>
                </div>

                <div>
                  <p className="text-gray-400 text-xs uppercase tracking-[2px] mb-3">
                    Location
                  </p>

                  <p className="text-gray-900 text-[20px] font-medium leading-[30px]">
                    {exp.location}
                  </p>
                </div>

                <div>
                  <p className="text-gray-400 text-xs uppercase tracking-[2px] mb-3">
                    Industry
                  </p>

                  <p className="text-gray-900 text-[20px] font-medium leading-[30px]">
                    {exp.industry}
                  </p>
                </div>

              </div>

              {/* RIGHT */}
              <div className="space-y-3 text-left pt-2">

                <p className="text-gray-600 leading-[28px] md:leading-[34px] text-[14px]">
                  {exp.description1}
                </p>

                <p className="text-gray-600 leading-[34px] text-[14px]">
                  {exp.description2}
                </p>

              </div>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
};

export default Exper;