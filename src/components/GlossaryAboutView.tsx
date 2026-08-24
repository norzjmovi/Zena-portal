import { Info, Search, BookOpen, ExternalLink, MapPin, Award, HelpCircle, FileText } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { GlossaryItem } from '../types';

interface GlossaryAboutViewProps {
  glossary: GlossaryItem[];
}

export default function GlossaryAboutView({ glossary }: GlossaryAboutViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Terms' },
    { id: 'title', label: 'Nobility & Titles' },
    { id: 'military', label: 'Military Structure' },
    { id: 'religious', label: 'Ecclesiastical' },
    { id: 'cultural', label: 'Cultural Objects' },
    { id: 'administrative', label: 'Civic & Law' },
  ];

  const filteredGlossary = glossary.filter((item) => {
    const matchesSearch = item.term.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.amharic.includes(searchQuery) ||
                          item.definition.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const bibliography = [
    {
      title: 'The Ethiopians: A History',
      author: 'Richard Pankhurst',
      description: 'The definitive survey of Ethiopian history from prehistory to the late 20th century by the foremost foreign historian on Ethiopia.',
      publisher: 'Wiley-Blackwell, 2001'
    },
    {
      title: 'A History of Modern Ethiopia, 1855–1991',
      author: 'Bahru Zewde',
      description: 'An essential textbook analyzing the transition of the country from feudal isolation into a modern, unified central state.',
      publisher: 'James Currey, 2002'
    },
    {
      title: 'A History of Ethiopia',
      author: 'Harold G. Marcus',
      description: 'A comprehensive study tracking environmental, societal, and political developments with a specialized look at regional resistance.',
      publisher: 'University of California Press, 2002'
    },
    {
      title: 'The Battle of Adwa: Reflections on Ethiopia\'s Historic Victory',
      author: 'Paul B. Henze',
      description: 'Deep military and political analysis of the conditions surrounding the 1896 battle and its global anti-colonial shockwaves.',
      publisher: 'Algora Publishing, 2005'
    }
  ];

  const historicalCapitals = [
    {
      name: 'Yeha',
      era: 'c. 800 – 500 BCE (Pre-Aksumite)',
      description: 'The ancient capital of the D\'mt kingdom, housing the majestic dry-stone temple dedicated to Almaqah.',
      coordinates: 'Tigray Region'
    },
    {
      name: 'Aksum',
      era: 'c. 100 BCE – 940 CE',
      description: 'The global trading powerhouse that issued coinage and stood as the spiritual custodian of Mary of Zion.',
      coordinates: 'Tigray Region'
    },
    {
      name: 'Lalibela (Roha)',
      era: 'c. 1137 – 1270 CE',
      description: 'The capital of the Zagwe kings, carved out of volcanic tuff to serve as a domestic proxy for the Holy Land.',
      coordinates: 'Lasta, Amhara'
    },
    {
      name: 'Gondar',
      era: 'c. 1636 – 1855 CE',
      description: 'The permanent capital of Emperor Fasilides, known for stone castles, bathhouses, and renaissance paintings.',
      coordinates: 'Begemder, Amhara'
    },
    {
      name: 'Addis Ababa',
      era: 'c. 1887 CE – Present',
      description: 'Founded by Taytu Betul around the thermal hot springs of Filwoha, growing into the political capital of Africa.',
      coordinates: 'Shewa / Central region'
    }
  ];

  return (
    <div className="space-y-12 pb-16" id="glossary-about-view">
      
      {/* Searchable Terms Glossary Section */}
      <section className="space-y-6" id="glossary-section">
        <div className="space-y-2 border-b border-parchment-400/20 pb-3">
          <h2 className="font-serif font-black text-2xl sm:text-3xl text-parchment-950 flex items-center space-x-2">
            <BookOpen className="h-6 w-6 text-parchment-400" />
            <span className="tracking-tight">Ethiopic Glossary of Terms</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#4A4A4A] font-sans">
            Understand traditional honorific titles, administrative hierarchies, and cultural words used throughout these history records.
          </p>
        </div>

        {/* Searching & Filtering Grid */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center bg-parchment-100 p-4 border border-parchment-400/30 rounded-lg shadow-sm">
          {/* Quick Category filter buttons */}
          <div className="flex flex-wrap gap-1.5" id="glossary-filters">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3 py-1.5 rounded text-xs font-sans font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  activeCategory === cat.id 
                    ? 'bg-[#1A1A1A] text-white font-bold shadow-sm' 
                    : 'bg-parchment-200 text-parchment-600 hover:text-parchment-900 border border-transparent'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Glossary Box */}
          <div className="relative w-full md:w-72">
            <input
              type="text"
              placeholder="Search terms or definition..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs rounded-full border border-parchment-400/30 bg-parchment-50 text-parchment-900 focus:outline-none focus:ring-1 focus:ring-parchment-450"
            />
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-parchment-400" />
          </div>
        </div>

        {/* Glossary Items List Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="glossary-items-grid">
          {filteredGlossary.length === 0 ? (
            <div className="col-span-full py-8 text-center text-parchment-400 italic">No historical terms found matching your parameters.</div>
          ) : (
            filteredGlossary.map((item) => (
              <motion.div
                key={item.id}
                layout
                className="p-5 bg-parchment-100 border border-parchment-400/30 rounded-lg hover:shadow-md transition-all space-y-3"
              >
                {/* Term title header */}
                <div className="flex items-start justify-between border-b border-parchment-400/20 pb-1.5 flex-wrap gap-2">
                  <div>
                    <h4 className="font-serif font-black text-lg text-parchment-900 flex items-baseline space-x-2">
                      <span>{item.term}</span>
                      <span className="text-xs text-parchment-500 font-normal font-mono">[{item.phonetic}]</span>
                    </h4>
                    <span className="text-[9px] uppercase font-bold font-mono tracking-wider bg-parchment-200 px-2 py-0.5 rounded text-parchment-600 mt-1 inline-block border border-parchment-400/30">
                      {item.category}
                    </span>
                  </div>
                  <span className="font-serif text-xl text-parchment-700 font-extrabold">{item.amharic}</span>
                </div>

                <p className="text-xs sm:text-sm text-parchment-800 leading-relaxed font-sans">
                  {item.definition}
                </p>

                {item.example && (
                  <div className="p-2.5 bg-parchment-200/50 rounded border-l-2 border-parchment-400/50 text-[11px] text-parchment-650 font-sans italic">
                    <strong>Contextual Usage:</strong> "{item.example}"
                  </div>
                )}
              </motion.div>
            ))
          )}
        </div>
      </section>

      {/* Two Column Layout: Historical Capitals vs Bibliography */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" id="historical-capital-bibliography-grid">
        
        {/* Historical Capitals Section */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2 border-b border-parchment-400/20 pb-3">
            <h3 className="font-serif font-bold text-xl text-parchment-950 flex items-center space-x-2">
              <MapPin className="h-5 w-5 text-parchment-400" />
              <span>Historical Royal Capitals</span>
            </h3>
            <p className="text-xs text-[#4A4A4A] font-sans">
              A chronological journey across regions that served as imperial seats of government.
            </p>
          </div>

          <div className="space-y-4" id="historical-capitals-list">
            {historicalCapitals.map((cap, idx) => (
              <div key={idx} className="p-4 bg-parchment-100 border border-parchment-400/30 rounded-lg flex space-x-3 items-start hover:shadow-md transition-all">
                <div className="h-8 w-8 bg-parchment-200 text-parchment-700 font-serif font-bold flex items-center justify-center rounded border border-parchment-400/30 shrink-0 text-sm">
                  {idx + 1}
                </div>
                <div className="space-y-1.5 text-xs sm:text-sm">
                  <div className="flex justify-between items-baseline flex-wrap gap-1">
                    <h4 className="font-serif font-bold text-parchment-950">{cap.name}</h4>
                    <span className="text-[10px] font-mono bg-parchment-200 px-2 py-0.5 rounded border border-parchment-400/30 text-parchment-600">{cap.coordinates}</span>
                  </div>
                  <p className="text-[10px] font-mono text-parchment-500 font-semibold">{cap.era}</p>
                  <p className="text-xs text-parchment-800 leading-relaxed font-sans">{cap.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Authored Readings Bibliography */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2 border-b border-parchment-400/20 pb-3">
            <h3 className="font-serif font-bold text-xl text-parchment-950 flex items-center space-x-2">
              <FileText className="h-5 w-5 text-parchment-400" />
              <span>Authoritative Bibliography</span>
            </h3>
            <p className="text-xs text-[#4A4A4A] font-sans">
              Expand your study. Curated list of peer-reviewed works covering modern and ancient Horn of Africa.
            </p>
          </div>

          <div className="space-y-4" id="bibliography-shelf">
            {bibliography.map((book, idx) => (
              <div key={idx} className="p-4 bg-parchment-100 border border-parchment-400/30 rounded-lg space-y-2 hover:shadow-md transition-all">
                <div className="space-y-0.5">
                  <h4 className="font-serif font-bold text-sm text-parchment-950 flex items-center justify-between">
                    <span>{book.title}</span>
                    <Award className="h-4 w-4 text-parchment-400 shrink-0" />
                  </h4>
                  <p className="text-xs font-mono text-parchment-500">By {book.author} | {book.publisher}</p>
                </div>
                <p className="text-xs text-parchment-800 leading-relaxed font-sans">{book.description}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
