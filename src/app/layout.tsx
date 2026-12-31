import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { AuthProvider } from '@/components/providers/auth-provider';
import { EmergencyHelpButton } from '@/components/emergency-help-button';

export const metadata: Metadata = {
  title: 'hearMeOut — Student check-ins and journaling',
  icons: { icon: '/hearmeout.svg' },
  applicationName: 'hearMeOut',
  description: 'Explore a student check-in, journal and counselling calendar with an interactive sample account.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;700&family=Inter:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        <AuthProvider>
          {children}
          <Toaster />
          <EmergencyHelpButton />
        </AuthProvider>
      </body>
    </html>
  );
}
