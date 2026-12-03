import { Navbar } from "./Navbar";
import headerImg from "/src/assets/header_img.png"; // Direct import from src/assets/

const Header = () => {
  return (
    <div
      className="relative min-h-screen mb-4 bg-cover bg-center flex flex-col justify-between w-full overflow-hidden"
      style={{
        backgroundImage: `url(${headerImg})`,
      }}
      id="Header"
    >
      <Navbar />

      <div className=" container text-center mx-auto py-4 px-6 md:px-20 lg:px-32 text-white">
        <h2 className="text-5xl sm:text-6xl md:text-[82px] inline-block max-w-3xl font-semibold pt-12">
          Explore homes that fit your dreams
        </h2>
        <div className="space-x-6 mt-12">
          <a href="#Projects" className="border border-white px-6 py-2 rounded">
            Projects
          </a>
          <a href="#Contact" className="bg-blue-500 px-6 py-2 rounded">
            Contact Us
          </a>
        </div>
      </div>
    </div>
  );
};

export default Header;
