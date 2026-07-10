import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import About from "../components/About/About";
import Services from "../components/Services/Services";
import WhyChooseUs from "../components/WhyChooseUs/WhyChooseUs";
import Commitment from "../components/Commitment/Commitment";
import ContactStrip from "../components/ContactStrip/ContactStrip";
import Footer from "../components/Footer/Footer";

import FadeIn from "../components/Common/FadeIn";

function Home() {
  return (
    <>
      <Navbar />

      <FadeIn><Hero /></FadeIn>
      <FadeIn><About /></FadeIn>
      <FadeIn><Services /></FadeIn>
      <FadeIn><WhyChooseUs /></FadeIn>
      <FadeIn><Commitment /></FadeIn>
      <FadeIn><ContactStrip /></FadeIn>

      <Footer />
    </>
  );
}

export default Home;