'use client';

import React from 'react';
import { motion } from 'motion/react';
import { 
  Dumbbell, 
  LayoutDashboard, 
  Library, 
  TrendingUp, 
  Apple, 
  Users, 
  Calendar, 
  User as UserIcon,
  LogOut,
  Flame,
  Trophy,
  Clock,
  ChevronRight,
  Search,
  Plus,
  MessageSquare,
  Heart,
  Share2,
  Menu,
  X
} from 'lucide-react';
import { useFirebase } from '@/components/FirebaseProvider';
import { useIsMobile } from '@/hooks/use-mobile';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

// --- Types ---
type Tab = 'dashboard' | 'library' | 'routines' | 'progress' | 'nutrition' | 'community' | 'events' | 'profile';

// --- Mock Data ---
const EXERCISES = [
  { id: '1', name: 'Sentadilla (Squat)', category: 'Piernas', muscles: ['Cuádriceps', 'Glúteos'], video: 'https://picsum.photos/seed/squat/400/225', description: 'Ejercicio fundamental para el tren inferior.' },
  { id: '2', name: 'Press de Banca', category: 'Pecho', muscles: ['Pectoral mayor', 'Tríceps'], video: 'https://picsum.photos/seed/bench/400/225', description: 'Clásico para fuerza y volumen de pecho.' },
  { id: '3', name: 'Dominadas (Pull-ups)', category: 'Espalda', muscles: ['Dorsal ancho', 'Bíceps'], video: 'https://picsum.photos/seed/pullup/400/225', description: 'Excelente para una espalda en V.' },
  { id: '4', name: 'Burpees', category: 'HIIT', muscles: ['Cuerpo completo'], video: 'https://picsum.photos/seed/burpee/400/225', description: 'Alta intensidad para quema de grasa.' },
];

const ROUTINES = [
  { id: '1', title: 'Quema Grasa Express', duration: '4 semanas', level: 'Principiante', category: 'HIIT', image: 'https://picsum.photos/seed/burn/400/200' },
  { id: '2', title: 'Hipertrofia Total', duration: '12 semanas', level: 'Avanzado', category: 'Fuerza', image: 'https://picsum.photos/seed/muscle/400/200' },
  { id: '3', title: 'Movilidad Funcional', duration: '8 semanas', level: 'Intermedio', category: 'Movilidad', image: 'https://picsum.photos/seed/yoga/400/200' },
];

const PROGRESS_DATA = [
  { date: '01/03', weight: 80, muscle: 35 },
  { date: '03/03', weight: 79.5, muscle: 35.2 },
  { date: '05/03', weight: 79.2, muscle: 35.5 },
  { date: '07/03', weight: 78.8, muscle: 35.8 },
  { date: '09/03', weight: 78.5, muscle: 36 },
];

const FEED_POSTS = [
  { id: '1', user: 'Carlos R.', content: '¡Nueva marca personal en peso muerto! 140kg 🔥', likes: 24, comments: 5, time: '2h' },
  { id: '2', user: 'Elena M.', content: 'Terminando la rutina de movilidad de hoy. ¡Me siento increíble!', likes: 12, comments: 2, time: '5h' },
];

const RECIPES = [
  { id: '1', title: 'Bowl de Avena y Proteína', calories: 450, protein: '30g', image: 'https://picsum.photos/seed/oats/400/300', tags: ['Desayuno', 'Energía'] },
  { id: '2', title: 'Pollo al Curry con Quinoa', calories: 550, protein: '45g', image: 'https://picsum.photos/seed/chicken/400/300', tags: ['Almuerzo', 'Músculo'] },
  { id: '3', title: 'Salmón a la Plancha', calories: 400, protein: '35g', image: 'https://picsum.photos/seed/salmon/400/300', tags: ['Cena', 'Saludable'] },
];

const EVENTS = [
  { id: '1', title: 'Masterclass: Técnica de Sentadilla', date: '15 Mar', time: '10:00 AM', type: 'Virtual', image: 'https://picsum.photos/seed/masterclass/400/200' },
  { id: '2', title: 'Reto: 100 Burpees al día', date: 'Todo Marzo', time: 'Todo el día', type: 'Desafío', image: 'https://picsum.photos/seed/challenge/400/200' },
];

// --- Components ---

const Sidebar = ({ activeTab, setActiveTab, isOpen, setIsOpen }: { activeTab: Tab, setActiveTab: (t: Tab) => void, isOpen: boolean, setIsOpen: (o: boolean) => void }) => {
  const { logout } = useFirebase();
  const isMobile = useIsMobile();
  
  const menuItems: { id: Tab; icon: any; label: string }[] = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'library', icon: Library, label: 'Biblioteca' },
    { id: 'routines', icon: Dumbbell, label: 'Rutinas' },
    { id: 'progress', icon: TrendingUp, label: 'Progreso' },
    { id: 'nutrition', icon: Apple, label: 'Nutrición' },
    { id: 'community', icon: Users, label: 'Comunidad' },
    { id: 'events', icon: Calendar, label: 'Eventos' },
    { id: 'profile', icon: UserIcon, label: 'Perfil' },
  ];

  const handleTabClick = (id: Tab) => {
    setActiveTab(id);
    if (isMobile) setIsOpen(false);
  };

  return (
    <>
      {/* Overlay for mobile */}
      {isMobile && isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]" 
          onClick={() => setIsOpen(false)}
        />
      )}

      <div className={`
        w-64 bg-zinc-950 border-r border-zinc-800 flex flex-col h-screen fixed left-0 top-0 z-[70] transition-transform duration-300
        ${isMobile && !isOpen ? '-translate-x-full' : 'translate-x-0'}
      `}>
        <div className="p-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-emerald-500 flex items-center gap-2">
            <Flame className="fill-emerald-500" /> FitLife Pro
          </h1>
          {isMobile && (
            <button onClick={() => setIsOpen(false)} className="text-zinc-400 hover:text-white">
              <X size={24} />
            </button>
          )}
        </div>
        
        <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleTabClick(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === item.id 
                  ? 'bg-emerald-500/10 text-emerald-500' 
                  : 'text-zinc-400 hover:bg-zinc-900 hover:text-white'
              }`}
            >
              <item.icon size={20} />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-zinc-800">
          <button 
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-red-500/10 hover:text-red-500 transition-all"
          >
            <LogOut size={20} />
            <span className="font-medium">Cerrar Sesión</span>
          </button>
        </div>
      </div>
    </>
  );
};

const Dashboard = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header>
        <h2 className="text-3xl font-bold text-white">¡Hola de nuevo! 👋</h2>
        <p className="text-zinc-400">Hoy es un gran día para superar tus límites.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-emerald-500/10 rounded-xl text-emerald-500">
              <Flame size={24} />
            </div>
            <span className="text-xs font-bold text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-full">+12%</span>
          </div>
          <h3 className="text-zinc-400 text-sm font-medium">Entrenamiento del día</h3>
          <p className="text-2xl font-bold text-white mt-1">Pierna & Core</p>
        </div>

        <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-500/10 rounded-xl text-blue-500">
              <Clock size={24} />
            </div>
          </div>
          <h3 className="text-zinc-400 text-sm font-medium">Tiempo entrenado</h3>
          <p className="text-2xl font-bold text-white mt-1">4.5h <span className="text-sm font-normal text-zinc-500">esta semana</span></p>
        </div>

        <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-amber-500/10 rounded-xl text-amber-500">
              <Trophy size={24} />
            </div>
          </div>
          <h3 className="text-zinc-400 text-sm font-medium">Logros</h3>
          <p className="text-2xl font-bold text-white mt-1">12 <span className="text-sm font-normal text-zinc-500">desbloqueados</span></p>
        </div>

        <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-purple-500/10 rounded-xl text-purple-500">
              <Calendar size={24} />
            </div>
          </div>
          <h3 className="text-zinc-400 text-sm font-medium">Racha</h3>
          <p className="text-2xl font-bold text-white mt-1">5 días</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
          <h3 className="text-xl font-bold text-white mb-6">Progreso Semanal</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={PROGRESS_DATA}>
                <defs>
                  <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                <XAxis dataKey="date" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '12px' }}
                  itemStyle={{ color: '#10b981' }}
                />
                <Area type="monotone" dataKey="weight" stroke="#10b981" fillOpacity={1} fill="url(#colorWeight)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
          <h3 className="text-xl font-bold text-white mb-6">Próxima Clase</h3>
          <div className="space-y-4">
            <div className="relative rounded-xl overflow-hidden aspect-video group cursor-pointer">
              <img src="https://picsum.photos/seed/workout/600/400" alt="Workout" className="object-cover w-full h-full transition-transform group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-4">
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Hoy 18:00</span>
                <h4 className="text-white font-bold">Masterclass HIIT</h4>
              </div>
            </div>
            <button className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-zinc-950 font-bold rounded-xl transition-colors flex items-center justify-center gap-2">
              Unirse ahora <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const ExerciseLibrary = () => {
  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white">Biblioteca</h2>
          <p className="text-zinc-400">Aprende la técnica perfecta de cada ejercicio.</p>
        </div>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={20} />
          <input 
            type="text" 
            placeholder="Buscar ejercicio..." 
            className="bg-zinc-900 border border-zinc-800 rounded-xl py-3 pl-12 pr-6 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 w-full md:w-80"
          />
        </div>
      </header>

      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {['Todos', 'Piernas', 'Pecho', 'Espalda', 'HIIT', 'Funcional', 'Movilidad'].map((cat) => (
          <button key={cat} className="px-6 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-full text-zinc-400 hover:text-white transition-all whitespace-nowrap">
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {EXERCISES.map((ex) => (
          <div key={ex.id} className="bg-zinc-900 rounded-2xl border border-zinc-800 overflow-hidden group hover:border-emerald-500/50 transition-all">
            <div className="aspect-video relative">
              <img src={ex.video} alt={ex.name} className="w-full h-full object-cover" />
              <div className="absolute top-4 left-4">
                <span className="bg-emerald-500 text-zinc-950 text-[10px] font-bold px-2 py-1 rounded-full uppercase">{ex.category}</span>
              </div>
            </div>
            <div className="p-6">
              <h4 className="text-lg font-bold text-white mb-2">{ex.name}</h4>
              <p className="text-zinc-400 text-sm line-clamp-2 mb-4">{ex.description}</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {ex.muscles.map(m => (
                  <span key={m} className="text-[10px] text-zinc-500 bg-zinc-800 px-2 py-1 rounded-md">{m}</span>
                ))}
              </div>
              <button className="w-full py-2 border border-zinc-800 hover:bg-zinc-800 text-white rounded-xl transition-all text-sm font-medium">
                Ver detalles
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Routines = () => {
  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <header>
        <h2 className="text-3xl font-bold text-white">Programas</h2>
        <p className="text-zinc-400">Planes estructurados para tus objetivos.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {ROUTINES.map((r) => (
          <div key={r.id} className="relative group rounded-3xl overflow-hidden aspect-[4/5] cursor-pointer">
            <img src={r.image} alt={r.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
            <div className="absolute inset-0 p-8 flex flex-col justify-end">
              <div className="flex items-center gap-2 mb-3">
                <span className="px-3 py-1 bg-emerald-500 text-zinc-950 text-[10px] font-bold rounded-full uppercase">{r.level}</span>
                <span className="px-3 py-1 bg-white/10 backdrop-blur-md text-white text-[10px] font-bold rounded-full uppercase">{r.duration}</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">{r.title}</h3>
              <p className="text-zinc-400 text-sm mb-6">Enfoque en {r.category.toLowerCase()} para resultados reales.</p>
              <button className="w-full py-4 bg-white text-zinc-950 font-bold rounded-2xl hover:bg-emerald-500 transition-colors">
                Comenzar Plan
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Community = () => {
  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <header className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-white">Comunidad</h2>
        <button className="p-3 bg-emerald-500 text-zinc-950 rounded-full hover:bg-emerald-600 transition-colors">
          <Plus size={24} />
        </button>
      </header>

      <div className="space-y-6">
        {FEED_POSTS.map((post) => (
          <div key={post.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-emerald-500 font-bold">
                {post.user[0]}
              </div>
              <div>
                <h4 className="text-white font-bold text-sm">{post.user}</h4>
                <p className="text-zinc-500 text-xs">hace {post.time}</p>
              </div>
            </div>
            <p className="text-zinc-300 mb-6">{post.content}</p>
            <div className="flex items-center gap-6 pt-4 border-t border-zinc-800">
              <button className="flex items-center gap-2 text-zinc-500 hover:text-emerald-500 transition-colors">
                <Heart size={20} /> <span className="text-sm">{post.likes}</span>
              </button>
              <button className="flex items-center gap-2 text-zinc-500 hover:text-blue-500 transition-colors">
                <MessageSquare size={20} /> <span className="text-sm">{post.comments}</span>
              </button>
              <button className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors ml-auto">
                <Share2 size={20} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Nutrition = () => {
  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <header>
        <h2 className="text-3xl font-bold text-white">Plan de Alimentación</h2>
        <p className="text-zinc-400">Nutre tu cuerpo para alcanzar tus metas.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-emerald-500/10 border border-emerald-500/20 p-6 rounded-2xl">
          <h4 className="text-emerald-500 font-bold mb-2">Calorías Estimadas</h4>
          <p className="text-3xl font-bold text-white">2,400 <span className="text-sm font-normal text-zinc-500">kcal/día</span></p>
        </div>
        <div className="bg-blue-500/10 border border-blue-500/20 p-6 rounded-2xl">
          <h4 className="text-blue-500 font-bold mb-2">Proteína Objetivo</h4>
          <p className="text-3xl font-bold text-white">160 <span className="text-sm font-normal text-zinc-500">g/día</span></p>
        </div>
        <div className="bg-amber-500/10 border border-amber-500/20 p-6 rounded-2xl">
          <h4 className="text-amber-500 font-bold mb-2">Agua</h4>
          <p className="text-3xl font-bold text-white">3.2 <span className="text-sm font-normal text-zinc-500">L/día</span></p>
        </div>
      </div>

      <h3 className="text-xl font-bold text-white mt-12 mb-6">Recetas Sugeridas</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {RECIPES.map(recipe => (
          <div key={recipe.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden group cursor-pointer">
            <div className="aspect-video relative">
              <img src={recipe.image} alt={recipe.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
            </div>
            <div className="p-6">
              <div className="flex gap-2 mb-3">
                {recipe.tags.map(tag => (
                  <span key={tag} className="text-[10px] font-bold text-zinc-500 bg-zinc-800 px-2 py-1 rounded-md">{tag}</span>
                ))}
              </div>
              <h4 className="text-white font-bold mb-4">{recipe.title}</h4>
              <div className="flex justify-between text-sm text-zinc-400">
                <span>{recipe.calories} kcal</span>
                <span className="text-emerald-500 font-bold">{recipe.protein} prot</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Events = () => {
  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <header>
        <h2 className="text-3xl font-bold text-white">Clases y Eventos</h2>
        <p className="text-zinc-400">Únete a la comunidad en vivo.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {EVENTS.map(event => (
          <div key={event.id} className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden flex flex-col md:flex-row">
            <div className="md:w-1/2 aspect-video md:aspect-auto">
              <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-8 md:w-1/2 flex flex-col justify-center">
              <span className="text-xs font-bold text-emerald-500 uppercase mb-2">{event.type}</span>
              <h3 className="text-xl font-bold text-white mb-4">{event.title}</h3>
              <div className="space-y-2 mb-6">
                <div className="flex items-center gap-2 text-zinc-400 text-sm">
                  <Calendar size={16} /> {event.date}
                </div>
                <div className="flex items-center gap-2 text-zinc-400 text-sm">
                  <Clock size={16} /> {event.time}
                </div>
              </div>
              <button className="w-full py-3 bg-zinc-800 hover:bg-emerald-500 hover:text-zinc-950 text-white font-bold rounded-xl transition-all">
                Inscribirme
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Profile = () => {
  const { profile } = useFirebase();
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 flex flex-col md:flex-row items-center gap-8">
        <div className="w-32 h-32 rounded-full bg-emerald-500/20 border-4 border-emerald-500 flex items-center justify-center text-4xl font-bold text-emerald-500">
          {profile?.displayName?.[0] || 'U'}
        </div>
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-3xl font-bold text-white mb-2">{profile?.displayName || 'Usuario'}</h2>
          <p className="text-zinc-400 mb-6">{profile?.email}</p>
          <div className="flex flex-wrap justify-center md:justify-start gap-4">
            <div className="bg-zinc-800 px-4 py-2 rounded-xl">
              <span className="text-xs text-zinc-500 block">Objetivo</span>
              <span className="text-white font-bold">{profile?.goal || 'Ganar Músculo'}</span>
            </div>
            <div className="bg-zinc-800 px-4 py-2 rounded-xl">
              <span className="text-xs text-zinc-500 block">Nivel</span>
              <span className="text-white font-bold">{profile?.fitnessLevel || 'Principiante'}</span>
            </div>
            <div className="bg-zinc-800 px-4 py-2 rounded-xl">
              <span className="text-xs text-zinc-500 block">Peso</span>
              <span className="text-white font-bold">{profile?.weight || 0} kg</span>
            </div>
          </div>
        </div>
        <button className="px-6 py-3 bg-zinc-800 hover:bg-zinc-700 text-white font-bold rounded-xl transition-colors">
          Editar Perfil
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
          <h3 className="text-xl font-bold text-white mb-6">Historial de Entrenamientos</h3>
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="flex items-center justify-between p-4 bg-zinc-800/50 rounded-2xl">
                <div>
                  <h4 className="text-white font-bold">Rutina de Empuje</h4>
                  <p className="text-zinc-500 text-xs">10 de Marzo, 2026</p>
                </div>
                <span className="text-emerald-500 font-bold">45 min</span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
          <h3 className="text-xl font-bold text-white mb-6">Notificaciones</h3>
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-2xl">
              <div className="p-2 bg-emerald-500/20 rounded-lg text-emerald-500">
                <Flame size={16} />
              </div>
              <div>
                <h4 className="text-white font-bold text-sm">¡Hoy toca pierna!</h4>
                <p className="text-zinc-400 text-xs">No te saltes el día más importante.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 bg-amber-500/5 border border-amber-500/20 rounded-2xl">
              <div className="p-2 bg-amber-500/20 rounded-lg text-amber-500">
                <Trophy size={16} />
              </div>
              <div>
                <h4 className="text-white font-bold text-sm">Nuevo reto disponible</h4>
                <p className="text-zinc-400 text-xs">Desafío de 30 días de abdominales.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Main Page ---

export default function Home() {
  const { user, loading, login } = useFirebase();
  const [activeTab, setActiveTab] = React.useState<Tab>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);
  const isMobile = useIsMobile();

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Flame className="w-12 h-12 text-emerald-500 animate-pulse fill-emerald-500" />
          <p className="text-zinc-500 font-medium animate-pulse">Cargando FitLife Pro...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-6">
        <div className="max-w-md w-full space-y-8 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <div className="flex justify-center">
              <div className="p-4 bg-emerald-500/10 rounded-3xl">
                <Flame size={48} className="text-emerald-500 fill-emerald-500" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-white">FitLife Pro</h1>
            <p className="text-zinc-400">Tu mejor versión comienza aquí. Entrena, progresa y conecta.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
            <button 
              onClick={login}
              className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 text-zinc-950 font-bold rounded-2xl transition-all flex items-center justify-center gap-3"
            >
              <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-6 h-6" />
              Continuar con Google
            </button>
            <p className="text-xs text-zinc-600">Al continuar, aceptas nuestros términos y condiciones.</p>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen} 
      />
      
      <main className={`${isMobile ? 'pl-0' : 'pl-64'} min-h-screen transition-all duration-300`}>
        {/* Mobile Header */}
        {isMobile && (
          <div className="sticky top-0 z-40 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800 p-4 flex items-center justify-between">
            <h1 className="text-xl font-bold text-emerald-500 flex items-center gap-2">
              <Flame size={20} className="fill-emerald-500" /> FitLife Pro
            </h1>
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 text-zinc-400 hover:text-white"
            >
              <Menu size={24} />
            </button>
          </div>
        )}

        <div className={`max-w-7xl mx-auto ${isMobile ? 'p-6' : 'p-10'}`}>
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'library' && <ExerciseLibrary />}
          {activeTab === 'routines' && <Routines />}
          {activeTab === 'nutrition' && <Nutrition />}
          {activeTab === 'community' && <Community />}
          {activeTab === 'events' && <Events />}
          {activeTab === 'profile' && <Profile />}
          
          {activeTab === 'progress' && (
            <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-4">
              <div className="p-6 bg-zinc-900 rounded-full text-zinc-500">
                <Clock size={48} />
              </div>
              <h2 className="text-2xl font-bold text-white">Próximamente</h2>
              <p className="text-zinc-500 max-w-xs">Estamos trabajando duro para traerte esta funcionalidad lo antes posible.</p>
              <button 
                onClick={() => setActiveTab('dashboard')}
                className="px-6 py-2 bg-emerald-500/10 text-emerald-500 font-bold rounded-xl hover:bg-emerald-500/20 transition-all"
              >
                Volver al Dashboard
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
