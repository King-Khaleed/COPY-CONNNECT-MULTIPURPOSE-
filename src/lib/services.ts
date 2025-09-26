import { type LucideIcon, Printer, Camera, Layers, Fingerprint, CreditCard, Smartphone, FilePenLine } from 'lucide-react';

export interface Service {
  title: string;
  description: string;
  icon: LucideIcon;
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
];
