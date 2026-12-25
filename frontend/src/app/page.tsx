import {
  Navbar,
  HeroSection,
  StudioSection,
  ProgramsSection,
  EventsSection,
  TestimonialsSection,
  ContactSection,
  Footer,
} from '@/features/landing';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <StudioSection />
        <ProgramsSection />
        <EventsSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
