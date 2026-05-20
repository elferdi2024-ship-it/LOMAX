/* filepath: src/components/Logo.tsx */
import React from 'react';

interface LogoProps {
  className?: string;
  showText?: boolean;
  light?: boolean;
}

export default function Logo({ className = "w-12 h-12", showText = true, light = false }: LogoProps): React.JSX.Element {
  return (
    <div className={`flex items-center gap-3.5 select-none ${light ? 'text-white' : 'text-[#0D2C54]'}`}>
      {/* ISOTIPO MONUMENTAL "EL PÓRTICO" (SÚPER LEGIBLE, ARTÍSTICO Y SERIO) */}
      <div className={`relative ${className}`}>
        <svg 
          viewBox="0 0 100 100" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full transform hover:scale-[1.08] hover:-rotate-1 transition-all duration-700 ease-out"
        >
          {/* DEFINICIÓN DE DEGRADADOS METÁLICOS DE ALTA GAMA */}
          <defs>
            {/* Oro Cepillado Satinado (Plano de Luz Directa) */}
            <linearGradient id="lomax-gold-light" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FAF0D7" />
              <stop offset="35%" stopColor="#E2C175" />
              <stop offset="70%" stopColor="#C5A85A" />
              <stop offset="100%" stopColor="#967A32" />
            </linearGradient>

            {/* Oro Viejo Satinado (Plano de Sombra) */}
            <linearGradient id="lomax-gold-dark" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#785F24" />
              <stop offset="60%" stopColor="#967A32" />
              <stop offset="100%" stopColor="#C5A85A" />
            </linearGradient>
            
            {/* Azul Cobalto Notarial (Luz) */}
            <linearGradient id="lomax-navy-light" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#254E80" />
              <stop offset="50%" stopColor="#0D2C54" />
              <stop offset="100%" stopColor="#071930" />
            </linearGradient>

            {/* Azul Cobalto Profundo (Sombra) */}
            <linearGradient id="lomax-navy-dark" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#03080F" />
              <stop offset="60%" stopColor="#081B33" />
              <stop offset="100%" stopColor="#0D2C54" />
            </linearGradient>

            {/* Filtro de Sombra Proyectada de Alta Definición */}
            <filter id="residential-shadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="1.5" dy="3" stdDeviation="2.5" floodColor="#03080F" floodOpacity="0.25" />
            </filter>
          </defs>

          {/* ==========================================
              CUADRÍCULA SUTIL DE AGRIMENSURA E INGENIERÍA
              ========================================== */}
          {/* Círculo de Proporción Áurea de fondo */}
          <circle cx="50" cy="50" r="42" stroke={light ? "rgba(255,255,255,0.06)" : "rgba(13, 44, 84, 0.03)"} strokeWidth="0.5" />
          <circle cx="50" cy="50" r="30" stroke="#C5A85A" strokeWidth="0.75" strokeDasharray="1,4" opacity="0.25" />
          
          {/* Ejes Catastrales Ortogonales Finos */}
          <line x1="10" y1="50" x2="90" y2="50" stroke={light ? "rgba(255,255,255,0.08)" : "rgba(13, 44, 84, 0.04)"} strokeWidth="0.5" strokeDasharray="1,2" />
          <line x1="50" y1="10" x2="50" y2="90" stroke={light ? "rgba(255,255,255,0.08)" : "rgba(13, 44, 84, 0.04)"} strokeWidth="0.5" strokeDasharray="1,2" />

          {/* ==========================================
              GEOMETRÍA DEL PÓRTICO RESIDENCIAL LOMAX
              ========================================== */}
          
          {/* 1. EL TEJADO BRUTALISTA A DOS AGUAS (CASA INCONFUNDIBLE) */}
          <g filter="url(#residential-shadow)">
            <path 
              d="M 18 40 L 50 16 L 82 40 L 82 48 L 50 24 L 18 48 Z" 
              fill="url(#lomax-gold-light)" 
            />
          </g>

          {/* 2. LA 'L' MASIVA DE CIMENTACIÓN (COLUMNA E CIMENTACIÓN IZQUIERDA) */}
          <g filter="url(#residential-shadow)">
            {/* Cuerpo de la L en azul cobalto con corte diagonal abajo */}
            <path 
              d="M 26 44 L 36 44 L 36 68 L 54 68 L 54 78 L 26 78 Z" 
              fill="url(#lomax-navy-light)" 
            />
          </g>

          {/* 3. EL PILAR DERECHO DE SOPORTE (AZUL COBALTO COMPLEMENTARIO) */}
          <g filter="url(#residential-shadow)">
            <path 
              d="M 64 44 L 74 44 L 74 78 L 64 78 Z" 
              fill="url(#lomax-navy-dark)" 
            />
          </g>

          {/* 4. EL VÉRTICE DE DISEÑO DE LA 'M' (O GOLD INTERNO DE UNIÓN CATASTRAL) */}
          <g filter="url(#residential-shadow)">
            <path 
              d="M 45 44 L 50 53 L 55 44 L 50 35 Z" 
              fill="url(#lomax-gold-light)" 
            />
          </g>

          {/* ==========================================
              DETALLES DE MEDICIÓN TÉCNICA E IMAGEN SERIA
              ========================================== */}
          {/* Delimitadores Catastrales de Agrimensor (Cotas de extremo) */}
          <path d="M 50 2 L 50 8" stroke="#C5A85A" strokeWidth="1" strokeLinecap="round" />
          <path d="M 50 92 L 50 98" stroke="#C5A85A" strokeWidth="1" strokeLinecap="round" />
          <path d="M 2 50 L 8 50" stroke="#C5A85A" strokeWidth="1" strokeLinecap="round" />
          <path d="M 92 50 L 98 50" stroke="#C5A85A" strokeWidth="1" strokeLinecap="round" />

          {/* Puntos de Medición de Ángulos del Plano */}
          <circle cx="26" cy="44" r="1.2" fill="#C5A85A" />
          <circle cx="74" cy="44" r="1.2" fill="#0D2C54" />
          <circle cx="50" cy="53" r="1.2" fill="#C5A85A" />
          <circle cx="26" cy="78" r="1.2" fill="#C5A85A" />
          <circle cx="74" cy="78" r="1.2" fill="#0D2C54" />

          {/* Coordenadas Geográficas Reales de Uruguay */}
          <text x="53" y="14" fill="#C5A85A" fontSize="2.8" fontFamily="monospace" fontWeight="900" letterSpacing="0.08" opacity="0.65">34°53'S</text>
          <text x="53" y="89" fill="#C5A85A" fontSize="2.8" fontFamily="monospace" fontWeight="900" letterSpacing="0.08" opacity="0.65">56°11'W</text>
        </svg>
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
