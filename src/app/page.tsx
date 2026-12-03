import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import Trust from "@/components/sections/Trust";
import Catalog from "@/components/sections/Catalog";
import Branding from "@/components/sections/Branding";
import { About, Why } from "@/components/sections/WhyAbout";
import Gallery from "@/components/sections/Gallery";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import { ProductDialog, QuoteDialog } from "@/components/sections/Dialogs";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Trust />
        <Catalog />
        <Branding />
        <Why />
        <About />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <ProductDialog />
      <QuoteDialog />
    </>
  );
}
