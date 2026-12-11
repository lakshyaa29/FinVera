import type { Metadata } from 'next';
import { Space_Grotesk, Inter } from 'next/font/google';
import './globals.css';
import { UserStateProvider } from '../context/UserStateContext';
import { AITutorProvider } from '../context/AITutorContext';
import { AIChatPanel } from '../components/ai/AIChatPanel';
import { AITutorButton } from '../components/ai/AITutorButton';
import { ThemeProvider } from '../components/theme/ThemeProvider';

const spaceGrotesk = Space_Grotesk({
  variable: '--font-space-grotesk',
  subsets: ['latin'],
  display: 'swap',
});

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'FinVera — Master Money & Simulated Investing',
  description:
    'Learn money by doing. Master cash flow, banking, credit, and investing with bite-sized lessons, interactive financial engines, and simulated portfolio practice.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning className={`${spaceGrotesk.variable} ${inter.variable} h-full antialiased`}>
      <head><script dangerouslySetInnerHTML={{ __html: `(function(){var t='system';try{t=localStorage.getItem('finvera-theme')||'system'}catch(e){}document.documentElement.dataset.theme=t==='dark'||(t!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches)?'dark':'light'})()` }} /></head>
      <body className="min-h-full flex flex-col bg-[var(--bg)] text-[var(--ink)] font-sans selection:bg-[var(--lime)] selection:text-[var(--ink)]">
        <ThemeProvider><UserStateProvider>
          <AITutorProvider>
            {children}
            {/* Global AI tutor — floats on every page */}
            <AITutorButton />
            <AIChatPanel />
          </AITutorProvider>
        </UserStateProvider></ThemeProvider>
      </body>
    </html>
  );
}
