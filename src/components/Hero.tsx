/* filepath: src/components/Hero.tsx */
'use client';

import React, { useState, useEffect } from 'react';
import Logo from './Logo';

type ScanStatus = 'idle' | 'catastro' | 'titulos' | 'tributos' | 'finalizado';
type PropertyKey = 'carrasco' | 'pocitos' | 'punta';

interface PropertyData {
  title: string;
  padron: string;
  barrio: string;
  precio: string;
  image: string;
  catastroDesc: string;
  titulosDesc: string;
  tributosDesc: string;
}

interface HeroProps {
  onOpenAudit: () => void;
}

export default function Hero({ onOpenAudit }: HeroProps): React.JSX.Element {
  const [scanStatus, setScanStatus] = useState<ScanStatus>('idle');
  const [progress, setProgress] = useState<number>(0);
  const [logText, setLogText] = useState<string>('Selecciona una propiedad para iniciar la auditoría preventiva...');
  const [selectedProperty, setSelectedProperty] = useState<PropertyKey>('carrasco');

  const properties: Record<PropertyKey, PropertyData> = {
    carrasco: {
      title: 'Mansión Carrasco UY',
      padron: 'Padrón 104829/MVD',
      barrio: 'Carrasco, Montevideo',
      precio: 'USD 1.250.000',
      image: '/carrasco_luxury.png',
      catastroDesc: '[CATASTRO] Plano 2026 aprobado. Faltas de obra: Ninguna. Apto préstamo bancario.',
      titulosDesc: '[TÍTULOS] Tracto sucesivo perfecto por 30 años. Liquidación de herencia completada.',
      tributosDesc: '[TRIBUTOS] Impuesto de Primaria y Contribución IMM saldados. Deuda $0.'
    },
    pocitos: {
      title: 'Penthouse Pocitos',
      padron: 'Padrón 839401/MVD',
      barrio: 'Pocitos, Montevideo',
      precio: 'USD 680.000',
      image: '/pocitos_luxury.png',
      catastroDesc: '[CATASTRO] Cotejo finalizado. Metros declarados en plano 100% exactos.',
      titulosDesc: '[TÍTULOS] Compraventa directa registrada en DGR. Cero embargos activos.',
      tributosDesc: '[TRIBUTOS] Tarifa de saneamiento IMM al día. Libre de deudas tributarias.'
    },
    punta: {
      title: 'Villa José Ignacio',
      padron: 'Padrón 294029/MAL',
      barrio: 'José Ignacio, Punta del Este',
      precio: 'USD 2.400.000',
      image: '/punta_luxury.png',
      catastroDesc: '[CATASTRO] Mensura de agrimensor registrada ante catastro Maldonado 2025.',
      titulosDesc: '[TÍTULOS] Título inscripto libre de hipotecas residuales o gravámenes.',
      tributosDesc: '[TRIBUTOS] Impuestos de Intendencia de Maldonado al día.'
    }
  };

  useEffect(() => {
    if (scanStatus === 'idle') {
      setProgress(0);
      setLogText(`[SISTEMA LISTO] Seleccionado: ${properties[selectedProperty].title}. Presiona "Iniciar Escaneo Jurídico"`);
      return;
    }

    if (scanStatus === 'finalizado') {
      setProgress(100);
      setLogText(`[AUDITORÍA FINALIZADA] ${properties[selectedProperty].padron} certificado. Título Blindado por LOMAX.`);
      return;
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + 10;
        if (next >= 100) {
          clearInterval(interval);
          setScanStatus('finalizado');
          return 100;
        }

        const currentProp = properties[selectedProperty];
        if (next < 30) {
          setScanStatus('catastro');
          setLogText(currentProp.catastroDesc);
        } else if (next >= 30 && next < 70) {
          setScanStatus('titulos');
          setLogText(currentProp.titulosDesc);
        } else {
          setScanStatus('tributos');
          setLogText(currentProp.tributosDesc);
        }

        return next;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [scanStatus, selectedProperty]);

  const handleStartScan = (): void => {
    setScanStatus('catastro');
    setProgress(0);
  };

  return (
    <div className="relative overflow-hidden bg-grid-blueprint bg-grid-blueprint-dense pb-14 md:pb-20 border-b border-[#0D2C54]/10 blueprint-line-x">
      
      {/* GRADIENTES PASTELES LÍQUIDOS FLOTANTES DE ALTA DENSIDAD */}
      <div className="absolute top-[-10%] right-[-5%] w-[700px] h-[700px] rounded-full bg-gradient-to-tr from-[#C5A85A]/12 to-[#7D6F8D]/15 blur-[120px] pointer-events-none z-0 animate-blob-slow" />
      <div className="absolute bottom-[-10%] left-[-8%] w-[800px] h-[800px] rounded-full bg-gradient-to-br from-[#0D2C54]/12 to-[#C5A85A]/8 blur-[160px] pointer-events-none z-0 animate-blob-reverse" />

      {/* HEADER EDITORIAL PREMIUM DE ALTA GAMA */}
      <header className="sticky top-0 z-50 px-3 xs:px-6 sm:px-8 lg:px-16 py-3.5 sm:py-4 flex justify-between items-center bg-[#FAF9F6]/85 backdrop-blur-2xl border-b border-[#0D2C54]/8 shadow-[0_4px_30px_rgba(13,44,84,0.015)]">
        <Logo showText={true} className="w-9 h-9 sm:w-10 sm:h-10" />
        
        <nav className="hidden lg:flex items-center space-x-12 text-[9px] uppercase tracking-[0.2em] font-mono text-[#5C626A] font-black">
          <a href="#auditoria" className="hover:text-[#0D2C54] transition-colors relative after:absolute after:bottom-[-6px] after:left-0 after:w-0 after:h-[2px] after:bg-[#C5A85A] hover:after:w-full after:transition-all duration-300">
            La Auditoría
          </a>
          <a href="#planes" className="hover:text-[#0D2C54] transition-colors relative after:absolute after:bottom-[-6px] after:left-0 after:w-0 after:h-[2px] after:bg-[#C5A85A] hover:after:w-full after:transition-all duration-300">
            Planes Escrow
          </a>
          <a href="#catalogo" className="hover:text-[#0D2C54] transition-colors relative after:absolute after:bottom-[-6px] after:left-0 after:w-0 after:h-[2px] after:bg-[#C5A85A] hover:after:w-full after:transition-all duration-300">
            Catálogo Certificado
          </a>
          <a href="#simulador" className="hover:text-[#0D2C54] transition-colors relative after:absolute after:bottom-[-6px] after:left-0 after:w-0 after:h-[2px] after:bg-[#C5A85A] hover:after:w-full after:transition-all duration-300">
            Simulador de Gastos
          </a>
        </nav>

        <button 
          onClick={onOpenAudit}
          className="relative overflow-hidden px-3.5 py-2.5 xs:px-5 xs:py-3 bg-[#0D2C54] hover:bg-[#C5A85A] border border-[#0D2C54] font-mono text-[8px] xs:text-[9px] uppercase tracking-widest text-white hover:text-black font-black transition-all duration-300 shadow-[2.5px_2.5px_0px_rgba(197,168,90,0.5)] hover:shadow-none hover:translate-x-[1.5px] hover:translate-y-[1.5px] cursor-pointer rounded-none shrink-0"
        >
          <span className="xs:inline hidden">Auditar Mi Padrón</span>
          <span className="xs:hidden">Auditar</span>
        </button>
      </header>

      {/* COTAS TÉCNICAS Y METADATOS DE ADORNO (EVITA ESPACIOS VACÍOS Y DA PROFUNDIDAD) */}
      <div className="absolute top-24 left-16 font-mono text-[7px] text-slate-400/80 uppercase tracking-widest pointer-events-none hidden md:block">
        GRID REF: UY-MVD-2026 // AREA NOTARIAL_SEC-4
      </div>
      <div className="absolute bottom-12 right-16 font-mono text-[7px] text-slate-400/80 uppercase tracking-widest pointer-events-none hidden md:block">
        ESC: 1:250 // LAT: -34.8973 // LON: -56.1649 // CATASTRO MATRIZ UY
      </div>

      {/* ==================== HERO SECTION ASIMÉTRICA EDITORIAL ==================== */}
      <section className="relative px-4 sm:px-8 lg:px-16 pt-10 md:pt-16 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center z-10">
        
        {/* TEXTO DE HERO CON CONTRASTE EDITORIAL */}
        <div className="lg:col-span-7 space-y-8 animate-reveal-fade-in text-left">
          <div className="inline-flex items-center space-x-2 bg-white/70 backdrop-blur-md border border-[#0D2C54]/10 px-4 py-2 shadow-[0_8px_30px_rgba(13,44,84,0.02)]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#C5A85A] animate-pulse" />
            <span className="text-[8.5px] sm:text-[9.5px] font-mono tracking-[0.2em] text-[#0D2C54] uppercase font-black">
              QUEREMOS SER LA PLATAFORMA INMOBILIARIA MÁS TOP DE URUGUAY
            </span>
          </div>

          <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7.5xl font-normal tracking-tight leading-[0.95] uppercase text-[#0D2C54] font-title">
            El fin del <br />
            <span className="font-luxury italic font-normal tracking-normal text-[#C5A85A] capitalize block my-1 text-2xl xs:text-3.5xl sm:text-4.5xl md:text-5.5xl lg:text-6.5xl">
              limbo legal
            </span>
            <span className="whitespace-nowrap inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#0D2C54] via-[#7D6F8D] to-[#C5A85A] leading-none py-1 tracking-tighter">
              inmobiliario.
            </span>
          </h1>

          <p className="text-xs sm:text-sm md:text-base text-[#5C626A] max-w-xl leading-relaxed font-light font-sans">
            Comprar o vender un inmueble de alta gama en Uruguay no tiene por qué ser una apuesta de meses. En <strong className="text-[#0D2C54] font-extrabold">LOMAX</strong>, cada padrón cuenta con su estudio de títulos registrales y planos regularizados de antemano. Seguridad absoluta y libre de contingencias catastrales o tributos pendientes.
          </p>

          {/* Botones de Conversión */}
          <div className="flex flex-col sm:flex-row gap-4 pt-3">
            <a 
              href="#catalogo" 
              className="px-8 py-4.5 bg-[#0D2C54] text-white font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.2em] font-black hover:bg-[#C5A85A] hover:text-black transition-all text-center shadow-[5px_5px_0px_#C5A85A] hover:shadow-[0px_0px_0px_#C5A85A] hover:translate-x-[3px] hover:translate-y-[3px]"
            >
              Ver Inmuebles Certificados
            </a>
            <button 
              onClick={onOpenAudit}
              className="px-8 py-4.5 bg-transparent border-2 border-[#0D2C54] text-[#0D2C54] font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.2em] font-black hover:bg-[#0D2C54] hover:text-white transition-all text-center cursor-pointer rounded-none"
            >
              Auditar mi Padrón Gratis
            </button>
          </div>

          {/* Indicador Técnico Compacto */}
          <div className="pt-8 border-t border-[#0D2C54]/10 grid grid-cols-3 gap-6 text-[8.5px] font-mono text-[#7D6F8D] uppercase font-black tracking-widest max-w-md">
            <div>
              <p className="text-[#0D2C54] text-xl sm:text-2xl font-bold font-title">100%</p>
              <p className="tracking-wider mt-1 font-bold">Títulos Perfectos</p>
            </div>
            <div className="blueprint-line-y min-h-[40px] opacity-40" />
            <div className="text-right sm:text-left">
              <p className="text-[#0D2C54] text-xl sm:text-2xl font-bold font-title">48 Horas</p>
              <p className="tracking-wider mt-1 font-bold">Cierre Registral</p>
            </div>
          </div>
        </div>

        {/* CONTAINER CON MOCKUP INTERACTIVO Y CONSOLA DIGITAL */}
        <div className="lg:col-span-5 relative w-full h-[420px] sm:h-[480px] md:h-[540px] border border-[#0D2C54]/12 overflow-hidden shadow-premium bg-[#0D2C54] group/scan cursor-crosshair rounded-none">
          
          {/* LÍNEAS DE DIMENSIÓN Y COTAS DE PLANO SUPERPUESTAS EN EL BORDES DE LA CONSOLA */}
          <div className="absolute left-2.5 top-1/2 -translate-y-1/2 h-[80%] border-l border-dashed border-white/20 flex flex-col justify-between pl-1.5 font-mono text-[6px] text-white/55 tracking-widest pointer-events-none z-30 select-none">
            <span>COTA A</span>
            <span>H_CATASTRO: 12.40m</span>
            <span>COTA B</span>
          </div>
          <div className="absolute right-2.5 top-1/2 -translate-y-1/2 h-[80%] border-r border-dashed border-white/20 flex flex-col justify-between pr-1.5 font-mono text-[6px] text-white/55 tracking-widest pointer-events-none text-right z-30 select-none">
            <span>COTA C</span>
            <span>V_CATASTRO: 28.90m</span>
            <span>COTA D</span>
          </div>
          <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-[80%] border-t border-dashed border-white/20 flex justify-between pt-1.5 font-mono text-[6px] text-white/55 tracking-widest pointer-events-none z-30 select-none">
            <span>X1: 0.00</span>
            <span>FRENTE CATASTRAL: 15.00m</span>
            <span>X2: 15.00</span>
          </div>
          
          {/* FOTO MOCKUP REAL DE FONDO CON FILTRO JURÍDICO DINÁMICO */}
          <div className="absolute inset-0 w-full h-full transition-all duration-[1200ms] saturate-[0.12] contrast-[1.25] brightness-[0.38] group-hover/scan:saturate-[0.9] group-hover/scan:brightness-[0.75] group-hover/scan:scale-[1.03] pointer-events-none z-0">
            <img 
              src={properties[selectedProperty].image} 
              alt={properties[selectedProperty].title} 
              className="w-full h-full object-cover"
            />
            {/* Tinte de filtro azul de escáner */}
            <div className="absolute inset-0 bg-[#0D2C54]/30 mix-blend-color group-hover/scan:opacity-0 transition-opacity duration-1000" />
          </div>

          {/* LÍNEA DE ESCÁNER HOLOGRÁFICA ACTIVA */}
          <div className={`legal-scan-line absolute inset-0 z-10 pointer-events-none ${scanStatus !== 'idle' && scanStatus !== 'finalizado' ? 'opacity-100' : 'opacity-40 group-hover/scan:opacity-100'}`} />

          {/* INTERFAZ TÉCNICA SUPERPUESTA DE ALTA GAMA */}
          <div className="absolute inset-0 p-5 sm:p-8 flex flex-col justify-between z-20 bg-gradient-to-t from-black/90 via-transparent to-black/55">
            
            {/* CABEZAL TÉCNICO CON ESTADOS DINÁMICOS */}
            <div className="flex flex-col xs:flex-row justify-between items-start xs:items-center gap-3.5 w-full">
              <div className="space-y-1 text-left">
                <p className="text-[7px] font-mono text-[#C5A85A] uppercase font-black tracking-[0.2em] drop-shadow-md">
                  {scanStatus === 'idle' ? 'Consola de Análisis' : scanStatus === 'finalizado' ? 'Certificación Aprobada' : 'Escaneo Jurídico Activo'}
                </p>
                <h3 className="text-sm sm:text-base font-black tracking-tight text-white uppercase drop-shadow-lg font-title">
                  {properties[selectedProperty].title}
                </h3>
              </div>

              {/* Selector interactivo de propiedades con scroll horizontal suave en móviles muy pequeños */}
              <div className="flex gap-1 bg-black/60 backdrop-blur-md p-1 border border-white/10 rounded-none w-full xs:w-auto overflow-x-auto whitespace-nowrap scrollbar-hide py-1 shrink-0 justify-start xs:justify-end">
                {(['carrasco', 'pocitos', 'punta'] as const).map((key) => (
                  <button
                    key={key}
                    onClick={() => {
                      setSelectedProperty(key);
                      setScanStatus('idle');
                      setProgress(0);
                    }}
                    className={`px-2 py-1 xs:px-2.5 text-[6.5px] xs:text-[7px] font-mono uppercase tracking-wider font-bold transition-all cursor-pointer shrink-0 ${
                      selectedProperty === key ? 'bg-[#C5A85A] text-black font-black' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {key === 'carrasco' ? 'Carrasco' : key === 'pocitos' ? 'Pocitos' : 'José Ignacio'}
                  </button>
                ))}
              </div>
            </div>

            {/* RETÍCULA DE PRECISIÓN GEOMÉTRICA (BLUEPRINT SUPERPUESTO) */}
            <div className="my-auto w-full flex justify-center opacity-30 group-hover/scan:opacity-0 transition-opacity duration-700 pointer-events-none select-none">
              <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-32 sm:h-32 stroke-[#C5A85A] stroke-[0.4] fill-none drop-shadow-lg animate-compass-spin" style={{ animationDuration: '40s' }}>
                <polygon points="10,90 90,90 90,30 50,10 10,30" />
                <line x1="50" y1="10" x2="50" y2="90" />
                <line x1="10" y1="45" x2="90" y2="45" />
                <circle cx="50" cy="45" r="16" strokeDasharray="3,3" />
              </svg>
            </div>

            {/* REGISTRO DE LOGS EN CALIENTE Y PANEL DE ACCIONES */}
            <div className="space-y-4">
              
              {/* Barra de progreso de escaneo */}
              {scanStatus !== 'idle' && (
                <div className="w-full bg-white/10 h-[3px] rounded-full overflow-hidden backdrop-blur-sm">
                  <div 
                    className="bg-gradient-to-r from-[#C5A85A] to-emerald-500 h-full transition-all duration-100"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              )}

              {/* Registro textual en tiempo real */}
              <div className="bg-black/85 border border-white/10 backdrop-blur-md p-3.5 sm:p-4 rounded-none space-y-1.5">
                <div className="flex justify-between text-[7px] font-mono text-[#C5A85A] uppercase font-black tracking-wider">
                  <span>METADATOS CATASTRALES Y REGISTRALES</span>
                  {scanStatus !== 'idle' && <span>{progress}%</span>}
                </div>
                <p className="text-[9px] sm:text-[10px] font-mono text-slate-200 leading-relaxed font-light min-h-[38px] transition-all duration-300">
                  {logText}
                </p>
              </div>

              {/* BOTÓN DISPARADOR DE LA AUDITORÍA DE PRUEBA */}
              <button
                type="button"
                onClick={handleStartScan}
                className="w-full py-3.5 bg-[#C5A85A] hover:bg-white text-black font-mono text-[9px] uppercase tracking-widest font-black transition-all cursor-pointer shadow-md select-none text-center rounded-none active:scale-95 duration-150"
              >
                {scanStatus === 'idle' ? 'Iniciar Escaneo Jurídico' : scanStatus === 'finalizado' ? 'Volver a Auditar' : 'Cotejando Metadatos...'}
              </button>

            </div>

          </div>

          {/* INDICADOR TEXTUAL EN HOVER / TOUCH */}
          <div className="absolute bottom-4 right-4 z-30 font-mono text-[7px] uppercase tracking-widest text-slate-300 font-black bg-[#0D2C54]/80 px-2.5 py-1.5 select-none pointer-events-none group-hover/scan:opacity-0 transition-opacity duration-300">
            <span className="hidden xs:inline">Pasa el cursor para ver foto fotorrealista</span>
            <span className="xs:hidden">Toca para ver foto real</span>
          </div>

        </div>
      </section>
    </div>
  );
}
