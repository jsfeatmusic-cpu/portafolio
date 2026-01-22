import React, { useState } from 'react';
import { 
  User, Mail, MapPin, Github, ExternalLink, BookOpen, 
  BarChart3, Cpu, BrainCircuit, Award, Code2, Youtube, 
  Layout, ChevronRight, Database, Search, School, 
  Sparkles, TrendingUp, Gamepad2, Brain
} from 'lucide-react';

const App = () => {
  const [activeProfile, setActiveProfile] = useState('teacher');

  const profileData = {
    teacher: {
      id: 'teacher',
      title: 'Docente de Innovación',
      color: 'blue',
      bgColor: 'bg-blue-50',
      accentColor: 'text-blue-600',
      borderActive: 'border-blue-600',
      summary: 'Profesor de Matemáticas especializado en experiencias de aprendizaje disruptivas. Experto en metodologías de diseño para la transformación escolar, liderazgo docente y herramientas digitales como IA y Realidad Aumentada.',
      skills: [
        { name: 'Diseño Pedagógico', desc: 'Transformación escolar y liderazgo de equipos educativos.' },
        { name: 'EdTech & IA', desc: 'Aplicación de Inteligencia Artificial y RA en el aula.' },
        { name: 'Divulgación', desc: 'Creación de contenido educativo en TikTok/YouTube.' }
      ],
      education: [
        { degree: 'Profesorado de Educación Secundaria en Matemáticas', inst: 'Nivel Superior (Especialización en Economía)' },
        { degree: 'Liderazgo Docente', inst: 'Universidad Siglo 21' },
        { degree: 'Diseño para Transformar la Escuela', inst: 'IFPyGP' }
      ],
      projects: [
        { name: 'Explorador Matemático AR', desc: 'App de realidad aumentada que vincula conceptos matemáticos con el turismo en Misiones.' },
        { name: 'Matemática & Cultura Pop', desc: 'Serie de videos analizando física y lógica en anime y manga.' }
      ]
    },
    analyst: {
      id: 'analyst',
      title: 'Analista de Datos & Dev',
      color: 'indigo',
      bgColor: 'bg-indigo-50',
      accentColor: 'text-indigo-600',
      borderActive: 'border-indigo-600',
      summary: 'Analista con sólida base matemática y económica. Especializado en estadística para la toma de decisiones, programación en Python y optimización de procesos mediante lógica y automatización.',
      skills: [
        { name: 'Stack Técnico', desc: 'Python (Estructuras de datos), Google Sheets Avanzado.' },
        { name: 'Ciencia de Datos', desc: 'Estadística descriptiva e inferencial aplicada a PyMEs.' },
        { name: 'Marketing & Estrategia', desc: 'Optimización ATS y modelos lógicos de rendimiento.' }
      ],
      education: [
        { degree: 'Senior Tracks: Python & Data Structures', inst: 'Digital House' },
        { degree: 'Estadística para la Toma de Decisiones', inst: 'Universidad Siglo 21' },
        { degree: 'Cursos de IA y Marketing Digital', inst: 'Formación Complementaria' }
      ],
      projects: [
        { name: 'Optimización de Procesos ATS', desc: 'Modelado lógico para mejorar la eficiencia en sistemas de selección.' },
        { name: 'Análisis Económico Local', desc: 'Asesoría a emprendimientos basada en datos y microeconomía.' }
      ]
    }
  };

  const current = profileData[activeProfile];

  return (
    <div className={`min-h-screen transition-all duration-700 ${current.bgColor}`}>
      {/* Navegación Refinada */}
      <nav className="sticky top-0 z-50 bg-white/70 backdrop-blur-lg border-b border-gray-100 shadow-sm">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${current.accentColor.replace('text', 'bg')}/10`}>
              {activeProfile === 'teacher' ? <School className={current.accentColor} size={22} /> : <Database className={current.accentColor} size={22} />}
            </div>
            <span className="font-bold text-gray-900 tracking-tight">Gonzalo Schroder</span>
          </div>
          
          <div className="bg-gray-100/80 p-1 rounded-full flex gap-1">
            {['teacher', 'analyst'].map((p) => (
              <button 
                key={p}
                onClick={() => setActiveProfile(p)}
                className={`px-5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${activeProfile === p ? `bg-white shadow-md ${current.accentColor}` : 'text-gray-400 hover:text-gray-600'}`}
              >
                {p === 'teacher' ? 'Docente' : 'Analista'}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-12">
        {/* Header con Foto */}
        <header className="text-center mb-16">
          <div className="relative inline-block mb-8">
            <div className={`absolute -inset-2 rounded-full blur-lg opacity-30 transition-colors ${current.accentColor.replace('text', 'bg')}`}></div>
            <div className="relative w-36 h-36 md:w-44 md:h-44 bg-white rounded-full mx-auto p-1 border-4 border-white shadow-2xl overflow-hidden">
              <img 
                src="/perfil.jpg" 
                alt="Gonzalo Schroder" 
                className="w-full h-full object-cover rounded-full"
                onError={(e) => { e.target.src = "https://ui-avatars.com/api/?name=Gonzalo+Schroder&background=random"; }}
              />
            </div>
            <div className={`absolute bottom-2 right-2 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center border border-gray-100`}>
               <Sparkles size={20} className={current.accentColor} />
            </div>
          </div>
          
          <h1 className="text-5xl font-black text-gray-900 mb-2 tracking-tighter">Gonzalo Schroder</h1>
          <p className={`text-2xl font-bold mb-6 italic ${current.accentColor}`}>{current.title}</p>
          
          <div className="flex flex-wrap justify-center gap-6 text-gray-500 font-medium">
            <div className="flex items-center gap-2 bg-white/50 px-4 py-2 rounded-full border border-white">
              <MapPin size={18} className={current.accentColor} />
              <span>Oberá, Misiones</span>
            </div>
            <div className="flex items-center gap-2 bg-white/50 px-4 py-2 rounded-full border border-white">
              <Mail size={18} className={current.accentColor} />
              <span>[joelschroder26@gmail.com]</span>
            </div>
          </div>

          <div className="mt-10 flex justify-center gap-4">
            <a href="https://github.com/jsfeatmusic-cpu/gonza" target="_blank" className="flex items-center gap-2 px-8 py-3 bg-gray-900 text-white rounded-2xl hover:bg-black transition-all shadow-lg hover:-translate-y-1">
              <Github size={20} /> GitHub
            </a>
            <button className={`flex items-center gap-2 px-8 py-3 bg-white ${current.accentColor} border-2 ${current.accentColor.replace('text', 'border')} rounded-2xl font-bold hover:shadow-xl transition-all hover:-translate-y-1`}>
              <Award size={20} /> Certificados
            </button>
          </div>
        </header>

        {/* Grid de Contenido */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Columna Izquierda */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-[2rem] shadow-sm border border-white/50">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-3">
                <BrainCircuit className={current.accentColor} size={24} /> Resumen
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {current.summary}
              </p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-[2rem] shadow-sm border border-white/50">
              <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                <Cpu className={current.accentColor} size={24} /> Habilidades
              </h3>
              <div className="space-y-6">
                {current.skills.map((skill, idx) => (
                  <div key={idx}>
                    <p className="font-bold text-gray-900 mb-1">{skill.name}</p>
                    <p className="text-sm text-gray-500">{skill.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Nueva Sección de Intereses Personalizada */}
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-[2rem] text-white shadow-xl">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                <Sparkles className="text-yellow-400" size={24} /> Intereses
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col items-center p-3 bg-white/10 rounded-2xl text-center">
                  <Gamepad2 size={20} className="mb-2 text-blue-300" />
                  <span className="text-[10px] uppercase font-bold tracking-widest">Anime Culture</span>
                </div>
                <div className="flex flex-col items-center p-3 bg-white/10 rounded-2xl text-center">
                  <TrendingUp size={20} className="mb-2 text-green-300" />
                  <span className="text-[10px] uppercase font-bold tracking-widest">Finanzas/Trading</span>
                </div>
                <div className="flex flex-col items-center p-3 bg-white/10 rounded-2xl text-center">
                  <Brain size={20} className="mb-2 text-purple-300" />
                  <span className="text-[10px] uppercase font-bold tracking-widest">MBTI (ENFJ)</span>
                </div>
                <div className="flex flex-col items-center p-3 bg-white/10 rounded-2xl text-center">
                  <Code2 size={20} className="mb-2 text-orange-300" />
                  <span className="text-[10px] uppercase font-bold tracking-widest">Desarrollo Python</span>
                </div>
              </div>
            </div>
          </div>

          {/* Columna Derecha */}
          <div className="lg:col-span-8 space-y-8">
            <div className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-sm border border-gray-50">
              <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-3">
                <BookOpen className={current.accentColor} size={28} /> Educación
              </h3>
              <div className="space-y-10">
                {current.education.map((edu, idx) => (
                  <div key={idx} className="group relative pl-10">
                    <div className={`absolute left-0 top-1.5 w-4 h-4 rounded-full border-4 border-white shadow-sm transition-transform group-hover:scale-125 ${current.accentColor.replace('text', 'bg')}`}></div>
                    {idx !== current.education.length - 1 && <div className="absolute left-1.5 top-6 bottom-[-40px] w-0.5 bg-gray-100"></div>}
                    <h4 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{edu.degree}</h4>
                    <p className="text-gray-500 font-medium">{edu.inst}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-sm border border-gray-50">
              <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-3">
                <BarChart3 className={current.accentColor} size={28} /> Proyectos
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {current.projects.map((proj, idx) => (
                  <div key={idx} className={`p-6 rounded-3xl border-2 border-transparent transition-all ${current.bgColor} hover:shadow-xl hover:-translate-y-1`}>
                    <h4 className={`text-xl font-bold mb-3 ${current.accentColor}`}>{proj.name}</h4>
                    <p className="text-sm text-gray-600 mb-6 leading-relaxed">{proj.desc}</p>
                    <button className="text-xs font-black uppercase tracking-widest flex items-center gap-2 group">
                      Ver Detalles 
                      <ChevronRight size={16} className="transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Switcher Inferior */}
            <div className={`p-8 rounded-[2.5rem] border-2 border-dashed border-gray-200 flex flex-col md:flex-row items-center justify-between gap-6 group cursor-pointer transition-all hover:border-${current.color}-300 hover:bg-white`}
                 onClick={() => setActiveProfile(activeProfile === 'teacher' ? 'analyst' : 'teacher')}>
              <div>
                <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">Explorar otra faceta</p>
                <h4 className="text-2xl font-black text-gray-400 group-hover:text-gray-800 transition-colors">
                  Ver mi perfil como {activeProfile === 'teacher' ? 'Analista de Datos' : 'Docente de Innovación'}
                </h4>
              </div>
              <div className={`w-14 h-14 rounded-full flex items-center justify-center transition-all shadow-lg group-hover:scale-110 ${current.accentColor.replace('text', 'bg')} text-white`}>
                <ChevronRight size={32} />
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="mt-20 py-16 bg-white border-t border-gray-100">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <p className="font-bold text-gray-900 mb-2">Gonzalo Joel Schroder</p>
          <p className="text-gray-400 text-sm">Portafolio Interactivo v2.0 • Misiones, Argentina</p>
        </div>
      </footer>
    </div>
  );
};

export default App;