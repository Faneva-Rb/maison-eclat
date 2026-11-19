import About from "./components/sections/About"
import Contact from "./components/sections/Contact"
import Footer from "./components/layout/Footer"
import Header from "./components/layout/Header"
import Hero from "./components/sections/Hero"
import Reason from "./components/sections/Reason"
import Services from "./components/sections/Services"
import Testimonial from "./components/sections/Testimonial"
import ScrollToTop from "./components/ui/scroll-to-top"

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
