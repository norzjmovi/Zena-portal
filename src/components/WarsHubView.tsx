import { Shield, Users, Map, Calendar, AlertCircle, RefreshCw, Landmark, ArrowRight, HelpCircle, Swords, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Battle, TacticalMapPoint } from '../types';

interface WarsHubViewProps {
  battles: Battle[];
}

export default function WarsHubView({ battles }: WarsHubViewProps) {
  const [activeBattleId, setActiveBattleId] = useState<string>(battles[0]?.id || 'battle-of-adwa');
  const [selectedMapPoint, setSelectedMapPoint] = useState<TacticalMapPoint | null>(null);

  const activeBattle = battles.find(b => b.id === activeBattleId) || battles[0];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-10 pb-16"
      id="wars-hub-container"
    >
      {/* Header Selector */}
      <section className="bg-parchment-100 border border-parchment-400/30 rounded-lg p-5 sm:p-6 shadow-sm" id="wars-header-card">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <h2 className="font-serif font-bold text-xl sm:text-2xl text-parchment-950 flex items-center space-x-2">
              <Swords className="h-6 w-6 text-ethiopia-red" />
              <span className="tracking-tight">Sovereignty Defended: Wars & Battles Hub</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#4A4A4A] font-sans">
              Dive into detailed tactical histories of major battles where Ethiopia repelled foreign invasion.
            </p>
          </div>

          <div className="flex bg-parchment-200 border border-parchment-400/25 p-1 rounded-lg space-x-2 self-start md:self-center" id="battle-tabs">
            {battles.map((b) => (
              <button
                key={b.id}
                id={`battle-tab-${b.id}`}
                onClick={() => {
                  setActiveBattleId(b.id);
                  setSelectedMapPoint(null);
                }}
                className={`px-4 py-2 text-xs font-sans font-bold uppercase tracking-widest rounded-md transition-all cursor-pointer ${
                  activeBattleId === b.id 
                    ? 'bg-[#1A1A1A] text-white shadow font-bold border border-parchment-400/20' 
                    : 'text-parchment-600 hover:text-parchment-900'
                }`}
              >
                {b.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {activeBattle && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" id="active-battle-grid">
          
          {/* Main Column: Overview, Forces, Tactical Map */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Overview & Core Facts */}
            <motion.div variants={itemVariants} className="bg-parchment-100 border border-parchment-200 rounded-lg p-6 sm:p-8 shadow-sm space-y-6">
              <div className="border-b border-parchment-200 pb-4 space-y-2">
                <div className="flex items-center space-x-3 text-xs font-mono text-parchment-500">
                  <span className="flex items-center"><Calendar className="h-4 w-4 mr-1.5 text-parchment-400" />{activeBattle.date}</span>
                  <span>|</span>
                  <span className="flex items-center font-semibold text-parchment-700">{activeBattle.location}</span>
                </div>
                <div className="flex items-baseline justify-between flex-wrap gap-2">
                  <h1 className="font-serif font-black text-3xl sm:text-4xl text-parchment-950">{activeBattle.name}</h1>
                  {activeBattle.amharicName && <span className="font-serif text-xl sm:text-2xl text-parchment-600 font-extrabold">{activeBattle.amharicName}</span>}
                </div>
              </div>
              <p className="text-base font-serif italic text-parchment-850 leading-relaxed font-medium">
                {activeBattle.overview}
              </p>
            </motion.div>

            {/* Forces comparison */}
            <motion.div variants={itemVariants} className="bg-parchment-100 border border-parchment-200 rounded-lg p-6 shadow-sm space-y-6">
              <h3 className="font-serif font-bold text-lg text-parchment-950 flex items-center space-x-2 border-b border-parchment-200 pb-2">
                <Users className="h-5 w-5 text-parchment-600" />
                <span>Order of Battle & Force Comparison</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Ethiopia Card */}
                <div className="p-4 bg-ethiopia-green/5 border border-ethiopia-green/20 rounded-lg space-y-4 shadow-inner">
                  <div className="flex items-center justify-between border-b border-ethiopia-green/10 pb-2">
                    <h4 className="font-serif font-bold text-base text-ethiopia-green flex items-center space-x-2">
                      <span className="h-3 w-5 bg-ethiopia-green inline-block rounded-sm"></span>
                      <span>{activeBattle.forces.ethiopia.name}</span>
                    </h4>
                    <span className="text-[10px] font-mono bg-ethiopia-green/10 text-ethiopia-green px-2 py-0.5 rounded uppercase font-bold">Defenders</span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <p className="text-parchment-500 font-mono">Commander</p>
                      <p className="font-serif font-bold text-parchment-900 mt-0.5">{activeBattle.forces.ethiopia.commander}</p>
                    </div>
                    <div>
                      <p className="text-parchment-500 font-mono">Forces Size</p>
                      <p className="font-sans font-bold text-parchment-900 mt-0.5">{activeBattle.forces.ethiopia.strength}</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-parchment-500 font-mono">Estimated Casualties</p>
                    <p className="font-sans font-bold text-ethiopia-red text-sm mt-0.5">{activeBattle.forces.ethiopia.casualties}</p>
                  </div>

                  <div className="pt-2 border-t border-ethiopia-green/10">
                    <p className="text-xs font-semibold text-parchment-700 mb-1.5 font-sans">Composition Highlights:</p>
                    <ul className="space-y-1 text-xs text-parchment-800 list-disc list-inside font-sans">
                      {activeBattle.forces.ethiopia.details.map((dt, idx) => (
                        <li key={idx}>{dt}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Opponent Card */}
                <div className="p-4 bg-ethiopia-red/5 border border-ethiopia-red/20 rounded-lg space-y-4 shadow-inner">
                  <div className="flex items-center justify-between border-b border-ethiopia-red/10 pb-2">
                    <h4 className="font-serif font-bold text-base text-ethiopia-red flex items-center space-x-2">
                      <span className="h-3 w-5 bg-ethiopia-red inline-block rounded-sm"></span>
                      <span>{activeBattle.forces.opponent.name}</span>
                    </h4>
                    <span className="text-[10px] font-mono bg-ethiopia-red/10 text-ethiopia-red px-2 py-0.5 rounded uppercase font-bold">Invaders</span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <p className="text-parchment-500 font-mono">Commander</p>
                      <p className="font-serif font-bold text-parchment-900 mt-0.5">{activeBattle.forces.opponent.commander}</p>
                    </div>
                    <div>
                      <p className="text-parchment-500 font-mono">Forces Size</p>
                      <p className="font-sans font-bold text-parchment-900 mt-0.5">{activeBattle.forces.opponent.strength}</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-parchment-500 font-mono">Estimated Casualties</p>
                    <p className="font-sans font-bold text-ethiopia-red text-sm mt-0.5">{activeBattle.forces.opponent.casualties}</p>
                  </div>

                  <div className="pt-2 border-t border-ethiopia-red/10">
                    <p className="text-xs font-semibold text-parchment-700 mb-1.5 font-sans">Composition Highlights:</p>
                    <ul className="space-y-1 text-xs text-parchment-800 list-disc list-inside font-sans">
                      {activeBattle.forces.opponent.details.map((dt, idx) => (
                        <li key={idx}>{dt}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Tactical Map Simulation */}
            <motion.div variants={itemVariants} className="bg-parchment-100 border border-parchment-200 rounded-lg p-6 shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-parchment-200 pb-2 flex-wrap gap-2">
                <h3 className="font-serif font-bold text-lg text-parchment-950 flex items-center space-x-2">
                  <Map className="h-5 w-5 text-parchment-600" />
                  <span>Interactive Tactical Map Blueprint</span>
                </h3>
                <span className="text-xs font-mono text-parchment-500">Click highlighted points to reveal strategy</span>
              </div>

              {/* Styled Interactive SVG Map Canvas */}
              <div className="relative border border-parchment-300 rounded-lg aspect-16/9 overflow-hidden bg-parchment-200/60 shadow-inner flex flex-col justify-between p-4">
                {/* Background topographic lines/mountains mockup using simple CSS gradients & styles */}
                <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#81612e_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>
                <div className="absolute top-1/4 left-1/3 w-32 h-20 rounded-full border border-parchment-400 border-dashed pointer-events-none"></div>
                <div className="absolute bottom-1/3 right-1/4 w-44 h-24 rounded-full border border-parchment-400 border-dashed pointer-events-none"></div>
                
                {/* Map Grid Labels */}
                <div className="absolute top-2 left-2 text-[9px] font-mono text-parchment-400">Sector Adwa Alpine Grid (Tigray)</div>

                {/* Tactical Map Points */}
                {activeBattle.tacticalMap.map((point) => {
                  const isSelected = selectedMapPoint?.id === point.id;
                  let colorClass = 'bg-parchment-500 border-parchment-700 text-white';
                  if (point.type === 'ethiopian') colorClass = 'bg-ethiopia-green border-green-800 text-white';
                  if (point.type === 'italian') colorClass = 'bg-ethiopia-red border-red-900 text-white animate-pulse';
                  if (point.type === 'key-location') colorClass = 'bg-parchment-700 border-parchment-900 text-parchment-50';

                  return (
                    <button
                      key={point.id}
                      onClick={() => setSelectedMapPoint(point)}
                      style={{ left: `${point.x}%`, top: `${point.y}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 p-2 rounded-full border shadow-md hover:scale-115 transition-all flex items-center justify-center cursor-pointer z-10 ${colorClass} ${isSelected ? 'ring-4 ring-parchment-400 ring-offset-1 ring-offset-parchment-100 scale-110' : ''}`}
                      title={point.title}
                    >
                      <span className="text-[10px] font-bold font-serif">{point.type === 'ethiopian' ? 'ኢ' : point.type === 'italian' ? 'ጣ' : 'X'}</span>
                    </button>
                  );
                })}

                {/* Bottom Status panel inside map */}
                <div className="mt-auto relative z-10 bg-parchment-100/90 backdrop-blur-sm border border-parchment-300 p-3 rounded-lg shadow max-w-sm">
                  {selectedMapPoint ? (
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-serif font-bold text-xs text-parchment-900">{selectedMapPoint.title}</span>
                        <span className={`text-[8px] uppercase px-1.5 py-0.5 rounded font-bold font-mono ${
                          selectedMapPoint.type === 'ethiopian' ? 'bg-ethiopia-green/20 text-ethiopia-green' : selectedMapPoint.type === 'italian' ? 'bg-ethiopia-red/20 text-ethiopia-red' : 'bg-parchment-200 text-parchment-700'
                        }`}>
                          {selectedMapPoint.type}
                        </span>
                      </div>
                      <p className="text-[11px] text-parchment-700 leading-relaxed font-sans">{selectedMapPoint.description}</p>
                    </div>
                  ) : (
                    <p className="text-[11px] text-parchment-500 italic font-sans">
                      Select any colored beacon on the alpine grid map above to review specific company movements and terrain strategies.
                    </p>
                  )}
                </div>
              </div>
            </motion.div>

          </div>

          {/* Sidebar Column: Battle Timeline, Outcomes, Myths */}
          <aside className="lg:col-span-4 space-y-6">
            
            {/* Campaign Hours Timeline */}
            <div className="bg-parchment-100 border border-parchment-200 rounded-lg p-5 shadow-sm space-y-4">
              <h3 className="font-serif font-bold text-sm text-parchment-900 border-b border-parchment-200 pb-2 flex items-center space-x-2">
                <Calendar className="h-4 w-4 text-parchment-500" />
                <span>Hour-by-Hour Combat Timeline</span>
              </h3>

              <div className="relative border-l border-parchment-300 ml-2.5 pl-4 space-y-5" id="battle-phases-list">
                {activeBattle.phases.map((phase, idx) => (
                  <div key={idx} className="relative">
                    {/* Circle timeline bullet */}
                    <div className="absolute -left-[21px] top-1 h-3.5 w-3.5 rounded-full bg-parchment-200 border-2 border-parchment-500 flex items-center justify-center">
                      <div className="h-1.5 w-1.5 rounded-full bg-parchment-600"></div>
                    </div>
                    
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono text-parchment-500 bg-parchment-200 px-2 py-0.5 rounded font-bold">{phase.time}</span>
                      </div>
                      <h4 className="font-serif font-bold text-xs text-parchment-900">{phase.title}</h4>
                      <p className="text-[11px] text-parchment-700 leading-relaxed font-sans">{phase.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Battle Outcome & Global Legacy */}
            <div className="bg-parchment-100 border border-parchment-200 rounded-lg p-5 shadow-sm space-y-4">
              <h3 className="font-serif font-bold text-sm text-parchment-900 border-b border-parchment-200 pb-2 flex items-center space-x-2">
                <CheckCircle2 className="h-4 w-4 text-ethiopia-green" />
                <span>Outcome & Treaty Terms</span>
              </h3>
              <p className="text-xs text-parchment-800 leading-relaxed font-sans">{activeBattle.outcome}</p>
              
              <div className="p-3.5 bg-parchment-200/55 border border-parchment-300 rounded text-xs space-y-2">
                <h4 className="font-serif font-bold text-parchment-900">The Global Legacy</h4>
                <p className="text-parchment-700 leading-relaxed font-sans">{activeBattle.legacy}</p>
              </div>
            </div>

            {/* Myth vs Fact */}
            <div className="bg-parchment-100 border border-parchment-200 rounded-lg p-5 shadow-sm space-y-4">
              <h3 className="font-serif font-bold text-sm text-parchment-900 border-b border-parchment-200 pb-2 flex items-center space-x-2">
                <HelpCircle className="h-4 w-4 text-parchment-500" />
                <span>Historical Misconceptions</span>
              </h3>

              <div className="space-y-4">
                {activeBattle.mythVsFact.map((item, idx) => (
                  <div key={idx} className="space-y-2 text-xs border-b border-parchment-200/50 pb-3 last:border-none last:pb-0">
                    <div>
                      <span className="text-[10px] font-mono bg-ethiopia-red/10 text-ethiopia-red px-1.5 py-0.5 rounded uppercase font-bold mr-1">Myth</span>
                      <p className="font-serif italic text-parchment-600 mt-1">"{item.myth}"</p>
                    </div>
                    <div>
                      <span className="text-[10px] font-mono bg-ethiopia-green/10 text-ethiopia-green px-1.5 py-0.5 rounded uppercase font-bold mr-1">Fact</span>
                      <p className="font-sans text-parchment-800 mt-1 font-medium">{item.fact}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </aside>
        </div>
      )}
    </motion.div>
  );
}
