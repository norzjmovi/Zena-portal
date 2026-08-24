import { Compass, BookOpen, Clock, ShieldAlert, Landmark, ArrowRight, Quote, BookMarked, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { Article, Battle } from '../types';

interface HomeViewProps {
  articles: Article[];
  battles: Battle[];
  setActiveTab: (tab: string) => void;
  onSelectArticle: (slug: string) => void;
  onSelectBattle: (id: string) => void;
}

export default function HomeView({
  articles,
  battles,
  setActiveTab,
  onSelectArticle,
  onSelectBattle
}: HomeViewProps) {
  // Take first 2 articles as featured
  const featuredArticles = articles.slice(0, 2);
  const recentArticles = articles.slice(2);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-12 pb-16"
      id="home-view"
    >
      {/* Editorial Magazine Hero Header */}
      <section className="relative overflow-hidden border-b border-parchment-400/35 pb-12 pt-4" id="hero-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Vertical Rail for Artistic Flair aesthetic */}
          <div className="col-span-1 border-r border-parchment-400/30 hidden lg:flex items-center justify-center py-4">
            <span className="vertical-rl transform rotate-180 text-[10px] uppercase tracking-[0.5em] font-sans font-bold text-parchment-600/70">
              A Legacy of Independence
            </span>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center space-y-6 py-4">
            <div className="mb-2">
              <span className="bg-parchment-500 text-white text-[10px] px-3 py-1.5 font-sans uppercase tracking-widest font-bold">
                Featured Editorial
              </span>
            </div>
            
            <h2 className="font-serif font-black text-5xl sm:text-6xl lg:text-7xl text-parchment-900 tracking-tight leading-[0.95]">
              THE LAND OF <br/>
              <span className="text-parchment-500 italic font-light font-serif">Origins & Independence</span>
            </h2>
            
            <p className="text-base sm:text-lg text-[#4A4A4A] font-sans leading-relaxed max-w-2xl">
              Welcome to an authoritative, interactive portal dedicated to the 3,000-year sovereign legacy of Ethiopia. 
              From the monumental towers of ancient Aksum to the unyielding mountain fortress of Adwa, explore the deep, 
              undefeated heritage of an empire that stood as a beacon of liberty for the global African diaspora.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => setActiveTab('timeline')}
                className="px-6 py-3 bg-[#1A1A1A] hover:bg-parchment-500 text-white font-sans text-xs tracking-widest uppercase font-bold rounded-full transition-colors duration-200 flex items-center space-x-2 cursor-pointer shadow-md"
              >
                <span>The Timeline</span>
                <ArrowRight className="h-4 w-4 text-parchment-400" />
              </button>
              <button
                onClick={() => setActiveTab('wars')}
                className="px-6 py-3 bg-transparent hover:bg-parchment-400/10 text-[#1A1A1A] font-sans text-xs tracking-widest uppercase font-bold rounded-full border border-parchment-400 transition-colors duration-200 cursor-pointer"
              >
                Wars & Battles
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-between relative overflow-hidden bg-[#1A1A1A] text-white p-8 rounded-lg shadow-xl border border-parchment-400/20">
            <div className="relative z-10">
              <span className="text-[10px] uppercase tracking-widest font-mono text-parchment-400 block mb-3">Sovereign Statement</span>
              <h3 className="text-2xl font-serif italic text-parchment-400 leading-tight mb-4">Strategic Genius</h3>
              <p className="text-xs sm:text-sm font-sans leading-relaxed text-white/70">
                "My neighbors are the Europeans, they come to seize our lands. I want to live in peace with all, but I will not allow my country to be divided."
                <br/><br/>
                — Emperor Menelik II
              </p>
            </div>
            <div className="relative z-10 grid grid-cols-2 gap-4 mt-6 pt-4 border-t border-white/10">
              <div className="border border-white/20 p-3 bg-[#242424]">
                <span className="block text-xl sm:text-2xl font-bold mb-1 font-serif text-parchment-400">100k+</span>
                <span className="text-[9px] uppercase font-sans tracking-widest opacity-60 font-semibold">Defenders</span>
              </div>
              <div className="border border-white/20 p-3 bg-[#242424]">
                <span className="block text-xl sm:text-2xl font-bold mb-1 font-serif text-parchment-400">March 1</span>
                <span className="text-[9px] uppercase font-sans tracking-widest opacity-60 font-semibold">The Battle</span>
              </div>
            </div>
            <div className="absolute -bottom-20 -right-20 w-80 h-80 border-[40px] border-parchment-400/10 rounded-full pointer-events-none"></div>
          </div>
        </div>
      </section>

      {/* Epoch Gateways Grid */}
      <section className="space-y-6" id="epoch-gateways">
        <h3 className="font-serif font-bold text-2xl text-parchment-950 border-b border-parchment-400/30 pb-3 flex items-center space-x-2">
          <Landmark className="h-5 w-5 text-parchment-400" />
          <span className="tracking-tight">Browse by Historical Epochs</span>
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-parchment-400/30 rounded-lg overflow-hidden bg-parchment-100">
          {/* Ancient Era */}
          <motion.div 
            variants={itemVariants}
            onClick={() => setActiveTab('ancient')}
            className="group p-8 flex flex-col justify-between hover:bg-parchment-400/5 transition-all duration-300 cursor-pointer border-b md:border-b-0 md:border-r border-parchment-400/30"
          >
            <div className="space-y-3">
              <span className="text-[10px] uppercase font-sans font-black text-parchment-500 tracking-[0.25em]">I. The Ancient Era</span>
              <h4 className="font-serif text-2xl text-parchment-900 group-hover:text-parchment-500 transition-colors">The Aksumite Empire</h4>
              <p className="text-xs text-parchment-500 font-mono">1000 BCE – 940 CE</p>
              <p className="text-xs sm:text-sm text-[#4A4A4A] leading-relaxed font-sans">
                Journey into the birthplace of highland culture. Discover global trade hubs, monolithic stelae, 
                and the introduction of Christianity to the highlands.
              </p>
            </div>
            <span className="mt-6 text-xs font-semibold text-parchment-500 group-hover:text-parchment-600 flex items-center space-x-1.5 cursor-pointer">
              <span>Explore Ancient Articles &rarr;</span>
            </span>
          </motion.div>

          {/* Medieval Era */}
          <motion.div 
            variants={itemVariants}
            onClick={() => setActiveTab('medieval')}
            className="group p-8 flex flex-col justify-between hover:bg-parchment-400/5 transition-all duration-300 cursor-pointer border-b md:border-b-0 md:border-r border-parchment-400/30"
          >
            <div className="space-y-3">
              <span className="text-[10px] uppercase font-sans font-black text-parchment-500 tracking-[0.25em]">II. The Medieval Era</span>
              <h4 className="font-serif text-2xl text-parchment-900 group-hover:text-parchment-500 transition-colors">The Solomonic Dynasty</h4>
              <p className="text-xs text-parchment-500 font-mono">940 CE – 1855 CE</p>
              <p className="text-xs sm:text-sm text-[#4A4A4A] leading-relaxed font-sans">
                The rock-hewn churches of Lalibela, the golden age of Geez manuscript illumination, and 
                the imperial stone castles of Gondar.
              </p>
            </div>
            <span className="mt-6 text-xs font-semibold text-parchment-500 group-hover:text-parchment-600 flex items-center space-x-1.5 cursor-pointer">
              <span>Explore Medieval Articles &rarr;</span>
            </span>
          </motion.div>

          {/* Modern Era */}
          <motion.div 
            variants={itemVariants}
            onClick={() => setActiveTab('modern')}
            className="group p-8 flex flex-col justify-between hover:bg-parchment-400/5 transition-all duration-300 cursor-pointer"
          >
            <div className="space-y-3">
              <span className="text-[10px] uppercase font-sans font-black text-parchment-500 tracking-[0.25em]">III. Modern Era</span>
              <h4 className="font-serif text-2xl text-parchment-900 group-hover:text-parchment-500 transition-colors">Unity & Renaissance</h4>
              <p className="text-xs text-parchment-500 font-mono">1855 CE – Late 20th C.</p>
              <p className="text-xs sm:text-sm text-[#4A4A4A] leading-relaxed font-sans">
                The Zemene Mesafint's end, the rise of the emperors, victory at Adwa, and 
                the 20th-century geopolitical shift.
              </p>
            </div>
            <span className="mt-6 text-xs font-semibold text-parchment-500 group-hover:text-parchment-600 flex items-center space-x-1.5 cursor-pointer">
              <span>Explore Modern Articles &rarr;</span>
            </span>
          </motion.div>
        </div>
      </section>

      {/* Featured Battle Banner Spotlight (Adwa Focus) */}
      <section id="adwa-banner">
        <motion.div 
          variants={itemVariants}
          className="relative bg-[#1A1A1A] text-white rounded-xl overflow-hidden border-2 border-parchment-400 p-6 sm:p-8 lg:p-12 shadow-xl"
        >
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-10 bg-radial-gradient from-parchment-400/50 via-transparent to-transparent pointer-events-none"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center space-x-1.5 bg-ethiopia-red/20 text-ethiopia-red border border-ethiopia-red/40 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
                <span>Featured Topic Hub</span>
              </div>
              <h3 className="font-serif font-black text-3xl sm:text-4xl text-white tracking-tight">
                The Battle of Adwa (1896)
              </h3>
              <p className="text-sm sm:text-base text-parchment-200 leading-relaxed max-w-3xl">
                On March 1, 1896, the mountains of Tigray bore witness to the absolute victory of a united African army 
                over an invading European power. In just one day, Emperor Menelik II and Empress Taytu Betul permanently 
                secured our sovereignty, creating a global blueprint for anti-colonial freedom.
              </p>
              
              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  onClick={() => onSelectBattle('battle-of-adwa')}
                  className="px-6 py-2.5 bg-parchment-400 hover:bg-parchment-500 text-white font-sans text-xs tracking-widest uppercase font-bold rounded-full shadow-md transition-all flex items-center space-x-2 cursor-pointer"
                >
                  <span>Enter Adwa Deep-Dive</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <div className="flex items-center space-x-4 text-xs font-mono text-parchment-400">
                  <span>Generals: Menelik II, Taytu, Alula</span>
                  <span>|</span>
                  <span className="text-ethiopia-yellow">Treaty of Wuchale Repudiated</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-center">
              <div className="h-40 w-40 rounded-full border-4 border-parchment-400/30 flex items-center justify-center bg-[#242424] shadow-2xl relative">
                {/* Shield Icon styling */}
                <span className="font-serif text-5xl font-extrabold text-parchment-400">ዓድዋ</span>
                <div className="absolute inset-0 rounded-full border border-ethiopia-yellow animate-ping opacity-15"></div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Editorial Magazine Grid (Featured & Recent Articles) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="magazine-grid">
        {/* Left Column: Featured Deep Dives */}
        <div className="lg:col-span-8 space-y-6">
          <h3 className="font-serif font-bold text-2xl text-parchment-950 border-b border-parchment-400/30 pb-3 flex items-center space-x-2">
            <BookOpen className="h-5 w-5 text-parchment-400" />
            <span className="tracking-tight">Featured Editorial Articles</span>
          </h3>

          <div className="space-y-8">
            {featuredArticles.map((article) => (
              <motion.article 
                key={article.slug}
                variants={itemVariants}
                className="group border-b border-parchment-400/20 pb-8 last:border-none last:pb-0"
              >
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
                  <div className="sm:col-span-5 aspect-3/2 rounded-lg overflow-hidden border border-parchment-400/30 shadow bg-parchment-100 shrink-0">
                    <img 
                      src={article.mainImage} 
                      alt={article.title} 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                    />
                  </div>
                  <div className="sm:col-span-7 space-y-2.5">
                    <div className="flex items-center space-x-2 text-xs font-mono text-parchment-600 uppercase tracking-wider">
                      <span className="text-parchment-500 font-semibold">{article.era} era</span>
                      <span>•</span>
                      <span className="flex items-center"><Clock className="h-3.5 w-3.5 mr-1 text-parchment-400" />{article.readingTime}</span>
                    </div>
                    <h4 
                      onClick={() => onSelectArticle(article.slug)}
                      className="font-serif font-bold text-xl sm:text-2xl text-parchment-900 group-hover:text-parchment-500 transition-colors cursor-pointer leading-tight"
                    >
                      {article.title}
                    </h4>
                    <p className="text-sm font-serif italic text-parchment-600">{article.subtitle}</p>
                    <p className="text-sm text-[#4A4A4A] line-clamp-3 leading-relaxed font-sans">{article.summary}</p>
                    <button
                      onClick={() => onSelectArticle(article.slug)}
                      className="text-xs font-bold text-parchment-600 group-hover:text-parchment-500 flex items-center space-x-1 cursor-pointer hover:underline"
                    >
                      <span>Read Full Deep-Dive</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Right Column: Curator's Highlights Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          <h3 className="font-serif font-bold text-2xl text-parchment-950 border-b border-parchment-400/30 pb-3 flex items-center space-x-2">
            <Quote className="h-5 w-5 text-parchment-400" />
            <span className="tracking-tight">Curator's Notebook</span>
          </h3>

          <div className="space-y-6">
            {/* Primary Quote */}
            <motion.div 
              variants={itemVariants}
              className="p-5 bg-parchment-100 border-l-4 border-parchment-400 rounded-r-lg space-y-3 shadow-sm"
            >
              <Quote className="h-6 w-6 text-parchment-400 rotate-180" />
              <p className="text-sm font-serif italic text-parchment-900 leading-relaxed">
                "My country is an empire, and its independence has been preserved for thousands of years... 
                I have no intention of surrendering its sovereign rights."
              </p>
              <div className="text-right">
                <span className="text-xs font-bold text-parchment-900">— Emperor Menelik II</span>
                <p className="text-[10px] text-parchment-500 font-mono">Diplomatic dispatch, 1890</p>
              </div>
            </motion.div>

            {/* Did You Know Box */}
            <motion.div 
              variants={itemVariants}
              className="p-5 bg-parchment-100 border border-parchment-400/30 rounded-lg space-y-3 shadow-sm"
            >
              <h4 className="font-serif font-bold text-sm text-parchment-900 flex items-center space-x-1.5 uppercase tracking-wider">
                <HelpCircle className="h-4 w-4 text-parchment-400" />
                <span>Did You Know?</span>
              </h4>
              <ul className="space-y-2 text-xs text-[#4A4A4A] leading-relaxed font-sans">
                <li className="flex items-start">
                  <span className="text-ethiopia-green mr-1.5 font-bold">•</span>
                  <span>Ethiopia is the only nation in Africa that was never colonized by European powers.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-ethiopia-yellow mr-1.5 font-bold">•</span>
                  <span>The Ethiopian calendar is unique, having 13 months, and runs approximately 7 to 8 years behind the Gregorian calendar.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-ethiopia-red mr-1.5 font-bold">•</span>
                  <span>Ge'ez is one of the oldest active written alphabets in continuous use on earth, dating back to pre-BCE eras.</span>
                </li>
              </ul>
            </motion.div>

            {/* Other Recent Articles list */}
            <motion.div 
              variants={itemVariants}
              className="p-5 bg-parchment-100 border border-parchment-400/30 rounded-lg space-y-3 shadow-sm"
            >
              <h4 className="font-serif font-bold text-sm text-parchment-900 border-b border-parchment-400/30 pb-1.5">More Readings</h4>
              <ul className="divide-y divide-parchment-400/20 space-y-2.5">
                {recentArticles.map((article) => (
                  <li key={article.slug} className="pt-2.5 first:pt-0">
                    <button
                      onClick={() => onSelectArticle(article.slug)}
                      className="font-serif font-bold text-sm text-left text-parchment-900 hover:text-parchment-500 transition-colors line-clamp-1 block cursor-pointer"
                    >
                      {article.title}
                    </button>
                    <span className="text-[10px] font-mono text-parchment-600 uppercase">{article.era} Era</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
