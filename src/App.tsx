import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Bookmark, Clock, ArrowRight, X, Heart, Swords, BookOpen, Landmark, Calendar, ChevronRight } from 'lucide-react';
import { ARTICLES, BATTLES, TIMELINE_EVENTS, GLOSSARY } from './data/historyData';
import { Article, Battle, TimelineEvent, GlossaryItem, BookmarkedArticle, EraType } from './types';
import Navbar from './components/Navbar';
import HomeView from './components/HomeView';
import EraView from './components/EraView';
import WarsHubView from './components/WarsHubView';
import TimelineView from './components/TimelineView';
import GlossaryAboutView from './components/GlossaryAboutView';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedArticleSlug, setSelectedArticleSlug] = useState<string | null>(null);
  const [bookmarks, setBookmarks] = useState<BookmarkedArticle[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Load bookmarks from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('zena_bookmarks');
    if (saved) {
      try {
        setBookmarks(JSON.parse(saved));
      } catch (e) {
        console.error('Error loading bookmarks:', e);
      }
    }
  }, []);

  // Save bookmarks to local storage
  const saveBookmarks = (newBookmarks: BookmarkedArticle[]) => {
    setBookmarks(newBookmarks);
    localStorage.setItem('zena_bookmarks', JSON.stringify(newBookmarks));
  };

  const handleToggleBookmark = (article: Article) => {
    const exists = bookmarks.some(b => b.slug === article.slug);
    let updated: BookmarkedArticle[];
    if (exists) {
      updated = bookmarks.filter(b => b.slug !== article.slug);
    } else {
      updated = [...bookmarks, { slug: article.slug, title: article.title, era: article.era }];
    }
    saveBookmarks(updated);
  };

  const handleRemoveBookmark = (slug: string) => {
    const updated = bookmarks.filter(b => b.slug !== slug);
    saveBookmarks(updated);
  };

  const handleNavigateToArticle = (slug: string) => {
    const article = ARTICLES.find(art => art.slug === slug);
    if (article) {
      setSelectedArticleSlug(slug);
      setActiveTab(article.era);
    }
  };

  const handleSelectArticleFromHome = (slug: string) => {
    const article = ARTICLES.find(art => art.slug === slug);
    if (article) {
      setSelectedArticleSlug(slug);
      setActiveTab(article.era);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectBattleFromHome = (id: string) => {
    setActiveTab('wars');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Perform search matches across Articles, Battles, TimelineEvents, and Glossary
  const getSearchResults = () => {
    if (!searchQuery.trim()) return { articles: [], battles: [], events: [], glossary: [] };
    const query = searchQuery.toLowerCase();

    const matchedArticles = ARTICLES.filter(art => 
      art.title.toLowerCase().includes(query) || 
      art.subtitle.toLowerCase().includes(query) || 
      art.summary.toLowerCase().includes(query)
    );

    const matchedBattles = BATTLES.filter(bat => 
      bat.name.toLowerCase().includes(query) || 
      bat.overview.toLowerCase().includes(query)
    );

    const matchedEvents = TIMELINE_EVENTS.filter(evt => 
      evt.title.toLowerCase().includes(query) || 
      evt.shortDescription.toLowerCase().includes(query)
    );

    const matchedGlossary = GLOSSARY.filter(item => 
      item.term.toLowerCase().includes(query) || 
      item.definition.toLowerCase().includes(query) ||
      item.amharic.includes(query)
    );

    return {
      articles: matchedArticles,
      battles: matchedBattles,
      events: matchedEvents,
      glossary: matchedGlossary
    };
  };

  const searchResults = getSearchResults();
  const hasSearchResults = searchQuery.trim().length > 0;
  const totalResultsCount = searchResults.articles.length + searchResults.battles.length + searchResults.events.length + searchResults.glossary.length;

  return (
    <div className="min-h-screen flex flex-col bg-parchment-50 text-parchment-950 font-sans selection:bg-parchment-300 selection:text-parchment-900 border-[12px] border-parchment-400" id="portal-root">
      
      {/* Aesthetic Navigation Header */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setSearchQuery(''); // clear search on navigation
        }} 
        bookmarks={bookmarks}
        removeBookmark={handleRemoveBookmark}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onNavigateToArticle={handleNavigateToArticle}
      />

      {/* Main Container Area */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 relative">
        <AnimatePresence mode="wait">
          
          {/* Global Search Results Overlay view */}
          {hasSearchResults ? (
            <motion.div
              key="search-results"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-8 pb-12"
              id="search-results-panel"
            >
              <div className="flex items-center justify-between border-b border-parchment-200 pb-3">
                <div className="space-y-1">
                  <h2 className="font-serif font-bold text-xl sm:text-2xl text-parchment-950 flex items-center space-x-2">
                    <Search className="h-5 w-5 text-parchment-600" />
                    <span>Search Results</span>
                  </h2>
                  <p className="text-xs sm:text-sm text-parchment-500 font-sans">
                    Found {totalResultsCount} matches for "{searchQuery}"
                  </p>
                </div>
                <button
                  onClick={() => setSearchQuery('')}
                  className="px-3 py-1.5 bg-parchment-200 hover:bg-parchment-300 text-parchment-800 text-xs rounded-full flex items-center space-x-1 border border-parchment-350 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                  <span>Clear Search</span>
                </button>
              </div>

              {totalResultsCount === 0 ? (
                <div className="py-12 text-center text-parchment-400 italic">
                  No historical records found matching your query. Try searching for "Aksum", "Adwa", "Lalibela", or "Negus".
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-8">
                  {/* Matched Historical Articles */}
                  {searchResults.articles.length > 0 && (
                    <div className="space-y-4">
                      <h3 className="font-serif font-bold text-sm text-parchment-900 border-b border-parchment-200 pb-1 flex items-center space-x-2">
                        <BookOpen className="h-4 w-4 text-parchment-600" />
                        <span>Matched Articles ({searchResults.articles.length})</span>
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {searchResults.articles.map(art => (
                          <div 
                            key={art.slug}
                            onClick={() => {
                              handleNavigateToArticle(art.slug);
                              setSearchQuery('');
                            }}
                            className="p-4 bg-parchment-100 border border-parchment-200 rounded-lg shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
                          >
                            <div className="space-y-1">
                              <span className="text-[9px] uppercase font-mono bg-parchment-200 px-2 py-0.5 rounded text-parchment-600 font-semibold">{art.era} era</span>
                              <h4 className="font-serif font-bold text-base text-parchment-900 mt-1">{art.title}</h4>
                              <p className="text-xs text-parchment-700 font-sans line-clamp-2">{art.summary}</p>
                            </div>
                            <span className="text-xs text-parchment-500 font-mono mt-3 block text-right">Read Deep-dive &rarr;</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Matched Defensive Battles */}
                  {searchResults.battles.length > 0 && (
                    <div className="space-y-4">
                      <h3 className="font-serif font-bold text-sm text-parchment-900 border-b border-parchment-200 pb-1 flex items-center space-x-2">
                        <Swords className="h-4 w-4 text-ethiopia-red" />
                        <span>Matched Defensive Battles ({searchResults.battles.length})</span>
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {searchResults.battles.map(bat => (
                          <div 
                            key={bat.id}
                            onClick={() => {
                              setActiveTab('wars');
                              setSearchQuery('');
                            }}
                            className="p-4 bg-parchment-100 border border-parchment-200 rounded-lg shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
                          >
                            <div className="space-y-1">
                              <span className="text-[9px] uppercase font-mono bg-parchment-200 px-2 py-0.5 rounded text-parchment-650 font-semibold">{bat.date}</span>
                              <h4 className="font-serif font-bold text-base text-parchment-900 mt-1">{bat.name}</h4>
                              <p className="text-xs text-parchment-700 font-sans line-clamp-2">{bat.overview}</p>
                            </div>
                            <span className="text-xs text-parchment-500 font-mono mt-3 block text-right">Go to Battles Hub &rarr;</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Matched Chronicle Events */}
                  {searchResults.events.length > 0 && (
                    <div className="space-y-4">
                      <h3 className="font-serif font-bold text-sm text-parchment-900 border-b border-parchment-200 pb-1 flex items-center space-x-2">
                        <Landmark className="h-4 w-4 text-parchment-600" />
                        <span>Matched Timeline Milestones ({searchResults.events.length})</span>
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {searchResults.events.map(evt => (
                          <div 
                            key={evt.id}
                            onClick={() => {
                              setActiveTab('timeline');
                              setSearchQuery('');
                            }}
                            className="p-4 bg-parchment-100 border border-parchment-200 rounded-lg shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
                          >
                            <div className="space-y-1">
                              <span className="text-[9px] uppercase font-mono bg-parchment-200 px-2 py-0.5 rounded text-parchment-600 font-bold">{evt.yearDisplay}</span>
                              <h4 className="font-serif font-bold text-base text-parchment-900 mt-1">{evt.title}</h4>
                              <p className="text-xs text-parchment-700 font-sans line-clamp-2">{evt.shortDescription}</p>
                            </div>
                            <span className="text-xs text-parchment-500 font-mono mt-3 block text-right">Go to Timeline &rarr;</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Matched Glossary Terms */}
                  {searchResults.glossary.length > 0 && (
                    <div className="space-y-4">
                      <h3 className="font-serif font-bold text-sm text-parchment-900 border-b border-parchment-200 pb-1 flex items-center space-x-2">
                        <BookOpen className="h-4 w-4 text-parchment-600" />
                        <span>Matched Glossary Terms ({searchResults.glossary.length})</span>
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {searchResults.glossary.map(item => (
                          <div 
                            key={item.id}
                            onClick={() => {
                              setActiveTab('glossary');
                              setSearchQuery('');
                            }}
                            className="p-4 bg-parchment-100 border border-parchment-200 rounded-lg shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
                          >
                            <div className="space-y-1">
                              <div className="flex justify-between items-baseline">
                                <h4 className="font-serif font-bold text-base text-parchment-900">{item.term}</h4>
                                <span className="font-serif text-sm font-bold text-parchment-600">{item.amharic}</span>
                              </div>
                              <p className="text-xs text-parchment-700 font-sans line-clamp-2">{item.definition}</p>
                            </div>
                            <span className="text-xs text-parchment-500 font-mono mt-3 block text-right">Go to Glossary &rarr;</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          ) : (
            /* Tab-Based Navigation views */
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="outline-none"
            >
              {activeTab === 'home' && (
                <HomeView 
                  articles={ARTICLES} 
                  battles={BATTLES}
                  setActiveTab={setActiveTab}
                  onSelectArticle={handleSelectArticleFromHome}
                  onSelectBattle={handleSelectBattleFromHome}
                />
              )}

              {['ancient', 'medieval', 'modern'].includes(activeTab) && (
                <EraView 
                  articles={ARTICLES}
                  initialEra={activeTab as EraType}
                  selectedArticleSlug={selectedArticleSlug}
                  onSelectArticle={setSelectedArticleSlug}
                  bookmarks={bookmarks}
                  toggleBookmark={handleToggleBookmark}
                />
              )}

              {activeTab === 'wars' && (
                <WarsHubView battles={BATTLES} />
              )}

              {activeTab === 'timeline' && (
                <TimelineView 
                  events={TIMELINE_EVENTS}
                  onSelectArticleBySlug={handleSelectArticleFromHome}
                />
              )}

              {activeTab === 'glossary' && (
                <GlossaryAboutView glossary={GLOSSARY} />
              )}
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Styled Magazine Footer */}
      <footer className="bg-parchment-900 text-parchment-100 border-t border-parchment-950 mt-16" id="portal-footer">
        
        {/* Tricolor decorative ribbon */}
        <div className="h-1.5 w-full flex">
          <div className="h-full w-1/3 bg-ethiopia-green"></div>
          <div className="h-full w-1/3 bg-ethiopia-yellow"></div>
          <div className="h-full w-1/3 bg-ethiopia-red"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            
            {/* Branding Column */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center space-x-3">
                <div className="bg-parchment-800 border border-parchment-700 p-2 rounded flex items-center justify-center">
                  <span className="font-serif font-black text-lg text-parchment-200">ታ</span>
                </div>
                <div>
                  <h4 className="font-serif font-bold text-base text-white tracking-tight leading-none">ZENA</h4>
                  <p className="font-serif italic text-[11px] text-parchment-400 mt-1">የኢትዮጵያ ታሪክ ማህደር</p>
                </div>
              </div>
              <p className="text-xs text-parchment-350 leading-relaxed font-sans max-w-sm">
                Zena (ዜና) is an independent, authoritative digital chronicle dedicated to restoring, detailing, 
                and visualizing the long-standing imperial and defensive triumphs of Ethiopia. Built for students, 
                scholars, and global learners alike.
              </p>
            </div>

            {/* Quick Links Column */}
            <div className="md:col-span-3 space-y-3">
              <h5 className="font-serif font-semibold text-xs text-white uppercase tracking-wider">Chronology Links</h5>
              <ul className="space-y-2 text-xs font-serif text-parchment-400">
                <li><button onClick={() => { setActiveTab('ancient'); setSelectedArticleSlug(null); }} className="hover:text-white transition-colors cursor-pointer">Ancient Era History</button></li>
                <li><button onClick={() => { setActiveTab('medieval'); setSelectedArticleSlug(null); }} className="hover:text-white transition-colors cursor-pointer">Medieval Era History</button></li>
                <li><button onClick={() => { setActiveTab('modern'); setSelectedArticleSlug(null); }} className="hover:text-white transition-colors cursor-pointer">Modern Era History</button></li>
                <li><button onClick={() => setActiveTab('wars')} className="hover:text-white transition-colors cursor-pointer">Defensive Battles Hub</button></li>
              </ul>
            </div>

            {/* References Links Column */}
            <div className="md:col-span-4 space-y-3">
              <h5 className="font-serif font-semibold text-xs text-white uppercase tracking-wider">Resources & Reference</h5>
              <ul className="space-y-2 text-xs font-serif text-parchment-400">
                <li><button onClick={() => setActiveTab('timeline')} className="hover:text-white transition-colors cursor-pointer">Interactive Historical Timeline</button></li>
                <li><button onClick={() => setActiveTab('glossary')} className="hover:text-white transition-colors cursor-pointer">Alphabetical Glossary of Terms</button></li>
                <li><button onClick={() => setActiveTab('glossary')} className="hover:text-white transition-colors cursor-pointer">Historical Capitals & Bibliography</button></li>
              </ul>
            </div>

          </div>

          <div className="mt-12 pt-6 border-t border-parchment-850/60 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-parchment-500">
            <p>&copy; {new Date().getFullYear()} Zena Portal. All historical rights preserved.</p>
            <p className="flex items-center mt-4 sm:mt-0">
              <span>Made with respect for the defenders of sovereign liberty</span>
              <Heart className="h-3.5 w-3.5 ml-1 text-ethiopia-red fill-ethiopia-red" />
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
