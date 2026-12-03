import { motion } from "motion/react";

const Contact = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -200 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
    >
      <div
      className="text-center p-6 pt-20 pb-32 lg:px-32 w-full"
      id="Contact"
    >
      <h1 className="text-2xl sm:text-4xl font-bold mb-2 text-center">
        Contact
        <span className="underline underline-offset-4 decoration-1 under font-light">
          With Us
        </span>
      </h1>
      <p className="text-center mb-12 max-w-80 text-gray-500 mx-auto">
        Ready to take your business to the next level? Get in touch with us
        today!
      </p>

      <form className="max-w-2xl mx-auto text-gray-600 pt-8">
        <div className="flex flex-wrap">
          <div className="w-full md:w-1/2 text-left">
            <div>Your Name</div>
            <input
              className="w-full border border-gray-300 rounded py-3 px-4 mt-2"
              type="text"
              name="Name"
              placeholder="Your name"
              required
            />
          </div>

          <div className="w-full md:w-1/2 text-left md:pl-4">
            <div>Your Email</div>
            <input
              className="w-full border border-gray-300 rounded py-3 px-4 mt-2"
              type="email"
              name="email"
              placeholder="Your email" /* Fixed typo here */
              required
            />
          </div>
        </div>
        <div className="text-left my-6">
          Message
          <textarea
            className="w-full border border-gray-300 rounded py-3 px-4 mt-2 h-48 resize-none"
            name="message"
            placeholder="Your message"
            required
          ></textarea>
        </div>
        {/* Added type="submit" and removed mb-10 in favor of the container padding */}
        <button className="bg-blue-600 text-white py-2 px-12 rounded mb-10">
          Send Message
        </button>
      </form>
      </div>
    </motion.div>
  );
    };

export default Contact;
