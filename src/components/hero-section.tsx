import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "@/components/ui/badge";

export default function HeroSection() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-background');
  
  return (
    <section className="relative w-full h-[60vh] md:h-[80vh] flex items-center justify-center text-white">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/40 to-transparent"></div>
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="animate-fade-in-up">
            <Badge variant="destructive" className="text-sm sm:text-base py-2 px-4 shadow-lg">
                Fast Same-Day Service Available
            </Badge>
        </div>
        <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl animate-fade-in-up [animation-delay:0.1s]">
          Your One-Stop Multipurpose Shop
        </h1>
        <p className="mt-6 max-w-3xl mx-auto text-lg text-slate-200 md:text-xl animate-fade-in-up [animation-delay:0.2s]">
          From high-quality photocopies and official documents to online registrations, we provide fast, reliable, and affordable services to meet all your needs.
        </p>
        <div className="mt-10 animate-fade-in-up [animation-delay:0.4s]">
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg shadow-accent/20 hover:shadow-accent/40 transition-shadow duration-300">
            <Link href="#services">Explore Our Services</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
