// src/modules/dashboard/Dashboard.jsx
import React from 'react';
import { Calendar as CalendarIcon, Book, Sparkles, Brain, ArrowRight, Flame } from 'lucide-react';

export default function Dashboard({ user, words = [], events = [], setTab }) {
  
  const wordCount = words.length || 0;
  const upcomingCount = events.length || 0;

  // --- STREAK LOGIC (Simulation) ---
  // In a real app, we would calculate this by comparing today's date 
  // with the 'createdAt' timestamp of the last word in the 'words' array.
  const currentStreak = 3; // Example: 3 Days
  const hasAddedWordToday = false; // Example: User hasn't added a word yet today

  // Timeline Data
  const timelineDays = Array.from({ length: 14 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return d;
  });

  return (
    <div className="w-full max-w-4xl mx-auto space-y-10 animate-in fade-in duration-500 pb-12">

      {/* 1. HEADER & STREAK SYSTEM */}
      <header className="text-center space-y-6 pt-4">
        <div>
          <h1 className="text-5xl font-bold text-white mb-2">
            Hey {user?.displayName?.split(' ')[0] || 'Ale'} <span className="animate-wave inline-block">👋</span>
          </h1>
          <p className="text-xl text-slate-400 font-medium">
            Ready to keep the streak alive?
          </p>
        </div>

        {/* STREAK BADGE */}
        <div className="flex flex-col items-center justify-center">
          
          {/* The Glowing Container */}
          <div className="relative group cursor-default">
            
            {/* Outer Orange Glow (Pulse Effect) */}
            <div className="absolute inset-0 bg-orange-500/30 rounded-full blur-xl animate-pulse" />
            
            {/* The Badge */}
            <div className="relative bg-[#0f172a] border border-orange-500/50 rounded-full px-8 py-3 flex items-center gap-3 shadow-[0_0_15px_rgba(249,115,22,0.4)]">
              
              {/* Animated Flame Icon */}
              <div className="relative">
                <Flame className="text-orange-500 fill-orange-500 drop-shadow-[0_0_8px_rgba(249,115,22,0.8)]" size={32} />
                <div className="absolute inset-0 bg-orange-400/20 blur-md rounded-full animate-bounce" />
              </div>

              {/* The Number */}
              <div className="flex flex-col items-start leading-none">
                <span className="text-3xl font-bold text-white drop-shadow-md">
                  {currentStreak}
                </span>
                <span className="text-[10px] font-bold text-orange-400 uppercase tracking-widest">
                  Day Streak
                </span>
              </div>
            </div>
          </div>

          {/* Status Message */}
          <p className={`text-xs mt-4 font-medium transition-colors ${hasAddedWordToday ? 'text-green-400' : 'text-slate-500'}`}>
            {hasAddedWordToday 
              ? "🔥 You kept the fire burning today!" 
              : "⚠️ Add a word to save your streak!"}
          </p>
        </div>
      </header>


      {/* 2. MAIN 2x2 NAVIGATION GRID */}
      <div 
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
        style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}
      >
        
        <MenuCard 
          icon={<Book />} 
          title="Word Bank"
          stats={`${wordCount} words collected.`}
          desc="Add words to build streak."
          btnText="Grow your vocabulary"
          onClick={() => setTab('words')}
        />

        <MenuCard 
          icon={<CalendarIcon />} 
          title="Schedule"
          stats={`${upcomingCount} lessons planned.`}
          desc="Don't miss a session."
          btnText="Plan your week"
          onClick={() => setTab('calendar')}
        />

        <MenuCard 
          icon={<Brain />} 
          title="Study Mode"
          stats="Flashcards & quizzes."
          desc="Test your memory."
          btnText="Flashcards & quizzes"
          onClick={() => setTab('study')}
        />

        <MenuCard 
          icon={<Sparkles />} 
          title="AI Tools"
          stats="Translate & summarize."
          desc="Get smart assistance."
          btnText="Translate & summarize"
          onClick={() => setTab('tools')}
        />

      </div>


      {/* 3. TIMELINE (Bottom) */}
      <div className="pt-8 border-t border-white/5">
        <div className="flex items-center justify-between mb-4 px-2">
          <h3 className="text-slate-400 font-bold uppercase tracking-wider text-sm">Upcoming Schedule</h3>
          <button onClick={() => setTab('calendar')} className="text-xs text-cyan-400 font-bold hover:text-white transition">View Calendar</button>
        </div>

        <div className="w-full overflow-x-auto pb-4 scrollbar-hide">
          <div className="flex gap-2 min-w-max">
            {timelineDays.map((date, index) => {
              const dayNum = date.getDate();
              const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
              const isToday = index === 0;
              
              return (
                <div 
                  key={index}
                  className={`
                    flex-shrink-0 w-16 h-20 rounded-xl flex flex-col items-center justify-center border transition-all
                    ${isToday 
                      ? 'text-blue-100' 
                      : 'text-slate-500 hover:bg-slate-800'
                    }
                  `}
                  style={{
                    backgroundColor: isToday ? 'rgba(37, 99, 235, 0.2)' : 'rgba(30, 41, 59, 0.3)',
                    borderColor: isToday ? 'rgba(59, 130, 246, 0.5)' : 'rgba(255, 255, 255, 0.05)'
                  }}
                >
                  <span className="text-[10px] font-bold uppercase">{dayName}</span>
                  <span className="text-xl font-bold">{dayNum}</span>
                  {(index === 2 || index === 5) && (
                    <div className="w-1 h-1 bg-cyan-400 rounded-full mt-1 shadow-[0_0_5px_rgba(34,211,238,0.8)]" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

    </div>
  );
}

// --- Helper Component ---
function MenuCard({ icon, title, stats, desc, btnText, onClick }) {
  return (
    <div 
      onClick={onClick}
      className="group relative rounded-3xl p-6 cursor-pointer transition-all duration-300 hover:-translate-y-1 backdrop-blur-md"
      style={{
        background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.4), rgba(15, 23, 42, 0.4))',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
      }}
    >
      <div className="flex justify-between items-start mb-8">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-white/5 rounded-xl text-slate-200 border border-white/5 group-hover:bg-white/10 transition-colors">
            {React.cloneElement(icon, { size: 24 })}
          </div>
          <span className="font-bold text-xl text-white">{title}</span>
        </div>
        <div className="text-white/5">
          {React.cloneElement(icon, { size: 40 })}
        </div>
      </div>

      <div className="mb-8">
        <div className="text-slate-200 font-medium mb-1">{stats}</div>
        <div className="text-slate-500 text-sm">{desc}</div>
      </div>

      <button 
        className="w-full py-3 text-slate-900 font-bold rounded-xl shadow-lg transition-colors flex items-center justify-center gap-2"
        style={{ backgroundColor: 'white' }}
      >
        {btnText} <ArrowRight size={16} className="opacity-40" />
      </button>
    </div>
  );
}