/* filepath: src/components/LegalPlans.tsx */
'use client';

import React from 'react';

interface PlanFeature {
  text: string;
  approved: boolean;
}

interface Plan {
  id: string;
  name: string;
  subtitle: string;
  price: string;
  period: string;
  description: string;
  features: PlanFeature[];
  bgClass: string;
  accentClass: string;
  badge?: string;
  buttonText: string;
}

export default function LegalPlans(): React.JSX.Element {
  const plans: Plan[] = [
    {
      id: 'plan-standard',
      name: 'Certificación Básica',
      subtitle: 'Validación Inicial Padrón',
      price: 'USD 450',
      period: 'por padrón',
      description: 'Informe rápido preventivo. Ideal para tasaciones preliminares y validación rápida de deudas fiscales.',
      bgClass: 'bg-pastel-sage/50 hover:bg-pastel-sage/80',
      accentClass: 'border-[#0D2C54]/10 text-[#0D2C54]',
      buttonText: 'Solicitar Certificación',
      features: [
        { text: 'Cotejo de Padrón Catastral en línea', approved: true },
        { text: 'Deuda Cero Contribución Inmobiliaria', approved: true },
        { text: 'Estudio de títulos rápido (10 años)', approved: true },
        { text: 'Validación básica de saneamiento IMM', approved: true },
        { text: 'Estudio técnico de agrimensura físico', approved: false },
        { text: 'Cuenta Escrow de señas blindadas LUC', approved: false },
      ]
    },
    {
      id: 'plan-premium',
      name: 'Blindaje Transaccional',
      subtitle: 'El Estándar LOMAX Premium',
      price: 'USD 1.200',
      period: 'por transacción',
      description: 'Nuestra solución insignia. Asegura el 100% de la validez del tracto sucesorio y planos para compraventa libre de vicios.',
      bgClass: 'bg-[#0D2C54] text-white',
      accentClass: 'border-[#C5A85A]/30 text-white',
      badge: 'El más recomendado',
      buttonText: 'Activar Blindaje Notarial',
      features: [
        { text: 'Cotejo de Padrón Catastral en línea', approved: true },
        { text: 'Deuda Cero Contribución Inmobiliaria', approved: true },
        { text: 'Estudio de títulos perfecto (30 años)', approved: true },
        { text: 'Validación básica de saneamiento IMM', approved: true },
        { text: 'Cotejo físico presencial con agrimensor', approved: true },
        { text: 'Cuenta Escrow de señas blindadas LUC', approved: true },
        { text: 'Verificación de deudas de Primaria DGI', approved: true },
        { text: 'Redacción de Boleto de Seña Blindado', approved: true },
      ]
    },
    {
      id: 'plan-vip',
      name: 'Protocolo Escrow VIP',
      subtitle: 'Para Propiedades Ultra-Luxury',
      price: 'USD 2.800',
      period: 'por transacción',
      description: 'El protocolo más riguroso de Uruguay. Destinado a adquisiciones de alto valor en Carrasco, Manantiales y José Ignacio.',
      bgClass: 'bg-pastel-champagne/60 hover:bg-pastel-champagne/90',
      accentClass: 'border-[#C5A85A]/40 text-[#0D2C54]',
      buttonText: 'Iniciar Protocolo VIP',
      features: [
        { text: 'Cotejo de Padrón Catastral en línea', approved: true },
        { text: 'Deuda Cero Contribución Inmobiliaria', approved: true },
        { text: 'Estudio de títulos perfecto (30 años)', approved: true },
        { text: 'Cotejo físico presencial con agrimensor', approved: true },
        { text: 'Cuenta Escrow de señas blindadas LUC', approved: true },
        { text: 'Redacción de Boleto de Seña Blindado', approved: true },
        { text: 'Gestoría presencial prioritaria ante IMM/DGR', approved: true },
        { text: 'Acompañamiento Notarial in-situ en firma', approved: true },
        { text: 'Garantía por Contingencias de USD 1M', approved: true },
      ]
    }
  ];

  return (
    <section id="planes" className="relative px-4 sm:px-8 lg:px-16 py-10 md:py-20 bg-[#FAF9F6] border-b border-[#0D2C54]/10 overflow-hidden">
      {/* CUADRÍCULA DE PLANOS TÉCNICOS SUTIL Y DENSA */}
      <div className="absolute inset-0 bg-grid-blueprint bg-grid-blueprint-dense opacity-[0.4] pointer-events-none" />

      {/* METADATOS TÉCNICOS DE ADORNO PARA EVITAR VACÍOS */}
      <div className="absolute top-8 right-12 font-mono text-[7px] text-[#7D6F8D]/50 pointer-events-none select-none hidden md:block">
        [ COD_CERT: CERT-UY-LOMAX-V3 ] // COORD_Z: 14.80m
      </div>
      <div className="absolute bottom-8 left-12 font-mono text-[7px] text-[#7D6F8D]/50 pointer-events-none select-none hidden md:block">
        [ GARANTÍA NOTARIAL REGISTRADA DGR SECCIONAL MONTEVIDEO / MALDONADO ]
      </div>

      <div className="max-w-7xl mx-auto space-y-10 md:space-y-14 relative z-10">
        
        {/* TITULADO EDITORIAL EDITORIAL */}
        <div className="max-w-3xl space-y-4 text-left">
          <span className="text-[9px] font-mono uppercase tracking-[0.25em] text-[#C5A85A] font-black block">
            SEGURIDAD JURÍDICA A TU MEDIDA
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight uppercase text-[#0D2C54] leading-[0.95] font-title">
            Planes de Certificación <br />
            y{' '}
            <span className="font-luxury italic font-normal tracking-normal text-[#C5A85A] capitalize">
              blindaje
            </span>{' '}
            notarial
          </h2>
          <p className="text-xs sm:text-sm text-[#5C626A] font-light leading-relaxed font-sans max-w-xl">
            Toma el control absoluto de los aspectos notariales e impositivos. Elige el nivel de validación preventiva ideal para tu próxima adquisición inmobiliaria en Uruguay.
          </p>
        </div>

        {/* CONTENEDOR DE PLANES */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-stretch">
          {plans.map((plan) => {
            const isPremium = plan.id === 'plan-premium';
            return (
              <div 
                key={plan.id}
                className={`relative p-5 xs:p-6 sm:p-10 border transition-all duration-[600ms] flex flex-col justify-between rounded-none shadow-premium group ${plan.bgClass} ${
                  isPremium 
                    ? 'border-[#C5A85A] shadow-[0_20px_50px_rgba(13,44,84,0.25)] md:-translate-y-2' 
                    : 'border-[#0D2C54]/12 hover:-translate-y-1 hover:shadow-lg'
                }`}
              >
                {/* Sello de cotas de plano en la tarjeta */}
                <div className="absolute left-0 top-0 w-full h-[1px] border-t border-dashed border-[#0D2C54]/10 pointer-events-none" />
                
                {plan.badge && (
                  <div className="absolute -top-3.5 left-8 bg-[#C5A85A] text-black font-mono text-[7.5px] uppercase tracking-widest font-black px-4 py-1.5 shadow-md">
                    {plan.badge}
                  </div>
                )}

                <div className="space-y-5 sm:space-y-6">
                  {/* Encabezado del plan */}
                  <div className="space-y-1.5 text-left">
                    <span className={`text-[8.5px] font-mono uppercase tracking-[0.18em] font-black ${isPremium ? 'text-[#C5A85A]' : 'text-[#7D6F8D]'}`}>
                      {plan.subtitle}
                    </span>
                    <h3 className={`text-xl sm:text-2xl font-black uppercase font-title leading-none ${isPremium ? 'text-white' : 'text-[#0D2C54]'}`}>
                      {plan.name}
                    </h3>
                  </div>

                  {/* Precio */}
                  <div className="flex items-baseline gap-1.5 text-left border-b border-[#0D2C54]/10 pb-5">
                    <span className={`text-3xl sm:text-4xl font-mono font-black ${isPremium ? 'text-[#C5A85A]' : 'text-[#0D2C54]'}`}>
                      {plan.price}
                    </span>
                    <span className={`text-[9px] font-mono uppercase tracking-wider font-bold ${isPremium ? 'text-slate-300' : 'text-[#7D6F8D]'}`}>
                      {plan.period}
                    </span>
                  </div>

                  {/* Descripción corta */}
                  <p className={`text-xs leading-relaxed font-light font-sans text-left ${isPremium ? 'text-slate-200' : 'text-[#5C626A]'}`}>
                    {plan.description}
                  </p>

                  {/* Checklist de aprobaciones */}
                  <div className="space-y-3 pt-2">
                    <p className={`text-[7.5px] font-mono uppercase tracking-widest font-black text-left ${isPremium ? 'text-[#C5A85A]' : 'text-[#7D6F8D]'}`}>
                      [ DETALLE DE AUDITORÍA REGISTRAL ]
                    </p>
                    <ul className="space-y-2.5">
                      {plan.features.map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2.5 text-left">
                          {feature.approved ? (
                            <svg className={`w-3.5 h-3.5 shrink-0 stroke-[2.5] ${isPremium ? 'stroke-emerald-400' : 'stroke-[#2C6E49]'}`} fill="none" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                          ) : (
                            <svg className={`w-3.5 h-3.5 shrink-0 opacity-40 stroke-[2] ${isPremium ? 'stroke-white/30' : 'stroke-[#0D2C54]/30'}`} fill="none" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          )}
                          <span className={`text-[10px] font-mono leading-tight ${
                            feature.approved 
                              ? isPremium ? 'text-slate-100' : 'text-[#1A1D20]' 
                              : isPremium ? 'text-slate-400/60 font-light' : 'text-slate-400 font-light'
                          }`}>
                            {feature.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Botón de acción */}
                <div className="pt-6 sm:pt-8">
                  <button
                    type="button"
                    onClick={() => alert(`Iniciando solicitud para ${plan.name}. Un escribano de LOMAX Proptech se contactará en menos de 2 horas.`)}
                    className={`w-full py-4 font-mono text-[9px] uppercase tracking-[0.2em] font-black transition-all cursor-pointer text-center rounded-none border ${
                      isPremium 
                        ? 'bg-[#C5A85A] text-black border-[#C5A85A] hover:bg-white hover:border-white shadow-[0_6px_20px_rgba(197,168,90,0.3)] hover:shadow-none' 
                        : 'bg-[#0D2C54] hover:bg-[#C5A85A] text-white hover:text-black border-[#0D2C54] hover:border-[#C5A85A]'
                    }`}
                  >
                    {plan.buttonText}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
