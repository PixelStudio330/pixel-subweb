import Image from 'next/image';

export default function Home() {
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
            <div className="absolute inset-0 bg-ocean/80 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-center items-center p-6">
              <p className="text-lime-accent text-sm font-bold uppercase mb-2">Tech Stack</p>
              <span className="text-white text-[10px] border border-white/20 px-2 py-1 rounded">Next.js + Tailwind</span>
            </div>
          </div>
          <h3 className="text-xl font-bold">Candy Cloud Delivery</h3>
        </div>

        {/* Project 2: Pawsky */}
        <div className="group space-y-4">
          <div className="relative aspect-video bg-white/50 rounded-2xl overflow-hidden border border-ocean/5 shadow-md group-hover:shadow-2xl transition-all">
            <Image src="/img/pawsky.jpg" alt="Pet Shop" fill className="object-cover group-hover:scale-110 transition-all duration-700" />
            <div className="absolute inset-0 bg-rose-taupe/90 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-center items-center p-6">
              <p className="text-white text-sm font-bold uppercase mb-2">Tech Stack</p>
              <span className="text-white text-[10px] border border-white/20 px-2 py-1 rounded">TypeScript + Framer</span>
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