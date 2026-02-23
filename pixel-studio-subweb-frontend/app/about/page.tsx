export default function About() {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="border-b-2 border-ocean/10 pb-6">
        <h2 className="text-4xl font-serif font-bold italic">About Me</h2>
        <p className="text-ocean/70 mt-2">Digital artist / Web designer / Hobbyist</p>
      </header>
      <div className="text-lg leading-relaxed space-y-4">
        <p>I build digital ecosystems that balance performance and aesthetics.</p>
        <p>My work is inspired by the textures of the sea and the precision of code.</p>
      </div>
    </div>
  );
}