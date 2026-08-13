import React, { useState, useMemo } from 'react';
import { ALL_RESOURCES, YEARS_DATA, getSemesterByNumber } from './data/resources';
import { ActiveTab, CategoryType, ResourceItem } from './types';
import { useFavorites, useRecentlyViewed, useTheme } from './hooks/useLocalStorage';

// Bauhaus Design System Primitives
import { BauhausBadge } from './components/bauhaus/BauhausBadge';
import { BauhausButton } from './components/bauhaus/BauhausButton';

// Components
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { QuickStats } from './components/QuickStats';
import { SemesterExplorer } from './components/SemesterExplorer';
import { SubjectCard } from './components/SubjectCard';
import { SearchBar } from './components/SearchBar';
import { Breadcrumbs } from './components/Breadcrumbs';
import { ExamMode } from './components/ExamMode';
import { HowItWorks } from './components/HowItWorks';
import { FavoritesView } from './components/FavoritesView';
import { RecentlyViewedSection } from './components/RecentlyViewedSection';
import { CreditsSection } from './components/CreditsSection';
import { DisclaimerSection } from './components/DisclaimerSection';
import { MobileBottomNav } from './components/MobileBottomNav';
import { ResourceDetailModal } from './components/ResourceDetailModal';

import { 
  ArrowRight, 
  FileQuestion
} from 'lucide-react';

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [selectedSemesterNum, setSelectedSemesterNum] = useState<number | null>(null);
  
  // Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedYear, setSelectedYear] = useState<number | 'all'>('all');
  const [selectedSemesterFilter, setSelectedSemesterFilter] = useState<number | 'all'>('all');
  const [selectedCategory, setSelectedCategory] = useState<CategoryType | 'all'>('all');

  // Modal states
  const [selectedResourceModal, setSelectedResourceModal] = useState<ResourceItem | null>(null);

  // Custom Hooks
  const { favorites, toggleFavorite, isFavorite } = useFavorites();
  const { recentlyViewed, addRecentlyViewed, clearRecentlyViewed } = useRecentlyViewed();
  const { theme, toggleTheme } = useTheme();

  // Navigation Helper
  const handleSelectSemester = (semNum: number) => {
    setSelectedSemesterNum(semNum);
    setSelectedSemesterFilter(semNum);
    setActiveTab('resources');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenDrive = (resource: ResourceItem) => {
    addRecentlyViewed(resource.id);
    if (resource.driveUrl) {
      window.open(resource.driveUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedYear('all');
    setSelectedSemesterFilter('all');
    setSelectedCategory('all');
  };

  // Filtered resources computation
  const filteredResources = useMemo(() => {
    return ALL_RESOURCES.filter((item) => {
      // Semester filter
      if (selectedSemesterNum !== null && item.semester !== selectedSemesterNum) {
        return false;
      }
      if (selectedSemesterFilter !== 'all' && item.semester !== selectedSemesterFilter) {
        return false;
      }
      // Year filter
      if (selectedYear !== 'all' && item.year !== selectedYear) {
        return false;
      }
      // Category filter
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }
      // Text query search
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase().trim();
        const nameMatch = item.name.toLowerCase().includes(query);
        const descMatch = item.description.toLowerCase().includes(query);
        const tagMatch = item.tags.some(t => t.toLowerCase().includes(query));
        const codeMatch = item.code ? item.code.toLowerCase().includes(query) : false;
        const categoryMatch = item.category.toLowerCase().includes(query);
        return nameMatch || descMatch || tagMatch || codeMatch || categoryMatch;
      }

      return true;
    });
  }, [selectedSemesterNum, selectedSemesterFilter, selectedYear, selectedCategory, searchQuery]);

  // Featured items on homepage
  const featuredResources = useMemo(() => {
    return ALL_RESOURCES.filter(r => r.featured);
  }, []);

  const currentSemesterData = selectedSemesterNum ? getSemesterByNumber(selectedSemesterNum) : null;

  return (
    <div className="min-h-screen bg-[#F0F0F0] text-[#121212] font-sans pb-20 md:pb-0 relative selection:bg-[#D02020] selection:text-white">
      
      {/* Sticky Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        favoritesCount={favorites.length}
        theme={theme}
        toggleTheme={toggleTheme}
        onOpenSearch={() => {
          setActiveTab('resources');
          window.scrollTo({ top: 300, behavior: 'smooth' });
        }}
        selectedSemesterNum={selectedSemesterNum}
      />

      {/* Recently Viewed Bar if items exist */}
      <RecentlyViewedSection
        recentlyViewedIds={recentlyViewed}
        onOpenDrive={handleOpenDrive}
        onClear={clearRecentlyViewed}
      />

      {/* Main Content Area */}
      <main className="min-h-[calc(100vh-16rem)] pb-28 md:pb-0">
        
        {/* HOMEPAGE VIEW */}
        {activeTab === 'home' && (
          <div className="space-y-0">
            {/* Hero Banner */}
            <Hero
              onExplore={() => {
                setActiveTab('resources');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onSearch={() => {
                setActiveTab('resources');
                window.scrollTo({ top: 300, behavior: 'smooth' });
              }}
              onExamMode={() => {
                setActiveTab('exam_mode');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />

            {/* Quick Stats Bar */}
            <QuickStats />

            {/* Semester Explorer Grid */}
            <SemesterExplorer
              onSelectSemester={handleSelectSemester}
              selectedSemesterNum={selectedSemesterNum}
            />

            {/* Featured Resources Section */}
            <section className="py-12 sm:py-16">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-white border-2 sm:border-4 border-[#121212] shadow-[8px_8px_0px_0px_#121212] p-8 sm:p-12 mb-8">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-6 border-b-2 sm:border-b-4 border-[#121212] gap-4">
                    <div>
                      <BauhausBadge color="red" size="sm" shape="square" className="mb-2">
                        03 / HIGHLIGHTED COLLECTIONS
                      </BauhausBadge>
                      <h2 className="text-3xl sm:text-5xl font-heading font-black text-[#121212] uppercase tracking-tighter">
                        FEATURED ACADEMIC RESOURCES
                      </h2>
                    </div>

                    <BauhausButton
                      size="sm"
                      variant="outline"
                      shape="square"
                      onClick={() => {
                        setSelectedSemesterNum(null);
                        setActiveTab('resources');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                    >
                      <span>VIEW ALL 22 COLLECTIONS</span>
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </BauhausButton>
                  </div>

                  {/* Featured Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {featuredResources.map((resource, idx) => (
                      <SubjectCard
                        key={resource.id}
                        resource={resource}
                        index={idx}
                        isFavorite={isFavorite(resource.id)}
                        onToggleFavorite={toggleFavorite}
                        onSelectResource={setSelectedResourceModal}
                        onOpenDrive={handleOpenDrive}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* How It Works Workflow Section */}
            <HowItWorks />

            {/* About / Student Built Notice */}
            <section className="py-12 sm:py-16">
              <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
                <BauhausBadge color="blue" size="md" shape="square">
                  04 / ABOUT THIS INITIATIVE
                </BauhausBadge>

                <h2 className="text-4xl sm:text-6xl font-heading font-black text-[#121212] uppercase tracking-tighter">
                  BUILT BY STUDENTS, FOR STUDENTS.
                </h2>

                <p className="text-base sm:text-lg text-[#121212] leading-relaxed max-w-2xl mx-auto font-medium">
                  MTU Student Hub is an unofficial student-built interface designed to make academic resources easier to discover and access.
                </p>

                <div className="bg-white border-2 sm:border-4 border-[#121212] shadow-[8px_8px_0px_0px_#121212] p-8 text-left max-w-2xl mx-auto space-y-4">
                  <div className="font-heading font-black text-[#121212] text-xl uppercase tracking-tight">
                    PROJECT ATTRIBUTION BREAKDOWN:
                  </div>
                  <ul className="space-y-3 text-[#121212] font-medium text-sm">
                    <li className="flex items-start gap-3">
                      <span className="w-4 h-4 bg-[#D02020] border-2 border-[#121212] mt-0.5 flex-shrink-0" />
                      <span><strong className="text-[#121212] font-black uppercase">Google Drive Collection:</strong> Organized by Yumnam Adit Singh (2nd Year CSE)</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="w-4 h-4 bg-[#1040C0] border-2 border-[#121212] mt-0.5 flex-shrink-0" />
                      <span><strong className="text-[#121212] font-black uppercase">Website Interface:</strong> Developed & maintained by Mohamad Istab Ahamad (2nd Year CSE)</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-2 flex justify-center gap-4">
                  <BauhausButton
                    variant="blue"
                    size="sm"
                    shape="square"
                    onClick={() => setActiveTab('credits')}
                  >
                    READ FULL CREDITS
                  </BauhausButton>
                  <BauhausButton
                    variant="outline"
                    size="sm"
                    shape="square"
                    onClick={() => setActiveTab('disclaimer')}
                  >
                    VIEW DISCLAIMER
                  </BauhausButton>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* SEMESTERS & RESOURCES VIEW */}
        {activeTab === 'resources' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
            
            {/* Breadcrumbs */}
            <Breadcrumbs
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              selectedSemesterNum={selectedSemesterNum}
            />

            {/* Header Banner */}
            <div className="bg-[#1040C0] text-white border-2 sm:border-4 border-[#121212] shadow-[8px_8px_0px_0px_#121212] p-8 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <BauhausBadge color="yellow" size="sm" shape="square" className="mb-2">
                    ACADEMIC ARCHIVE • MANIPUR TECHNICAL UNIVERSITY
                  </BauhausBadge>
                  <h1 className="text-3xl sm:text-5xl font-heading font-black text-white uppercase tracking-tighter">
                    {selectedSemesterNum ? `SEMESTER 0${selectedSemesterNum} RESOURCES` : 'ALL ACADEMIC RESOURCES'}
                  </h1>
                </div>

                {/* Semester Selector Buttons */}
                <div className="flex flex-wrap items-center gap-2">
                  <BauhausButton
                    size="sm"
                    variant={selectedSemesterNum === null ? "yellow" : "black"}
                    shape="square"
                    onClick={() => setSelectedSemesterNum(null)}
                  >
                    ALL SEMESTERS
                  </BauhausButton>

                  <BauhausButton
                    size="sm"
                    variant={selectedSemesterNum === 1 ? "yellow" : "black"}
                    shape="square"
                    onClick={() => setSelectedSemesterNum(1)}
                  >
                    SEMESTER 01
                  </BauhausButton>

                  <BauhausButton
                    size="sm"
                    variant={selectedSemesterNum === 2 ? "yellow" : "black"}
                    shape="square"
                    onClick={() => setSelectedSemesterNum(2)}
                  >
                    SEMESTER 02
                  </BauhausButton>
                </div>
              </div>

              {currentSemesterData && (
                <p className="text-sm text-white/90 border-t-2 sm:border-t-4 border-white/40 pt-4 font-medium">
                  <strong className="text-[#F0C020] font-black uppercase">{currentSemesterData.subtitle}:</strong> {currentSemesterData.description}
                </p>
              )}
            </div>

            {/* Global Search & Filter Panel */}
            <SearchBar
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              selectedYear={selectedYear}
              setSelectedYear={setSelectedYear}
              selectedSemester={selectedSemesterFilter}
              setSelectedSemester={setSelectedSemesterFilter}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              totalResults={filteredResources.length}
              onClearFilters={handleClearFilters}
            />

            {/* Results Grid */}
            {filteredResources.length > 0 ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between font-heading font-black text-xs text-[#121212] uppercase px-2">
                  <span>SHOWING {filteredResources.length} RESOURCE COLLECTIONS</span>
                  <span>DIRECT GOOGLE DRIVE ACCESS</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredResources.map((resource, idx) => (
                    <SubjectCard
                      key={resource.id}
                      resource={resource}
                      index={idx}
                      isFavorite={isFavorite(resource.id)}
                      onToggleFavorite={toggleFavorite}
                      onSelectResource={setSelectedResourceModal}
                      onOpenDrive={handleOpenDrive}
                    />
                  ))}
                </div>
              </div>
            ) : (
              /* No Results State */
              <div className="bg-white border-2 sm:border-4 border-[#121212] shadow-[8px_8px_0px_0px_#121212] p-12 text-center space-y-4 max-w-md mx-auto my-8">
                <div className="w-16 h-16 bg-[#D02020] text-white border-2 border-[#121212] flex items-center justify-center mx-auto shadow-[4px_4px_0px_0px_#121212]">
                  <FileQuestion className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-xl font-heading font-black text-[#121212] uppercase tracking-tight">
                    NO RESOURCES FOUND.
                  </h3>
                  <p className="text-sm text-[#121212] font-medium">
                    Try another keyword or clear search filters.
                  </p>
                </div>
                <BauhausButton
                  variant="red"
                  size="sm"
                  shape="square"
                  onClick={handleClearFilters}
                >
                  CLEAR ALL FILTERS
                </BauhausButton>
              </div>
            )}
          </div>
        )}

        {/* EXAM PREPARATION MODE */}
        {activeTab === 'exam_mode' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
            <Breadcrumbs activeTab={activeTab} setActiveTab={setActiveTab} />
            <ExamMode
              onOpenDrive={handleOpenDrive}
              onSelectResource={setSelectedResourceModal}
            />
          </div>
        )}

        {/* FAVORITES VIEW */}
        {activeTab === 'favorites' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
            <Breadcrumbs activeTab={activeTab} setActiveTab={setActiveTab} />
            <FavoritesView
              favoriteIds={favorites}
              onToggleFavorite={toggleFavorite}
              onSelectResource={setSelectedResourceModal}
              onOpenDrive={handleOpenDrive}
              onExplore={() => {
                setActiveTab('resources');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          </div>
        )}

        {/* CREDITS PAGE */}
        {activeTab === 'credits' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
            <Breadcrumbs activeTab={activeTab} setActiveTab={setActiveTab} />
            <CreditsSection />
          </div>
        )}

        {/* DISCLAIMER PAGE */}
        {activeTab === 'disclaimer' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
            <Breadcrumbs activeTab={activeTab} setActiveTab={setActiveTab} />
            <DisclaimerSection />
          </div>
        )}

      </main>

      {/* Resource Detail Modal */}
      <ResourceDetailModal
        resource={selectedResourceModal}
        onClose={() => setSelectedResourceModal(null)}
        isFavorite={selectedResourceModal ? isFavorite(selectedResourceModal.id) : false}
        onToggleFavorite={toggleFavorite}
        onOpenDrive={handleOpenDrive}
      />

      {/* Mobile Bottom Thumb Navigation */}
      <MobileBottomNav
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        favoritesCount={favorites.length}
        onOpenSearch={() => {
          setActiveTab('resources');
          window.scrollTo({ top: 300, behavior: 'smooth' });
        }}
      />

      {/* Footer */}
      <Footer
        setActiveTab={setActiveTab}
        onSelectSemester={handleSelectSemester}
      />

    </div>
  );
}

export default App;
