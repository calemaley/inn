import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'InnovationZ', description: 'Connecting domain experts with innovators' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}
