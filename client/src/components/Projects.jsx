import { FaGithub } from "react-icons/fa";

// Sample images ..
import img1 from "../assets/event.png";
import img2 from "../assets/AQI.svg";
import img3 from "../assets/blog.svg";
import img4 from "../assets/fraud.svg";

const projects = [
  {
    title: "Eventify-College Management System",
    image: img1,
    github: "https://github.com/Himanshurajak004/Eventify--College-Event-Management-System",
  },
  {
    title: "AQI-Health Risk Predictor",
    image: img2,
    github: "https://github.com/Himanshurajak004/aqi-health-risk-predictor",
  },
  {
    title: "Blog web-App",
    image: img3,
    github: "https://github.com/Himanshurajak004/blog-web-app",
  },
  {
    title: "fraud-detection-expenses",
    image: img4,
    github: "https://github.com/Himanshurajak004/fraud-detection-expenses",
  },
];

const Projects = () => {
  return (
    <div id="projects" className="bg-[#f5f5f5] px-4 md:px-6 py-16 md:py-20">
      <div className="max-w-6xl mx-auto">

        

        <h2 className="text-2xl md:text-4xl font-medium text-gray-400 text-center mb-10 md:mb-12">
  Let’s get to<span className="italic text-gray-500"> my projects</span>
</h2>
<div className="max-w-6xl mx-auto px-6">
  <div className="border-t border-gray-400  mb-10"></div>
</div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">

          {projects.map((p, index) => (
            <div
              key={index}
              className="relative rounded-2xl overflow-hidden group cursor-pointer border border-gray-200"
            >

              {/* Image */}
              <img
                src={p.image}
                alt={p.title}
                className="w-full h-[240px] sm:h-[300px] md:h-[380px] object-cover"
              />

              {/* Blur Overlay */}
              <div className="absolute inset-0 bg-white/30 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition"></div>

              {/* Bottom Content */}
              <div className="absolute bottom-4 left-3 right-3 flex justify-between items-center gap-3">

                <h3 className="bg-gray-100 text-black px-3 py-2 rounded-full font-medium text-xs sm:text-sm md:text-base tracking-wide line-clamp-1">
                  {p.title}
                </h3>

                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-black text-white p-2 rounded-full hover:scale-110 transition flex-shrink-0"
                >
                  <FaGithub size={14} />
                </a>

              </div>

            </div>
          ))}

        </div>
      </div>
    </div>
  );
};

export default Projects;