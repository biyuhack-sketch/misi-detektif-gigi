import type { Metadata } from 'next';
import './globals.css';
import SmoothScroll from '@/components/SmoothScroll';
export const metadata: Metadata = { title:'Misi Detektif Gigi | Media Pembelajaran', description:'Ayo temukan ide pokok dan ide pendukung!' };
export default function RootLayout({children}:{children:React.ReactNode}){ return <html lang="id"><body><SmoothScroll/>{children}</body></html> }
