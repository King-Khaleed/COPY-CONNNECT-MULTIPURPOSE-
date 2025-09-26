"use client";

import Link from "next/link";
import { useState } from "react";
import { Copy, Menu, X, Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { name: "Services", href: "#services" },
    { name: "Pricing", href: "#pricing" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Copy className="h-6 w-6 text-primary" />
            <span className="font-bold font-headline">COPY-CONNECT</span>
          </Link>
        </div>

        <nav className="hidden items-center space-x-6 text-sm font-medium md:flex">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="flex flex-1 items-center justify-end space-x-2">
          <Button asChild variant="outline" size="sm" className="hidden sm:flex">
            <a href="tel:+2347063633859">
              <Phone className="mr-2 h-4 w-4" />
              +234 706 363 3859
            </a>
          </Button>
          <div className="md:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full max-w-xs p-0">
                  <div className="flex h-full flex-col">
                    <SheetHeader className="p-6 pb-2">
                      <SheetTitle className="flex items-center space-x-2 text-left">
                        <Copy className="h-6 w-6 text-primary" />
                        <span className="font-bold font-headline">COPY-CONNECT</span>
                      </SheetTitle>
                    </SheetHeader>
                    <nav className="mt-6 flex flex-col space-y-2 px-6">
                      {navItems.map((item) => (
                        <Link
                          key={item.name}
                          href={item.href}
                          className="text-lg font-medium transition-colors hover:text-primary py-2"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </nav>
                    <div className="mt-auto flex flex-col gap-2 border-t p-6">
                       <Button asChild variant="outline" size="lg">
                          <a href="tel:+2347063633859">
                            <Phone className="mr-2 h-4 w-4" />
                            Call Us
                          </a>
                        </Button>
                        <Button asChild size="lg">
                           <a href="https://wa.me/2347063633859" target="_blank" rel="noopener noreferrer">
                              <MessageCircle className="mr-2 h-4 w-4" />
                              WhatsApp
                           </a>
                        </Button>
                    </div>
                  </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
