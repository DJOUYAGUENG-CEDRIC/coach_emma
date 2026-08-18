import './globals.css';

export const metadata = {
  title: 'Coach Emma',
  description: 'Coach en pronostics sportifs — Code promo TPXA',
  icons: {
    icon: '/emma.jpeg',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  viewportFit: 'cover',
  interactiveWidget: 'resizes-content',
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
