import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  const mainSiteProjectsUrl = "https://pixel-studio-opal.vercel.app/projects";

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <header className="border-b-2 border-ocean/10 pb-6">
        <h2 className="text-4xl font-serif font-bold italic">Project Spotlight</h2>
        <p className="text-ocean/70 mt-2">A curated selection of our recent digital builds.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Project 1: Candy Cloud */}
        <div className="group space-y-4">
          <div className="relative aspect-video bg-white/50 rounded-2xl overflow-hidden border border-ocean/5 shadow-md group-hover:shadow-2xl transition-all">
            <Image src="/img/sugar.jpg" alt="Cafe Delivery" fill className="object-cover group-hover:scale-110 transition-all duration-700" />
            
            {/* HOVER OVERLAY */}
            <div className="absolute inset-0 bg-ocean/90 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-center items-center p-6 text-center">
              <p className="text-lime-accent text-[10px] font-black uppercase tracking-widest mb-2">Tech Stack</p>
              <div className="flex gap-2 mb-6">
                <span className="text-white text-[10px] border border-white/20 px-2 py-1 rounded">Next.js</span>
                <span className="text-white text-[10px] border border-white/20 px-2 py-1 rounded">Tailwind</span>
              </div>
              
              <a 
                href={mainSiteProjectsUrl} 
                target="_blank" 
                className="bg-lime-accent text-ocean px-5 py-2 rounded-full text-xs font-bold hover:scale-105 transition-transform"
              >
                VIEW MORE →
              </a>
            </div>
          </div>
          <h3 className="text-xl font-bold">Candy Cloud Delivery</h3>
        </div>

        {/* Project 2: Pawsky */}
        <div className="group space-y-4">
          <div className="relative aspect-video bg-white/50 rounded-2xl overflow-hidden border border-ocean/5 shadow-md group-hover:shadow-2xl transition-all">
            <Image src="/img/pawsky.jpg" alt="Pet Shop" fill className="object-cover group-hover:scale-110 transition-all duration-700" />
            
            {/* HOVER OVERLAY */}
            <div className="absolute inset-0 bg-rose-taupe/95 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-center items-center p-6 text-center">
              <p className="text-white text-[10px] font-black uppercase tracking-widest mb-2">Tech Stack</p>
              <div className="flex gap-2 mb-6">
                <span className="text-white text-[10px] border border-white/20 px-2 py-1 rounded">TypeScript</span>
                <span className="text-white text-[10px] border border-white/20 px-2 py-1 rounded">Framer</span>
              </div>

              <a 
                href={mainSiteProjectsUrl} 
                target="_blank" 
                className="bg-white text-rose-taupe px-5 py-2 rounded-full text-xs font-bold hover:scale-105 transition-transform shadow-lg"
              >
                VIEW MORE →
              </a>
            </div>
          </div>
          <h3 className="text-xl font-bold">Pawsky-Wawsky Pet Shop</h3>
        </div>
      </div>

      <article className="prose prose-ocean max-w-none pt-6 border-t border-ocean/10">
        <p className="text-lg leading-relaxed">
          This billboard serves as the visual bridge between my creative experiments and corporate engineering.
        </p>
      </article>
    </div>
  );
}