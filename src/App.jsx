// src/App.jsx
import { onUserStateChange } from './lib/firebase';
import React, { useState, useEffect } from 'react';
import { Menu } from 'lucide-react';
import Sidebar from './components/layout/Sidebar';
import Login from './modules/auth/Login';
import Dashboard from './modules/dashboard/Dashboard';
import WordBank from './modules/words/WordBank';
import CalendarView from './modules/calendar/Calendar';
import Study from './modules/study/Study';
import Tools from './modules/ai/Tools';

// --- FIREBASE IMPORTS FOR REAL-TIME DATA ---
import { collection, query, onSnapshot, orderBy } from 'firebase/firestore';
import { db } from './lib/firebase';

export default function App() {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('home');
  const [loading, setLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Real Data States
  const [words, setWords] = useState([]);
  const [events, setEvents] = useState([]);

  // 1. LISTEN FOR USER LOGIN
  useEffect(() => {
    return onUserStateChange(async (u) => {
      if (!u) {
        setUser(null);
        setWords([]); // Clear data on logout
        setEvents([]);
        return setLoading(false);
      }
      const storedToken = sessionStorage.getItem("google_access_token");
      setUser({ ...u, token: storedToken });
      setLoading(false);
    });
  }, []);

  // 2. LISTEN FOR WORDS & EVENTS (The "Live Connection")
  useEffect(() => {
    if (!user) return;

    // -- A. Listen to Word Bank --
    // This path MUST match what is in WordBank.jsx
    const wordsRef = collection(db, 'artifacts', 'language-hub-v2', 'users', user.uid, 'wordbank');
    const qWords = query(wordsRef, orderBy('createdAt', 'desc'));

    const unsubscribeWords = onSnapshot(qWords, (snapshot) => {
      const wordsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setWords(wordsData);
    });

    // -- B. Listen to Calendar Events --
    const eventsRef = collection(db, 'artifacts', 'language-hub-v2', 'users', user.uid, 'events');
    // You might want to order events by date eventually
    const unsubscribeEvents = onSnapshot(eventsRef, (snapshot) => {
      const eventsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setEvents(eventsData);
    });

    // Cleanup listeners when user logs out or component unmounts
    return () => {
      unsubscribeWords();
      unsubscribeEvents();
    };
  }, [user]);

  if (loading) return (
    <div className="h-screen w-full flex items-center justify-center bg-[#02040a] text-slate-400">
      <div className="animate-pulse">Loading LenguaHub...</div>
    </div>
  );

  if (!user) return <Login />;

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-950/40 via-[#02040a] to-[#02040a] text-slate-100 font-sans selection:bg-blue-500/30">
      
      <Sidebar 
        user={user} 
        activeTab={activeTab} 
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setIsSidebarOpen(false);
        }} 
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <header className="fixed top-0 left-0 right-0 h-20 px-6 flex items-center justify-between z-30 pointer-events-none">
        <div className="pointer-events-auto">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
          >
            <Menu size={28} />
          </button>
        </div>
      </header>

      <main className="pt-28 p-6 md:p-10 max-w-6xl mx-auto min-h-screen pb-24">
        <div className="fade-in-enter">
          {activeTab === 'home' && <Dashboard user={user} words={words} events={events} setTab={setActiveTab} />}
          {activeTab === 'words' && <WordBank user={user} words={words} />}
          {activeTab === 'calendar' && <CalendarView user={user} events={events} setEvents={setEvents} setTab={setActiveTab} />}
          {activeTab === 'study' && <Study words={words} />}
          {activeTab === 'tools' && <Tools user={user} />}
        </div>
      </main>

    </div>
  );
}