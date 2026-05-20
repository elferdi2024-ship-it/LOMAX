/* filepath: src/components/BentoGrid.tsx */
import React from 'react';

export default function BentoGrid(): React.JSX.Element {
  return (
    <section id="auditoria" className="relative px-4 sm:px-8 lg:px-16 py-10 md:py-14 bg-pastel-sage/40 border-y border-[#0D2C54]/10 overflow-hidden">
      {/* CUADRÍCULA DE PLANOS TÉCNICOS SUTIL Y DENSA */}
      <div className="absolute inset-0 bg-grid-blueprint bg-grid-blueprint-dense opacity-[0.5] pointer-events-none" />

      {/* MARCAS TÉCNICAS EN LAS INTERSECCIONES DEL PLANO */}
      <div className="absolute top-10 left-10 font-mono text-[7px] text-[#7D6F8D]/50 pointer-events-none select-none hidden md:block">
        + PT_ALIGN: MVD_S04 // GRID MASTER 2026 // CATASTRO LOMAX
      </div>
      <div className="absolute bottom-10 right-10 font-mono text-[7px] text-[#7D6F8D]/50 pointer-events-none select-none hidden md:block">
        + SYS_LOCK: DGR_SEC4 // VERIFICACIÓN REGISTRAL OK // BLINDAJE
      </div>

      <div className="max-w-7xl mx-auto space-y-10 md:space-y-12 relative z-10">
        
        {/* TITULADO EDITORIAL SUPER POTENTE */}
        <div className="max-w-2xl space-y-3 text-left">
          <span className="text-[9px] font-mono uppercase tracking-[0.25em] text-[#C5A85A] font-black block">
            FILTRO DE BLINDAJE DE ALTA PRECISIÓN
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight uppercase text-[#0D2C54] leading-[0.95] font-title">
            Los Cuatro Pilares <br />
            de la{' '}
            <span className="font-luxury italic font-normal tracking-normal text-[#C5A85A] capitalize">
              certeza
            </span>{' '}
            legal
          </h2>
          <p className="text-xs sm:text-sm text-[#5C626A] font-light leading-relaxed font-sans">
            Cada propiedad en LOMAX pasa por un riguroso análisis preventivo y una auditoría de títulos previa al listado. Desglosamos los pilares notariales que eliminan por completo el riesgo de tu transacción en el Uruguay.
          </p>
        </div>

        {/* BENTO GRID ASIMÉTRICO ENRIQUECIDO */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 xs:gap-6 md:gap-8">
          
          {/* CARD 1 - CATASTRO - ANCHA (col-span-2) */}
          <div className="shadow-premium shadow-premium-hover md:col-span-2 p-5 xs:p-6 sm:p-10 bg-[#FCFCFA] border border-[#0D2C54]/12 group flex flex-col justify-between relative overflow-hidden rounded-none text-left">
            {/* Cota técnica del plano en la tarjeta */}
            <div className="absolute left-0 top-0 w-full h-1 border-t border-dashed border-[#0D2C54]/15 pointer-events-none" />
            <div className="absolute right-4 top-4 font-mono text-[7px] text-slate-400 font-black tracking-widest">[ METROS DECLARADOS ]</div>

            <div className="absolute top-0 right-0 w-52 h-52 opacity-[0.035] group-hover:opacity-[0.09] pointer-events-none transform translate-x-12 -translate-y-12 group-hover:scale-110 group-hover:rotate-6 transition-all duration-700">
              <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-[#0D2C54] stroke-[1.2]">
                <line x1="0" y1="50" x2="100" y2="50" />
                <line x1="50" y1="0" x2="50" y2="100" />
                <circle cx="50" cy="50" r="35" />
                <rect x="25" y="25" width="50" height="50" strokeDasharray="3,3" />
              </svg>
            </div>
            
            <div className="space-y-4 sm:space-y-6">
              <div className="text-[9px] font-mono text-[#C5A85A] font-black tracking-[0.2em]">[ 01 / CATASTRO & PLANOS ]</div>
              <h3 className="text-2xl font-black tracking-tight text-[#0D2C54] group-hover:text-[#C5A85A] transition-colors uppercase leading-none font-title">
                Planos de Obra Regularizados
              </h3>
              <p className="text-xs sm:text-sm text-[#5C626A] leading-relaxed font-light font-sans max-w-xl">
                Evitamos multas millonarias por reformas no declaradas o invasión de retiros obligatorios. Nuestro equipo de ingenieros y agrimensores coteja cada metro cuadrado construido con los archivos de la Dirección Nacional de Catastro oficial, garantizando de antemano el cumplimiento municipal absoluto en Montevideo y Maldonado.
              </p>
            </div>
            
            <div className="mt-8 sm:mt-12 pt-5 sm:pt-6 border-t border-[#0D2C54]/8 flex items-center justify-between text-[10px] font-mono text-[#7D6F8D]">
              <span className="font-bold">Validación de Planos Oficial</span>
              <span className="text-[#2C6E49] font-black flex items-center gap-1.5 bg-[#2C6E49]/5 px-2.5 py-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2C6E49] animate-pulse" />
                Cotejado y Aprobado 100%
              </span>
            </div>
          </div>

          {/* CARD 2 - SUCESIONES - ALTA (col-span-1) */}
          <div className="shadow-premium shadow-premium-hover p-5 xs:p-6 sm:p-10 bg-[#FCFCFA] border border-[#0D2C54]/12 group flex flex-col justify-between relative overflow-hidden rounded-none text-left">
            {/* Cota técnica del plano en la tarjeta */}
            <div className="absolute left-0 top-0 w-full h-1 border-t border-dashed border-[#0D2C54]/15 pointer-events-none" />
            <div className="absolute right-4 top-4 font-mono text-[7px] text-slate-400 font-black tracking-widest">[ HISTORIAL 30a ]</div>

            <div className="space-y-4 sm:space-y-6">
              <div className="text-[9px] font-mono text-[#C5A85A] font-black tracking-[0.2em]">[ 02 / SUCESIONES COMPLEX ]</div>
              <h3 className="text-2xl font-black tracking-tight text-[#0D2C54] group-hover:text-[#C5A85A] transition-colors uppercase leading-none font-title">
                Estudio del Tracto Sucesorio
              </h3>
              <p className="text-xs sm:text-sm text-[#5C626A] leading-relaxed font-light font-sans">
                Rastreamos el historial de dominio y propiedad por tres décadas. Herencias complejas, herederos ocultos o cesiones previas de derechos posesorios quedan resueltos de antemano por nuestro equipo notarial certificado.
              </p>
            </div>

            {/* Micro-visualización del árbol de transmisión en SVG */}
            <div className="py-4 sm:py-6 opacity-50 group-hover:opacity-90 transition-opacity duration-500">
              <svg viewBox="0 0 120 40" className="w-full h-10 stroke-[#0D2C54] stroke-[1] fill-none">
                <circle cx="20" cy="20" r="4.5" className="fill-[#0D2C54]" />
                <line x1="24.5" y1="20" x2="45.5" y2="20" />
                <circle cx="50" cy="20" r="4.5" className="fill-[#C5A85A]" />
                <line x1="54.5" y1="20" x2="75.5" y2="20" />
                <circle cx="80" cy="20" r="4.5" className="fill-[#2C6E49]" />
                <path d="M 50 15.5 L 50 8 L 80 8 L 80 15.5" strokeDasharray="2,2" />
              </svg>
            </div>

            <div className="pt-5 sm:pt-6 border-t border-[#0D2C54]/8 flex items-center justify-between text-[10px] font-mono text-[#7D6F8D]">
              <span className="font-bold">Tracto Sucesorio UY</span>
              <span className="text-[#2C6E49] font-black bg-[#2C6E49]/5 px-2 py-1">Libre de Litigios</span>
            </div>
          </div>

          {/* CARD 3 - TRIBUTOS (col-span-1) */}
          <div className="shadow-premium shadow-premium-hover p-5 xs:p-6 sm:p-10 bg-[#FCFCFA] border border-[#0D2C54]/12 group flex flex-col justify-between relative overflow-hidden rounded-none text-left">
            {/* Cota técnica del plano en la tarjeta */}
            <div className="absolute left-0 top-0 w-full h-1 border-t border-dashed border-[#0D2C54]/15 pointer-events-none" />
            <div className="absolute right-4 top-4 font-mono text-[7px] text-slate-400 font-black tracking-widest">[ IMPUESTOS OK ]</div>

            <div className="space-y-4 sm:space-y-6">
              <div className="text-[9px] font-mono text-[#C5A85A] font-black tracking-[0.2em]">[ 03 / TRIBUTOS & MUNICIPAL ]</div>
              <h3 className="text-2xl font-black tracking-tight text-[#0D2C54] group-hover:text-[#C5A85A] transition-colors uppercase leading-none font-title">
                Deudas Cero en Línea
              </h3>
              <p className="text-xs sm:text-sm text-[#5C626A] leading-relaxed font-light font-sans">
                Bloqueamos cualquier surprise arancelaria previa al cierre. Verificamos la Contribución Inmobiliaria, el Impuesto de Primaria y la Tarifa de Saneamiento en tiempo real ante las Intendencias y DGI.
              </p>
            </div>

            <div className="pt-5 sm:pt-6 border-t border-[#0D2C54]/8 flex items-center justify-between text-[10px] font-mono text-[#7D6F8D]">
              <span className="font-bold">Saneamiento Fiscal</span>
              <span className="text-[#2C6E49] font-black bg-[#2C6E49]/5 px-2 py-1 flex items-center gap-1">
                Deuda $0 Garantizada
              </span>
            </div>
          </div>

          {/* CARD 4 - SEÑAS BLINDADAS - ANCHA (col-span-2) */}
          <div className="shadow-premium shadow-premium-hover md:col-span-2 p-5 xs:p-6 sm:p-10 bg-[#FCFCFA] border border-[#0D2C54]/12 group flex flex-col justify-between relative overflow-hidden rounded-none text-left">
            {/* Cota técnica del plano en la tarjeta */}
            <div className="absolute left-0 top-0 w-full h-1 border-t border-dashed border-[#0D2C54]/15 pointer-events-none" />
            <div className="absolute right-4 top-4 font-mono text-[7px] text-slate-400 font-black tracking-widest">[ CUENTA ESCROW ]</div>

            <div className="absolute top-0 right-0 w-64 h-64 opacity-[0.025] group-hover:opacity-[0.07] pointer-events-none transform translate-x-16 -translate-y-16 group-hover:scale-105 transition-all duration-700">
              <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-[#2C6E49] stroke-[1.2]">
                <rect x="15" y="15" width="70" height="70" rx="8" />
                <path d="M50 30 L50 70 M30 50 L70 50" />
                <circle cx="50" cy="50" r="22" />
              </svg>
            </div>

            <div className="space-y-4 sm:space-y-6">
              <div className="text-[9px] font-mono text-[#C5A85A] font-black tracking-[0.2em]">[ 04 / CONTRATOS & GARANTÍA ]</div>
              <h3 className="text-2xl font-black tracking-tight text-[#0D2C54] group-hover:text-[#C5A85A] transition-colors uppercase leading-none font-title">
                Garantía de Señas y Blindaje LUC
              </h3>
              <p className="text-xs sm:text-sm text-[#5C626A] leading-relaxed font-light font-sans max-w-xl">
                Protegemos tu inversión bajo el marco legal de la Ley de Urgente Consideración. Las señas y depósitos en garantía permanecen en una cuenta Escrow o en custodia notarial segura hasta que la escribanía aprueba los certificados registrales al 100%, blindando tu dinero ante cualquier contingencia.
              </p>
            </div>
            
            <div className="mt-8 sm:mt-12 pt-5 sm:pt-6 border-t border-[#0D2C54]/8 flex items-center justify-between text-[10px] font-mono text-[#7D6F8D]">
              <span className="font-bold">Marco Jurídico Asegurado</span>
              <span className="text-[#2C6E49] font-black bg-[#2C6E49]/5 px-2.5 py-1">Escrow Notarial / Blindaje LUC</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
