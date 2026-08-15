import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'NamopuritatWebsite',
  description: 'NmprtWebsie',
  keywords: ['Namo', 'Puritat Kampamai', 'ภูริทัต คำพมัย', '9namo', 'NMPRT', 'AI', '3D Modeling', 'Video Editing', 'Graphic Design'],
  authors: [{ name: 'Puritat Kampamai (Namo)' }],
  openGraph: {
    title: 'Puritat Kampamai (Namo) | www.namopuritat.online',
    description: 'Personal Portfolio - ภูริทัต คำพมัย (นะโม)',
    url: 'https://www.namopuritat.online',
    siteName: 'Namopuritat Online',
    images: [
      {
        url: 'https://img2.pic.in.th/IMG_20260506_215331.png',
        width: 800,
        height: 800,
        alt: 'Puritat Kampamai Profile',
      },
    ],
    locale: 'th_TH',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;500;600;700&family=Orbitron:wght@500;700;900&family=Prompt:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#0a0a0f] text-slate-100 antialiased min-h-screen selection:bg-purple-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}
