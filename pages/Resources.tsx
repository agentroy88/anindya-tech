
import React, { useState } from 'react';
import { MOCK_NOTES, SUBSCRIPTION_PRICE } from '../constants';
import { useAuth } from '../contexts/AuthContext';
import { ResourceType, Note } from '../types';
import { Link } from 'react-router-dom';

const Resources: React.FC = () => {
  const { user } = useAuth();
  const [filter, setFilter] = useState<ResourceType | 'ALL'>('ALL');

  const filteredNotes = filter === 'ALL' 
    ? MOCK_NOTES 
    : MOCK_NOTES.filter(n => n.type === filter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-white mb-4">Engineering Notes</h1>
        <p className="text-slate-400 text-lg">Hand-crafted architecture guides and cheat sheets.</p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        <button 
          onClick={() => setFilter('ALL')}
          className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${filter === 'ALL' ? 'bg-brand-600 text-white shadow-lg shadow-brand-500/25' : 'bg-white/5 text-slate-400 border border-white/10 hover:bg-white/10'}`}
        >
          All
        </button>
        {Object.values(ResourceType).map((type) => (
          <button 
            key={type}
            onClick={() => setFilter(type)}
            className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${filter === type ? 'bg-brand-600 text-white shadow-lg shadow-brand-500/25' : 'bg-white/5 text-slate-400 border border-white/10 hover:bg-white/10'}`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Notes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredNotes.map((note) => (
          <NoteCard key={note.id} note={note} isPremiumUser={user?.isPremium || false} />
        ))}
      </div>
    </div>
  );
};

const NoteCard: React.FC<{ note: Note; isPremiumUser: boolean }> = ({ note, isPremiumUser }) => {
  const isAccessible = !note.isLocked || isPremiumUser;

  return (
    <div className="bg-[#0F1629] rounded-2xl border border-white/5 overflow-hidden hover:border-brand-500/30 transition-all duration-300 relative group flex flex-col h-full hover:shadow-xl hover:shadow-black/20">
      <div className="p-8 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-6">
          <span className="px-3 py-1 bg-white/5 text-brand-300 text-[10px] rounded-full uppercase font-bold tracking-widest border border-white/5">
            {note.type}
          </span>
          {note.isLocked && !isAccessible && (
            <div className="flex items-center text-amber-500">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                 <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
               </svg>
            </div>
          )}
        </div>
        
        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-brand-400 transition">{note.title}</h3>
        <p className="text-slate-400 text-sm mb-6 leading-relaxed flex-grow">{note.description}</p>
        
        <div className="pt-6 border-t border-white/5 flex justify-between items-center mt-auto">
          <span className="text-slate-600 text-xs font-mono">{note.date}</span>
          
          {isAccessible ? (
            <a 
              href={note.downloadUrl} 
              download
              className="text-brand-400 hover:text-brand-300 text-sm font-bold flex items-center group/btn"
            >
              Download PDF
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-2 group-hover/btn:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            </a>
          ) : (
            <Link to="/login" className="text-amber-500 hover:text-amber-400 text-sm font-bold flex items-center">
              Unlock (₹{SUBSCRIPTION_PRICE}/mo)
            </Link>
          )}
        </div>
      </div>
      
      {/* Lock Overlay for blur effect */}
      {!isAccessible && (
        <div className="absolute inset-0 bg-[#0B1121]/40 backdrop-blur-[2px] group-hover:backdrop-blur-none transition-all duration-500 pointer-events-none"></div>
      )}
    </div>
  );
};

export default Resources;
