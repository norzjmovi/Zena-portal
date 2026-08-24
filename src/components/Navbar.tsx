import { Search, Bookmark, Compass, History, Shield, Info, BookOpen, Menu, X, Landmark } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { BookmarkedArticle } from '../types';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: any) => void;
  bookmarks: BookmarkedArticle[];
  removeBookmark: (slug: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onNavigateToArticle: (slug: string) => void;
}

export default function Navbar({
  activeTab,
  setActiveTab,
  bookmarks,
  removeBookmark,
  searchQuery,
  setSearchQuery,
  onNavigateToArticle
}: NavbarProps) {
  const [showBookmarks, setShowBookmarks] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home', icon: Compass },
    { id: 'ancient', label: 'Ancient Era', icon: Landmark },
    { id: 'medieval', label: 'Medieval Era', icon: History },
    { id: 'modern', label: 'Modern Era', icon: BookOpen },
    { id: 'wars', label: 'Wars & Battles', icon: Shield },
    { id: 'timeline', label: 'Interactive Timeline', icon: Landmark },
    { id: 'glossary', label: 'Glossary & Reference', icon: Info },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-parchment-100/95 backdrop-blur-md border-b border-parchment-400/35" id="main-header">
      {/* Ethiopian Tricolor Microbar */}
      <div className="h-1.5 w-full flex" id="tricolor-bar">
        <div className="h-full w-1/3 bg-ethiopia-green"></div>
        <div className="h-full w-1/3 bg-ethiopia-yellow"></div>
        <div className="h-full w-1/3 bg-ethiopia-red"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          
          {/* Logo & Branding */}
          <div 
            className="flex items-center space-x-3 cursor-pointer" 
            onClick={() => { setActiveTab('home'); setMobileMenuOpen(false); }}
            id="header-branding"
          >
            <div className="bg-parchment-200 border-2 border-parchment-400 p-2 rounded-md shadow-inner flex items-center justify-center">
              <span className="font-serif font-black text-xl text-parchment-600 tracking-wider">ዘ</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[9px] tracking-[0.4em] uppercase font-sans font-bold text-parchment-600 leading-tight">የኢትዮጵያ ታሪክ</span>
              <span className="text-2xl font-black tracking-tighter text-parchment-900 leading-none">
                ZENA <span className="text-parchment-500 font-serif font-semibold">PORTAL</span>
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1" id="desktop-nav">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-item-${item.id}`}
                  onClick={() => setActiveTab(item.id)}
                  className={`relative flex items-center space-x-1.5 px-3 py-2 text-xs font-bold font-sans uppercase tracking-[0.15em] transition-colors duration-200 ${
                    isActive 
                      ? 'text-parchment-900' 
                      : 'text-parchment-600 hover:text-parchment-500'
                  }`}
                >
                  <Icon className={`h-3.5 w-3.5 ${isActive ? 'text-parchment-500' : 'text-parchment-400'}`} />
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="active-nav-indicator"
                      className="absolute bottom-0 left-2 right-2 h-0.5 bg-parchment-400"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Search and Bookmarks Actions */}
          <div className="flex items-center space-x-3" id="nav-actions">
            {/* Search Input */}
            <div className="relative hidden sm:block">
              <input
                type="text"
                placeholder="Search history..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-48 md:w-56 pl-9 pr-4 py-1.5 text-sm rounded-full border border-parchment-400 bg-parchment-50 text-parchment-900 placeholder-parchment-400 focus:outline-none focus:ring-1 focus:ring-parchment-400 focus:border-parchment-400 transition-all shadow-inner"
              />
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-parchment-400" />
            </div>

            {/* Bookmark Trigger */}
            <div className="relative">
              <button
                id="bookmark-dropdown-btn"
                onClick={() => setShowBookmarks(!showBookmarks)}
                className="relative p-2 text-parchment-600 hover:text-parchment-900 hover:bg-parchment-200/50 rounded-full transition-all"
                title="Bookmarked Articles"
              >
                <Bookmark className="h-5 w-5" />
                {bookmarks.length > 0 && (
                  <span className="absolute top-0.5 right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-ethiopia-red text-[9px] font-bold text-white shadow">
                    {bookmarks.length}
                  </span>
                )}
              </button>

              {/* Bookmark Dropdown Panel */}
              <AnimatePresence>
                {showBookmarks && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setShowBookmarks(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-2 w-80 rounded-lg border border-parchment-400 bg-parchment-50 p-4 shadow-xl z-20"
                      id="bookmarks-panel"
                    >
                      <h3 className="font-serif font-semibold text-parchment-900 text-sm border-b border-parchment-200 pb-2 flex items-center justify-between">
                        <span>Bookmarked Articles</span>
                        <span className="text-xs font-sans text-parchment-500 font-normal">{bookmarks.length} saved</span>
                      </h3>
                      {bookmarks.length === 0 ? (
                        <div className="py-6 text-center text-sm text-parchment-400 italic">
                          No saved articles. Click the bookmark icon inside any historical article.
                        </div>
                      ) : (
                        <ul className="mt-2 divide-y divide-parchment-200/60 max-h-64 overflow-y-auto pr-1">
                          {bookmarks.map((bookmark) => (
                            <li key={bookmark.slug} className="py-2.5 flex items-center justify-between text-sm">
                              <button
                                onClick={() => {
                                  onNavigateToArticle(bookmark.slug);
                                  setShowBookmarks(false);
                                }}
                                className="text-left font-serif font-medium text-parchment-800 hover:text-parchment-600 transition-colors line-clamp-1 pr-2"
                              >
                                {bookmark.title}
                              </button>
                              <button
                                onClick={() => removeBookmark(bookmark.slug)}
                                className="text-xs text-ethiopia-red hover:underline font-sans cursor-pointer shrink-0"
                              >
                                Remove
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-parchment-600 hover:text-parchment-900 hover:bg-parchment-200/50 rounded-md transition-all"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Navigation Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden border-t border-parchment-200 bg-parchment-100"
            id="mobile-nav"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {/* Mobile Search */}
              <div className="relative pb-3 pt-1">
                <input
                  type="text"
                  placeholder="Search history..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 text-sm rounded-full border border-parchment-300 bg-parchment-50 text-parchment-900 focus:outline-none"
                />
                <Search className="absolute left-3 top-3 h-4 w-4 text-parchment-400" />
              </div>

              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`flex items-center space-x-3 w-full px-3 py-2.5 rounded-md text-base font-medium transition-colors ${
                      isActive 
                        ? 'bg-parchment-200 text-parchment-900 font-semibold' 
                        : 'text-parchment-600 hover:bg-parchment-200/50 hover:text-parchment-900'
                    }`}
                  >
                    <Icon className="h-5 w-5 text-parchment-500" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
