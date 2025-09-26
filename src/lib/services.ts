import { type LucideIcon, Printer, Camera, Layers, Fingerprint, CreditCard, Smartphone, FilePenLine } from 'lucide-react';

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
    price: 'From ₦50',
  },
  {
    title: 'Passport Photos',
    description: 'Instant photos for passports and official documents.',
    icon: Camera,
    price: 'From ₦1000',
  },
  {
    title: 'Lamination',
    description: 'Protect important documents with our lamination service.',
    icon: Layers,
    price: 'From ₦500',
  },
  {
    title: 'NIN Enrollment',
    description: 'Official center for National Identification Number enrollment.',
    icon: Fingerprint,
    price: 'Official rates',
  },
  {
    title: 'Plastic ID Cards',
    description: 'Durable and professional plastic ID card printing.',
    icon: CreditCard,
    price: 'From ₦2500',
  },
  {
    title: 'Mobile Recharge',
    description: 'Top-up mobile phone credit for all major networks.',
    icon: Smartphone,
    price: 'No extra fees',
  },
  {
    title: 'Online Registration',
    description: 'Assistance with various online application forms and services.',
    icon: FilePenLine,
    price: 'Service fee applies',
  },
];
