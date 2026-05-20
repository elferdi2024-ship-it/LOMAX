/* filepath: src/components/Simulator.tsx */
'use client';

import React, { useState } from 'react';

export default function Simulator(): React.JSX.Element {
  const [precio, setPrecio] = useState<number>(250000);
  const [activeTab, setActiveTab] = useState<'lomax' | 'tradicional'>('lomax');

  // Cálculos financieros e impositivos reales en Uruguay
  const valorCatastralEstimado = precio * 0.7; // Catastro suele ser ~70% del valor de venta
  const itpImpuesto = valorCatastralEstimado * 0.02; // ITP es 2% del valor real catastral
  const honorariosEscribano = precio * 0.03; // Arancel notarial es 3%
  const honorariosIva = honorariosEscribano * 0.22; // IVA sobre honorarios 22%
  const gastosRegistros = 650; // Tasas, certificados y timbres (aprox USD 650)
  
  const costoTotalCierre = itpImpuesto + honorariosEscribano + honorariosIva + gastosRegistros;

  // Porcentajes relativos para el gráfico de barras animado
  const pctItp = (itpImpuesto / costoTotalCierre) * 100;
  const pctHonorarios = (honorariosEscribano / costoTotalCierre) * 100;
  const pctIva = (honorariosIva / costoTotalCierre) * 100;
  const pctRegistros = (gastosRegistros / costoTotalCierre) * 100;

  return (
    <section id="simulador" className="relative px-4 sm:px-8 lg:px-16 py-10 md:py-14 bg-pastel-sand/30 border-b border-[#0D2C54]/10 overflow-hidden">
      {/* CUADRÍCULA DE PLANOS TÉCNICOS SUTIL Y DENSA */}
      <div className="absolute inset-0 bg-grid-blueprint bg-grid-blueprint-dense opacity-[0.45] pointer-events-none" />

      {/* METADATOS TÉCNICES PARA POBLAR ESPACIOS VACÍOS */}
      <div className="absolute right-6 top-12 font-mono text-[7px] text-[#7D6F8D]/40 uppercase tracking-widest pointer-events-none select-none hidden md:block">
        [ ARANCEL NOTARIAL CONSEJO C.N.U. ] // TASAS DE REGISTRO INSC.
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center relative z-10">
        
        {/* DESCRIPCIÓN EDITORIAL SUPER POTENTE */}
        <div className="lg:col-span-5 space-y-8 text-left">
          <div className="space-y-4">
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#C5A85A] font-black block">
              DIAGNÓSTICO ARANCELARIO PREVENTIVO
            </span>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tighter uppercase leading-[0.9] text-[#0D2C54] font-title">
              Gastos de <br />
              <span className="font-luxury italic font-medium tracking-normal text-[#C5A85A] capitalize">
                cierre &
              </span>{' '}
              escritura
            </h2>
            <p className="text-xs sm:text-sm text-[#5C626A] leading-relaxed font-light font-sans">
              Simula de forma transparente los aranceles, el Impuesto a las Trasmisiones Patrimoniales (ITP) y las demoras de escrituración oficiales en Uruguay. Ajusta el valor de la propiedad para ver las proyecciones financieras en tiempo real.
            </p>
          </div>

          {/* CONTROL DESLIZANTE DE PRECIOS RANGO EXTREMADAMENTE POTENTE */}
          <div className="space-y-6 pt-4">
            <div className="flex justify-between items-baseline font-mono border-b border-[#0D2C54]/15 pb-4">
              <span className="text-[10px] text-[#5C626A] font-black uppercase tracking-widest">Valor Inmueble</span>
              <span className="text-3xl sm:text-4xl font-black text-[#0D2C54]">
                USD {precio.toLocaleString('es-UY')}
              </span>
            </div>
            
            <div className="relative pt-2">
              <input 
                type="range" 
                min="50000" 
                max="1500000" 
                step="5000"
                value={precio}
                onChange={(e) => setPrecio(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer focus:outline-none"
                style={{
                  background: `linear-gradient(to right, #0D2C54 0%, #0D2C54 ${(precio - 50000) / 1450000 * 100}%, rgba(13, 44, 84, 0.1) ${(precio - 50000) / 1450000 * 100}%, rgba(13, 44, 84, 0.1) 100%)`
                }}
              />
            </div>
            
            <div className="flex justify-between font-mono text-[8px] text-[#7D6F8D] font-black uppercase tracking-widest select-none">
              <span>USD 50.000</span>
              <span>USD 750.000</span>
              <span>USD 1.500.000</span>
            </div>
          </div>
        </div>

        {/* PANEL DE CONSOLA DE AUDITORÍA COMPARATIVA (DARK CON ULTRA CONTRASTE Y CUADRÍCULA DENSA) */}
        <div className="lg:col-span-7 bg-[#0D2C54] text-white p-5 xs:p-6 sm:p-10 md:p-12 shadow-[0_30px_80px_rgba(13,44,84,0.35)] relative overflow-hidden flex flex-col justify-between border border-white/10 rounded-none text-left">
          {/* Malla técnica en el fondo oscuro densa */}
          <div className="absolute inset-0 bg-grid-blueprint-dense-dark opacity-[0.08] pointer-events-none" />

          {/* Selector de Solapas Tradicional vs LOMAX */}
          <div className="flex border-b border-white/10 pb-4 xs:pb-6 mb-6 xs:mb-8 relative z-10">
            <button
              type="button"
              onClick={() => setActiveTab('lomax')}
              className={`flex-1 py-2.5 xs:py-3.5 text-[8px] xs:text-[9.5px] sm:text-[10.5px] font-mono uppercase tracking-tight xs:tracking-[0.1em] sm:tracking-[0.18em] font-black transition-all cursor-pointer text-center rounded-none ${
                activeTab === 'lomax' 
                  ? 'text-[#C5A85A] border-b-2 border-[#C5A85A]' 
                  : 'text-slate-400 border-b border-transparent hover:text-slate-200'
              }`}
            >
              Modelo LOMAX (48 Horas)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('tradicional')}
              className={`flex-1 py-2.5 xs:py-3.5 text-[8px] xs:text-[9.5px] sm:text-[10.5px] font-mono uppercase tracking-tight xs:tracking-[0.1em] sm:tracking-[0.18em] font-black transition-all cursor-pointer text-center rounded-none ${
                activeTab === 'tradicional' 
                  ? 'text-amber-500 border-b-2 border-amber-500' 
                  : 'text-slate-400 border-b border-transparent hover:text-slate-200'
              }`}
            >
              Mercado Tradicional (60 Días)
            </button>
          </div>

          {/* Desglose de Números Clave */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 xs:gap-6 sm:gap-8 pb-6 xs:pb-8 border-b border-white/10 relative z-10">
            <div className="space-y-1.5">
              <p className="text-[8.5px] font-mono text-slate-400 uppercase font-black tracking-widest">Tiempo de Cierre</p>
              <p className={`text-2xl sm:text-3xl font-black font-mono ${activeTab === 'lomax' ? 'text-[#C5A85A]' : 'text-slate-300'}`}>
                {activeTab === 'lomax' ? '48 Horas' : '45-60 Días'}
              </p>
            </div>
            <div className="space-y-1.5">
              <p className="text-[8.5px] font-mono text-slate-400 uppercase font-black tracking-widest">Seguridad Jurídica</p>
              <p className={`text-2xl sm:text-3xl font-black font-mono ${activeTab === 'lomax' ? 'text-emerald-400' : 'text-amber-500'}`}>
                {activeTab === 'lomax' ? '100% Absoluta' : 'Variable / Baja'}
              </p>
            </div>
            <div className="space-y-1.5">
              <p className="text-[8.5px] font-mono text-slate-400 uppercase font-black tracking-widest">Riesgo de Seña</p>
              <p className={`text-2xl sm:text-3xl font-black font-mono ${activeTab === 'lomax' ? 'text-emerald-400' : 'text-[#A34E36]'}`}>
                {activeTab === 'lomax' ? '0%' : 'Alto (Embargos)'}
              </p>
            </div>
          </div>

          {/* GRÁFICO DE BARRAS SEGMENTADO E INTERACTIVO (LOOK PRO-MAX) */}
          <div className="py-6 xs:py-8 space-y-5 sm:space-y-6 relative z-10 border-b border-white/10">
            <p className="text-[8.5px] font-mono text-slate-400 uppercase font-black tracking-widest">
              Distribución Exacta de los Gastos de Cierre
            </p>
            
            {/* ESCALA DE DIMENSIÓN DE ARANCELES (RELLENA VACÍO TÉCNICO) */}
            <div className="flex justify-between font-mono text-[7px] text-slate-400 uppercase tracking-widest pb-1 select-none pointer-events-none">
              <span>[ REGISTRADO ] 0%</span>
              <span>25%</span>
              <span>50%</span>
              <span>75%</span>
              <span>100% [ TOTAL ]</span>
            </div>

            {/* Barra acumulativa animada */}
            <div className="w-full h-4.5 bg-white/5 overflow-hidden flex shadow-inner border border-white/5">
              <div 
                className="bg-[#C5A85A] h-full transition-all duration-500 ease-out border-r border-[#0D2C54]/30" 
                style={{ width: `${pctItp}%` }}
                title={`ITP: ${pctItp.toFixed(0)}%`}
              />
              <div 
                className="bg-amber-600 h-full transition-all duration-500 ease-out border-r border-[#0D2C54]/30" 
                style={{ width: `${pctHonorarios}%` }}
                title={`Honorarios: ${pctHonorarios.toFixed(0)}%`}
              />
              <div 
                className="bg-[#7D6F8D] h-full transition-all duration-500 ease-out border-r border-[#0D2C54]/30" 
                style={{ width: `${pctIva}%` }}
                title={`IVA s/Honorarios: ${pctIva.toFixed(0)}%`}
              />
              <div 
                className="bg-emerald-600 h-full transition-all duration-500 ease-out" 
                style={{ width: `${pctRegistros}%` }}
                title={`Timbres & Registros: ${pctRegistros.toFixed(0)}%`}
              />
            </div>

            {/* Leyendas descriptivas interactivas con montos */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 xs:gap-4 font-mono text-[9.5px] xs:text-[10.5px] text-slate-300">
              <div className="flex items-center space-x-2.5">
                <span className="w-2.5 h-2.5 bg-[#C5A85A] shrink-0" />
                <span className="flex-grow text-slate-400">Impuesto ITP (2% Catastro):</span>
                <span className="font-bold text-white font-mono">USD {itpImpuesto.toLocaleString('es-UY', { maximumFractionDigits: 0 })}</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <span className="w-2.5 h-2.5 bg-amber-600 shrink-0" />
                <span className="flex-grow text-slate-400">Arancel Notarial Esc. (3%):</span>
                <span className="font-bold text-white font-mono">USD {honorariosEscribano.toLocaleString('es-UY', { maximumFractionDigits: 0 })}</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <span className="w-2.5 h-2.5 bg-[#7D6F8D] shrink-0" />
                <span className="flex-grow text-slate-400">IVA s/Honorarios (22%):</span>
                <span className="font-bold text-white font-mono">USD {honorariosIva.toLocaleString('es-UY', { maximumFractionDigits: 0 })}</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <span className="w-2.5 h-2.5 bg-emerald-600 shrink-0" />
                <span className="flex-grow text-slate-400">Tasas, Registros y Timbres:</span>
                <span className="font-bold text-white font-mono">USD {gastosRegistros.toLocaleString('es-UY', { maximumFractionDigits: 0 })}</span>
              </div>
            </div>
          </div>

          {/* Costo de Cierre Total y Conclusión */}
          <div className="pt-6 xs:pt-8 flex flex-col md:flex-row justify-between items-start gap-6 md:gap-8 relative z-10">
            <div className="space-y-1">
              <p className="text-[8.5px] font-mono text-slate-400 uppercase font-black tracking-widest">Gastos Notariales Totales Estimados</p>
              <p className="text-3xl sm:text-4xl font-extrabold text-white font-sans">
                USD {costoTotalCierre.toLocaleString('es-UY', { maximumFractionDigits: 0 })}
              </p>
              <div className="pt-2 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[8px] font-mono text-emerald-400 uppercase font-bold tracking-wider">Cálculo preventivo con Arancel Oficial CNU</span>
              </div>
            </div>

            <div className="flex-1 w-full md:max-w-md bg-white/5 border border-white/10 p-5 space-y-4">
              <div className="flex justify-between items-center border-b border-white/10 pb-2.5">
                <span className="text-[9px] font-mono text-[#C5A85A] uppercase font-black tracking-wider">ESTADO DEL PAPELEO DE PADRÓN</span>
                <span className={`text-[8.5px] font-mono font-bold px-2 py-0.5 ${activeTab === 'lomax' ? 'bg-[#2C6E49]/20 text-emerald-400 border border-emerald-500/20' : 'bg-[#A34E36]/20 text-[#A34E36] border border-[#A34E36]/20'}`}>
                  {activeTab === 'lomax' ? 'PRE-CERTIFICADO OK' : 'SUJETO A ESTUDIO'}
                </span>
              </div>

              {activeTab === 'lomax' ? (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3 text-[10px] font-mono">
                    <div className="flex items-center space-x-2">
                      <span className="text-emerald-400 font-black">✓</span>
                      <span className="text-slate-300">Planos / IMM:</span>
                    </div>
                    <span className="text-white font-bold text-right">Regularizado</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-[10px] font-mono">
                    <div className="flex items-center space-x-2">
                      <span className="text-emerald-400 font-black">✓</span>
                      <span className="text-slate-300">Títulos (30a):</span>
                    </div>
                    <span className="text-white font-bold text-right">Tracto Perfecto</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-[10px] font-mono">
                    <div className="flex items-center space-x-2">
                      <span className="text-emerald-400 font-black">✓</span>
                      <span className="text-slate-300">Deudas DGI/IMM:</span>
                    </div>
                    <span className="text-white font-bold text-right">Impuesto $0</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-[10px] font-mono">
                    <div className="flex items-center space-x-2">
                      <span className="text-emerald-400 font-black">✓</span>
                      <span className="text-slate-300">Seña Notarial:</span>
                    </div>
                    <span className="text-white font-bold text-right">Escrow Custodiado</span>
                  </div>
                  <p className="text-[9px] font-light text-slate-300 border-t border-white/5 pt-3 leading-relaxed">
                    Planos catastrales and estudio de dominio ya están pre-aprobados por nuestro equipo legal en Montevideo y Maldonado. Escrituras en 48hs hábiles sin riesgo.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3 text-[10px] font-mono">
                    <div className="flex items-center space-x-2">
                      <span className="text-amber-500">?</span>
                      <span className="text-slate-300">Planos / IMM:</span>
                    </div>
                    <span className="text-amber-400 text-right">Pendiente Agrimensor</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-[10px] font-mono">
                    <div className="flex items-center space-x-2">
                      <span className="text-[#A34E36]">✗</span>
                      <span className="text-slate-300">Títulos (30a):</span>
                    </div>
                    <span className="text-amber-400 text-right">Sujeto a 30-45 días</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-[10px] font-mono">
                    <div className="flex items-center space-x-2">
                      <span className="text-[#A34E36]">✗</span>
                      <span className="text-slate-300">Deudas DGI/IMM:</span>
                    </div>
                    <span className="text-amber-400 text-right">Sujeto a certificados</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-[10px] font-mono">
                    <div className="flex items-center space-x-2">
                      <span className="text-[#A34E36]">✗</span>
                      <span className="text-slate-300">Seña Notarial:</span>
                    </div>
                    <span className="text-[#A34E36] font-bold text-right">Riesgo de embargo</span>
                  </div>
                  <p className="text-[9px] font-light text-slate-300 border-t border-white/5 pt-3 leading-relaxed">
                    Peligro de reformas no declaradas o embargos supervinientes durante la espera de certificados. El dinero de tu seña puede quedar retenido por meses en pleitos.
                  </p>
                </div>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
