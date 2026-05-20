/* filepath: src/components/Catalog.tsx */
'use client';

import React, { useState } from 'react';

type BarrioType = 'todos' | 'carrasco' | 'pocitos' | 'punta';

interface Propiedad {
  id: string;
  titulo: string;
  subtitulo: string;
  barrio: string;
  barrioKey: BarrioType;
  precio: string;
  imagen: string;
  metros: string;
  habitaciones: string;
  planoFrente: string;
  planoFondo: string;
  coordenadas: string;
  padronMatriz: string;
  planosSvg: React.ReactNode;
  reporte: {
    catastro: string;
    catastroScore: number;
    titulos: string;
    titulosScore: number;
    tributos: string;
    tributosScore: number;
  };
}

export default function Catalog(): React.JSX.Element {
  const [filter, setFilter] = useState<BarrioType>('todos');
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [mobileActivePlan, setMobileActivePlan] = useState<string | null>(null);

  const propiedades: Propiedad[] = [
    {
      id: 'prop-1',
      titulo: 'Mansión Brutalista',
      subtitulo: 'Carrasco Premium',
      barrio: 'Carrasco, Montevideo',
      barrioKey: 'carrasco',
      precio: 'USD 1.250.000',
      imagen: '/carrasco_luxury.png',
      metros: '420 m²',
      habitaciones: '4 Dorms',
      planoFrente: '← 22.10m Frente →',
      planoFondo: '↕ 45.30m Fondo',
      coordenadas: 'COORD X: 574291.42 // ALT 4.80m',
      padronMatriz: 'PADRÓN 104829',
      planosSvg: (
        <svg viewBox="0 0 100 100" className="w-full h-full stroke-[#C5A85A] fill-none stroke-[1.2]">
          <rect x="20" y="20" width="60" height="50" rx="1" />
          <line x1="20" y1="45" x2="80" y2="45" />
          <circle cx="50" cy="45" r="10" strokeDasharray="2,2" />
          <line x1="50" y1="20" x2="50" y2="70" />
          <text x="23" y="31" className="fill-[#0D2C54]/50 font-mono text-[5.5px] stroke-none font-black tracking-wider">RETIRO FRONT</text>
          <text x="23" y="58" className="fill-[#0D2C54]/50 font-mono text-[5.5px] stroke-none font-black tracking-wider">JARDÍN FONDO</text>
        </svg>
      ),
      reporte: {
        catastro: 'Regularizados por Agrimensura Lomax 2026',
        catastroScore: 100,
        titulos: 'Tracto sucesivo ininterrumpido por 30 años',
        titulosScore: 100,
        tributos: 'Aportes IMM e Impuestos DGI al día',
        tributosScore: 100
      }
    },
    {
      id: 'prop-2',
      titulo: 'Penthouse Ocean View',
      subtitulo: 'Pocitos Skyline',
      barrio: 'Pocitos, Montevideo',
      barrioKey: 'pocitos',
      precio: 'USD 680.000',
      imagen: '/pocitos_luxury.png',
      metros: '185 m²',
      habitaciones: '3 Dorms',
      planoFrente: '← 12.80m Frente →',
      planoFondo: '↕ 18.50m Fondo',
      coordenadas: 'COORD X: 572019.88 // ALT 12.40m',
      padronMatriz: 'PADRÓN 839401',
      planosSvg: (
        <svg viewBox="0 0 100 100" className="w-full h-full stroke-[#C5A85A] fill-none stroke-[1.2]">
          <polygon points="15,15 85,15 85,85 45,85 45,55 15,55" />
          <line x1="45" y1="15" x2="45" y2="55" strokeDasharray="2,2" />
          <line x1="15" y1="55" x2="85" y2="55" />
          <text x="48" y="32" className="fill-[#0D2C54]/50 font-mono text-[5.5px] stroke-none font-black tracking-wider">TERRAZA BALCÓN</text>
          <text x="18" y="72" className="fill-[#0D2C54]/50 font-mono text-[5.5px] stroke-none font-black tracking-wider">LIVING SUITE</text>
        </svg>
      ),
      reporte: {
        catastro: 'Inspeccionado e incorporado sin reformas',
        catastroScore: 100,
        titulos: 'Sucesión judicial inscripta y saneada',
        titulosScore: 100,
        tributos: 'Saneamiento y tasas municipales saldadas',
        tributosScore: 100
      }
    },
    {
      id: 'prop-3',
      titulo: 'Villa de Playa',
      subtitulo: 'José Ignacio Exclusivo',
      barrio: 'José Ignacio, Maldonado',
      barrioKey: 'punta',
      precio: 'USD 2.400.000',
      imagen: '/punta_luxury.png',
      metros: '550 m²',
      habitaciones: '5 Dorms',
      planoFrente: '← 34.50m Frente →',
      planoFondo: '↕ 62.00m Fondo',
      coordenadas: 'COORD X: 618302.11 // ALT 2.10m',
      padronMatriz: 'PADRÓN 294029',
      planosSvg: (
        <svg viewBox="0 0 100 100" className="w-full h-full stroke-[#C5A85A] fill-none stroke-[1.2]">
          <circle cx="50" cy="50" r="35" />
          <polygon points="25,50 50,25 75,50 50,75" strokeDasharray="3,3" />
          <line x1="15" y1="50" x2="85" y2="50" />
          <text x="28" y="42" className="fill-[#0D2C54]/50 font-mono text-[5.5px] stroke-none font-black tracking-wider">RETORNO COSTA</text>
          <text x="28" y="62" className="fill-[#0D2C54]/50 font-mono text-[5.5px] stroke-none font-black tracking-wider">COTA DINÁMICA</text>
        </svg>
      ),
      reporte: {
        catastro: 'Mensura oficial DGC aprobada sin desvíos',
        catastroScore: 100,
        titulos: 'Compraventa libre de hipotecas residuales',
        titulosScore: 100,
        tributos: 'Impuesto de Primaria anual liquidado',
        tributosScore: 100
      }
    }
  ];

  const filteredPropiedades = filter === 'todos' 
    ? propiedades 
    : propiedades.filter(p => p.barrioKey === filter);

  return (
    <section id="catalogo" className="relative px-4 sm:px-8 lg:px-16 py-10 md:py-14 bg-pastel-champagne/30 border-b border-[#0D2C54]/10 overflow-hidden">
      {/* CUADRÍCULA DE PLANOS TÉCNICOS SUTIL Y DENSA */}
      <div className="absolute inset-0 bg-grid-blueprint bg-grid-blueprint-dense opacity-[0.45] pointer-events-none" />

      {/* METADATOS LATERALES FLOTANTES PARA LLENAR ESPACIO EN BLANCO */}
      <div className="absolute left-4 top-1/2 -translate-y-1/2 h-[350px] w-[1px] border-l border-dashed border-[#0D2C54]/10 flex flex-col justify-between pl-3 font-mono text-[7px] text-[#7D6F8D] tracking-widest pointer-events-none select-none hidden xl:flex">
        <span>[ CATASTRO MATRIZ URUGUAY ]</span>
        <span className="rotate-90 origin-left translate-x-1.5">[ SECCIÓN REGISTRAL MONTEVIDEO ]</span>
        <span>ACOTACIÓN MILIMÉTRICA PREVENTIVA</span>
      </div>

      <div className="max-w-7xl mx-auto space-y-10 md:space-y-14 relative z-10">
        
        {/* CABECERA DE SECCIÓN CON DISEÑO EDITORIAL SUPER POTENTE */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 md:gap-10 border-b border-[#0D2C54]/15 pb-6 md:pb-8">
          <div className="space-y-3 md:space-y-4 max-w-2xl text-left">
            <span className="text-[9px] font-mono uppercase tracking-[0.25em] text-[#C5A85A] font-black block">
              PORTAFOLIO EXCLUSIVO CERTIFICADO
            </span>
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase text-[#0D2C54] leading-[0.9] font-title">
              UNIDADES <br className="sm:hidden" />
              <span className="font-luxury italic font-medium tracking-normal text-[#C5A85A] capitalize">
                blindadas
              </span>{' '}
              UY
            </h2>
            <p className="text-xs sm:text-sm text-[#5C626A] leading-relaxed font-light font-sans">
              Propiedades exclusivas sometidas a una rigurosa auditoría notarial, registral y fiscal previa a su publicación. Sin vicios catastrales ni gravámenes ocultos. Transferencia y ocupación garantizada.
            </p>
          </div>

          {/* SELECTORES DE FILTRADO INTERACTIVOS - CARRUSEL DESLIZABLE HASTA SM */}
          <div className="w-full lg:w-auto overflow-x-auto whitespace-nowrap scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0 flex sm:flex-wrap gap-2 pt-2 lg:pt-0">
            {(['todos', 'carrasco', 'pocitos', 'punta'] as const).map((barrio) => (
              <button
                key={barrio}
                type="button"
                onClick={() => setFilter(barrio)}
                className={`px-4 py-3 xs:px-6 xs:py-3.5 font-mono text-[8.5px] xs:text-[9px] uppercase tracking-widest transition-all cursor-pointer font-black rounded-none shrink-0 ${
                  filter === barrio 
                    ? 'bg-[#0D2C54] text-white border-2 border-[#0D2C54] shadow-[4px_4px_0px_#C5A85A]' 
                    : 'border border-[#0D2C54]/15 text-[#5C626A] hover:border-[#0D2C54]/35 bg-white/80 hover:bg-white'
                }`}
              >
                {barrio === 'todos' ? 'Ver Todos' : barrio === 'carrasco' ? 'Carrasco' : barrio === 'pocitos' ? 'Pocitos' : 'José Ignacio'}
              </button>
            ))}
          </div>
        </div>

        {/* GRILLA DE TARJETAS DE PROPIEDADES (DISEÑO MÓVIL ESPECTACULAR: SNAP SCROLL CON GESTO TÁCTIL) */}
        <div className="flex overflow-x-auto gap-6 sm:gap-8 pb-6 snap-x snap-mandatory scrollbar-hide -mx-4 px-4 md:grid md:grid-cols-3 md:gap-8 md:overflow-x-visible md:px-0 md:mx-0">
          {filteredPropiedades.map((prop) => (
            <div 
              key={prop.id}
              onMouseEnter={() => setHoveredCard(prop.id)}
              onMouseLeave={() => setHoveredCard(null)}
              className="snap-center shrink-0 w-[86vw] sm:w-[50vw] md:w-auto bg-[#FCFCFA] border border-[#0D2C54]/12 shadow-premium overflow-hidden transition-all duration-[700ms] hover:-translate-y-3 hover:shadow-[0_30px_70px_-15px_rgba(13,44,84,0.16)] flex flex-col justify-between group rounded-none"
            >
              {/* CONTENEDOR DE IMAGEN CON ZOOM FOTORREALISTA */}
              <div 
                onClick={() => {
                  setMobileActivePlan(mobileActivePlan === prop.id ? null : prop.id);
                }}
                className="relative h-64 overflow-hidden bg-slate-100 cursor-pointer"
              >
                
                {/* PLANO TÉCNICO INTERACTIVE SUPERPUESTO */}
                <div className={`absolute inset-0 bg-[#FAF9F6]/98 z-20 p-5 xs:p-6 flex flex-col justify-between transition-all duration-[600ms] ${
                  hoveredCard === prop.id || mobileActivePlan === prop.id 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-8 pointer-events-none'
                }`}>
                  <div className="flex justify-between items-start border-b border-[#0D2C54]/10 pb-3">
                    <div className="text-left">
                      <p className="text-[7px] font-mono text-[#7D6F8D] uppercase font-black tracking-widest">VISUALIZADOR PREVENTIVO</p>
                      <h4 className="text-xs uppercase font-mono font-black text-[#0D2C54] tracking-wide mt-0.5">{prop.padronMatriz}</h4>
                    </div>
                    <span className="text-[7.5px] font-mono bg-[#2C6E49]/10 text-[#2C6E49] px-2.5 py-1 uppercase font-black tracking-wider">
                      COTEJO FISCAL OK
                    </span>
                  </div>
                  
                  {/* SVG Catastral dinámico */}
                  <div className="w-28 h-28 mx-auto my-1.5 p-1 bg-white border border-[#0D2C54]/8 shadow-inner relative flex items-center justify-center">
                    {prop.planosSvg}
                    {/* Ejes técnicos de plano de mensura */}
                    <div className="absolute top-0 bottom-0 left-1/2 w-[1px] border-l border-dashed border-[#0D2C54]/10 pointer-events-none" />
                    <div className="absolute left-0 right-0 top-1/2 h-[1px] border-t border-dashed border-[#0D2C54]/10 pointer-events-none" />
                  </div>

                  <div className="text-[9px] xs:text-[9.5px] font-mono text-[#5C626A] border-t border-[#0D2C54]/10 pt-3 leading-relaxed text-left">
                    Alineación catastral certificada. Los linderos y metros declarados en la escritura coinciden milimétricamente con el catastro real de Uruguay.
                  </div>
                </div>

                {/* IMAGEN DE LA PROPIEDAD CON ZOOM LENTO */}
                <img 
                  src={prop.imagen} 
                  alt={prop.titulo}
                  className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-110"
                />
                
                {/* CAPA DE DEGRADADO EDITORIAL */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-85 z-10 pointer-events-none" />

                {/* SELLO DE GARANTÍA NOTARIAL LOMAX CON GIRO EN HOVER */}
                <div className="absolute top-4 right-4 bg-white border border-[#C5A85A] px-3.5 py-2.5 flex items-center space-x-2 shadow-md backdrop-blur-md z-10 transition-transform duration-500 group-hover:scale-105 rounded-none">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2C6E49] animate-pulse" />
                  <span className="text-[8px] font-mono font-black uppercase text-[#0D2C54] tracking-[0.18em]">
                    TITULACIÓN PERFECTA
                  </span>
                </div>

                {/* BOTÓN MÓVIL SUTIL PARA ABRIR PLANO CATASTRAL EN MOBILE */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMobileActivePlan(mobileActivePlan === prop.id ? null : prop.id);
                  }}
                  className="absolute top-4 left-4 bg-[#0D2C54]/90 text-[#C5A85A] w-10 h-10 flex items-center justify-center rounded-full border border-white/10 backdrop-blur-md md:hidden z-30 shadow-lg active:scale-90 transition-transform"
                >
                  <svg className="w-5 h-5 stroke-[#C5A85A] fill-none stroke-[2]" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                </button>

                {/* PRECIO Y BARRIO SOBREPUESTOS EN LA FOTO */}
                <div className="absolute bottom-4 left-4 text-white z-10 pointer-events-none text-left">
                  <p className="text-[9px] font-mono uppercase tracking-[0.18em] text-slate-300 font-bold">{prop.barrio}</p>
                  <p className="text-2xl font-black tracking-tight text-white font-mono mt-0.5">{prop.precio}</p>
                </div>

                {/* LÍNEA DE COTA DE CATASTRO SOBRE IMAGEN */}
                <div className="absolute bottom-0 left-0 w-full h-[3.5px] bg-gradient-to-r from-[#C5A85A] via-transparent to-[#C5A85A] opacity-90 z-10" />
              </div>

              {/* CUERPO TÉCNICO DE LA PROPIEDAD */}
              <div className="p-5 xs:p-6 sm:p-8 space-y-5 sm:space-y-6 flex-grow flex flex-col justify-between bg-white relative">
                
                {/* LÍNEAS DE COTAS SUTILES */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-[8.5px] font-mono text-[#7D6F8D] font-black uppercase tracking-wider border-b border-[#0D2C54]/8 pb-3.5">
                    <span>{prop.metros} Cubiertos</span>
                    <span className="text-[#C5A85A] font-bold">{prop.planoFrente}</span>
                    <span>{prop.habitaciones}</span>
                  </div>

                  <div className="space-y-1 text-left">
                    <p className="text-[9.5px] font-mono uppercase text-[#7D6F8D] font-medium tracking-wide">
                      {prop.padronMatriz} // {prop.coordenadas.split(' // ')[0]}
                    </p>
                    <h3 className="text-2xl font-black text-[#0D2C54] uppercase tracking-tighter leading-none font-title group-hover:text-[#C5A85A] transition-colors">
                      {prop.titulo}
                    </h3>
                    <p className="font-luxury italic text-[#C5A85A] text-sm tracking-wide">
                      {prop.subtitulo}
                    </p>
                  </div>
                </div>

                {/* REPORTE DE AUDITORÍA LEGAL NOTARIAL COMPACTO */}
                <div className="border-t border-[#0D2C54]/8 pt-5 space-y-4">
                  <div className="flex items-center justify-between text-[8px] font-mono uppercase text-[#7D6F8D] font-black tracking-widest">
                    <span>[ Certificado de Escribanía LOMAX ]</span>
                    <span className="text-[#2C6E49] font-black flex items-center gap-1.5 bg-[#2C6E49]/5 px-2.5 py-1">
                      <span className="w-1 h-1 rounded-full bg-[#2C6E49] animate-pulse" />
                      AUDITORÍA OK
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-[10px] font-mono gap-2">
                        <span className="text-[#5C626A] shrink-0">Agrimensura / Catastro:</span>
                        <span className="text-[#0D2C54] font-black truncate max-w-[120px] xs:max-w-[170px] sm:max-w-none text-right">{prop.reporte.catastro}</span>
                      </div>
                      <div className="w-full bg-[#0D2C54]/5 h-[3px] rounded-full overflow-hidden">
                        <div className="bg-[#2C6E49] h-full" style={{ width: `${prop.reporte.catastroScore}%` }} />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-[10px] font-mono gap-2">
                        <span className="text-[#5C626A] shrink-0">Tracto Dominial (30a):</span>
                        <span className="text-[#0D2C54] font-black truncate max-w-[120px] xs:max-w-[170px] sm:max-w-none text-right">{prop.reporte.titulos}</span>
                      </div>
                      <div className="w-full bg-[#0D2C54]/5 h-[3px] rounded-full overflow-hidden">
                        <div className="bg-[#2C6E49] h-full" style={{ width: `${prop.reporte.titulosScore}%` }} />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-[10px] font-mono gap-2">
                        <span className="text-[#5C626A] shrink-0">Tributación DGI / IMM:</span>
                        <span className="text-[#0D2C54] font-black truncate max-w-[120px] xs:max-w-[170px] sm:max-w-none text-right">{prop.reporte.tributos}</span>
                      </div>
                      <div className="w-full bg-[#0D2C54]/5 h-[3px] rounded-full overflow-hidden">
                        <div className="bg-[#2C6E49] h-full" style={{ width: `${prop.reporte.tributosScore}%` }} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* BOTÓN DE RESERVA DE VISITA AUDITADA */}
              <div className="px-5 pb-5 xs:px-6 xs:pb-6 sm:px-8 sm:pb-8 bg-white">
                <button 
                  type="button"
                  onClick={() => alert('Reservando tu visita certificada. Un escribano LOMAX redactará la seña blindada bajo el marco legal de la LUC.')}
                  className="w-full py-4 bg-[#0D2C54] hover:bg-[#C5A85A] text-white hover:text-black font-mono text-[9px] uppercase tracking-[0.18em] font-black transition-all cursor-pointer text-center shadow-md hover:shadow-lg border border-[#0D2C54] rounded-none"
                >
                  Agendar Escrituración / Visita
                </button>
              </div>
            </div>
          ))}
        </div>
        
        {/* INDICADOR MÓVIL DE SCROLL CON EFECTO MODERNO */}
        <div className="flex justify-center items-center gap-2.5 md:hidden">
          <span className="w-8 h-0.5 bg-[#0D2C54]/30" />
          <span className="text-[8px] font-mono text-[#7D6F8D] uppercase tracking-widest font-black animate-pulse">
            Desliza horizontalmente para ver portafolio
          </span>
          <span className="w-8 h-0.5 bg-[#0D2C54]/30" />
        </div>

      </div>
    </section>
  );
}
