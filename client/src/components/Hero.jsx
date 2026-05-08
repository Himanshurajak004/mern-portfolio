import profile from "../assets/profile.png";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Hero = () => {
  return (
    <div className="bg-[#f5f5f5] min-h-screen pt-40  pt-28 md:pt-40">

      <div className="max-w-7xl mx-auto px-6 px-5 md:px-6">

        {/* Profile Image */}
        <img
  src={profile}
  alt="profile"
  className="w-24 h-24 md:w-32 md:h-32 rounded-2xl object-cover mb-4"
/>

        {/* Small Text */}
        <p className="text-gray-500 text-left text-base md:text-lg mb-5">
          BCA Student | DevOps | MERN 
          <span className="inline-block w-2 h-2 bg-green-500 rounded-full ml-2"></span>
        </p>

        {/* Heading */}
        <h1 className="text-[24px] md:text-[42px] text-left font-medium text-gray-500 leading-relaxed md:leading-relaxed max-w-3xl">
          <span className="italic">Hello</span> I am <span className="text-gray-500 font-semibold">Himanshu Rajak</span>, 
          a developer driven by building scalable applications and solving real-world problems.
        </h1>
        <div className="mt-6">
  <div className="mt-6 flex items-center gap-4 md:gap-5 flex-wrap">
  <a
    href="/Resume.pdf"
    target="_blank"
    rel="noreferrer"
    className="inline-block text-sm font-medium text-gray-900 border border-gray-500 px-5 py-2 rounded-full hover:text-orange-500 transition"
  >
    View Resume
  </a>

   <a
    href="https://www.linkedin.com/in/himanshu-rajak-81963a326"
    target="_blank"
    rel="noreferrer"
    className="w-10 h-10 flex items-center justify-center border  border-gray-500 rounded-full hover:text-orange-500 transition"
  >
    <FaLinkedin className="text-gray-700 hover:scale-110 transition text-lg" />
  </a>
  <a
    href="https://github.com/Himanshurajak004"
    target="_blank"
    rel="noreferrer"
    className="w-10 h-10 flex items-center justify-center border border-gray-500 rounded-full hover:text-orange-500 transition"
  >
    <FaGithub className="text-gray-700 hover:scale-110 transition text-lg" />
  </a>
  
</div>
</div>

      

      </div>

      <div className="flex justify-end mt-16 md:mt-24 pr-2 md:pr-10">
  <div className="text-gray-600 font-medium text-lg">
    ↓ work
  </div>
</div>


    </div>

    
  );
};

export default Hero;