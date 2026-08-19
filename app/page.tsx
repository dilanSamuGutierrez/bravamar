import SmoothScroll from "@/components/SmoothScroll";
import Preloader from "@/components/Preloader";
import ScrollProgress from "@/components/ScrollProgress";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Guestbook from "@/components/Guestbook";
import SplitTension from "@/components/SplitTension";
import OriginZoom from "@/components/OriginZoom";
import Giratoria from "@/components/Giratoria";
import Reserva from "@/components/Reserva";
import AmbienceReviews from "@/components/AmbienceReviews";
import Pizarra from "@/components/Pizarra";
import Faq from "@/components/Faq";
import Cierre from "@/components/Cierre";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import BackToTop from "@/components/BackToTop";

export default function Page() {
  return (
    <>
      <SmoothScroll />
      <Preloader />
      <ScrollProgress />
      <Nav />

      <main>
        <Hero />
        <Guestbook />
        <SplitTension />
        <OriginZoom />
        <Giratoria />
        <Reserva />
        <AmbienceReviews />
        <Pizarra />
        <Faq />
        <Cierre />
      </main>

      <Footer />
      <WhatsAppButton />
      <BackToTop />
    </>
  );
}
