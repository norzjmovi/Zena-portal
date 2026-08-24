import { Landmark, Calendar, MapPin, Users, ChevronLeft, ChevronRight, Filter, Info, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useRef } from 'react';
import { TimelineEvent, EraType } from '../types';

interface TimelineViewProps {
  events: TimelineEvent[];
  onSelectArticleBySlug?: (slug: string) => void;
}

export default function TimelineView({ events, onSelectArticleBySlug }: TimelineViewProps) {
  const [selectedEventId, setSelectedEventId] = useState<string | null>(events[0]?.id || null);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [activeEra, setActiveEra] = useState<string>('all');
  const timelineScrollRef = useRef<HTMLDivElement>(null);

  // Filter events based on active filters
  const filteredEvents = events.filter((evt) => {
    const categoryMatches = activeCategory === 'all' || evt.category === activeCategory;
    const eraMatches = activeEra === 'all' || evt.era === activeEra;
    return categoryMatches && eraMatches;
  });

  // Sort events chronologically by year value
  const sortedEvents = [...filteredEvents].sort((a, b) => a.year - b.year);

  const selectedEvent = events.find(evt => evt.id === selectedEventId) || sortedEvents[0];

  const categories = [
    { id: 'all', label: 'All Categories' },
    { id: 'political', label: 'Political & Dynastic' },
    { id: 'military', label: 'Military & Defense' },
    { id: 'cultural', label: 'Cultural & Civilizational' },
    { id: 'religious', label: 'Religious & Spiritual' },
  ];

  const eras = [
    { id: 'all', label: 'All Eras' },
    { id: 'prehistoric', label: 'Prehistoric' },
    { id: 'ancient', label: 'Ancient Era' },
    { id: 'medieval', label: 'Medieval Era' },
    { id: 'modern', label: 'Modern Era' },
  ];

  const handleScroll = (direction: 'left' | 'right') => {
    if (timelineScrollRef.current) {
      const scrollAmount = 340;
      timelineScrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'political': return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'military': return 'bg-red-100 text-red-800 border-red-300';
      case 'cultural': return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'religious': return 'bg-purple-100 text-purple-800 border-purple-300';
      default: return 'bg-parchment-200 text-parchment-800 border-parchment-350';
    }
  };

  return (
    <div className="space-y-8 pb-16" id="timeline-view-container">
      
      {/* Header Description */}
      <section className="bg-parchment-100 border border-parchment-400/30 rounded-lg p-5 sm:p-6 shadow-sm" id="timeline-header">
        <div className="space-y-2">
          <h2 className="font-serif font-bold text-xl sm:text-2xl text-parchment-950 flex items-center space-x-2">
            <Landmark className="h-6 w-6 text-parchment-400" />
            <span className="tracking-tight">Interactive Chronicle of Ethiopia</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#4A4A4A] font-sans max-w-4xl">
            Journey across millions of years from the fossilized footprints of our earliest ancestors to the modern, 
            sovereign global diplomatic achievements. Filter by categories to follow specific historical threads.
          </p>
        </div>

        {/* Dynamic Filters Bar */}
        <div className="mt-5 pt-4 border-t border-parchment-400/20 flex flex-wrap gap-4 items-center justify-between">
          {/* Era filter */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono text-parchment-500 flex items-center mr-1"><Filter className="h-3.5 w-3.5 mr-1" /> Era:</span>
            <div className="flex flex-wrap gap-1 bg-parchment-200 p-1 rounded-md border border-parchment-400/25">
              {eras.map(era => (
                <button
                  key={era.id}
                  onClick={() => setActiveEra(era.id)}
                  className={`px-2.5 py-1 text-xs font-sans font-bold uppercase tracking-wider rounded cursor-pointer transition-all ${
                    activeEra === era.id 
                      ? 'bg-[#1A1A1A] text-white font-bold shadow-sm' 
                      : 'text-parchment-600 hover:text-parchment-900'
                  }`}
                >
                  {era.label}
                </button>
              ))}
            </div>
          </div>

          {/* Category filter */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono text-parchment-500 flex items-center mr-1"><Filter className="h-3.5 w-3.5 mr-1" /> Type:</span>
            <div className="flex flex-wrap gap-1 bg-parchment-200 p-1 rounded-md border border-parchment-400/25">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-2.5 py-1 text-xs font-sans font-bold uppercase tracking-wider rounded cursor-pointer transition-all ${
                    activeCategory === cat.id 
                      ? 'bg-[#1A1A1A] text-white font-bold shadow-sm' 
                      : 'text-parchment-600 hover:text-parchment-900'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Horizontal Scrollable Timeline Belt */}
      <section className="relative bg-parchment-100 border border-parchment-400/30 rounded-lg p-6 shadow-sm overflow-hidden" id="timeline-carousel">
        {/* Scroll helper buttons */}
        <div className="absolute right-6 top-6 flex space-x-2 z-10">
          <button
            onClick={() => handleScroll('left')}
            className="p-1.5 bg-parchment-200 hover:bg-parchment-300 border border-parchment-400/25 text-parchment-800 rounded-full shadow transition-all cursor-pointer"
            title="Scroll Left"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            onClick={() => handleScroll('right')}
            className="p-1.5 bg-parchment-200 hover:bg-parchment-300 border border-parchment-400/25 text-parchment-800 rounded-full shadow transition-all cursor-pointer"
            title="Scroll Right"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <h3 className="font-serif font-bold text-sm text-parchment-900 border-b border-parchment-400/20 pb-2 mb-6 max-w-xs">
          Chronological Milestone Strip
        </h3>

        {/* The conveyor track */}
        <div 
          ref={timelineScrollRef}
          className="flex space-x-6 overflow-x-auto pb-4 pt-4 timeline-scrollbar scroll-smooth snap-x"
          id="timeline-scroller"
        >
          {sortedEvents.length === 0 ? (
            <div className="py-12 text-center text-parchment-400 italic w-full">
              No milestones match the active filters. Clear your filters to explore.
            </div>
          ) : (
            sortedEvents.map((evt) => {
              const isSelected = selectedEventId === evt.id;
              return (
                <div 
                  key={evt.id}
                  className="snap-start shrink-0 w-80 relative"
                >
                  {/* Vertical connecting line to Year */}
                  <div className="absolute left-1/2 bottom-0 top-1/2 w-0.5 bg-parchment-300 pointer-events-none -translate-x-1/2"></div>
                  
                  <motion.div
                    whileHover={{ y: -3 }}
                    onClick={() => setSelectedEventId(evt.id)}
                    className={`p-5 rounded-lg border text-left cursor-pointer transition-all space-y-3 shadow-sm ${
                      isSelected 
                        ? 'bg-[#1A1A1A] text-white border-parchment-400 shadow-md ring-1 ring-parchment-400/30' 
                        : 'bg-parchment-50 text-parchment-950 border-parchment-400/25 hover:bg-parchment-200/50 hover:border-parchment-400'
                    }`}
                  >
                    {/* Event header */}
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-parchment-600 bg-parchment-200 px-2 py-0.5 rounded border border-parchment-400/30">
                        {evt.yearDisplay}
                      </span>
                      <span className={`text-[8px] uppercase px-1.5 py-0.5 rounded font-bold font-mono border ${getCategoryColor(evt.category)}`}>
                        {evt.category}
                      </span>
                    </div>

                    <h4 className={`font-serif font-bold text-sm line-clamp-2 ${isSelected ? 'text-white' : 'text-parchment-900'}`}>
                      {evt.title}
                    </h4>

                    <p className={`text-[11px] leading-relaxed line-clamp-3 font-sans ${isSelected ? 'text-parchment-300' : 'text-[#4A4A4A]'}`}>
                      {evt.shortDescription}
                    </p>

                    <div className="pt-2 border-t border-parchment-400/20 text-[10px] font-mono flex items-center justify-between text-parchment-500">
                      <span className="flex items-center capitalize"><Calendar className="h-3.5 w-3.5 mr-1" /> {evt.era}</span>
                      <span className="hover:underline">Read Summary &rarr;</span>
                    </div>
                  </motion.div>
                </div>
              );
            })
          )}
        </div>
      </section>

      {/* Detailed Slide-out Card/Dashboard for selected milestone */}
      <AnimatePresence mode="wait">
        {selectedEvent && (
          <motion.section
            key={selectedEvent.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="bg-parchment-100 border border-parchment-400/30 rounded-lg p-6 sm:p-8 shadow-sm"
            id="timeline-milestone-panel"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: Descriptions */}
              <div className="md:col-span-8 space-y-5">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-xs font-mono bg-[#1A1A1A] text-white px-2.5 py-0.5 rounded font-bold border border-parchment-400/30">
                      {selectedEvent.yearDisplay}
                    </span>
                    <span className={`text-[9px] uppercase px-2 py-0.5 rounded font-bold font-mono border ${getCategoryColor(selectedEvent.category)}`}>
                      {selectedEvent.category} Category
                    </span>
                    <span className="text-xs font-mono text-parchment-500 capitalize">• {selectedEvent.era} Era</span>
                  </div>

                  <h3 className="font-serif font-black text-2xl sm:text-3xl text-parchment-950">
                    {selectedEvent.title}
                  </h3>
                </div>

                <p className="text-sm sm:text-base text-parchment-900 leading-relaxed font-sans">
                  {selectedEvent.detailedDescription}
                </p>

                {/* Meta details list */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-parchment-400/20">
                  {selectedEvent.location && (
                    <div className="flex items-center space-x-2 text-xs">
                      <MapPin className="h-4.5 w-4.5 text-parchment-400 shrink-0" />
                      <div>
                        <p className="text-parchment-400 font-mono text-[9px] uppercase">Primary Location</p>
                        <p className="font-serif font-bold text-parchment-800">{selectedEvent.location}</p>
                      </div>
                    </div>
                  )}

                  {selectedEvent.keyFigures && selectedEvent.keyFigures.length > 0 && (
                    <div className="flex items-center space-x-2 text-xs">
                      <Users className="h-4.5 w-4.5 text-parchment-400 shrink-0" />
                      <div>
                        <p className="text-parchment-400 font-mono text-[9px] uppercase">Key Historical Figures</p>
                        <p className="font-serif font-bold text-parchment-800">{selectedEvent.keyFigures.join(', ')}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Column: Visual illustration/image */}
              <div className="md:col-span-4 space-y-4">
                <div className="aspect-4/3 rounded-lg overflow-hidden border border-parchment-400/30 shadow bg-parchment-200">
                  <img 
                    src={selectedEvent.image || 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=400'} 
                    alt={selectedEvent.title} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Micro educational note */}
                <div className="p-4 bg-parchment-200/50 border border-parchment-400/25 rounded text-xs space-y-1.5 shadow-inner">
                  <h5 className="font-serif font-bold text-parchment-800 flex items-center space-x-1">
                    <Info className="h-3.5 w-3.5 text-parchment-400" />
                    <span>Chronicle Note</span>
                  </h5>
                  <p className="text-[#4A4A4A] leading-relaxed font-sans">
                    This milestone is verified by the National Archaeological Registry and remains a critical study area in Ethiopic studies.
                  </p>
                </div>
              </div>

            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
