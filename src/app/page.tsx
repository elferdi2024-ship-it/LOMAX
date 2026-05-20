/* filepath: src/app/page.tsx */
'use client';

import React, { useState } from 'react';
import Hero from '@/components/Hero';
import BentoGrid from '@/components/BentoGrid';
import LegalPlans from '@/components/LegalPlans';
import Catalog from '@/components/Catalog';
import Simulator from '@/components/Simulator';
import AuditModal from '@/components/AuditModal';
import Logo from '@/components/Logo';

export default function LomaxMasterLanding(): React.JSX.Element {
  const [isAuditOpen, setIsAuditOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#FAF9F6] text-[#1A1D20] selection:bg-[#C5A85A] selection:text-white antialiased paper-grain overflow-hidden">
      
      {/* CUADRÍCULA DE PLANO DE ARQUITECTURA DE FONDO (DISEÑO PRO-MAX CON REJILLA DENSA) */}
      <div className="absolute inset-0 bg-grid-blueprint bg-grid-blueprint-dense opacity-[0.45] pointer-events-none z-0" />
      
      {/* CÍRCULOS DE GRADIENTE CINÉTICO FLOTANTE DE FONDO */}
      <div className="absolute top-[8%] right-[-10%] w-[650px] h-[650px] rounded-full bg-gradient-to-tr from-[#C5A85A]/12 to-[#7D6F8D]/15 blur-[140px] pointer-events-none z-0 animate-blob-slow" />
      <div className="absolute top-[40%] left-[-12%] w-[800px] h-[800px] rounded-full bg-gradient-to-br from-[#0D2C54]/12 to-[#7D6F8D]/8 blur-[180px] pointer-events-none z-0 animate-blob-reverse" />
      <div className="absolute bottom-[10%] right-[-5%] w-[600px] h-[600px] rounded-full bg-gradient-to-l from-[#C5A85A]/10 to-[#0D2C54]/5 blur-[130px] pointer-events-none z-0" />

      {/* EJE VERTICAL DE COTAS CATASTRALES */}
      <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[1px] border-l border-dashed border-[#0D2C54]/8 pointer-events-none z-0 hidden lg:block select-none" />

      {/* ACOTACIONES TÉCNICAS Y LEYENDAS CATASTRALES LATERALES */}
      <div className="absolute left-6 top-[20%] h-[500px] border-l-2 border-dashed border-[#0D2C54]/15 flex flex-col justify-between pl-4 font-mono text-[8px] text-[#7D6F8D] tracking-widest select-none pointer-events-none hidden xl:flex z-10">
        <span className="rotate-90 origin-left translate-x-2 font-black text-[#0D2C54]/60">[ ESCALA CATASTRAL MVD 1:150 ]</span>
        <span>CORD X: 574291.42 // ALT 4.80m</span>
        <span>LINDERO NORTE: LIMITANTE REGISTRAL</span>
        <span>TRACTO DOMINIO [ 100% PERFECTO ]</span>
      </div>
      <div className="absolute right-6 top-[40%] h-[500px] border-r-2 border-dashed border-[#0D2C54]/15 flex flex-col justify-between pr-4 font-mono text-[8px] text-[#7D6F8D] tracking-widest select-none pointer-events-none text-right hidden xl:flex z-10">
        <span className="font-black text-[#0D2C54]/60">[ CATASTRO FISCAL - SECCIONAL 08 ]</span>
        <span>PADRÓN MATRIZ REGISTRAL 104829</span>
        <span>FRENTE OFICIAL EDIFICADO: 18.20m</span>
        <span className="-rotate-90 origin-right -translate-x-2 font-black text-[#C5A85A]">REVISIÓN LEGAL EXENTA DE LITIGIOS</span>
      </div>

      {/* BRÚJULA DE DIBUJO TÉCNICO EN EL FONDO LATERAL */}
      <div className="absolute left-[-150px] top-[1200px] opacity-[0.05] pointer-events-none select-none animate-compass-spin z-0 hidden lg:block">
        <svg width="450" height="450" viewBox="0 0 100 100" className="stroke-[#0D2C54] fill-none stroke-[0.3]">
          <circle cx="50" cy="50" r="45" />
          <circle cx="50" cy="50" r="40" strokeDasharray="1,2" />
          <line x1="50" y1="5" x2="50" y2="95" />
          <line x1="5" y1="50" x2="95" y2="50" />
          <polygon points="50,5 53,47 50,50 47,47" className="fill-[#0D2C54]" />
          <polygon points="50,95 53,53 50,50 47,53" className="fill-[#C5A85A]" />
          <text x="48" y="14" className="font-mono text-[5px] fill-[#0D2C54] stroke-none font-black">N</text>
          <text x="48" y="90" className="font-mono text-[5px] fill-[#0D2C54] stroke-none font-black">S</text>
        </svg>
      </div>

      <div className="absolute right-[-150px] top-[2600px] opacity-[0.05] pointer-events-none select-none animate-compass-spin z-0 hidden lg:block" style={{ animationDirection: 'reverse' }}>
        <svg width="450" height="450" viewBox="0 0 100 100" className="stroke-[#0D2C54] fill-none stroke-[0.3]">
          <circle cx="50" cy="50" r="45" />
          <circle cx="50" cy="50" r="40" strokeDasharray="2,3" />
          <line x1="50" y1="5" x2="50" y2="95" />
          <line x1="5" y1="50" x2="95" y2="50" />
          <polygon points="50,5 53,47 50,50 47,47" className="fill-[#C5A85A]" />
          <polygon points="50,95 53,53 50,50 47,53" className="fill-[#0D2C54]" />
          <text x="48" y="14" className="font-mono text-[5px] fill-[#0D2C54] stroke-none font-black">N</text>
          <text x="48" y="90" className="font-mono text-[5px] fill-[#0D2C54] stroke-none font-black">S</text>
        </svg>
      </div>

      {/* CONTENIDO PRINCIPAL */}
      <main className="relative z-10">
        {/* COMPONENTE HERO EDITORIAL CINEMATOGRÁFICO */}
        <Hero onOpenAudit={() => setIsAuditOpen(true)} />

        {/* CINTA DE TRANSACCIONES CERTIFICADAS */}
        <div className="relative py-4.5 bg-[#0D2C54] text-white border-y border-[#C5A85A]/50 overflow-hidden z-20 shadow-[0_10px_30px_rgba(13,44,84,0.15)]">
          <div className="flex whitespace-nowrap animate-marquee font-mono text-[9px] uppercase tracking-[0.18em] gap-20 select-none font-black">
            <span className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
              [CERTIFICADO LOMAX 104829/MVD] CARRASCO, MONTEVIDEO — VALOR: USD 1.250.000 — CIERRE EN 48HS SIN CONTINGENCIAS
            </span>
            <span className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
              [CERTIFICADO LOMAX 839401/MVD] POCITOS, MONTEVIDEO — VALOR: USD 680.000 — CERO DEUDA MUNICIPAL Y CERO EMBARGOS
            </span>
            <span className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
              [CERTIFICADO LOMAX 294029/MAL] JOSÉ IGNACIO, MALDONADO — VALOR: USD 2.400.000 — PLANOS TOTALMENTE REGULARIZADOS
            </span>
            <span className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
              [CERTIFICADO LOMAX 581938/MVD] PUNTA CARRETAS, MONTEVIDEO — VALOR: USD 590.000 — TRACTO SUCESIVO 100% PERFECTO
            </span>
            {/* Duplicado para loop sin cortes */}
            <span className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
              [CERTIFICADO LOMAX 104829/MVD] CARRASCO, MONTEVIDEO — VALOR: USD 1.250.000 — CIERRE EN 48HS SIN CONTINGENCIAS
            </span>
            <span className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
              [CERTIFICADO LOMAX 839401/MVD] POCITOS, MONTEVIDEO — VALOR: USD 680.000 — CERO DEUDA MUNICIPAL Y CERO EMBARGOS
            </span>
            <span className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
              [CERTIFICADO LOMAX 294029/MAL] JOSÉ IGNACIO, MALDONADO — VALOR: USD 2.400.000 — PLANOS TOTALMENTE REGULARIZADOS
            </span>
          </div>
        </div>

        {/* COMPONENTE BENTO GRID (FILTROS LEGALES CON LOOK BLUEPRINT) */}
        <BentoGrid />

        {/* SECCIÓN INTERACTIVA DE PLANES DE AUDITORÍA Y BLINDAJE NOTARIAL */}
        <LegalPlans />

        {/* SEGUNDA MARQUESINA DE CERTIFICACIÓN MUNICIPAL PRE-APROBADA */}
        <div className="relative py-3.5 bg-[#FCFCFA] text-[#0D2C54] border-y border-[#0D2C54]/15 overflow-hidden z-20">
          <div className="flex whitespace-nowrap animate-marquee font-mono text-[8.5px] uppercase tracking-[0.2em] gap-24 select-none font-bold" style={{ animationDirection: 'reverse', animationDuration: '45s' }}>
            <span>[ DGR INSC: L.18.293 ] CERO AFECTACIONES HIPOTECARIAS REGISTRADAS EN PLATAFORMA</span>
            <span>•</span>
            <span>[ IMM CATASTRO ] ALINEACIÓN DE COTAS Y LINDEROS VALIDADA POR AGRIMENSURA LOMAX</span>
            <span>•</span>
            <span>[ ACREDITACIÓN DGI ] LIBRE DE IMPUESTOS A LA ENAJENACIÓN ACTIVO EN MONTEVIDEO</span>
            <span>•</span>
            <span>[ DGR INSC: L.18.293 ] CERO AFECTACIONES HIPOTECARIAS REGISTRADAS EN PLATAFORMA</span>
            <span>•</span>
            <span>[ IMM CATASTRO ] ALINEACIÓN DE COTAS Y LINDEROS VALIDADA POR AGRIMENSURA LOMAX</span>
          </div>
        </div>

        {/* PORTAFOLIO DE PROPIEDADES CERTIFICADAS INTERACTIVAS */}
        <Catalog />

        {/* COMPONENTE SIMULADOR INTERACTIVO JURÍDICO */}
        <Simulator />
      </main>

      {/* MODAL DE AUDITORÍA CATASTRAL INTERACTIVA */}
      <AuditModal isOpen={isAuditOpen} onClose={() => setIsAuditOpen(false)} />

      {/* ==================== FOOTER REFINADO DE ALTA GAMA ==================== */}
      <footer className="bg-[#0D2C54] border-t border-[#0D2C54]/20 pt-24 pb-40 px-6 lg:px-16 text-white relative overflow-hidden z-10">
        {/* Fondo decorativo de sutil malla técnica */}
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.035)_1.5px,transparent_1.5px)] bg-[size:2.5rem_2.5rem] opacity-70 pointer-events-none" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-16 text-sm text-[#7D6F8D] relative z-10">
          <div className="md:col-span-5 space-y-6">
            <Logo light={true} className="w-10 h-10" showText={true} />
            <p className="text-xs text-slate-300 max-w-sm leading-relaxed font-light font-mono">
              La evolución del corretaje inmobiliario en el Uruguay. Reducción drástica de riesgos transaccionales mediante ingeniería avanzada de datos notariales y pre-certificaciones registrales preventivas en línea.
            </p>
          </div>
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs uppercase font-mono text-white tracking-widest font-black">Garantías Locales</h4>
            <ul className="space-y-2 text-xs font-mono text-slate-300">
              <li className="hover:text-[#C5A85A] transition-colors cursor-pointer">✓ Cumplimiento Normativo LUC</li>
              <li className="hover:text-[#C5A85A] transition-colors cursor-pointer">✓ Validaciones Catastrales</li>
              <li className="hover:text-[#C5A85A] transition-colors cursor-pointer">✓ Certificaciones de Escribanía</li>
            </ul>
          </div>
          <div className="md:col-span-4 space-y-4 font-mono text-xs md:text-right text-slate-300">
            <h4 className="text-xs uppercase text-white tracking-widest font-black">Sede Central</h4>
            <p>Montevideo, Uruguay</p>
            <p className="text-[#C5A85A] font-bold text-sm">info@lomax.com.uy</p>
          </div>
        </div>

        {/* MARGEN INFERIOR AMPLIO QUE DEJA RESPIRAR EL DISEÑO */}
        <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center text-xs font-mono text-slate-400 gap-4 relative z-10">
          <p>&copy; {new Date().getFullYear()} LOMAX Proptech UY. Todos los derechos reservados.</p>
          <div className="flex space-x-8">
            <button onClick={() => setIsAuditOpen(true)} className="hover:text-[#C5A85A] transition-colors bg-transparent border-none cursor-pointer">
              Auditoría Notarial
            </button>
            <a href="#" className="hover:text-[#C5A85A] transition-colors">Términos del Servicio</a>
          </div>
        </div>
      </footer>

      {/* BOTTOM NAVIGATION FLOTANTE PARA MOBILE (DISEÑO MÓVIL EDITORIAL CÁPSULA FLOTANTE iOS ULTRA-FINA Y SIMÉTRICA) */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[92%] max-w-[390px] bg-slate-950/85 backdrop-blur-xl border border-white/10 px-6 py-4 flex items-center justify-around shadow-[0_24px_60px_rgba(0,0,0,0.5)] z-50 rounded-full md:hidden">
        
        {/* Catálogo */}
        <a href="#catalogo" className="flex flex-col items-center gap-1 text-slate-400 hover:text-[#C5A85A] transition-colors active:scale-95 duration-200">
          <svg className="w-5 h-5 stroke-current fill-none stroke-[1.2]" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
          <span className="text-[7px] font-mono uppercase tracking-[0.15em] font-medium">Catálogo</span>
        </a>
        
        {/* Auditoría Notarial */}
        <button 
          onClick={() => setIsAuditOpen(true)}
          className="flex flex-col items-center gap-1 text-slate-400 hover:text-[#C5A85A] transition-colors bg-transparent border-none cursor-pointer active:scale-95 duration-200"
          aria-label="Auditar Padrón"
        >
          <svg className="w-5 h-5 stroke-current fill-none stroke-[1.2]" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
          <span className="text-[7px] font-mono uppercase tracking-[0.15em] font-medium">Auditar</span>
        </button>

        {/* Planes */}
        <a href="#planes" className="flex flex-col items-center gap-1 text-slate-400 hover:text-[#C5A85A] transition-colors active:scale-95 duration-200">
          <svg className="w-5 h-5 stroke-current fill-none stroke-[1.2]" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 00-2 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4m-6 1a1 1 0 100-2 1 1 0 000 2zm4.5 4a1 1 0 100-2 1 1 0 000 2z" />
          </svg>
          <span className="text-[7px] font-mono uppercase tracking-[0.15em] font-medium">Planes</span>
        </a>
        
        {/* Simulador */}
        <a href="#simulador" className="flex flex-col items-center gap-1 text-slate-400 hover:text-[#C5A85A] transition-colors active:scale-95 duration-200">
          <svg className="w-5 h-5 stroke-current fill-none stroke-[1.2]" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
          <span className="text-[7px] font-mono uppercase tracking-[0.15em] font-medium">Gastos</span>
        </a>
      </div>

    </div>
  );
}
