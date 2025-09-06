import Hero from "../components/Hero";
import About from "../components/About";
import Services from "../components/Services";
import Gallery from "../components/Gallery";
import Testimonials from "../components/Testimonials";
import BookingForm from "../components/Booking";
import Navbar from "../components/Navbar/Navbar";

export default function Home() {
  return (
    <>
      
      <Hero />
      <About />
      <Services />
      <Gallery />
      <Testimonials />
      <BookingForm />
    </>
  );
}
