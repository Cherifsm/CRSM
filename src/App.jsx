import Header from "./components/Header";
import About from "./components/About";
import Services from "./components/Services";
import Testimonials from "./components/Testimonials";
import Contact from "./components/contact";
import Footer from "./components/Footer";

export const App = () => {
  return (
    <div>
      <Header />
      <About />
      <Services />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
};
export default App;
