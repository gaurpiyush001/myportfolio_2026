// src/app/layout.tsx
import '@/styles/globals.css';
import { Inter, Fira_Code } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const firaCode = Fira_Code({ subsets: ['latin'], variable: '--font-mono' });

export const metadata = {
  title: 'Piyush Gaur | Senior Software Engineer',
  description: 'Portfolio of Piyush Gaur, specialized in LLM-Driven Backend Systems, Search Infrastructure, and Distributed Data Platforms.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${firaCode.variable} font-sans bg-[#0F172A] text-[#F8FAFC] antialiased`}>
        {children}
      </body>
    </html>
  );
}