import { assets, projectsData } from "../assets/assets";
import { useEffect, useState } from "react";
import { motion } from "motion/react";

const Services = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsToShow, setCardsToShow] = useState(1);

  useEffect(() => {
    const updateCardsToShow = () => {
      // Syncing JavaScript breakpoints with Tailwind breakpoints
      if (window.innerWidth >= 1024) {
        setCardsToShow(4); // lg screens
      } else if (window.innerWidth >= 768) {
        setCardsToShow(2); // md screens (Added a tablet view so it looks better!)
      } else {
        setCardsToShow(1); // mobile screens
      }
    };

    updateCardsToShow();

    window.addEventListener("resize", updateCardsToShow);
    return () => {
      window.removeEventListener("resize", updateCardsToShow);
    };
  }, []);

  const nextProject = () => {
    setCurrentIndex((prevIndex) =>
      // Removed "- cardsToShow" so it scrolls all the way to the end
      prevIndex === projectsData.length - 1 ? 0 : prevIndex + 1,
    );
  };

  const prevProject = () => {
    setCurrentIndex((prevIndex) =>
      // Removed "- cardsToShow" here too
      prevIndex === 0 ? projectsData.length - 1 : prevIndex - 1,
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -200 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="container mx-auto py-4 pt-20 px-6 md:px-20 lg:px-32 my-20 w-full overflow-hidden"
      id="Services"
    >
      <h1 className="text-2xl sm:text-4xl font-bold mb-2 text-center">
        Services
        <span className="underline underline-offset-4 decoration-1 under font-light">
          Completed
        </span>
      </h1>
      <p className="text-center text-gray-500 mb-8 max-w-80 mx-auto">
        We offer a wide range of services to meet your needs.
      </p>

      {/* slider buttons */}
      <div className="flex justify-end items-center mb-8">
        <button
          className="bg-gray-200 p-3 rounded mr-2"
          aria-label="Previous Services"
          onClick={prevProject}
        >
          <img src={assets.left_arrow} alt="Previous" />
        </button>

        <button
          className="bg-gray-200 p-3 rounded mr-2"
          aria-label="Next Services"
          onClick={nextProject}
        >
          <img src={assets.right_arrow} alt="Next" />
        </button>
      </div>

      {/* services slider container */}
      <div className="overflow-hidden">
        <div
          /* FIX 1: Removed gap-8 from here so the slider math is perfectly accurate */
          className="flex transition-transform duration-500 ease-in-out"
          style={{
            transform: `translateX(-${(currentIndex * 100) / cardsToShow}%)`,
          }}
        >
          {projectsData.map((project, index) => (
            /* FIX 2: Added px-4 for spacing, and synced w-full md:w-1/2 lg:w-1/4 with the Javascript */
            <div
              key={index}
              className="relative shrink-0 w-full md:w-1/2 lg:w-1/4 px-4"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-auto mb-14"
              />
              <div className="absolute left-0 right-0 bottom-5 flex justify-center">
                <div className="bg-white inline-block w-3/4 px-4 py-2 shadow-md">
                  <h2 className="text-xl font-semibold text-gray-800">
                    {project.title}
                  </h2>
                  <p className="text-gray-500 text-sm">
                    {project.price}
                    <span className="px-1">{project.oldPrice}</span>{" "}
                    {project.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Services;
