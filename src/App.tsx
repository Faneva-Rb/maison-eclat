import About from "./components/section/About"
import Contact from "./components/section/Contact"
import Footer from "./components/section/Footer"
import Header from "./components/section/Header"
import Hero from "./components/section/Hero"
import Reason from "./components/section/Reason"
import Services from "./components/section/Service"
import ScrollToTop from "./components/ui/scroll-to-top"
import Testimonial from "./components/section/Testimonial"


function App() {

  return (
    <div>
      <Header />
      <Hero />
      <About />
      <Services />
      <Reason />
      <Testimonial />
      <Contact />
      <Footer />
      <ScrollToTop />

    </div>

  )
}

export default App
