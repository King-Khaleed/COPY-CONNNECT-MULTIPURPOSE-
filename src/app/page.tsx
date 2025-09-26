import Header from '@/components/header';
import HeroSection from '@/components/hero-section';
import ServiceCatalog from '@/components/service-catalog';
import ContactForm from '@/components/contact-form';
import Footer from '@/components/footer';
import { Card } from '@/components/ui/card';
import FloatingParticles from '@/components/floating-particles';
import ScrollAnimator from '@/components/scroll-animator';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <FloatingParticles />
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <ScrollAnimator>
          <ServiceCatalog />
        </ScrollAnimator>
        <section id="contact" className="w-full py-16 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <ScrollAnimator>
              <div className="mx-auto max-w-3xl text-center">
                <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
                  Get In Touch
                </h2>
                <p className="mt-4 text-muted-foreground md:text-xl/relaxed">
                  Have a question or need a custom service? Drop us a line, and we'll get back to you as soon as possible.
                </p>
              </div>
            </ScrollAnimator>
            <ScrollAnimator>
              <div className="mx-auto mt-12 max-w-xl">
                <Card className="p-6 md:p-8">
                  <ContactForm />
                </Card>
              </div>
            </ScrollAnimator>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
