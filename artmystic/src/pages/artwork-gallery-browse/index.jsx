import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Header from '../../components/ui/Header';
import TabNavigation from '../../components/ui/TabNavigation';
import FilterChips from './components/FilterChips';
import FilterOverlay from './components/FilterOverlay';
import SortDropdown from './components/SortDropdown';
import ViewToggle from './components/ViewToggle';
import ArtworkCard from './components/ArtworkCard';
import FilterSidebar from './components/FilterSidebar';
import SkeletonCard from './components/SkeletonCard';

const ArtworkGalleryBrowse = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [artworks, setArtworks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('relevance');
  const [filters, setFilters] = useState({});
  const [isFilterOverlayOpen, setIsFilterOverlayOpen] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Mock artwork data
  const mockArtworks = [
    {
      id: 1,
      title: "Ethereal Dreams",
      artist: "Elena Mystique",
      price: 89.99,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=500&fit=crop",
      tags: ["Fantasy", "Digital"],
      isLiked: false,
      category: "fantasy",
      style: "surreal"
    },
    {
      id: 2,
      title: "Cosmic Wanderer",
      artist: "Cosmic Dreamer",
      price: 124.50,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=500&fit=crop",
      tags: ["Space", "Abstract"],
      isLiked: true,
      category: "abstract",
      style: "surreal"
    },
    {
      id: 3,
      title: "Mystic Forest",
      artist: "Shadow Weaver",
      price: 67.25,
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=500&fit=crop",
      tags: ["Nature", "Fantasy"],
      isLiked: false,
      category: "landscape",
      style: "realistic"
    },
    {
      id: 4,
      title: "Digital Serenity",
      artist: "Aurora Painter",
      price: 156.00,
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=500&fit=crop",
      tags: ["Abstract", "Minimal"],
      isLiked: false,
      category: "abstract",
      style: "minimalist"
    },
    {
      id: 5,
      title: "Neon Dreams",
      artist: "Digital Sage",
      price: 98.75,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=500&fit=crop",
      tags: ["Cyberpunk", "Neon"],
      isLiked: true,
      category: "digital-painting",
      style: "cartoon"
    },
    {
      id: 6,
      title: "Ancient Wisdom",
      artist: "Elena Mystique",
      price: 189.99,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=500&fit=crop",
      tags: ["Portrait", "Mystical"],
      isLiked: false,
      category: "portrait",
      style: "realistic"
    },
    {
      id: 7,
      title: "Quantum Flux",
      artist: "Cosmic Dreamer",
      price: 234.50,
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=500&fit=crop",
      tags: ["Science", "Abstract"],
      isLiked: false,
      category: "concept-art",
      style: "surreal"
    },
    {
      id: 8,
      title: "Enchanted Realm",
      artist: "Shadow Weaver",
      price: 145.25,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=500&fit=crop",
      tags: ["Fantasy", "Landscape"],
      isLiked: true,
      category: "fantasy",
      style: "realistic"
    }
  ];

  // Initialize search from URL params
  useEffect(() => {
    const searchQuery = searchParams?.get('search');
    if (searchQuery) {
      // Handle search query
      console.log('Search query:', searchQuery);
    }
    loadArtworks();
  }, [searchParams]);

  const loadArtworks = useCallback(async (page = 1, append = false) => {
    if (page === 1) {
      setLoading(true);
    } else {
      setLoadingMore(true);
    }

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    const startIndex = (page - 1) * 8;
    const endIndex = startIndex + 8;
    const pageArtworks = mockArtworks?.slice(startIndex, endIndex);

    if (append) {
      setArtworks(prev => [...prev, ...pageArtworks]);
    } else {
      setArtworks(pageArtworks);
    }

    setTotalResults(mockArtworks?.length);
    setHasMore(endIndex < mockArtworks?.length);
    setCurrentPage(page);
    setLoading(false);
    setLoadingMore(false);
  }, []);

  const handleLoadMore = () => {
    if (!loadingMore && hasMore) {
      loadArtworks(currentPage + 1, true);
    }
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await loadArtworks(1, false);
    setIsRefreshing(false);
  };

  const handleSortChange = (newSort) => {
    setSortBy(newSort);
    loadArtworks(1, false);
  };

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
    loadArtworks(1, false);
  };

  const getActiveFilters = () => {
    const activeFilters = [];
    Object.entries(filters)?.forEach(([key, values]) => {
      if (values && values?.length > 0) {
        values?.forEach(value => {
          activeFilters?.push({
            key,
            value,
            label: `${key}: ${value}`
          });
        });
      }
    });
    return activeFilters;
  };

  const handleRemoveFilter = (filterToRemove) => {
    const newFilters = { ...filters };
    newFilters[filterToRemove.key] = newFilters?.[filterToRemove?.key]?.filter(
      v => v !== filterToRemove?.value
    );
    if (newFilters?.[filterToRemove?.key]?.length === 0) {
      delete newFilters?.[filterToRemove?.key];
    }
    setFilters(newFilters);
    loadArtworks(1, false);
  };

  const handleClearAllFilters = () => {
    setFilters({});
    loadArtworks(1, false);
  };

  // Infinite scroll
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + document.documentElement?.scrollTop
        >= document.documentElement?.offsetHeight - 1000
      ) {
        handleLoadMore();
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [loadingMore, hasMore, currentPage]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <TabNavigation />
      <main className="container mx-auto px-4 lg:px-6 py-6">
        <div className="flex gap-6">
          {/* Desktop Sidebar */}
          <div className="hidden lg:block flex-shrink-0">
            <FilterSidebar 
              filters={filters}
              onFiltersChange={handleFiltersChange}
            />
          </div>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Header Section */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h1 className="text-2xl lg:text-3xl font-heading font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    Discover Magical Artworks
                  </h1>
                  <p className="text-muted-foreground mt-1">
                    {loading ? 'Loading...' : `${totalResults} enchanting pieces found`}
                  </p>
                </div>

                {/* Refresh Button */}
                <Button
                  variant="outline"
                  size="icon"
                  onClick={handleRefresh}
                  loading={isRefreshing}
                  className="magical-glow"
                >
                  <Icon name="RotateCcw" size={18} />
                </Button>
              </div>

              {/* Filter Chips */}
              <FilterChips
                activeFilters={getActiveFilters()}
                onRemoveFilter={handleRemoveFilter}
                onClearAll={handleClearAllFilters}
              />

              {/* Controls */}
              <div className="flex items-center justify-between gap-4 mt-4">
                <div className="flex items-center gap-3">
                  {/* Mobile Filter Button */}
                  <Button
                    variant="outline"
                    onClick={() => setIsFilterOverlayOpen(true)}
                    iconName="Filter"
                    iconPosition="left"
                    className="lg:hidden"
                  >
                    Filters
                  </Button>

                  <ViewToggle
                    currentView={viewMode}
                    onViewChange={setViewMode}
                  />
                </div>

                <SortDropdown
                  currentSort={sortBy}
                  onSortChange={handleSortChange}
                />
              </div>
            </div>

            {/* Artwork Grid */}
            {loading ? (
              <div className={`
                grid gap-6
                ${viewMode === 'grid' ?'grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5' :'grid-cols-1'
                }
              `}>
                {Array.from({ length: 8 })?.map((_, index) => (
                  <SkeletonCard key={index} viewMode={viewMode} />
                ))}
              </div>
            ) : (
              <>
                <div className={`
                  grid gap-6
                  ${viewMode === 'grid' ?'grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5' :'grid-cols-1'
                  }
                `}>
                  {artworks?.map((artwork) => (
                    <ArtworkCard
                      key={artwork?.id}
                      artwork={artwork}
                      viewMode={viewMode}
                    />
                  ))}
                </div>

                {/* Load More */}
                {loadingMore && (
                  <div className={`
                    grid gap-6 mt-6
                    ${viewMode === 'grid' ?'grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5' :'grid-cols-1'
                    }
                  `}>
                    {Array.from({ length: 4 })?.map((_, index) => (
                      <SkeletonCard key={`loading-${index}`} viewMode={viewMode} />
                    ))}
                  </div>
                )}

                {/* End Message */}
                {!hasMore && artworks?.length > 0 && (
                  <div className="text-center py-12">
                    <Icon name="Sparkles" size={48} className="text-primary mx-auto mb-4 magical-glow" />
                    <p className="text-muted-foreground">
                      You've discovered all the magical artworks!
                    </p>
                  </div>
                )}

                {/* No Results */}
                {!loading && artworks?.length === 0 && (
                  <div className="text-center py-16">
                    <Icon name="Search" size={64} className="text-muted-foreground mx-auto mb-6" />
                    <h3 className="text-xl font-heading font-semibold mb-2">No artworks found</h3>
                    <p className="text-muted-foreground mb-6">
                      Try adjusting your filters or search terms
                    </p>
                    <Button
                      onClick={handleClearAllFilters}
                      variant="outline"
                      iconName="RotateCcw"
                      iconPosition="left"
                    >
                      Clear Filters
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </main>
      {/* Mobile Filter Overlay */}
      <FilterOverlay
        isOpen={isFilterOverlayOpen}
        onClose={() => setIsFilterOverlayOpen(false)}
        filters={filters}
        onApplyFilters={handleFiltersChange}
      />
    </div>
  );
};

export default ArtworkGalleryBrowse;