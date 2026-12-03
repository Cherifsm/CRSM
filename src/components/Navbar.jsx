import { assets } from "../assets/assets";
import { useState } from "react";
import { useEffect } from "react";

export const Navbar = () => {
  const [showMobileMenu, setshowMobileMenu] = useState(false);
  useEffect(() => {
    if (showMobileMenu) {
      document.body.style.overflow = "hidden"; // Prevent scrolling when mobile menu is open
    } else {
      document.body.style.overflow = "auto"; // Restore scrolling when mobile menu is closed
    }
    return () => {
      document.body.style.overflow = "auto"; // Cleanup on unmount
    };
  }, [showMobileMenu]);

  return (
    <>
      {/* MAIN NAVBAR */}
      <div className="navbar absolute top-0 left-0 w-full z-10">
        <div className="container mx-auto flex justify-between items-center py-4 px-6 md:px-20 lg:px-32 bg-transparent">
          <img src={assets.logo} alt="Logo" />

          <ul className="hidden md:flex gap-7 text-white">
            <li>
              <a href="#Header" className="cursor-pointer hover:text-gray-400">
                Home
              </a>
            </li>
            <li>
              <a href="#About" className="cursor-pointer hover:text-gray-400">
                About
              </a>
            </li>
            <li>
              <a
                href="#Services"
                className="cursor-pointer hover:text-gray-400"
              >
                Services
              </a>
            </li>
            <li>
              <a
                href="#Testimonials"
                className="cursor-pointer hover:text-gray-400"
              >
                Testimonials
              </a>
            </li>
          </ul>

          <button className="hidden md:block bg-white px-8 py-2 rounded-full">
            Sign Up
          </button>

          <img
            onClick={() => setshowMobileMenu(true)}
            src={assets.menu_icon}
            alt="Menu"
            className="md:hidden w-7 cursor-pointer"
          />
        </div>
      </div>

      {/* 
        MOBILE MENU 
        Now completely separated from the .navbar div so it cannot be trapped by parent CSS.
        Added 'h-screen' to guarantee full viewport height.
      */}
      <div
        className={`md:hidden fixed top-0 right-0 h-screen overflow-hidden bg-white transition-all z-50 ${
          showMobileMenu ? "w-full" : "w-0"
        }`}
      >
        <div className="flex justify-end p-6">
          <img
            onClick={() => setshowMobileMenu(false)}
            src={assets.cross_icon}
            alt="Close"
            className="w-6 cursor-pointer"
          />
        </div>

        <ul className="flex flex-col items-center justify-center gap-2 font-medium text-lg mt-5 px-5">
          <a
            onClick={() => setshowMobileMenu(false)}
            href="#Header"
            className="rounded-full inline-block px-4 py-2"
          >
            Home
          </a>
          <a
            onClick={() => setshowMobileMenu(false)}
            href="#About"
            className="rounded-full inline-block px-4 py-2"
          >
            About
          </a>
          <a
            onClick={() => setshowMobileMenu(false)}
            href="#Services"
            className="rounded-full inline-block px-4 py-2"
          >
            Services
          </a>
          <a
            onClick={() => setshowMobileMenu(false)}
            href="#Testimonials"
            className="rounded-full inline-block px-4 py-2"
          >
            Testimonials
          </a>
        </ul>
      </div>
    </>
  );
};
