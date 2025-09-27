import { type LucideIcon, Printer, Camera, Layers, Fingerprint, CreditCard, Smartphone, FilePenLine, Shirt, Heart, Barcode, Flag } from 'lucide-react';

export interface Service {
  title: string;
  description: string;
  icon: LucideIcon;
  price?: string;
}

export const services: Service[] = [
  {
    title: 'Photocopies',
    description: 'High-quality black & white and color copies.',
    icon: Printer,
  },
  {
    title: 'Passport Photos',
    description: 'Instant photos for passports and official documents.',
    icon: Camera,
  },
  {
    title: 'Lamination',
    description: 'Protect important documents with our lamination service.',
    icon: Layers,
  },
  {
    title: 'NIN Enrollment',
    description: 'Official center for National Identification Number enrollment.',
    icon: Fingerprint,
  },
  {
    title: 'Plastic ID Cards',
    description: 'Durable and professional plastic ID card printing.',
    icon: CreditCard,
  },
  {
    title: 'Mobile Recharge',
    description: 'Top-up mobile phone credit for all major networks.',
    icon: Smartphone,
  },
  {
    title: 'Online Registration',
    description: 'Assistance with various online application forms and services.',
    icon: FilePenLine,
  },
  {
    title: 'Custom Printing',
    description: 'Personalized printing on T-shirts, bags, cups, and more.',
    icon: Shirt,
  },
  {
    title: 'Wedding Invitations',
    description: 'Beautifully designed invitation cards for your special day.',
    icon: Heart,
  },
  {
    title: 'Party Barcode Cards',
    description: 'Custom barcode cards for events and parties.',
    icon: Barcode,
  },
  {
    title: 'Banners',
    description: 'Eye-catching banners for all occasions and promotions.',
    icon: Flag,
  },
];
