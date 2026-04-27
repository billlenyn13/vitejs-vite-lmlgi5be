import React, { useState, useEffect, useRef } from 'react';
import {
  ClipboardList,
  Upload,
  Stethoscope,
  FileText,
  User,
  Activity,
  Brain,
  Plus,
  Printer,
  Camera,
  Microscope,
  AlertCircle,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Info,
  Home,
  Clock,
  Zap,
  Sparkles,
  MessageSquare,
  Share2,
  ShieldAlert,
  Utensils,
  RefreshCw,
  FlaskConical,
  Syringe,
  Pill,
  FileSearch,
  HeartPulse,
  Scale,
  Baby,
  Siren,
  BookOpen,
  Calculator,
  X,
  Search,
  ChevronDown,
  ImagePlus,
  Ambulance,
  Bed,
  ListOrdered,
} from 'lucide-react';

// La plataforma inyectará el API Key automáticamente en el entorno de ejecución
const apiKey = 'AIzaSyAzd9bBINm7kt15YbeQcDzc8CibuuaUq4Q';

const PEDIATRIC_DATABASE = {
  'Analgésicos y Antipiréticos': [
    {
      name: 'Paracetamol Jarabe (120mg/5ml)',
      conc: '120mg/5ml',
      vol: 5,
      doseMgKg: 15,
      freq: 'cada 6 horas',
      type: 'dosis',
      form: 'Jarabe',
      route: 'Vía Oral (VO)',
    },
    {
      name: 'Paracetamol Gotas (100mg/1ml)',
      conc: '100mg/1ml',
      vol: 1,
      doseMgKg: 10,
      freq: 'cada 6 horas',
      type: 'dosis',
      form: 'Gotas',
      route: 'Vía Oral (VO)',
      note: 'Equivale a 2-3 gotas por Kg',
    },
    {
      name: 'Ibuprofeno Jarabe (100mg/5ml)',
      conc: '100mg/5ml',
      vol: 5,
      doseMgKg: 10,
      freq: 'cada 8 horas',
      type: 'dosis',
      form: 'Jarabe/Suspensión',
      route: 'Vía Oral (VO)',
    },
    {
      name: 'Metamizol Gotas (500mg/1ml)',
      conc: '500mg/1ml',
      vol: 1,
      doseMgKg: 20,
      freq: 'cada 8 horas',
      type: 'dosis',
      form: 'Gotas',
      route: 'Vía Oral (VO)',
    },
  ],
  Antibióticos: [
    {
      name: 'Amoxicilina (250mg/5ml)',
      conc: '250mg/5ml',
      vol: 5,
      doseMgKg: 50,
      freq: 'cada 8 horas',
      type: 'dia',
      form: 'Suspensión',
      route: 'Vía Oral (VO)',
    },
    {
      name: 'Cefalexina (250mg/5ml)',
      conc: '250mg/5ml',
      vol: 5,
      doseMgKg: 50,
      freq: 'cada 6 horas',
      type: 'dia',
      form: 'Suspensión',
      route: 'Vía Oral (VO)',
    },
    {
      name: 'Azitromicina (200mg/5ml)',
      conc: '200mg/5ml',
      vol: 5,
      doseMgKg: 10,
      freq: 'cada 24 horas',
      type: 'dia',
      form: 'Suspensión',
      route: 'Vía Oral (VO)',
    },
  ],
  Antiparasitarios: [
    {
      name: 'Albendazol (200mg/5ml)',
      conc: '200mg/5ml',
      vol: 5,
      doseMgKg: 15,
      freq: 'Dosis Única',
      type: 'dosis',
      form: 'Suspensión',
      route: 'Vía Oral (VO)',
    },
    {
      name: 'Nitazoxanida (100mg/5ml)',
      conc: '100mg/5ml',
      vol: 5,
      doseMgKg: 15,
      freq: 'cada 12 horas por 3 días',
      type: 'dia',
      form: 'Suspensión',
      route: 'Vía Oral (VO)',
    },
  ],
  'Respiratorios y Otros': [
    {
      name: 'Salbutamol Jarabe (2mg/5ml)',
      conc: '2mg/5ml',
      vol: 5,
      doseMgKg: 0.12,
      freq: 'cada 8 horas',
      type: 'dosis',
      form: 'Jarabe',
      route: 'Vía Oral (VO)',
    },
    {
      name: 'Sulfato de Zinc (20mg/5ml)',
      conc: '20mg/5ml',
      vol: 5,
      doseMgKg: 20,
      freq: 'cada 24 horas',
      type: 'fixed',
      form: 'Jarabe',
      route: 'Vía Oral (VO)',
    },
  ],
};

const EMERGENCY_PROTOCOLS = {
  roja: {
    title: 'CLAVE ROJA',
    steps: [
      'Activar equipo',
      'Vía aérea O2',
      '2 vías NaCl 0.9%',
      'Oxitocina 20 UI',
      'Misoprostol 800mcg',
    ],
    color: 'bg-red-600',
  },
  azul: {
    title: 'CLAVE AZUL',
    steps: [
      'DLI',
      'MgSO4 4g EV (Ataque)',
      'MgSO4 1g/h (Mantenimiento)',
      'Nifedipino 10mg VO',
    ],
    color: 'bg-blue-600',
  },
  amarilla: {
    title: 'CLAVE AMARILLA',
    steps: [
      'Identificar foco',
      'Cristaloides',
      'Ceftriaxona 2g + Metronidazol 500mg',
    ],
    color: 'bg-amber-500',
  },
};

const INITIAL_STATE = {
  patient: {
    fullName: '',
    age: '',
    weight: '',
    gender: 'Masc',
    personalHistory: '',
    familyHistory: '',
    allergies: '',
    currentMedication: '',
  },
  clinical: { symptoms: '', vitals: '' },
  image: null,
  imagePreview: null,
  analysis: null,
  isAnalyzing: false,
  error: null,
  extraFeature: null,
};

const App = () => {
  const [state, setState] = useState(INITIAL_STATE);
  const [activeTab, setActiveTab] = useState('patient');
  const [showRecipe, setShowRecipe] = useState(false);
  const [showIntro, setShowIntro] = useState(true);
  const [calcDrug, setCalcDrug] = useState(
    PEDIATRIC_DATABASE['Analgésicos y Antipiréticos'][0]
  );
  const [calcResult, setCalcResult] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => setShowIntro(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const cleanJsonResponse = (text) => {
    if (!text) return '';
    return text.replace(/```json|```/gi, '').trim();
  };

  const renderSafe = (val) => {
    if (val === null || val === undefined) return '';
    if (typeof val === 'object') {
      if (Array.isArray(val))
        return val
          .map((v) => (typeof v === 'object' ? JSON.stringify(v) : v))
          .join(', ');
      return JSON.stringify(val);
    }
    return String(val);
  };

  // Manejador para carga de imágenes del Visor IA
  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Crear preview
    const previewUrl = URL.createObjectURL(file);

    // Convertir a base64 para enviar a la API
    const reader = new FileReader();
    reader.onloadend = () => {
      setState((p) => ({
        ...p,
        image: reader.result,
        imagePreview: previewUrl,
      }));
    };
    reader.readAsDataURL(file);
  };

  // Función robusta y simplificada para evitar bloqueos de la API
  const callGemini = async (
    prompt,
    systemInstruction = '',
    imageData = null
  ) => {
    const model = 'gemini-2.5-flash';
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

    // Unimos el rol médico (systemInstruction) directamente con el caso del paciente
    const combinedText = systemInstruction + '\n\nCASO A ANALIZAR:\n' + prompt;

    const payload = {
      contents: [{ parts: [{ text: combinedText }] }],
    };

    if (imageData) {
      const base64Data = imageData.split(',')[1];
      const mimeType = imageData.split(';')[0].split(':')[1] || 'image/jpeg';
      payload.contents[0].parts.push({
        inlineData: { mimeType: mimeType, data: base64Data },
      });
    }

    let retries = 3;
    let delay = 1000;

    for (let i = 0; i < retries; i++) {
      try {
        const response = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });

        const result = await response.json();

        if (result.error) throw new Error(result.error.message);
        return result.candidates?.[0]?.content?.parts?.[0]?.text;
      } catch (error) {
        if (i === retries - 1) throw error;
        await new Promise((resolve) => setTimeout(resolve, delay));
        delay *= 2;
      }
    }
  };

  const analyzeClinicalCase = async () => {
    if (!state.clinical.symptoms) {
      setState((p) => ({
        ...p,
        error:
          'Dr. Zavaleta, complete los Signos y Síntomas para poder analizar el caso.',
      }));
      return;
    }
    setState((p) => ({ ...p, isAnalyzing: true, error: null }));

    const sysPrompt = `Eres un Médico Serumnista Experto en Perú apoyando al Dr. Bill Zavaleta. 
    REGLA DE ORO: Basa todos tus juicios diagnósticos, planes de trabajo y planes terapéuticos ESTRICTAMENTE en las Guías de Práctica Clínica (GPC) y Normas Técnicas de Salud (NTS) actualizadas del Ministerio de Salud (MINSA) y EsSalud del Perú. 
    Responde estrictamente en formato JSON válido.
    Evalúa la gravedad clínica y determina el destino del paciente.
    Campos obligatorios:
    - patient_destination: Debe ser exactamente "AMBULATORIO", "EMERGENCIA" o "HOSPITALIZACION".
    - step_by_step_management: [string] (Array de strings. Si es emergencia u hospitalización, enumera las indicaciones médicas exactas paso a paso como en una historia clínica: Ej. "1. Hospitalizar en medicina", "2. NPO", "3. CFV cada 4h", "4. Vía periférica con NaCl 0.9% a 45 gotas/min", etc. Si es ambulatorio, indica los pasos generales a seguir basándote en la NTS correspondiente).
    - diagnostics: [{cie10: string, desc: string}]
    - treatment: [{generic_name, brand_name, concentration, form, dose_amount, timing, instructions, route, frequency, duration}]
    - his_codes: [{code, desc, activity}]
    - nts_alerts: [string] (Cita la NTS o GPC peruana utilizada como referencia si aplica).
    - labTests: [{test: string, reason: string}] (Exámenes de laboratorio o imágenes a solicitar para confirmar diagnóstico o manejo)
    - alarms: [string]
    - diet: string
    - physiopathology: string
    - disposition: string`;

    try {
      const prompt = `PACIENTE: ${JSON.stringify(
        state.patient
      )}\nSIGNOS Y SÍNTOMAS: ${state.clinical.symptoms}\nFÍSICO/VITALES: ${
        state.clinical.vitals
      }\n¿Hay imagen adjunta?: ${
        state.image
          ? 'Sí, analizar hallazgos y correlacionar con síntomas.'
          : 'No'
      }`;
      const res = await callGemini(prompt, sysPrompt, state.image);

      let data;
      try {
        data = JSON.parse(cleanJsonResponse(res));
      } catch (parseError) {
        throw new Error(
          'El formato de respuesta de la IA fue inválido. Por favor, reintenta el diagnóstico.'
        );
      }

      // Asegurar que sean arrays para evitar errores de map() al renderizar
      const safeData = {
        ...data,
        patient_destination: data.patient_destination || 'AMBULATORIO',
        step_by_step_management: Array.isArray(data.step_by_step_management)
          ? data.step_by_step_management
          : [],
        diagnostics: Array.isArray(data.diagnostics)
          ? data.diagnostics
          : data.diagnostics
          ? [data.diagnostics]
          : [],
        treatment: Array.isArray(data.treatment)
          ? data.treatment
          : data.treatment
          ? [data.treatment]
          : [],
        his_codes: Array.isArray(data.his_codes)
          ? data.his_codes
          : data.his_codes
          ? [data.his_codes]
          : [],
        nts_alerts: Array.isArray(data.nts_alerts)
          ? data.nts_alerts
          : data.nts_alerts
          ? [data.nts_alerts]
          : [],
        labTests: Array.isArray(data.labTests)
          ? data.labTests
          : data.labTests
          ? [data.labTests]
          : [],
        alarms: Array.isArray(data.alarms)
          ? data.alarms
          : data.alarms
          ? [data.alarms]
          : [],
      };

      setState((p) => ({ ...p, analysis: safeData, isAnalyzing: false }));
      setActiveTab('analysis');
    } catch (err) {
      setState((p) => ({
        ...p,
        error: `Error: ${err.message}`,
        isAnalyzing: false,
      }));
    }
  };

  const runExtraFeature = async (type) => {
    setState((p) => ({
      ...p,
      extraFeature: { title: 'Generando...', content: '', loading: true },
    }));
    const prompts = {
      explicar:
        'Explica este diagnóstico a un paciente de forma muy sencilla y empática en lenguaje cotidiano peruano. Texto plano.',
      referencia:
        'Redacta una Nota de Referencia Médica formal S.O.A.P. dirigida al siguiente nivel de atención justificando la referencia. Texto plano.',
      interacciones:
        'Analiza posibles interacciones medicamentosas con la medicación actual del paciente y el nuevo tratamiento propuesto. Texto plano.',
      nutricion:
        'Genera un plan nutricional detallado y adaptado a los insumos comunes en Perú para esta condición. Texto plano.',
    };
    const titles = {
      explicar: 'EXPLICACIÓN AL PACIENTE',
      referencia: 'NOTA DE REFERENCIA',
      interacciones: 'ANÁLISIS DE INTERACCIONES',
      nutricion: 'PLAN NUTRICIONAL',
    };
    try {
      const response = await callGemini(
        `CASO CLÍNICO: ${JSON.stringify(
          state.analysis
        )}\nDATOS PACIENTE: ${JSON.stringify(state.patient)}`,
        prompts[type]
      );
      setState((p) => ({
        ...p,
        extraFeature: {
          title: titles[type],
          content: response,
          loading: false,
        },
      }));
    } catch (e) {
      setState((p) => ({
        ...p,
        extraFeature: null,
        error: 'Hubo un error al generar la función especializada. Reintenta.',
      }));
    }
  };

  const handlePediatricCalc = () => {
    const weight = parseFloat(state.patient.weight);
    if (!weight || !calcDrug) return;
    let mlPerDose;
    if (calcDrug.type === 'dosis') {
      mlPerDose =
        (weight * calcDrug.doseMgKg * calcDrug.vol) / parseInt(calcDrug.conc);
    } else if (calcDrug.type === 'dia') {
      const dosesPerDay = calcDrug.freq.includes('8 horas')
        ? 3
        : calcDrug.freq.includes('12 horas')
        ? 2
        : 4;
      mlPerDose =
        (weight * calcDrug.doseMgKg * calcDrug.vol) /
        (parseInt(calcDrug.conc) * dosesPerDay);
    } else {
      mlPerDose = calcDrug.vol;
    }
    setCalcResult({
      ml: mlPerDose.toFixed(1),
      freq: calcDrug.freq,
      form: calcDrug.form,
      route: calcDrug.route,
    });
  };

  const updateField = (cat, f, v) =>
    setState((p) => ({ ...p, [cat]: { ...p[cat], [f]: v } }));

  const getDestinationBadge = (destination) => {
    if (destination === 'EMERGENCIA')
      return (
        <div className="bg-red-600 text-white px-4 py-2 rounded-full text-xs font-black flex items-center gap-2 shadow-lg shadow-red-500/30 animate-pulse">
          <Ambulance size={16} /> EMERGENCIA
        </div>
      );
    if (destination === 'HOSPITALIZACION')
      return (
        <div className="bg-amber-500 text-white px-4 py-2 rounded-full text-xs font-black flex items-center gap-2 shadow-lg shadow-amber-500/30">
          <Bed size={16} /> HOSPITALIZACIÓN
        </div>
      );
    return (
      <div className="bg-green-500 text-white px-4 py-2 rounded-full text-xs font-black flex items-center gap-2 shadow-lg shadow-green-500/30">
        <User size={16} /> AMBULATORIO
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#F1F5F9] flex flex-col md:flex-row font-sans text-slate-800">
      {showIntro && (
        <div className="fixed inset-0 z-[300] bg-slate-900 flex flex-col items-center justify-center">
          <div className="w-24 h-24 bg-indigo-600 rounded-[2rem] flex items-center justify-center mb-6 animate-pulse shadow-2xl shadow-indigo-500/50">
            <Stethoscope size={48} className="text-white" />
          </div>
          <h1 className="text-white text-4xl font-black">Dr. Bill Zavaleta</h1>
          <p className="text-indigo-400 font-bold uppercase tracking-[0.4em] mt-2 text-xs">
            Clinical Assist PRO v3.5
          </p>
        </div>
      )}

      {/* Sidebar Navigation */}
      <aside className="w-full md:w-80 bg-white border-r border-slate-200 p-8 flex flex-col gap-2 shadow-sm shrink-0 overflow-y-auto">
        <div className="flex items-center gap-4 mb-10">
          <div className="bg-indigo-600 p-2.5 rounded-2xl text-white shadow-lg">
            <Activity size={24} />
          </div>
          <div>
            <h1 className="font-black text-xl leading-none">ClinicalAssist</h1>
            <p className="text-[10px] text-indigo-600 font-bold uppercase tracking-widest mt-1">
              SERUMS 2026
            </p>
          </div>
        </div>
        <nav className="space-y-1">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-4 mb-2">
            Consulta
          </p>
          {[
            { id: 'patient', icon: User, label: 'Filiación' },
            { id: 'clinical', icon: ClipboardList, label: 'Evaluación' },
            { id: 'imaging', icon: Camera, label: 'Visor IA' },
            { id: 'analysis', icon: Brain, label: 'Diagnóstico' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-4 px-5 py-3.5 rounded-2xl transition-all font-bold text-sm uppercase ${
                activeTab === item.id
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100'
                  : 'text-slate-400 hover:bg-slate-50 hover:text-indigo-600'
              }`}
            >
              <item.icon size={18} /> {item.label}
            </button>
          ))}
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-4 mt-6 mb-2">
            Módulos
          </p>
          {[
            { id: 'pediatrics', icon: Calculator, label: 'Calc. Pediátrica' },
            { id: 'emergency', icon: Siren, label: 'Claves' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-4 px-5 py-3.5 rounded-2xl transition-all font-bold text-sm uppercase ${
                activeTab === item.id
                  ? 'bg-red-600 text-white shadow-lg'
                  : 'text-slate-400 hover:bg-slate-50'
              }`}
            >
              <item.icon size={18} /> {item.label}
            </button>
          ))}
        </nav>
      </aside>

      <main className="flex-1 p-6 md:p-12 overflow-y-auto">
        <div className="max-w-5xl mx-auto">
          {/* Módulo: Filiación */}
          {activeTab === 'patient' && (
            <div className="space-y-8 animate-in slide-in-from-right-8 duration-500">
              <h2 className="text-3xl font-black text-slate-800 tracking-tight">
                Filiación y Antecedentes
              </h2>
              <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="md:col-span-2 space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">
                    Nombre Completo
                  </label>
                  <input
                    className="w-full p-4 rounded-xl bg-slate-50 border-none font-bold outline-none"
                    value={state.patient.fullName}
                    onChange={(e) =>
                      updateField('patient', 'fullName', e.target.value)
                    }
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">
                    Edad
                  </label>
                  <input
                    className="w-full p-4 rounded-xl bg-slate-50 border-none font-bold outline-none"
                    type="number"
                    value={state.patient.age}
                    onChange={(e) =>
                      updateField('patient', 'age', e.target.value)
                    }
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">
                    Peso (Kg)
                  </label>
                  <input
                    className="w-full p-4 rounded-xl bg-slate-50 border-none font-bold outline-none"
                    type="number"
                    value={state.patient.weight}
                    onChange={(e) =>
                      updateField('patient', 'weight', e.target.value)
                    }
                  />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-[10px] font-black text-indigo-500 uppercase tracking-widest leading-none">
                    Antecedentes Personales
                  </label>
                  <textarea
                    className="w-full p-4 rounded-xl bg-slate-50 border-none h-24 outline-none font-medium"
                    value={state.patient.personalHistory}
                    onChange={(e) =>
                      updateField('patient', 'personalHistory', e.target.value)
                    }
                  />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-[10px] font-black text-blue-500 uppercase tracking-widest leading-none">
                    Antecedentes Familiares
                  </label>
                  <textarea
                    className="w-full p-4 rounded-xl bg-slate-50 border-none h-24 outline-none font-medium"
                    value={state.patient.familyHistory}
                    onChange={(e) =>
                      updateField('patient', 'familyHistory', e.target.value)
                    }
                  />
                </div>
                <div className="md:col-span-4 space-y-2">
                  <label className="text-[10px] font-black text-red-400 uppercase tracking-widest leading-none">
                    Alergias / Medicación Actual
                  </label>
                  <textarea
                    className="w-full p-4 rounded-xl bg-red-50/30 border-none h-24 outline-none text-red-700 font-bold"
                    value={state.patient.allergies}
                    onChange={(e) =>
                      updateField('patient', 'allergies', e.target.value)
                    }
                  />
                </div>
              </div>
              <button
                onClick={() => setActiveTab('clinical')}
                className="ml-auto bg-indigo-600 text-white px-10 py-4 rounded-2xl font-bold flex items-center gap-2 shadow-lg transition-transform hover:scale-105 active:scale-95"
              >
                Evaluación <ChevronRight size={18} />
              </button>
            </div>
          )}

          {/* Módulo: Evaluación */}
          {activeTab === 'clinical' && (
            <div className="space-y-8 animate-in slide-in-from-right-8 duration-500">
              <h2 className="text-3xl font-black text-slate-800 tracking-tight">
                Evaluación Médica
              </h2>
              <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-8">
                <div className="space-y-2">
                  <label className="text-xs font-black text-indigo-600 uppercase tracking-widest flex items-center gap-2 leading-none">
                    <ClipboardList size={14} /> Signos y Síntomas
                  </label>
                  <textarea
                    className="w-full p-6 rounded-3xl bg-indigo-50/30 border-none outline-none font-medium text-lg leading-relaxed h-48 focus:bg-white transition-all"
                    placeholder="Relato detallado..."
                    value={state.clinical.symptoms}
                    onChange={(e) =>
                      updateField('clinical', 'symptoms', e.target.value)
                    }
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest leading-none">
                    Examen Físico / Vitales
                  </label>
                  <textarea
                    className="w-full p-6 rounded-3xl bg-slate-50 border-none outline-none font-medium h-32 focus:bg-white transition-all"
                    placeholder="PA, FC, T°..."
                    value={state.clinical.vitals}
                    onChange={(e) =>
                      updateField('clinical', 'vitals', e.target.value)
                    }
                  />
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => setActiveTab('imaging')}
                    className="bg-indigo-50 text-indigo-600 px-6 py-6 rounded-[2rem] font-black text-sm flex items-center justify-center gap-3 transition-all hover:bg-indigo-100 shadow-sm border border-indigo-100 w-1/3"
                  >
                    <Camera size={20} /> ADJUNTAR IMAGEN
                  </button>
                  <button
                    disabled={state.isAnalyzing}
                    onClick={analyzeClinicalCase}
                    className="w-2/3 bg-slate-900 text-white py-6 rounded-[2rem] font-black text-xl shadow-2xl flex items-center justify-center gap-3 active:scale-95 transition-all"
                  >
                    {state.isAnalyzing ? (
                      <RefreshCw className="animate-spin" />
                    ) : (
                      <Brain />
                    )}{' '}
                    {state.isAnalyzing ? 'PROCESANDO...' : 'DIAGNOSTICAR'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Módulo: Visor IA */}
          {activeTab === 'imaging' && (
            <div className="space-y-8 animate-in slide-in-from-right-8 duration-500">
              <h2 className="text-3xl font-black text-slate-800 tracking-tight">
                Visor IA de Imágenes
              </h2>
              <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-6">
                <p className="text-slate-500 font-medium">
                  Sube una radiografía, EKG o fotografía clínica para que el
                  asistente de Inteligencia Artificial correlacione los
                  hallazgos visuales con los signos y síntomas proporcionados.
                </p>

                {!state.imagePreview ? (
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="border-4 border-dashed border-indigo-100 rounded-[2.5rem] p-16 flex flex-col items-center justify-center gap-6 cursor-pointer hover:bg-indigo-50/50 hover:border-indigo-300 transition-all group"
                  >
                    <div className="w-24 h-24 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-500 group-hover:scale-110 transition-transform shadow-inner">
                      <ImagePlus size={40} />
                    </div>
                    <div className="text-center">
                      <p className="font-black text-slate-700 text-lg">
                        Haz clic aquí para seleccionar imagen
                      </p>
                      <p className="text-sm font-bold text-slate-400 mt-2">
                        Formatos permitidos: JPG, PNG
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="relative rounded-[2rem] overflow-hidden border border-slate-200 shadow-sm bg-slate-900 flex justify-center items-center h-[400px]">
                      <img
                        src={state.imagePreview}
                        alt="Preview"
                        className="w-full h-full object-contain"
                      />
                      <button
                        onClick={() =>
                          setState((p) => ({
                            ...p,
                            image: null,
                            imagePreview: null,
                          }))
                        }
                        className="absolute top-4 right-4 bg-red-500 text-white p-3 rounded-full hover:bg-red-600 shadow-lg transition-transform hover:scale-110"
                      >
                        <X size={20} />
                      </button>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-green-50 text-green-700 rounded-2xl border border-green-100">
                      <p className="text-xs font-black uppercase tracking-widest flex items-center gap-2">
                        <CheckCircle2 size={16} /> Imagen lista para análisis
                      </p>
                      <button
                        onClick={() => setActiveTab('clinical')}
                        className="text-xs font-bold underline"
                      >
                        Volver a Evaluación
                      </button>
                    </div>
                  </div>
                )}
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleImageUpload}
                  accept="image/*"
                  className="hidden"
                />
              </div>
            </div>
          )}

          {/* Módulo: Resultado de Diagnóstico */}
          {activeTab === 'analysis' && state.analysis && (
            <div className="space-y-6 animate-in fade-in duration-700 pb-20">
              {/* Cabecera Principal y Destino del Paciente */}
              <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 bg-indigo-500 rounded-2xl flex items-center justify-center text-white shadow-lg">
                    <CheckCircle2 size={30} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black text-slate-800 tracking-tight leading-none">
                      Resultado Clínico
                    </h2>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">
                      CLINICAL ASSIST PRO v3.5
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4 w-full md:w-auto">
                  {getDestinationBadge(state.analysis.patient_destination)}
                  <button
                    onClick={() => setShowRecipe(true)}
                    className="bg-slate-900 text-white px-8 py-3.5 rounded-2xl text-xs font-black flex items-center gap-3 shadow-xl transition-transform active:scale-95"
                  >
                    <Printer size={18} /> RECETA / ORDEN
                  </button>
                </div>
              </div>

              {/* JUICIO DIAGNÓSTICO CIE-10 */}
              <div className="bg-slate-900 p-8 rounded-[2.5rem] shadow-xl relative overflow-hidden border-b-4 border-yellow-500">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                  <Brain size={120} className="text-yellow-400" />
                </div>
                <div className="flex items-center gap-2 mb-6 relative z-10">
                  <FileText size={16} className="text-yellow-400" />
                  <h3 className="text-[11px] font-black text-yellow-400 uppercase tracking-[0.3em]">
                    JUICIO DIAGNÓSTICO CIE-10
                  </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10">
                  {(state.analysis.diagnostics || []).map((d, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-4 bg-white/5 p-4 rounded-2xl border border-white/10 transition-all hover:bg-white/10"
                    >
                      <span className="text-xl font-black text-yellow-400 leading-none">
                        {renderSafe(d.cie10)}
                      </span>
                      <p className="text-sm font-black text-white uppercase tracking-tight leading-tight">
                        {renderSafe(d.desc)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* MANEJO CLÍNICO PASO A PASO Y EXÁMENES (NUEVA SECCIÓN) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Plan de Trabajo / Paso a Paso */}
                <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm h-full">
                  <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2 leading-none">
                    <ListOrdered size={16} className="text-indigo-500" />{' '}
                    INDICACIONES MÉDICAS (PASO A PASO)
                  </h3>
                  <div className="space-y-4">
                    {state.analysis.step_by_step_management &&
                    state.analysis.step_by_step_management.length > 0 ? (
                      state.analysis.step_by_step_management.map((step, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <div className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 font-black text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                            {i + 1}
                          </div>
                          <p className="text-sm font-bold text-slate-700 leading-snug">
                            {renderSafe(step)}
                          </p>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm font-medium text-slate-400 italic">
                        No se especificaron pasos secuenciales. Ver plan
                        terapéutico abajo.
                      </p>
                    )}
                  </div>
                </div>

                {/* Exámenes Auxiliares */}
                <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm h-full">
                  <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2 leading-none">
                    <Microscope size={16} className="text-indigo-500" />{' '}
                    EXÁMENES AUXILIARES SOLICITADOS
                  </h3>
                  <div className="space-y-3">
                    {state.analysis.labTests &&
                    state.analysis.labTests.length > 0 ? (
                      state.analysis.labTests.map((lab, i) => (
                        <div
                          key={i}
                          className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col gap-1"
                        >
                          <p className="text-sm font-black text-slate-800 uppercase leading-tight">
                            {renderSafe(lab.test)}
                          </p>
                          <p className="text-[11px] font-medium text-slate-500">
                            Motivo: {renderSafe(lab.reason)}
                          </p>
                        </div>
                      ))
                    ) : (
                      <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-center">
                        <p className="text-xs font-bold text-slate-400 uppercase">
                          No se requieren exámenes auxiliares por el momento.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Botones Especializados */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { id: 'explicar', icon: MessageSquare, label: 'EXPLICAR' },
                  { id: 'referencia', icon: FileSearch, label: 'REFERENCIA' },
                  {
                    id: 'interacciones',
                    icon: ShieldAlert,
                    label: 'INTERACCIONES',
                  },
                  { id: 'nutricion', icon: Utensils, label: 'NUTRICION' },
                ].map((btn) => (
                  <button
                    key={btn.id}
                    onClick={() => runExtraFeature(btn.id)}
                    className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all flex flex-col items-center gap-3 active:scale-95 group"
                  >
                    <btn.icon
                      size={28}
                      className="text-slate-700 group-hover:text-indigo-600 transition-transform group-hover:scale-110"
                    />
                    <span className="text-[10px] font-black text-slate-500 tracking-widest text-center uppercase">
                      {btn.label}
                    </span>
                  </button>
                ))}
              </div>

              {/* Grid Inferior: NTS, HIS y Tratamiento Fármacológico */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                <div className="md:col-span-4 space-y-6">
                  {/* ALERTAS NTS */}
                  <div className="bg-indigo-600 p-8 rounded-[2.5rem] text-white shadow-lg">
                    <h3 className="text-[11px] font-black text-indigo-200 uppercase tracking-widest mb-6 flex items-center gap-2">
                      <BookOpen size={18} /> ALERTAS NTS
                    </h3>
                    <div className="space-y-3">
                      {(state.analysis.nts_alerts || []).map((nt, i) => (
                        <div
                          key={i}
                          className="bg-white/10 p-4 rounded-xl text-xs font-bold leading-relaxed border border-white/10"
                        >
                          ✓ {renderSafe(nt)}
                        </div>
                      ))}
                    </div>
                  </div>
                  {/* CODIFICACIÓN HIS */}
                  <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
                    <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-6 leading-none">
                      CODIFICACIÓN HIS
                    </h3>
                    <div className="space-y-3">
                      {(state.analysis.his_codes || []).map((his, i) => (
                        <div
                          key={i}
                          className="flex justify-between items-center p-4 bg-slate-50 rounded-xl border border-slate-100"
                        >
                          <div className="flex-1 leading-tight">
                            <p className="text-xs font-black text-slate-800">
                              {renderSafe(his.code)}
                            </p>
                            <p className="text-[9px] text-slate-500 uppercase font-bold">
                              {renderSafe(his.desc)}
                            </p>
                          </div>
                          <span className="text-[10px] font-black text-indigo-600 bg-white border border-indigo-100 px-3 py-1 rounded-lg ml-3 uppercase">
                            {renderSafe(his.activity)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* PLAN TERAPÉUTICO ESPECÍFICO (FÁRMACOS) */}
                <div className="md:col-span-8">
                  <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm h-full">
                    <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-8 flex items-center gap-2 leading-none">
                      <Syringe size={14} className="text-indigo-500" /> RECETA
                      MÉDICA / FÁRMACOS
                    </h3>
                    <div className="space-y-6">
                      {(state.analysis.treatment || []).map((t, i) => (
                        <div
                          key={i}
                          className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100 transition-all hover:bg-white hover:shadow-lg"
                        >
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <div className="flex items-center gap-2">
                                <p className="text-lg font-black text-indigo-900 uppercase leading-none tracking-tighter">
                                  {renderSafe(t.generic_name)}
                                </p>
                                <span className="text-[10px] font-black text-slate-400 italic">
                                  ({renderSafe(t.brand_name)})
                                </span>
                              </div>
                              <p className="text-[11px] font-black text-indigo-400 uppercase tracking-widest mt-1.5">
                                {renderSafe(t.concentration)} —{' '}
                                {renderSafe(t.form)}
                              </p>
                            </div>
                            <span className="text-[10px] bg-indigo-600 text-white px-4 py-1.5 rounded-full font-black uppercase tracking-tighter shadow-md">
                              {renderSafe(t.route)}
                            </span>
                          </div>
                          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-[12px] font-bold">
                            <div className="p-3 bg-white rounded-2xl border border-slate-100 shadow-sm">
                              <p className="text-[9px] text-slate-400 uppercase mb-1 tracking-widest">
                                Dosis / Vez
                              </p>
                              <p className="text-indigo-700 font-black text-base">
                                {renderSafe(t.dose_amount)}
                              </p>
                            </div>
                            <div className="p-3 bg-white rounded-2xl border border-slate-100 shadow-sm">
                              <p className="text-[9px] text-slate-400 uppercase mb-1 tracking-widest">
                                Frecuencia
                              </p>
                              <p className="text-slate-800">
                                {renderSafe(t.frequency)}
                              </p>
                            </div>
                            <div className="p-3 bg-white rounded-2xl border border-slate-100 shadow-sm col-span-2 md:col-span-1">
                              <p className="text-[9px] text-slate-400 uppercase mb-1 tracking-widest">
                                Duración
                              </p>
                              <p className="text-slate-800">
                                {renderSafe(t.duration)}
                              </p>
                            </div>
                          </div>
                          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-2">
                            <div className="flex items-center gap-3 bg-indigo-50/50 p-3 rounded-2xl">
                              <Clock size={16} className="text-indigo-600" />
                              <p className="text-[11px] font-black text-indigo-900 uppercase tracking-tighter">
                                Horario: {renderSafe(t.timing)}
                              </p>
                            </div>
                            <div className="flex items-center gap-3 bg-slate-100/50 p-3 rounded-2xl">
                              <Info size={16} className="text-slate-500" />
                              <p className="text-[10px] text-slate-600 font-bold leading-tight">
                                Nota: {renderSafe(t.instructions)}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                      {(!state.analysis.treatment ||
                        state.analysis.treatment.length === 0) && (
                        <p className="text-sm font-bold text-slate-400 italic text-center py-6">
                          No se indicaron fármacos específicos para este caso.
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Módulo: Calculadora Pediátrica */}
          {activeTab === 'pediatrics' && (
            <div className="space-y-8 animate-in slide-in-from-bottom-8">
              <h2 className="text-3xl font-black text-slate-800 flex items-center gap-3">
                <Calculator className="text-indigo-600" size={32} /> Calculadora
                DIGEMID
              </h2>
              <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">
                      Peso (Kg)
                    </label>
                    <input
                      type="number"
                      className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none font-black text-3xl text-indigo-600 outline-none"
                      value={state.patient.weight}
                      onChange={(e) =>
                        updateField('patient', 'weight', e.target.value)
                      }
                      placeholder="0.0"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">
                      Fármaco
                    </label>
                    <div className="relative">
                      <select
                        className="w-full p-4 rounded-xl bg-slate-50 border-none font-bold text-sm appearance-none outline-none cursor-pointer"
                        value={JSON.stringify(calcDrug)}
                        onChange={(e) => {
                          setCalcDrug(JSON.parse(e.target.value));
                          setCalcResult(null);
                        }}
                      >
                        {Object.entries(PEDIATRIC_DATABASE).map(
                          ([category, drugs]) => (
                            <optgroup
                              key={category}
                              label={category}
                              className="text-indigo-600 uppercase font-black text-[10px]"
                            >
                              {drugs.map((drug) => (
                                <option
                                  key={drug.name}
                                  value={JSON.stringify(drug)}
                                  className="text-slate-700 normal-case font-bold"
                                >
                                  {drug.name}
                                </option>
                              ))}
                            </optgroup>
                          )
                        )}
                      </select>
                      <ChevronDown
                        size={18}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                      />
                    </div>
                  </div>
                  <button
                    onClick={handlePediatricCalc}
                    className="w-full bg-indigo-600 text-white py-5 rounded-2xl font-black uppercase tracking-widest shadow-xl active:scale-95 transition-all"
                  >
                    Calcular Dosis
                  </button>
                </div>
                <div className="bg-slate-900 rounded-[3rem] p-10 text-white flex flex-col items-center justify-center relative overflow-hidden group">
                  <Activity
                    size={180}
                    className="absolute -bottom-10 -right-10 opacity-5 text-white"
                  />
                  {calcResult ? (
                    <div className="text-center space-y-4 relative z-10 animate-in zoom-in-95">
                      <p className="text-[11px] font-black text-indigo-400 uppercase tracking-[0.4em]">
                        ADMINISTRAR
                      </p>
                      <h3 className="text-8xl font-black text-white leading-none">
                        {calcResult.ml}
                        <span className="text-3xl ml-2 text-indigo-300 font-bold">
                          ml
                        </span>
                      </h3>
                      <div className="space-y-2 mt-2">
                        <span className="bg-white/10 px-6 py-2 rounded-xl text-xs font-black block border border-white/5">
                          {calcResult.freq}
                        </span>
                        <div className="flex gap-2 justify-center">
                          <span className="text-[10px] bg-indigo-600 px-3 py-1 rounded-full uppercase font-black">
                            {calcResult.form}
                          </span>
                          <span className="text-[10px] bg-slate-700 px-3 py-1 rounded-full uppercase font-black">
                            {calcResult.route}
                          </span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <Baby size={80} className="opacity-20 text-indigo-200" />
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Módulo: Protocolos de Emergencia */}
          {activeTab === 'emergency' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in slide-in-from-bottom-4">
              {Object.entries(EMERGENCY_PROTOCOLS).map(([k, d]) => (
                <div
                  key={k}
                  className="bg-white rounded-[2rem] overflow-hidden shadow-sm border border-slate-100 flex flex-col transition-all hover:scale-[1.02]"
                >
                  <div className={`${d.color} p-6 text-white`}>
                    <h3 className="font-black text-sm uppercase tracking-tighter leading-none">
                      {renderSafe(d.title)}
                    </h3>
                  </div>
                  <div className="p-6 flex-1 space-y-3">
                    {d.steps.map((s, i) => (
                      <div
                        key={i}
                        className="flex gap-3 text-[11px] font-bold text-slate-600 leading-snug"
                      >
                        <div className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center shrink-0 font-black text-[9px]">
                          {i + 1}
                        </div>
                        <p>{renderSafe(s)}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Error de Aplicación */}
          {state.error && (
            <div className="mt-8 p-6 bg-red-50 text-red-600 rounded-3xl border border-red-100 font-bold flex items-center gap-4 animate-pulse">
              <AlertCircle size={24} /> {state.error}
            </div>
          )}
        </div>

        {/* Modal Especializado (Para Botones Extra) */}
        {state.extraFeature && (
          <div className="fixed inset-0 z-[250] bg-slate-900/95 backdrop-blur-md flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden flex flex-col max-h-[85vh] animate-in zoom-in-95">
              <div className="p-8 border-b flex justify-between items-center bg-slate-50/50">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-8 bg-indigo-600 rounded-full"></div>
                  <h3 className="font-black text-xl uppercase tracking-tighter text-slate-800">
                    {renderSafe(state.extraFeature.title)}
                  </h3>
                </div>
                <button
                  onClick={() =>
                    setState((p) => ({ ...p, extraFeature: null }))
                  }
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-100 text-slate-400 hover:text-red-500 transition-all font-bold"
                >
                  ✕
                </button>
              </div>
              <div className="p-10 overflow-y-auto flex-1 text-slate-700 leading-relaxed font-medium text-base whitespace-pre-wrap">
                {state.extraFeature.loading ? (
                  <div className="flex flex-col items-center justify-center gap-6 py-20 animate-pulse">
                    <RefreshCw
                      className="animate-spin text-indigo-600"
                      size={48}
                    />
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">
                      PROCESANDO SOLICITUD...
                    </p>
                  </div>
                ) : (
                  renderSafe(state.extraFeature.content)
                )}
              </div>
              <div className="p-6 bg-slate-50 flex justify-end">
                <button
                  onClick={() =>
                    setState((p) => ({ ...p, extraFeature: null }))
                  }
                  className="bg-slate-900 text-white px-10 py-4 rounded-2xl font-black text-xs tracking-widest uppercase active:scale-95"
                >
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Receta / Orden Médica Imprimible */}
      {showRecipe && state.analysis && (
        <div className="fixed inset-0 bg-slate-900/95 backdrop-blur-xl z-[300] flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl p-12 space-y-8 overflow-y-auto max-h-[95vh] shadow-2xl animate-in zoom-in-95">
            <div className="flex justify-between items-start border-b-4 border-slate-900 pb-6">
              <div>
                <h2 className="text-3xl font-black uppercase text-slate-900 tracking-tighter leading-none">
                  Receta y Órdenes Médicas
                </h2>
                <p className="text-[11px] font-black text-slate-500 uppercase tracking-widest mt-1">
                  Dr. Bill L. Zavaleta Vasquez — CMP 117963
                </p>
              </div>
              <div className="flex flex-col items-end gap-2 text-right">
                <div className="text-[10px] font-black border-l-2 border-slate-900 pl-4 uppercase tracking-tight leading-relaxed">
                  TRUJILLO, PERÚ
                  <br />
                  {new Date().toLocaleDateString()}
                </div>
                {state.analysis.patient_destination === 'EMERGENCIA' && (
                  <span className="bg-red-600 text-white px-3 py-1 text-[9px] font-black uppercase rounded-full">
                    Atención por Emergencia
                  </span>
                )}
                {state.analysis.patient_destination === 'HOSPITALIZACION' && (
                  <span className="bg-amber-500 text-white px-3 py-1 text-[9px] font-black uppercase rounded-full">
                    Orden de Hospitalización
                  </span>
                )}
                {state.analysis.patient_destination === 'AMBULATORIO' && (
                  <span className="bg-green-500 text-white px-3 py-1 text-[9px] font-black uppercase rounded-full">
                    Atención Ambulatoria
                  </span>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 bg-slate-50 border-2 border-slate-900 text-[11px] font-black divide-x-2 divide-slate-900">
              <div className="p-4 uppercase">
                PACIENTE: {renderSafe(state.patient.fullName)}
              </div>
              <div className="p-4 uppercase text-right">
                EDAD: {renderSafe(state.patient.age)} AÑOS — PESO:{' '}
                {renderSafe(state.patient.weight)} KG
              </div>
            </div>

            <div className="space-y-8 min-h-[350px]">
              {/* Sección de Fármacos / Tratamiento Específico */}
              {state.analysis.treatment &&
                state.analysis.treatment.length > 0 && (
                  <div className="space-y-4">
                    <h4 className="text-[12px] font-black bg-slate-900 text-white px-4 py-2 uppercase tracking-widest">
                      RP / Fármacos e Indicaciones
                    </h4>
                    {state.analysis.treatment.map((t, i) => (
                      <div
                        key={i}
                        className="text-[12px] font-bold border-b-2 border-slate-100 pb-4 last:border-0"
                      >
                        <div className="flex justify-between items-start">
                          <p className="text-indigo-900 uppercase text-sm font-black">
                            {i + 1}. {renderSafe(t.generic_name)} (
                            {renderSafe(t.brand_name)})
                          </p>
                          <p className="text-[10px] font-black text-slate-400">
                            {renderSafe(t.concentration)} — {renderSafe(t.form)}
                          </p>
                        </div>
                        <p className="text-[13px] text-slate-900 mt-2 font-black leading-tight bg-indigo-50 p-2 rounded-lg border-l-4 border-indigo-600 uppercase">
                          Tomar/Administrar {renderSafe(t.dose_amount)} por{' '}
                          {renderSafe(t.route)} cada {renderSafe(t.frequency)}{' '}
                          durante {renderSafe(t.duration)}.
                        </p>
                      </div>
                    ))}
                  </div>
                )}

              {/* Órdenes Médicas / Paso a Paso (Para Emergencias y Hospitalización) */}
              {state.analysis.step_by_step_management &&
                state.analysis.step_by_step_management.length > 0 && (
                  <div className="space-y-4 pt-4">
                    <h4 className="text-[12px] font-black bg-indigo-600 text-white px-4 py-2 uppercase tracking-widest">
                      Indicaciones Médicas Especiales
                    </h4>
                    <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                      {state.analysis.step_by_step_management.map((step, i) => (
                        <p
                          key={i}
                          className="text-xs font-bold text-slate-800 uppercase leading-snug"
                        >
                          {i + 1}. {renderSafe(step)}
                        </p>
                      ))}
                    </div>
                  </div>
                )}

              {/* Orden de Exámenes Auxiliares */}
              {state.analysis.labTests &&
                state.analysis.labTests.length > 0 && (
                  <div className="space-y-4 pt-4">
                    <h4 className="text-[12px] font-black bg-slate-800 text-white px-4 py-2 uppercase tracking-widest">
                      Orden de Exámenes Auxiliares
                    </h4>
                    <ul className="list-disc list-inside space-y-2 p-2">
                      {state.analysis.labTests.map((lab, i) => (
                        <li
                          key={i}
                          className="text-xs font-bold text-slate-800 uppercase"
                        >
                          {renderSafe(lab.test)}{' '}
                          <span className="text-[10px] text-slate-500 font-medium lowercase">
                            ({renderSafe(lab.reason)})
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
            </div>

            <div className="pt-6 border-t-2 border-slate-100 grid grid-cols-2 gap-8">
              <div>
                <p className="text-[10px] font-black uppercase underline mb-2 tracking-widest">
                  Dieta General:
                </p>
                <p className="text-[11px] italic text-slate-700 font-medium leading-relaxed uppercase">
                  {state.analysis.diet || 'No especificada.'}
                </p>
              </div>
              <div className="p-4 bg-red-50 border-2 border-red-100 rounded-2xl">
                <p className="text-[9px] font-black text-red-700 uppercase mb-2 tracking-widest leading-none">
                  Signos de Alarma:
                </p>
                <p className="text-[10px] font-bold text-red-900 italic leading-tight uppercase">
                  {(state.analysis.alarms || []).join(', ')}
                </p>
              </div>
            </div>

            <div className="mt-16 flex justify-between items-center border-t border-slate-100 pt-10">
              <div className="text-center w-64 border-t-2 border-slate-900 pt-3 text-[10px] font-black uppercase tracking-widest text-slate-900">
                Firma y Sello del Médico
              </div>
              <div className="flex gap-4">
                <button
                  onClick={() => setShowRecipe(false)}
                  className="text-slate-400 font-black uppercase text-[10px] px-4 tracking-widest print:hidden"
                >
                  Cerrar
                </button>
                <button
                  onClick={() => window.print()}
                  className="bg-indigo-600 text-white px-12 py-4 rounded-full font-black text-[12px] uppercase flex items-center gap-3 shadow-xl hover:scale-105 active:scale-95 transition-all print:hidden tracking-widest"
                >
                  <Printer size={20} /> Imprimir
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
