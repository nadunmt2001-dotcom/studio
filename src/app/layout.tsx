import type { Metadata } from 'next';
import './globals.css';
import { RoleProvider } from '@/components/providers/RoleProvider';
import { AppShell } from '@/components/layout/AppShell';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'QuestFlow Enterprise | Printer Service Management',
  description: 'Modern enterprise system for I Quest Pvt Ltd',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased selection:bg-primary/20 selection:text-primary">
        <RoleProvider>
          <AppShell>
            {children}
          </AppShell>
          <Toaster />
        </RoleProvider>
      </body>
    </html>
  );
}