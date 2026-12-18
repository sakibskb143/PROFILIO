import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'MD SAKIB — Computer Science & Web Developer',
  description: 'Portfolio of MD SAKIB, a Computer Science and Engineering student and web developer from Chattogram, Bangladesh.',
  keywords: ['MD Sakib','web developer','Next.js','React','Chattogram','portfolio'],
  openGraph: { title: 'MD SAKIB — Developer Portfolio', description: 'Computer Science & Engineering student building thoughtful web experiences.', type: 'website' }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
