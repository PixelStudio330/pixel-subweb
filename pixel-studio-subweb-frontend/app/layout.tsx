import './globals.css';
import Image from 'next/image';
import Link from 'next/link';
import SparkleTrail from './components/SparkleTrail';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const mainSiteUrl = "https://pixel-studio-opal.vercel.app/";

  return (
    <html lang="en">
      <body className="min-h-screen flex items-center justify-center p-4 md:p-8">
        <div className="bg-ocean p-6 md:p-10 rounded-[2.5rem] shadow-2xl max-w-6xl w-full flex flex-col gap-8 relative overflow-hidden">
          <SparkleTrail />

          {/* Header Section (Static) */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-center">
            <div className="lg:col-span-3 rounded-3xl overflow-hidden border-2 border-lime-accent/10 shadow-2xl">
              <Image src="/img/hero.jpg" alt="Marine Hero" width={1600} height={500} className="object-cover h-64 w-full" priority />
            </div>
            <div className="flex flex-col text-lime-accent space-y-2">
              <h1 className="text-5xl font-serif font-bold tracking-tight">Welcome To <span className="text-white italic">Pixel Studio</span></h1>
              <p className="text-lg opacity-90 font-light">Digital Artist & Developer</p>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Left Navigation (Static) */}
            <nav className="flex flex-col gap-4 w-full lg:w-1/5">
              <Link href="/about" className="block w-full">
                <button className="w-full bg-lime-accent text-ocean py-5 rounded-2xl font-bold shadow-lg transform hover:-translate-y-1 transition-all active:scale-95">ABOUT US</button>
              </Link>
              <Link href="/" className="block w-full">
                <button className="w-full bg-violet border-2 border-white/40 text-lime-accent py-5 rounded-2xl font-bold hover:bg-white/20 transition-all active:scale-95">HOME</button>
              </Link>
              <Link href="/process" className="block w-full">
                <button className="w-full bg-rose-taupe text-white py-5 rounded-2xl font-bold shadow-lg transform hover:-translate-y-1 transition-all active:scale-95">HOW WE WORK</button>
              </Link>

              {/* Live Feed Screen (Static) */}
              <div className="mt-auto pt-6 flex flex-col gap-2">
                <p className="text-lime-accent text-[10px] uppercase tracking-widest text-center font-bold opacity-70">Live Lab Feed</p>
                <div className="relative aspect-video w-full bg-black rounded-xl overflow-hidden border-4 border-ocean">
                  <iframe src={mainSiteUrl} className="w-[400%] h-[400%] origin-top-left scale-[0.25] pointer-events-none" title="Main Site Preview" />
                </div>
                <a href={mainSiteUrl} target="_blank" className="block mt-3 bg-lime-accent text-ocean py-5 rounded-2xl font-black text-center text-sm">Visit Main Lab →</a>
              </div>
            </nav>

            {/* THE BILLBOARD (This is the only part that changes) */}
            <div className="bg-lime-accent flex-grow lg:w-4/5 rounded-[2rem] p-8 md:p-12 text-ocean shadow-inner">
              {children}
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}