import type { Metadata } from 'next';
import '@/styles/globals.css';
import { LayoutClient } from '@/components/layout/LayoutClient';

export const metadata: Metadata = {
  title: 'CloudQube – AI-Powered Salesforce Consulting',
  description:
    'Next-generation Salesforce consulting powered by advanced AI. Deploy your portal in minutes, not months. No contracts. No surprises.',
  keywords: [
    'Salesforce',
    'Consulting',
    'AI',
    'Implementation',
    'Portal',
    'Enterprise',
  ],
  authors: [{ name: 'CloudQube' }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head />
      <body>
        <LayoutClient>{children}</LayoutClient>
      </body>
    </html>
  );
}


