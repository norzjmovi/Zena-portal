import { Landmark, Bookmark, BookmarkCheck, BookOpen, Clock, HelpCircle, ChevronRight, CornerDownRight, ScrollText, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { Article, EraType, BookmarkedArticle } from '../types';

interface EraViewProps {
  articles: Article[];
  initialEra?: EraType;
  selectedArticleSlug: string | null;
  onSelectArticle: (slug: string | null) => void;
  bookmarks: BookmarkedArticle[];
  toggleBookmark: (article: Article) => void;
}

export default function EraView({
  articles,
  initialEra = 'ancient',
  selectedArticleSlug,
  onSelectArticle,
  bookmarks,
  toggleBookmark
}: EraViewProps) {
  const [activeEra, setActiveEra] = useState<EraType>(initialEra);
  
  // Filter articles by active era
  const eraArticles = articles.filter(art => art.era === activeEra);

  // Determine current active article
  const currentArticle = selectedArticleSlug 
    ? articles.find(art => art.slug === selectedArticleSlug) || eraArticles[0]
    : eraArticles[0];

  // Set the active era if a selectedArticleSlug is passed and matches a different era
  useEffect(() => {
    if (selectedArticleSlug) {
      const art = articles.find(a => a.slug === selectedArticleSlug);
      if (art && art.era !== activeEra) {
        setActiveEra(art.era);
      }
    }
  }, [selectedArticleSlug]);

  const handleEraChange = (era: EraType) => {
    setActiveEra(era);
    const firstArticleInEra = articles.find(art => art.era === era);
    onSelectArticle(firstArticleInEra ? firstArticleInEra.slug : null);
  };

  const isBookmarked = currentArticle ? bookmarks.some(b => b.slug === currentArticle.slug) : false;

  const eraConfigs = {
    ancient: {
      title: 'Ancient Era',
      dates: 'c. 1000 BCE – 940 CE',
      theme: 'border-ethiopia-green text-ethiopia-green',
      icon: Landmark,
      description: 'The foundation of highland civilization, pre-Aksumite architecture, and the mighty trading empire of Aksum.'
    },
    medieval: {
      title: 'Medieval Era',
      dates: 'c. 940 CE – 1855 CE',
      theme: 'border-ethiopia-yellow text-parchment-700',
      icon: ScrollText,
      description: 'The rock-cut temples of Lalibela, Solomonic dynasty restorations, and the grand stone castles of Gondar.'
    },
    modern: {
      title: 'Modern Era',
      dates: 'c. 1855 CE – Late 20th C.',
      theme: 'border-ethiopia-red text-ethiopia-red',
      icon: BookOpen,
      description: 'Feudal centralization under Tewodros II, defeating European invaders at Adwa, and the age of global diplomacy.'
    }
  };

  const activeConfig = eraConfigs[activeEra];

  return (
    <div className="space-y-8 pb-16" id="era-view-container">
      {/* Era Selector Banner */}
      <section className="bg-parchment-100 border border-parchment-400/30 rounded-lg p-5 sm:p-6 shadow-sm" id="era-selector-banner">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <h2 className="font-serif font-bold text-xl sm:text-2xl text-parchment-950 flex items-center space-x-2">
              <Landmark className="h-5 w-5 text-parchment-400" />
              <span className="tracking-tight">Explore Historical Eras</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#4A4A4A] font-sans">
              Filter through curated articles detailing specific centuries of Ethiopian history.
            </p>
          </div>

          <div className="flex bg-parchment-200 border border-parchment-400/25 p-1.5 rounded-lg space-x-1 sm:space-x-2 self-start md:self-center" id="era-buttons">
            {(['ancient', 'medieval', 'modern'] as EraType[]).map((era) => (
              <button
                key={era}
                id={`era-tab-${era}`}
                onClick={() => handleEraChange(era)}
                className={`px-3.5 py-2.5 text-xs font-sans font-bold uppercase tracking-widest rounded-md transition-all cursor-pointer ${
                  activeEra === era 
                    ? 'bg-[#1A1A1A] text-white shadow-md font-bold border border-parchment-400/20' 
                    : 'text-parchment-600 hover:text-parchment-900'
                }`}
              >
                {eraConfigs[era].title}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Era Summary */}
        <div className="mt-4 pt-4 border-t border-parchment-400/20 flex items-start space-x-3 text-sm">
          <span className="text-xs font-mono bg-parchment-200 px-2.5 py-0.5 rounded border border-parchment-400/30 shrink-0 text-parchment-700">
            {activeConfig.dates}
          </span>
          <p className="text-[#4A4A4A] font-sans text-xs sm:text-sm">{activeConfig.description}</p>
        </div>
      </section>

      {/* Main Two-Column Reading Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" id="reading-layout">
        
        {/* Left Column: Article Selector & Table of Contents */}
        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
          <div className="bg-parchment-100 border border-parchment-400/30 rounded-lg p-5 shadow-sm space-y-4">
            <h3 className="font-serif font-bold text-sm text-parchment-900 border-b border-parchment-400/20 pb-2 flex items-center space-x-2">
              <ScrollText className="h-4 w-4 text-parchment-400" />
              <span>Available Articles ({eraArticles.length})</span>
            </h3>

            <div className="space-y-2" id="articles-list">
              {eraArticles.map((article) => {
                const isSelected = currentArticle?.slug === article.slug;
                return (
                  <button
                    key={article.slug}
                    id={`article-btn-${article.slug}`}
                    onClick={() => onSelectArticle(article.slug)}
                    className={`w-full text-left p-3 rounded-md transition-all border flex items-center justify-between group cursor-pointer ${
                      isSelected 
                        ? 'bg-parchment-200 border-parchment-400 font-semibold text-parchment-900 shadow-sm' 
                        : 'border-transparent text-parchment-700 hover:bg-parchment-200/40 hover:text-parchment-900'
                    }`}
                  >
                    <div className="pr-2">
                      <p className="font-serif text-sm group-hover:text-parchment-700 transition-colors line-clamp-1">{article.title}</p>
                      <p className="text-[10px] font-mono text-parchment-500 mt-0.5 uppercase">{article.readingTime}</p>
                    </div>
                    <ChevronRight className={`h-4 w-4 shrink-0 transition-transform ${isSelected ? 'translate-x-0.5 text-parchment-600' : 'text-parchment-400 group-hover:translate-x-0.5'}`} />
                  </button>
                );
              })}
            </div>
          </div>

          {currentArticle && (
            <div className="bg-parchment-100 border border-parchment-400/30 rounded-lg p-5 shadow-sm space-y-3 hidden lg:block">
              <h4 className="font-serif font-bold text-sm text-parchment-900 border-b border-parchment-400/20 pb-1.5">Table of Contents</h4>
              <ul className="space-y-2 text-xs font-sans text-parchment-700">
                <li className="flex items-center space-x-1">
                  <CornerDownRight className="h-3.5 w-3.5 text-parchment-400" />
                  <a href="#article-overview" className="hover:text-parchment-500 hover:underline">1. Overview</a>
                </li>
                {currentArticle.sections.map((sec, idx) => (
                  <li key={sec.id} className="flex items-center space-x-1">
                    <CornerDownRight className="h-3.5 w-3.5 text-parchment-400" />
                    <a href={`#sec-${sec.id}`} className="hover:text-parchment-500 hover:underline line-clamp-1">{idx + 2}. {sec.title || 'Focus Study'}</a>
                  </li>
                ))}
                {currentArticle.keyFigures.length > 0 && (
                  <li className="flex items-center space-x-1">
                    <CornerDownRight className="h-3.5 w-3.5 text-parchment-400" />
                    <a href="#article-figures" className="hover:text-parchment-500 hover:underline">Key Historical Figures</a>
                  </li>
                )}
                <li className="flex items-center space-x-1">
                  <CornerDownRight className="h-3.5 w-3.5 text-parchment-400" />
                  <a href="#article-legacy" className="hover:text-parchment-500 hover:underline">Legacy & Did-You-Knows</a>
                </li>
              </ul>
            </div>
          )}
        </aside>

        {/* Right Column: Active Article Content */}
        <main className="lg:col-span-8 bg-parchment-100 border border-parchment-400/30 rounded-lg p-6 sm:p-8 lg:p-10 shadow-sm" id="article-canvas">
          <AnimatePresence mode="wait">
            {!currentArticle ? (
              <div className="py-12 text-center text-parchment-400 italic">No article selected. Select an article to begin reading.</div>
            ) : (
              <motion.article
                key={currentArticle.slug}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="space-y-8"
              >
                {/* Article Header & Title */}
                <div className="space-y-4 border-b border-parchment-400/20 pb-6" id="article-overview">
                  <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-parchment-500 uppercase">
                    <div className="flex items-center space-x-2">
                      <span className="font-semibold bg-parchment-200 px-2 py-0.5 rounded text-parchment-700 border border-parchment-400/30">{currentArticle.era} Era</span>
                      <span>•</span>
                      <span className="flex items-center"><Clock className="h-3.5 w-3.5 mr-1 text-parchment-400" />{currentArticle.readingTime}</span>
                      <span>•</span>
                      <span>{currentArticle.dateString}</span>
                    </div>
                    
                    <button
                      onClick={() => toggleBookmark(currentArticle)}
                      className="inline-flex items-center space-x-1 px-3 py-1 bg-parchment-200 hover:bg-parchment-300 border border-parchment-400/30 rounded-full font-sans transition-all text-parchment-850 cursor-pointer"
                    >
                      {isBookmarked ? (
                        <>
                          <BookmarkCheck className="h-3.5 w-3.5 text-ethiopia-green fill-ethiopia-green" />
                          <span>Saved</span>
                        </>
                      ) : (
                        <>
                          <Bookmark className="h-3.5 w-3.5 text-parchment-500" />
                          <span>Save Article</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="space-y-1">
                    <h1 className="font-serif font-black text-3xl sm:text-4xl text-parchment-950 tracking-tight leading-tight">
                      {currentArticle.title}
                    </h1>
                    <p className="font-serif italic text-lg text-parchment-500 leading-normal">
                      {currentArticle.subtitle}
                    </p>
                  </div>

                  <p className="text-base font-sans text-parchment-900 leading-relaxed font-medium bg-parchment-200/40 p-4 border-l-2 border-parchment-400 rounded-r-md shadow-inner">
                    {currentArticle.summary}
                  </p>
                </div>

                {/* Article Main Image */}
                <div className="aspect-16/9 rounded-lg overflow-hidden border border-parchment-400/30 shadow relative bg-parchment-200">
                  <img 
                    src={currentArticle.mainImage} 
                    alt={currentArticle.title} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  {currentArticle.mainImageCredit && (
                    <div className="absolute bottom-2 right-2 bg-black/60 text-white font-mono text-[9px] px-2 py-0.5 rounded">
                      Credit: {currentArticle.mainImageCredit}
                    </div>
                  )}
                </div>

                {/* Article Dynamic Sections */}
                <div className="space-y-8 font-sans text-parchment-900 leading-relaxed text-base">
                  {currentArticle.sections.map((sec, idx) => (
                    <section key={sec.id} id={`sec-${sec.id}`} className="space-y-4">
                      {sec.title && (
                        <h3 className="font-serif font-bold text-xl text-parchment-950 border-b border-parchment-400/20 pb-1 mt-6">
                          {sec.title}
                        </h3>
                      )}
                      
                      <p className={idx === 0 ? 'magazine-dropcap' : ''}>
                        {sec.content}
                      </p>

                      {/* Pull Quote, if exists */}
                      {sec.pullQuote && (
                        <blockquote className="my-6 p-5 bg-parchment-100/70 border-l-4 border-parchment-400 rounded-r-lg space-y-2 shadow-inner">
                          <p className="font-serif italic text-base text-parchment-900 leading-relaxed">
                            "{sec.pullQuote.text}"
                          </p>
                          {sec.pullQuote.author && (
                            <cite className="block text-right text-xs font-bold font-sans text-parchment-600 not-italic">
                              — {sec.pullQuote.author}
                            </cite>
                          )}
                        </blockquote>
                      )}

                      {/* Section Image, if exists */}
                      {sec.image && (
                        <div className="my-4 rounded-lg overflow-hidden border border-parchment-400/30 max-w-lg mx-auto shadow-sm">
                          <img src={sec.image} alt={sec.caption || 'Illustration'} referrerPolicy="no-referrer" className="w-full object-cover" />
                          {sec.caption && <p className="p-2 bg-parchment-200 text-center text-xs text-parchment-500 italic font-sans">{sec.caption}</p>}
                        </div>
                      )}
                    </section>
                  ))}
                </div>

                {/* Key Historical Figures Section */}
                {currentArticle.keyFigures.length > 0 && (
                  <section id="article-figures" className="pt-6 border-t border-parchment-400/20 space-y-6">
                    <h3 className="font-serif font-bold text-xl text-parchment-950 flex items-center space-x-2">
                      <Users className="h-5 w-5 text-parchment-400" />
                      <span>Key Historical Figures</span>
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {currentArticle.keyFigures.map((fig) => (
                        <div key={fig.id} className="p-5 bg-parchment-100 border border-parchment-400/30 rounded-lg space-y-3 hover:shadow-md transition-all">
                          <div className="space-y-1">
                            <div className="flex items-center justify-between flex-wrap gap-1">
                              <h4 className="font-serif font-bold text-base text-parchment-950">{fig.name}</h4>
                              {fig.amharicName && <span className="font-serif text-sm text-parchment-600 font-bold">{fig.amharicName}</span>}
                            </div>
                            <p className="text-[10px] font-mono text-parchment-500 font-semibold">{fig.role} | {fig.lifetime}</p>
                          </div>
                          
                          <p className="text-xs text-[#4A4A4A] leading-relaxed font-sans">{fig.bio}</p>
                          
                          {fig.legacy && (
                            <div className="pt-2 border-t border-parchment-400/20 text-[11px] text-parchment-500 font-sans italic">
                              <strong>Historical Legacy:</strong> {fig.legacy}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* Legacy, Impact, & Did-You-Knows */}
                <section id="article-legacy" className="pt-6 border-t border-parchment-400/20 space-y-6">
                  <div className="space-y-3">
                    <h3 className="font-serif font-bold text-xl text-parchment-950">Civilizational Legacy</h3>
                    <p className="text-sm text-[#4A4A4A] leading-relaxed font-sans">{currentArticle.legacy}</p>
                  </div>

                  <div className="bg-parchment-100 border border-parchment-400/30 rounded-lg p-5 space-y-4 shadow-sm">
                    <h4 className="font-serif font-bold text-sm text-parchment-900 flex items-center space-x-1.5 uppercase tracking-wide">
                      <HelpCircle className="h-4 w-4 text-parchment-400" />
                      <span>Notebook: Did You Know?</span>
                    </h4>
                    <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {currentArticle.didYouKnow.map((dyk, idx) => (
                        <li key={idx} className="p-3.5 bg-parchment-50 rounded border border-parchment-400/20 text-xs text-[#4A4A4A] leading-relaxed font-sans shadow-sm">
                          {dyk}
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>

              </motion.article>
            )}
          </AnimatePresence>
        </main>

      </div>
    </div>
  );
}
