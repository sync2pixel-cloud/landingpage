import './globals.css';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { Providers } from './providers';
const jakarta = Plus_Jakarta_Sans({ 
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
});

export const metadata = {
  title: 'Sync2Tech - Elegant Business Solutions',
  description: 'Where innovation meets elegance. Transform your business with sophisticated software solutions.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={jakarta.className}> <Providers>{children}</Providers></body>
    </html>
  );
}