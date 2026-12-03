import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <div
      className="bg-gray-900 pt-10 overflow-hidden w-full px-4 md:px-20 lg:px-32"
      id="Footer"
    >
      <div className="container mx-auto  md:flex-row flex flex-col">
        <div className="md:w-1/3 w-full mb-8 mb:mb-0">
          <img src={assets.logo_dark} alt="" />
          <p className="text-gray-400 mt-4 text-sm">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Minus
            provident architecto alias rerum. Est incidunt excepturi quibusdam,
            tempora nesciunt earum eos, rerum, ipsam molestias dolorum expedita
            aliquid. Ea, doloribus ex.
          </p>
        </div>
        <div className="md:w-1/5 w-full mb-8 mb:mb-0">
          <h3 className="text-white text-lg font-bold mb-4">Quick Links</h3>
          <ul className="flex flex-col gap-2 text-gray-400">
            <li className="">
              <a href="#Header" className="hover:text-white">
                Home
              </a>
            </li>

            <li className="">
              <a href="#About" className="hover:text-white">
                About
              </a>
            </li>

            <li className="">
              <a href="#Contact" className="hover:text-white">
                Privacy Policy
              </a>
            </li>
          </ul>
        </div>
        <div className="md:w-1/3 w-full">
          <h3 className="text-white text-lg font-bold mb-4">
            Subscribe to Our Newsletter
          </h3>
          <p className="text-gray-400 mb-4 max-w-80">
            Subscribe to our newsletter to receive the latest updates and news.
          </p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-gray-800 text-gray-400 border border-gray-700 md:w-auto p-2 rounded w-full focus:outline-none "
            />
            <button className="text-white px-4 py-2 rounded bg-blue-500">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      <div className="text-gray-500 border-gray-700 border-t py-4 mt-10 text-center">
        Copyright © 2026 Cherifsm_Business. All rights reserved.
      </div>
    </div>
  );
};

export default Footer;
