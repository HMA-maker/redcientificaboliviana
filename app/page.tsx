import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Coordinators } from '@/components/Coordinators';
import { Activities } from '@/components/Activities';
import { Directory } from '@/components/Directory';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { BackToTop } from '@/components/BackToTop';
import { SHOW_PUBLIC_DIRECTORY } from '@/lib/content';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <About />
        <Coordinators />
        <Activities />
        {SHOW_PUBLIC_DIRECTORY && <Directory />}
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
