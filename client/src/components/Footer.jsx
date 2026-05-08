const Footer = () => {
  return (

    <div className="bg-[#f5f5f5] px-4 md:px-6 py-12 md:py-16">

      {/* Top Divider */}
      <div className="border-t border-gray-200 my-10"></div>

      <div className="max-w-6xl mx-auto">

        {/* Top Section */}
        <div
          className="
          flex
          flex-col
          md:flex-row
          justify-between
          items-start
          gap-10
          "
        >

          {/* Left */}
          <div className="text-left">

            <h3
              className="
              text-gray-500
              font-medium
              italic
              mb-4
              text-base
              md:text-xl
              "
            >
              Himanshu's Portfolio
            </h3>

            <ul
              className="
              space-y-2
              text-gray-600
              text-sm
              "
            >

              <li className="hover:text-orange-500 cursor-pointer transition">
                <a href="#projects">Projects</a>
              </li>

              <li className="hover:text-orange-500 cursor-pointer transition">
                <a href="#experience">Experience</a>
              </li>

              <li className="hover:text-orange-500 cursor-pointer transition">
                <a href="#skills">Skills</a>
              </li>

              <li className="hover:text-orange-500 cursor-pointer transition">
                <a href="#contact">Contact</a>
              </li>

            </ul>

          </div>

          {/* Right */}
          <div className="text-left md:text-right">

            <p
              className="
              text-gray-500
              mb-2
              md:mb-3
              text-sm
              md:text-base
              "
            >
              Lets Work together
            </p>

            <p
              className="
              text-gray-700
              text-lg
              md:text-2xl
              font-medium
              break-all
              "
            >
              rajakhimanshu.006@gmail.com
            </p>

          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 my-10"></div>

        {/* Bottom */}
        <p
          className="
          text-center
          text-gray-500
          text-xs
          md:text-sm
          leading-relaxed
          "
        >
          Built with Tailwind ☕ & React.js
        </p>

      </div>

    </div>
  );
};

export default Footer;