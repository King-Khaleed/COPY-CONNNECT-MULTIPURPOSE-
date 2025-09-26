import Link from "next/link";
import { Copy, Phone, Mail, Clock, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t bg-muted/40">
      <div className="container grid items-center gap-8 px-4 py-12 text-center md:grid-cols-3 md:px-6 md:text-left">
        <div className="flex flex-col items-center md:items-start">
            <div className="flex items-center justify-center space-x-2 md:justify-start">
              <Copy className="h-6 w-6 text-primary" />
              <span className="font-bold font-headline">COPY-CONNECT</span>
            </div>
            <p className="mt-4 text-center text-sm text-muted-foreground md:text-left">
              © {currentYear} COPY-CONNECT. All rights reserved.
            </p>
        </div>
        
        <div className="flex flex-col items-center gap-2 text-sm text-muted-foreground">
          <a href="tel:+2347063633859" className="flex items-center gap-2 hover:text-primary">
            <Phone className="h-4 w-4" />
            <span>+234 706 363 3859</span>
          </a>
          <a href="mailto:contact@copyconnect.com" className="flex items-center gap-2 hover:text-primary">
            <Mail className="h-4 w-4" />
            <span>contact@copyconnect.com</span>
          </a>
        </div>

        <div className="flex flex-col items-center gap-2 text-sm text-muted-foreground md:items-end md:text-right">
            <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-1 flex-shrink-0" />
                <span>Ungwan Uku, Famfon Dan Yobe</span>
            </div>
            <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>Mon - Sat: 8:00 AM - 6:00 PM</span>
            </div>
        </div>

      </div>
    </footer>
  );
}
