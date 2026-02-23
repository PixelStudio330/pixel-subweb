"use client";

import { useState, useRef, useEffect } from 'react';
import './globals.css';
import Image from 'next/image';
import Link from 'next/link';
import SparkleTrail from './components/SparkleTrail';
import GlitchOverlay from './components/GlitchOverlay';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const mainSiteUrl = "https://pixel-studio-opal.vercel.app/";
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [isGlitched, setIsGlitched] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Audio Distortion Logic
  useEffect(() => {
    if (audioRef.current) {
      // When glitched, the music plays slightly slower/warped
      audioRef.current.playbackRate = isGlitched ? 0.85 : 1.0;
    }
  }, [isGlitched]);

  const toggleAudio = async () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        try {
          audioRef.current.volume = 0.5; 
          await audioRef.current.play();
          setIsPlaying(true);
        } catch (error) {
          console.error("Shrimp playback failed:", error);
        }
      }
    }
  };

  return (
    <html lang="en">
      <body className="min-h-screen flex items-center justify-center p-4 md:p-8 relative">
        <GlitchOverlay isActive={isGlitched} />

        <div className="bg-ocean p-6 md:p-10 rounded-[2.5rem] shadow-2xl max-w-6xl w-full flex flex-col gap-8 relative overflow-hidden">
          <SparkleTrail />

          <audio ref={audioRef} src="/audio/shrimp.mp4" loop preload="auto" />

          {/* Header Section */}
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
            <nav className="flex flex-col gap-4 w-full lg:w-1/5">
              <Link href="/about" className="block w-full">
                <button className="w-full bg-lime-accent text-ocean py-5 rounded-2xl font-bold shadow-lg transform hover:-translate-y-1 transition-all active:scale-95 text-xs uppercase tracking-widest">About Us</button>
              </Link>
              <Link href="/" className="block w-full">
                <button className="w-full bg-violet border-2 border-white/40 text-lime-accent py-5 rounded-2xl font-bold hover:bg-white/20 transition-all active:scale-95 text-xs uppercase tracking-widest">Home</button>
              </Link>
              <Link href="/process" className="block w-full">
                <button className="w-full bg-rose-taupe text-white py-5 rounded-2xl font-bold shadow-lg transform hover:-translate-y-1 transition-all active:scale-95 text-xs uppercase tracking-widest">How We Work</button>
              </Link>

              {/* SHRIMP AUDIO CONTROL */}
              <button 
                onClick={toggleAudio}
                className={`flex items-center justify-between px-4 py-3 rounded-xl border-2 transition-all duration-500 ${
                  isPlaying ? 'bg-white text-ocean border-lime-accent' : 'bg-ocean/40 text-lime-accent border-white/10'
                }`}
              >
                <div className="flex flex-col items-start text-left">
                  <span className="text-[7px] uppercase tracking-[0.2em] opacity-60">Studio Ambience</span>
                  <span className="text-[10px] font-black uppercase tracking-widest">
                    {isPlaying ? '🦐 Shrimp Core' : 'Muted'}
                  </span>
                </div>
                <div className="flex gap-0.5 items-end h-4 w-6">
                  <div className={`w-1 bg-current transition-all duration-300 ${isPlaying ? 'animate-bounce h-4' : 'h-1'}`} />
                  <div className={`w-1 bg-current transition-all duration-300 ${isPlaying ? 'animate-bounce h-2' : 'h-1'}`} />
                  <div className={`w-1 bg-current transition-all duration-300 ${isPlaying ? 'animate-bounce h-3' : 'h-1'}`} />
                </div>
              </button>

              {/* UNHINGED BUTTON: DON'T CLICK ME */}
              <button 
                onClick={() => setIsGlitched(!isGlitched)}
                className={`px-4 py-3 rounded-xl border-2 font-mono text-[12px] tracking-tighter transition-all shadow-lg ${
                  isGlitched 
                  ? 'bg-lime-accent text-ocean/90 border-white animate-pulse shadow-[0_0_20px_rgba(239,68,68,0.5)]' 
                  : 'bg-violet text-lime-accent border-rose-taupe hover:bg-lime-accent hover:text-ocean'
                }`}
              >
                {isGlitched ? 'You have the survival instinct of a half eaten strawberry 🥀' : ' DON\'T CLICK ME'}
              </button>

              {/* Live Feed Screen */}
              <div className="flex flex-col gap-2 mt-2">
                <p className="text-lime-accent text-[9px] uppercase tracking-[0.2em] text-center font-bold opacity-70">Live Lab Feed</p>
                <a href={mainSiteUrl} target="_blank" rel="noopener noreferrer" className="group relative aspect-video w-full bg-ocean/20 rounded-xl overflow-hidden border-2 border-white/10 shadow-lg hover:border-lime-accent/50 transition-all cursor-pointer">
                  <iframe src={mainSiteUrl} className="w-[400%] h-[400%] origin-top-left scale-[0.25] pointer-events-none opacity-85 group-hover:opacity-100 transition-opacity duration-500" title="Main Site Preview" />
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent group-hover:from-white/10 transition-colors" />
                </a>
                <a href={mainSiteUrl} target="_blank" rel="noopener noreferrer" className="block bg-lime-accent text-ocean py-4 rounded-xl font-black text-center text-[10px] uppercase tracking-wider hover:brightness-110 transition-all">Visit Main Lab →</a>
              </div>
            </nav>

            <div className="bg-lime-accent flex-grow lg:w-4/5 rounded-[2rem] p-8 md:p-12 text-ocean shadow-inner min-h-[500px]">
              {children}
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}