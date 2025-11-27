// src/components/layout/Sidebar.jsx
import React from 'react';
import { LayoutGrid, Calendar as CalendarIcon, Book, LogOut, PlusCircle, User, X } from 'lucide-react';
import { logout } from '../../lib/firebase';

const NavItem = ({ icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group
    ${active 
      ? 'bg-slate-700/50 text-white shadow-sm border border-white/5' 
      : 'text-slate-400 hover:bg-white/5 hover:text-white'
    }`}
  >
    {React.cloneElement(icon, { size: 20 })}
    <span className="font-medium text-sm">{label}</span>
  </button>
);

export default function Sidebar({ user, activeTab, setActiveTab, isOpen, onClose }) {
  return (
    <>
      {/* Overlay */}
      <div 
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      {/* Sidebar Container */}
      <aside 
        className={`fixed top-0 left-0 bottom-0 w-72 bg-[#0B1120] z-50 transform transition-transform duration-300 ease-out flex flex-col border-r border-white/5
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        
        {/* Header */}
        <div className="p-6 flex justify-between items-center">
          <h2 className="text-xl font-bold text-white tracking-tight">LenguaHub</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X size={24} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 space-y-2 mt-4">
          
          <NavItem 
            icon={<LayoutGrid />} 
            label="Dashboard" 
            active={activeTab === 'home'} 
            onClick={() => setActiveTab('home')} 
          />
          
          <NavItem 
            icon={<PlusCircle />} 
            label="New Entry" 
            active={false}
            onClick={() => setActiveTab('words')} 
          />
          
          <NavItem 
            icon={<Book />} 
            label="Word Bank" 
            active={activeTab === 'words'} 
            onClick={() => setActiveTab('words')} 
          />

          <NavItem 
            icon={<CalendarIcon />} 
            label="Calendar" 
            active={activeTab === 'calendar'} 
            onClick={() => setActiveTab('calendar')} 
          />
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-white/5">
          <div className="flex items-center justify-between px-2">
            <button className="p-2 text-slate-400 hover:text-white bg-slate-800/50 rounded-full">
              <User size={20} />
            </button>
            
            <button
              onClick={() => logout()}
              className="p-2 text-slate-400 hover:text-white bg-slate-800/50 rounded-full hover:bg-red-500/20 hover:text-red-400 transition-colors"
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>

      </aside>
    </>
  );
}