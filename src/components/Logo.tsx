/* filepath: src/components/Logo.tsx */
import React from 'react';
import Image from 'next/image';

interface LogoProps {
  className?: string;
  showText?: boolean;
  light?: boolean;
}

export default function Logo({ className = "w-12 h-12", showText = true, light = false }: LogoProps): React.JSX.Element {
  return (
    <div className={`flex items-center gap-3.5 select-none ${light ? 'text-white' : 'text-[#0D2C54]'}`}>
      {/* ISOTIPO MONUMENTAL DE ULTRA-LUJO (OPTIMIZADO CON NEXT/IMAGE PARA MÁXIMA NITIDEZ E INFINITO PERFORMANCE LCP) */}
      <div className={`relative ${className}`}>
        <Image 
          src="/logo.png" 
          alt="LOMAX Proptech Premium" 
          fill
          sizes="(max-width: 768px) 48px, 64px"
          priority
          className="object-contain transform hover:scale-[1.08] hover:-rotate-1 transition-all duration-700 ease-out"
          style={light ? { filter: 'brightness(0) invert(1) drop-shadow(0 2px 8px rgba(255,255,255,0.15))' } : { filter: 'drop-shadow(0 4px 12px rgba(13,44,84,0.06))' }}
        />
      </div>

      {/* TEXTO DE MARCA CON FONT DE ALTA ELEGANCIA EDITORIAL */}
      {showText && (
        <div className="flex flex-col text-left">
          <span className={`text-xl sm:text-2xl font-black tracking-[0.08em] uppercase font-sans leading-none ${light ? 'text-white' : 'text-[#0D2C54]'}`}>
            LO<span className="text-[#C5A85A] font-extrabold">MAX</span>
          </span>
          <span className={`text-[6.5px] font-mono uppercase tracking-[0.32em] font-black mt-1.5 leading-none ${light ? 'text-[#C5A85A] opacity-90' : 'text-[#7D6F8D]'}`}>
            Proptech Premium UY
          </span>
        </div>
      )}
    </div>
  );
}

