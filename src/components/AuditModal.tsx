/* filepath: src/components/AuditModal.tsx */
'use client';

import React, { useState, useEffect, useRef } from 'react';

interface AuditModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type AuditStep = 'ready' | 'dgr' | 'catastro' | 'tributos' | 'sucesion' | 'result';

interface AuditAlert {
  type: 'success' | 'warning' | 'error';
  title: string;
  desc: string;
}

export default function AuditModal({ isOpen, onClose }: AuditModalProps): React.JSX.Element | null {
  const [step, setStep] = useState<AuditStep>('ready');
  const [padron, setPadron] = useState('');
  const [departamento, setDepartamento] = useState('Montevideo');
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const [score, setScore] = useState(100);
  const [alerts, setAlerts] = useState<AuditAlert[]>([]);

  // Lógica de arrastre táctil para el Bottom Sheet en mobile
  const [touchStartY, setTouchStartY] = useState<number | null>(null);
  const [translateY, setTranslateY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) {
      setStep('ready');
      setPadron('');
      setProgress(0);
      setLogs([]);
      setTranslateY(0);
      return;
    }
  }, [isOpen]);

  useEffect(() => {
    if (step === 'ready' || step === 'result') return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + 5;
        if (next >= 100) {
          clearInterval(interval);
          setStep('result');
          generateReport();
          return 100;
        }

        // Lógica de logs y progresión catastral real de Uruguay
        if (next === 15) {
          setStep('dgr');
          setLogs((l) => [...l, '▸ Conectando de forma segura con la Dirección General de Registros (DGR)...']);
        } else if (next === 30) {
          setLogs((l) => [...l, '▸ Consulta de gravámenes y embargos personales: EXITOSA. Cero embargos activos.']);
        } else if (next === 45) {
          setStep('catastro');
          setLogs((l) => [...l, '▸ Vinculando padrón catastral con la base cartográfica nacional de Uruguay...']);
        } else if (next === 60) {
          setLogs((l) => [...l, '▸ Analizando planos de mensura aprobados y cotejando metros construidos aéreos...']);
        } else if (next === 75) {
          setStep('tributos');
          setLogs((l) => [...l, '▸ Solicitando estado de cuentas impositivas de Primaria (DGI) y Contribución Inmobiliaria...']);
        } else if (next === 90) {
          setStep('sucesion');
          setLogs((l) => [...l, '▸ Trazando tracto sucesorio hereditario e inscripciones registrales de los últimos 30 años...']);
        }

        return next;
      });
    }, 180);

    return () => clearInterval(interval);
  }, [step]);

  const generateReport = () => {
    const padronNum = parseInt(padron) || 0;
    if (padronNum % 3 === 0) {
      setScore(78);
      setAlerts([
        {
          type: 'warning',
          title: 'Metraje Aéreo Sin Regularizar',
          desc: 'Se detecta una discrepancia física de ~38m² edificados respecto a la ficha catastral oficial e Intendencia de Montevideo (mensura de 1994).',
        },
        {
          type: 'success',
          title: 'Tracto Sucesorio Impecable',
          desc: 'Títulos de propiedad perfectos con inscripción de dominio libre de litigios de herederos por los últimos 30 años.',
        },
        {
          type: 'success',
          title: 'Tributos Registrados al Día',
          desc: 'Primaria y Contribución al cobro con saldo de deuda certificado en $0. Cero contingencias tributarias.',
        },
      ]);
    } else if (padronNum % 3 === 1) {
      setScore(96);
      setAlerts([
        {
          type: 'success',
          title: 'Ficha Catastral y Planos en Regla',
          desc: 'Plano de mensura aprobado y debidamente registrado ante la Dirección Nacional de Catastro en 2021.',
        },
        {
          type: 'success',
          title: 'Libre de Embargos y Afectaciones',
          desc: 'Informe registral negativo certificado. Cero gravámenes personales o reales afectando el inmueble.',
        },
        {
          type: 'warning',
          title: 'Tarifa de Saneamiento Residual',
          desc: 'Se detecta una deuda municipal menor de $1.850 pesos uruguayos. Se sugiere retención notarial en boleto.',
        },
      ]);
    } else {
      setScore(100);
      setAlerts([
        {
          type: 'success',
          title: 'Blindaje Jurídico LOMAX Aprobado',
          desc: 'Inmueble calificado con Título Perfecto. 100% libre de embargos, planos al día, e impuestos municipales regularizados conforme a la LUC.',
        },
      ]);
    }
  };

  const handleStartAudit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!padron) return;
    setStep('dgr');
    setProgress(0);
    setLogs(['▸ Iniciando protocolo catastral y legal preventivo de LOMAX UY...']);
  };

  // Manejo de gestos táctiles (Swipe to close)
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartY(e.touches[0].clientY);
    setIsDragging(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartY === null) return;
    const currentY = e.touches[0].clientY;
    const diffY = currentY - touchStartY;
    if (diffY > 0) {
      setTranslateY(diffY);
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
    if (translateY > 120) {
      onClose();
    }
    setTranslateY(0);
    setTouchStartY(null);
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-[150] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[#0D2C54]/30 backdrop-blur-md animate-fade-in"
      onClick={(e) => {
        // Cerrar si se hace click fuera en desktop
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={sheetRef}
        className="relative w-full sm:max-w-2xl bg-[#FAF8F5] border-t sm:border border-[#0D2C54]/10 shadow-[0_24px_72px_rgba(13,44,84,0.15)] flex flex-col overflow-hidden max-h-[92vh] sm:max-h-[90vh] rounded-t-3xl sm:rounded-none animate-bottom-sheet select-none sm:select-text"
        style={{
          transform: translateY > 0 ? `translateY(${translateY}px)` : undefined,
          transition: isDragging ? 'none' : 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
        }}
      >
        {/* Tirador táctil iOS - Solo visible en mobile */}
        <div 
          className="sm:hidden w-full flex justify-center py-3 cursor-grab active:cursor-grabbing bg-[#FCFCFA]/80 backdrop-blur-sm border-b border-[#0D2C54]/5 sticky top-0 z-10"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div className="w-12 h-1.5 bg-[#0D2C54]/15 rounded-full" />
        </div>

        {/* Cabecera del Modal */}
        <div className="flex justify-between items-center px-6 sm:px-8 py-5 sm:py-6 border-b border-[#0D2C54]/5 bg-[#FCFCFA] relative">
          <div className="space-y-1">
            <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-widest text-[#C5A85A] font-bold">
              Consola del Comprador Seguro
            </span>
            <h3 className="text-xl sm:text-2xl font-normal text-[#0D2C54] uppercase tracking-wider font-title">
              Auditoría Digital de Títulos
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full hover:bg-[#0D2C54]/5 text-[#0D2C54]/75 transition-all text-lg cursor-pointer"
            aria-label="Cerrar modal"
          >
            ✕
          </button>
        </div>

        {/* Cuerpo del Modal */}
        <div className="px-6 sm:px-8 py-6 overflow-y-auto space-y-6 flex-grow scrollbar-hide">
          {step === 'ready' && (
            <form onSubmit={handleStartAudit} className="space-y-6">
              <p className="text-xs text-[#5C626A] leading-relaxed font-light font-sans">
                Ingrese los datos catastrales básicos para generar una pre-auditoría automática simulada. Realizamos un cruce digital en caliente imitando las consultas registrales y notariales del ecosistema uruguayo.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="dept-select" className="block text-[9px] font-mono uppercase tracking-wider text-[#7D6F8D] font-bold">
                    Departamento
                  </label>
                  <select
                    id="dept-select"
                    value={departamento}
                    onChange={(e) => setDepartamento(e.target.value)}
                    className="w-full px-4 py-3 bg-[#FCFCFA] border border-[#0D2C54]/10 focus:border-[#C5A85A] focus:outline-none font-mono text-xs text-[#0D2C54] rounded-none transition-colors"
                  >
                    <option>Montevideo</option>
                    <option>Maldonado</option>
                    <option>Canelones</option>
                    <option>Colonia</option>
                    <option>Rocha</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label htmlFor="padron-input" className="block text-[9px] font-mono uppercase tracking-wider text-[#7D6F8D] font-bold">
                    Número de Padrón Catastral
                  </label>
                  <input
                    id="padron-input"
                    type="number"
                    required
                    placeholder="Ej. 142839"
                    value={padron}
                    onChange={(e) => setPadron(e.target.value)}
                    className="w-full px-4 py-3 bg-[#FCFCFA] border border-[#0D2C54]/10 focus:border-[#C5A85A] focus:outline-none font-mono text-xs text-[#0D2C54] rounded-none transition-colors"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-4 bg-[#0D2C54] text-white font-mono text-xs uppercase tracking-widest font-black transition-all hover:bg-[#C5A85A] shadow-[4px_4px_0px_#C5A85A] hover:shadow-[2px_2px_0px_#C5A85A] hover:translate-x-[2px] hover:translate-y-[2px] cursor-pointer"
                >
                  Iniciar Auditoría Digital
                </button>
              </div>
            </form>
          )}

          {step !== 'ready' && step !== 'result' && (
            <div className="space-y-6 py-2">
              <div className="flex justify-between items-center text-[10px] sm:text-xs font-mono text-[#0D2C54] font-bold">
                <span className="uppercase tracking-widest animate-pulse whitespace-nowrap overflow-hidden text-ellipsis max-w-[80%]">
                  {step === 'dgr' && '⚡ Cruzando Datos con Registro Notarial...'}
                  {step === 'catastro' && '📐 Procesando Planos con Catastro Nacional...'}
                  {step === 'tributos' && '🧾 Auditando Tributos e Impuestos Municipales...'}
                  {step === 'sucesion' && '🔗 Verificando Sucesiones y Tracto de Herederos...'}
                </span>
                <span>{progress}%</span>
              </div>

              {/* Barra de progreso animada */}
              <div className="w-full bg-[#0D2C54]/5 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-gradient-to-r from-[#C5A85A] via-[#0D2C54] to-[#2C6E49] h-full transition-all duration-200"
                  style={{ width: `${progress}%` }}
                />
              </div>

              {/* Terminal de Logs en tiempo real */}
              <div className="bg-[#0D2C54]/95 text-[#FAF8F5] font-mono text-[9px] sm:text-[10px] p-5 sm:p-6 rounded-none space-y-2 border border-white/5 shadow-inner max-h-48 overflow-y-auto scrollbar-hide">
                <div className="text-[#C5A85A] font-black uppercase text-[8px] tracking-widest border-b border-white/10 pb-2 mb-2">
                  Logs del Motor de Blindaje LOMAX UY v2.5
                </div>
                {logs.map((log, index) => (
                  <div key={index} className="leading-relaxed animate-reveal-fade-in font-light">
                    {log}
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 'result' && (
            <div className="space-y-8 py-2">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-6 bg-[#FCFCFA] border border-[#0D2C54]/5 p-5 sm:p-6 shadow-sm">
                <div className="space-y-1 text-center sm:text-left">
                  <p className="text-[9px] sm:text-[10px] font-mono uppercase tracking-widest text-[#7D6F8D] font-bold">
                    Score de Blindaje Registrado
                  </p>
                  <p className="text-xs text-[#5C626A] font-light">
                    Padrón {padron} • {departamento}, Uruguay
                  </p>
                </div>

                {/* Score Circular Interactivo */}
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center">
                  <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                    <circle cx="50" cy="50" r="42" stroke="rgba(13,44,84,0.05)" strokeWidth="6" fill="none" />
                    <circle
                      cx="50"
                      cy="50"
                      r="42"
                      stroke={score === 100 ? '#2C6E49' : score > 80 ? '#C5A85A' : '#A34E36'}
                      strokeWidth="6"
                      strokeDasharray={263.8}
                      strokeDashoffset={263.8 - (263.8 * score) / 100}
                      strokeLinecap="round"
                      fill="none"
                      className="transition-all duration-1000 ease-out"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-xl sm:text-2xl font-bold text-[#0D2C54] font-title">{score}%</span>
                    <span className="text-[8px] font-mono text-[#7D6F8D] uppercase font-bold tracking-widest">
                      {score === 100 ? 'SEGURO' : score > 80 ? 'REGULAR' : 'ALERTA'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Detalles y Alertas */}
              <div className="space-y-4">
                <h4 className="text-[9px] sm:text-[10px] font-mono uppercase tracking-widest text-[#7D6F8D] font-bold">
                  Análisis Desglosado Notarial
                </h4>

                <div className="space-y-3">
                  {alerts.map((alert, index) => (
                    <div
                      key={index}
                      className={`p-4 sm:p-5 flex gap-4 border ${
                        alert.type === 'success'
                          ? 'bg-[#2C6E49]/5 border-[#2C6E49]/15 text-[#2C6E49]'
                          : alert.type === 'warning'
                          ? 'bg-[#C5A85A]/5 border-[#C5A85A]/15 text-[#8A7130]'
                          : 'bg-[#A34E36]/5 border-[#A34E36]/15 text-[#A34E36]'
                      }`}
                    >
                      <div className="text-base font-bold pt-0.5 select-none">
                        {alert.type === 'success' ? '✓' : alert.type === 'warning' ? '⚠' : '✗'}
                      </div>
                      <div className="space-y-1">
                        <h5 className="text-xs uppercase font-mono font-bold tracking-wide">
                          {alert.title}
                        </h5>
                        <p className="text-xs text-[#5C626A] leading-relaxed font-light font-sans">
                          {alert.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Formulario de Conversión Premium */}
              <div className="bg-[#0D2C54] text-white p-5 sm:p-8 space-y-5 shadow-lg relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.03)_1.5px,transparent_1.5px)] bg-[size:2rem_2rem] pointer-events-none opacity-40" />
                
                <div className="space-y-2 relative z-10">
                  <h4 className="text-base sm:text-lg font-normal uppercase tracking-wide text-white font-title">
                    ¿Quiere blindar o sanear esta propiedad?
                  </h4>
                  <p className="text-xs text-slate-300 font-light leading-relaxed font-sans">
                    Nuestros asesores registrales y escribanos expertos se encargan de resolver discrepancias de planos, deudas impositivas y estudios de títulos en tiempo récord. Agende una consulta.
                  </p>
                </div>

                <form onSubmit={(e) => { e.preventDefault(); alert('Datos de contacto recibidos. Un escribano especializado de LOMAX se comunicará con usted a la brevedad.'); onClose(); }} className="grid grid-cols-1 sm:grid-cols-2 gap-3 relative z-10">
                  <input
                    type="text"
                    required
                    placeholder="Nombre Completo"
                    className="px-4 py-3 bg-white/10 border border-white/15 focus:border-[#C5A85A] focus:outline-none font-mono text-xs text-white placeholder-slate-400 rounded-none transition-colors"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Teléfono / WhatsApp"
                    className="px-4 py-3 bg-white/10 border border-white/15 focus:border-[#C5A85A] focus:outline-none font-mono text-xs text-white placeholder-slate-400 rounded-none transition-colors"
                  />
                  <button
                    type="submit"
                    className="sm:col-span-2 py-3.5 bg-[#C5A85A] hover:bg-white text-black font-mono text-[10px] uppercase tracking-widest font-black transition-all cursor-pointer text-center shadow-[2px_2px_0px_rgba(255,255,255,0.2)] hover:shadow-none hover:translate-x-[1px] hover:translate-y-[1px]"
                  >
                    Agendar Asesoría Jurídica Sin Costo
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

