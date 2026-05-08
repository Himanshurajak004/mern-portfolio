import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaNodeJs,
} from "react-icons/fa";

import {
  SiJavascript,
  SiTailwindcss,
  SiMongodb,
  SiMysql,
  SiPython,
  SiExpress,
  SiGithub,
  SiGit,
} from "react-icons/si";

const skills = [
  { name: "HTML", icon: <FaHtml5 /> },
  { name: "CSS", icon: <FaCss3Alt /> },
  { name: "JavaScript", icon: <SiJavascript /> },
  { name: "React", icon: <FaReact /> },
  { name: "Node.js", icon: <FaNodeJs /> },
  { name: "Express", icon: <SiExpress /> },
  { name: "MongoDB", icon: <SiMongodb /> },
  { name: "MySQL", icon: <SiMysql /> },
  { name: "Python", icon: <SiPython /> },
  { name: "Tailwind", icon: <SiTailwindcss /> },
  { name: "Git", icon: <SiGit /> },
  { name: "GitHub", icon: <SiGithub /> },

  { name: "Next.js", text: true },
  { name: "PostgreSQL", text: true },
  { name: "Linux", text: true },
  { name: "AWS", text: true },
  { name: "GCP", text: true },
  { name: "Docker", text: true },
  { name: "Java", text: true },
  { name: "Shell", text: true },
];

const Skills = () => {
  return (
    <div id="skills" className="bg-[#f5f5f5] px-4 md:px-6 py-20">

      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-medium text-gray-400 text-center mb-12">
        Tools & Technologies{" "}
        <span className="italic text-gray-500">
          i work with
        </span>
      </h2>

      {/* Line */}
      <div className="max-w-6xl mx-auto px-2 md:px-6">
        <div className="border-t border-gray-400 mb-14"></div>
      </div>

      {/* Skills Main Box */}
      <div
        className="
        max-w-7xl
        mx-auto
        bg-[#f7f7f7]
        border
        border-gray-200
        rounded-[30px]
        md:rounded-[40px]
        py-8
        md:py-10
        overflow-hidden
        shadow-sm
        "
      >

        {/* First Row */}
        <div
          className="
          flex
          gap-4
          md:gap-6
          animate-marquee
          whitespace-nowrap
          mb-6
          md:mb-8
          px-4
          "
        >

          {[...skills, ...skills].map((skill, index) => (

            <div
              key={index}
              className="
              min-w-[140px]
              md:min-w-[170px]
              h-[150px]
              md:h-[180px]
              bg-white
              border
              border-gray-200
              rounded-2xl
              px-4
              md:px-6
              py-5
              md:py-7
              shadow-sm
              hover:shadow-md
              transition
              duration-300
              flex
              flex-col
              items-center
              justify-center
              "
            >

              {skill.text ? (

                <div className="h-[72px] flex items-center justify-center">
                  <span
                    className="
                    text-[18px]
                    md:text-2xl
                    font-semibold
                    tracking-wide
                    text-gray-700
                    text-center
                    "
                  >
                    {skill.name}
                  </span>
                </div>

              ) : (

                <>
                  <div className="text-4xl md:text-5xl text-gray-700 mb-4">
                    {skill.icon}
                  </div>

                  <p
                    className="
                    text-gray-700
                    font-medium
                    text-sm
                    md:text-base
                    tracking-wide
                    text-center
                    "
                  >
                    {skill.name}
                  </p>
                </>

              )}

            </div>

          ))}

        </div>

        {/* Second Row */}
        <div
          className="
          flex
          gap-4
          md:gap-6
          animate-marquee-reverse
          whitespace-nowrap
          px-4
          "
        >

          {[...skills, ...skills].reverse().map((skill, index) => (

            <div
              key={index}
              className="
              min-w-[140px]
              md:min-w-[170px]
              h-[150px]
              md:h-[180px]
              bg-white
              border
              border-gray-200
              rounded-2xl
              px-4
              md:px-6
              py-5
              md:py-7
              shadow-sm
              hover:shadow-md
              transition
              duration-300
              flex
              flex-col
              items-center
              justify-center
              "
            >

              {skill.text ? (

                <div className="h-[72px] flex items-center justify-center">
                  <span
                    className="
                    text-[18px]
                    md:text-2xl
                    font-semibold
                    tracking-wide
                    text-gray-700
                    text-center
                    "
                  >
                    {skill.name}
                  </span>
                </div>

              ) : (

                <>
                  <div className="text-4xl md:text-5xl text-gray-700 mb-4">
                    {skill.icon}
                  </div>

                  <p
                    className="
                    text-gray-700
                    font-medium
                    text-sm
                    md:text-base
                    tracking-wide
                    text-center
                    "
                  >
                    {skill.name}
                  </p>
                </>

              )}

            </div>

          ))}

        </div>

      </div>

    </div>
  );
};

export default Skills;