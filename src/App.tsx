import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Packages from '@/components/Packages';
import Gallery from '@/components/Gallery';
import Process from '@/components/Process';
import InquiryForm from '@/components/InquiryForm';
import Testimonials, { Footer } from '@/components/Testimonials';

export default function App() {
  return (
    <div className="min-h-screen bg-ivory">
      <Header />
      <main>
        <Hero />
        <Packages />
        <Gallery />
        <Process />
        <InquiryForm />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
