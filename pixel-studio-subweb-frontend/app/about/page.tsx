import Image from 'next/image';
import Link from 'next/link';

export default function About() {
  const team = [
    {
      name: "Nyra",
      position: "Full-Stack Developer & Technical Architect",
      skills: ["Next.js", "TypeScript", "UI/UX Engineering", "Git Master"],
      avatar: "/img/nyra.jpg",
      bio: "The Heart of Pixel Studio. Turning complex logic into seamless digital art."
    },
    {
      name: "Nova",
      position: "CEO / Founder / Strategic Manager",
      skills: ["Project Oversight", "Brand Vision", "Client Relations", "Founder"],
      avatar: "/img/nova.jpg",
      bio: "The North Star of the studio. Navigating the vision and ensuring every build hits the mark."
    }
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-1000">
      
      {/* Header Section */}
      <header className="border-b-2 border-ocean/10 pb-8">
        <h2 className="text-5xl font-serif font-bold italic text-ocean">The Collective</h2>
        <p className="text-ocean/70 mt-3 text-lg font-light tracking-wide">
          A duo of visionaries crafting the future of the indie web.
        </p>
      </header>

      {/* Team Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {team.map((member, index) => (
          <div key={index} className="group relative bg-white/30 backdrop-blur-sm rounded-[2.5rem] p-8 border border-white/50 shadow-xl hover:shadow-2xl transition-all duration-500">
            
            <div className="flex flex-col items-center text-center space-y-6">
              
              {/* Avatar with Stylized Frame */}
              <div className="relative w-48 h-48 rounded-[2rem] overflow-hidden border-4 border-white shadow-2xl transform group-hover:rotate-2 transition-transform duration-500">
                <Image 
                  src={member.avatar} 
                  alt={`${member.name}'s Avatar`} 
                  fill 
                  className="object-cover transition-all duration-700" // REMOVED GRAYSCALE CLASSES
                />
                {/* Subtle Decorative overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-ocean/10 to-transparent" />
              </div>

              {/* Text Info */}
              <div className="space-y-4">
                <div>
                  <h3 className="text-3xl font-serif font-bold text-ocean tracking-tight">{member.name}</h3>
                  <p className="text-rose-taupe font-bold text-sm uppercase tracking-tighter mt-1">{member.position}</p>
                </div>

                <p className="text-ocean/70 text-sm leading-relaxed italic px-4">
                  "{member.bio}"
                </p>

                {/* Skills Section */}
                <div className="flex flex-wrap justify-center gap-2 pt-2">
                  {member.skills.map((skill) => (
                    <span 
                      key={skill} 
                      className="px-3 py-1 bg-ocean text-lime-accent text-[10px] font-black rounded-full uppercase tracking-widest shadow-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Philosophy Banner */}
      <div className="bg-ocean rounded-[2.5rem] p-10 text-center relative overflow-hidden shadow-2xl">
         <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
         
         <div className="relative z-10 space-y-4">
            <h4 className="text-lime-accent font-serif italic text-2xl">"Code is temporary, Art is forever."</h4>
            <p className="text-white/60 text-sm max-w-lg mx-auto">
              Pixel Studio is more than a corporation; it's a family-run lab where every pixel is placed with intention.
            </p>
         </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-center pt-4">
        <Link href="/">
          <button className="bg-rose-taupe text-white px-10 py-4 rounded-2xl font-bold hover:scale-105 transition-all shadow-lg flex items-center gap-3 group">
            <span className="group-hover:-translate-x-1 transition-transform">←</span>
            RETURN TO GALLERY
          </button>
        </Link>
      </div>
    </div>
  );
}