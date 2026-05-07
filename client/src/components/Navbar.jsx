const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full bg-[#f5f5f5] border-b border-gray-300 z-50">

      <div className="max-w-6xl mx-auto px-6 flex justify-between items-center py-4">

        {/* Logo */}
        <h1 className="text-lg font-semibold text-gray-800">
         
        </h1>

        {/* Nav Links */}
        <ul className="flex gap-8 text-gray-600 text-lg">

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
    </nav>
  );
};

export default Navbar;