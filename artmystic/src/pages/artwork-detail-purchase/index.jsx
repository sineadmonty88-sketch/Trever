import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Header from '../../components/ui/Header';
import TabNavigation from '../../components/ui/TabNavigation';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import ArtworkDisplay from './components/ArtworkDisplay';
import ArtworkInfo from './components/ArtworkInfo';
import ArtistProfile from './components/ArtistProfile';
import RelatedArtworks from './components/RelatedArtworks';
import ReviewsSection from './components/ReviewsSection';
import SocialShare from './components/SocialShare';
import TechnicalSpecs from './components/TechnicalSpecs';

const ArtworkDetailPurchase = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [artwork, setArtwork] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isInWishlist, setIsInWishlist] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [particles, setParticles] = useState([]);

  // Mock artwork data
  const mockArtwork = {
    id: searchParams?.get('id') || '1',
    title: "Celestial Dreams",
    description: `A mesmerizing digital artwork that captures the essence of cosmic wonder and celestial beauty. This piece combines ethereal blues, mystical purples, and shimmering golds to create a dreamscape that transports viewers to otherworldly realms.\n\nThe artwork features intricate details of swirling galaxies, floating islands, and magical creatures that seem to dance among the stars. Each element has been carefully crafted to evoke a sense of wonder and mystery, making it perfect for fantasy enthusiasts and art collectors alike.\n\nThis piece represents months of detailed work, combining traditional artistic techniques with modern digital tools to achieve a unique visual experience that changes with each viewing.`,
    images: [
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1502134249126-9f3755a50d78?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=800&h=800&fit=crop"
    ],
    thumbnail: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop",
    price: 89.99,
    originalPrice: 129.99,
    rating: 4.8,
    reviews: 127,
    views: 15420,
    downloads: 892,
    likes: 2341,
    formats: ['PNG', 'JPG', 'SVG', 'PSD'],
    dimensions: "4000 × 3000 px",
    fileSize: "12.5 MB",
    resolution: "300 DPI",
    license: "Commercial License",
    category: "Fantasy Art",
    style: "Digital Painting",
    mood: "Mystical",
    colorMode: "RGB",
    dpi: "300 DPI",
    colorProfile: "sRGB",
    bitDepth: "8-bit",
    compression: "Lossless",
    hasTransparency: true,
    layers: "25 layers",
    commercialUse: true,
    modification: true,
    attributionRequired: false,
    resaleRights: false,
    printRights: true,
    colorPalette: ["#1a1a2e", "#16213e", "#0f3460", "#533483", "#7209b7", "#a663cc", "#4cc9f0"],
    tags: ["fantasy", "celestial", "digital art", "mystical", "cosmic", "ethereal", "magical"],
    softwareUsed: "Photoshop, Illustrator",
    fileName: "celestial_dreams_4k.psd",
    createdDate: "2024-01-15",
    artist: {
      id: "artist_1",
      name: "Luna Starweaver",
      title: "Digital Fantasy Artist",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
      bio: "Luna is a renowned digital artist specializing in fantasy and celestial themes. With over 8 years of experience, she has created artwork for major gaming companies and published several art books.",
      followers: "24.5K",
      artworks: 156,
      rating: 4.9,
      isVerified: true,
      specialties: ["Fantasy Art", "Digital Painting", "Concept Art", "Character Design"],
      badges: [
        { name: "Top Seller", icon: "Award", description: "Top 1% of artists by sales" },
        { name: "Featured Artist", icon: "Star", description: "Featured artist of the month" },
        { name: "Quality Master", icon: "Shield", description: "Consistently high-quality work" }
      ]
    }
  };

  // Mock related artworks
  const mockRelatedArtworks = [
    {
      id: "2",
      title: "Mystic Forest",
      thumbnail: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=400&fit=crop",
      price: 79.99,
      originalPrice: 99.99,
      rating: 4.7,
      reviews: 89,
      views: 12300,
      likes: 1890,
      tags: ["forest", "mystical", "nature"],
      artist: { name: "Luna Starweaver" }
    },
    {
      id: "3",
      title: "Dragon\'s Realm",
      thumbnail: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop",
      price: 149.99,
      rating: 4.9,
      reviews: 203,
      views: 28900,
      likes: 4120,
      tags: ["dragon", "fantasy", "epic"],
      artist: { name: "Luna Starweaver" }
    },
    {
      id: "4",
      title: "Ethereal Goddess",
      thumbnail: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=400&fit=crop",
      price: 119.99,
      originalPrice: 159.99,
      rating: 4.6,
      reviews: 156,
      views: 18700,
      likes: 2890,
      tags: ["goddess", "ethereal", "divine"],
      artist: { name: "Luna Starweaver" }
    },
    {
      id: "5",
      title: "Cosmic Portal",
      thumbnail: "https://images.unsplash.com/photo-1502134249126-9f3755a50d78?w=400&h=400&fit=crop",
      price: 94.99,
      rating: 4.8,
      reviews: 134,
      views: 16800,
      likes: 2340,
      tags: ["cosmic", "portal", "space"],
      artist: { name: "Luna Starweaver" }
    }
  ];

  // Mock reviews
  const mockReviews = [
    {
      id: "1",
      user: {
        name: "Alex Chen",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop&crop=face"
      },
      rating: 5,
      comment: `Absolutely stunning artwork! The level of detail is incredible and the colors are so vibrant. I've used this for my book cover and it perfectly captures the mystical atmosphere I was looking for. Luna's work is always top-notch and this piece exceeded my expectations.`,
      date: "2024-08-15",
      verified: true,
      helpful: 23,
      images: []
    },
    {
      id: "2",
      user: {
        name: "Sarah Mitchell",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop&crop=face"
      },
      rating: 5,
      comment: `Perfect for my fantasy game project! The high resolution and multiple format options made it easy to implement across different platforms. The commercial license is exactly what I needed for my indie game development.`,
      date: "2024-08-10",
      verified: true,
      helpful: 18,
      images: []
    },
    {
      id: "3",
      user: {
        name: "Marcus Rodriguez",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face"
      },
      rating: 4,
      comment: `Beautiful piece with amazing attention to detail. The only minor issue is that I wish there were more color variations available, but overall it's a fantastic artwork that I'm very happy with.`,
      date: "2024-08-05",
      verified: true,
      helpful: 12,
      images: []
    },
    {
      id: "4",
      user: {
        name: "Emma Thompson",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=50&h=50&fit=crop&crop=face"
      },
      rating: 5,
      comment: `This artwork is pure magic! I've been following Luna's work for years and this is definitely one of her best pieces. The way she captures light and creates depth is simply masterful.`,
      date: "2024-07-28",
      verified: true,
      helpful: 31,
      images: []
    }
  ];

  // Generate magical particles
  useEffect(() => {
    const generateParticles = () => {
      const newParticles = [];
      for (let i = 0; i < 20; i++) {
        newParticles?.push({
          id: i,
          left: Math.random() * 100,
          top: Math.random() * 100,
          delay: Math.random() * 5,
          duration: 3 + Math.random() * 4,
        });
      }
      setParticles(newParticles);
    };

    generateParticles();
    const interval = setInterval(generateParticles, 8000);
    return () => clearInterval(interval);
  }, []);

  // Load artwork data
  useEffect(() => {
    const loadArtwork = async () => {
      setLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setArtwork(mockArtwork);
      setLoading(false);
    };

    loadArtwork();
  }, [searchParams]);

  const handleAddToCart = (format) => {
    console.log('Adding to cart:', artwork?.title, format);
    // Handle add to cart logic
  };

  const handleBuyNow = (format) => {
    console.log('Buy now:', artwork?.title, format);
    // Handle buy now logic
  };

  const handleToggleWishlist = () => {
    setIsInWishlist(!isInWishlist);
  };

  const handleImageChange = (index) => {
    console.log('Image changed to index:', index);
  };

  const breadcrumbs = [
    { label: 'Home', path: '/marketplace-homepage' },
    { label: 'Browse', path: '/artwork-gallery-browse' },
    { label: artwork?.title || 'Artwork', path: null }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <TabNavigation />
        
        <div className="container mx-auto px-4 lg:px-6 py-8">
          <div className="flex items-center justify-center min-h-[60vh]">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
              <p className="text-muted-foreground">Loading magical artwork...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!artwork) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <TabNavigation />
        
        <div className="container mx-auto px-4 lg:px-6 py-8">
          <div className="text-center space-y-4">
            <Icon name="ImageOff" size={64} className="text-muted-foreground mx-auto" />
            <h1 className="text-2xl font-heading font-semibold">Artwork Not Found</h1>
            <p className="text-muted-foreground">The artwork you're looking for doesn't exist or has been removed.</p>
            <Button onClick={() => navigate('/artwork-gallery-browse')}>
              Browse Artworks
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Magical Particles Background */}
      <div className="magical-particles">
        {particles?.map((particle) => (
          <div
            key={particle?.id}
            className="particle"
            style={{
              left: `${particle?.left}%`,
              top: `${particle?.top}%`,
              animationDelay: `${particle?.delay}s`,
              animationDuration: `${particle?.duration}s`,
            }}
          />
        ))}
      </div>
      <Header />
      <TabNavigation />
      <main className="container mx-auto px-4 lg:px-6 py-8">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center space-x-2 text-sm mb-8">
          {breadcrumbs?.map((crumb, index) => (
            <React.Fragment key={index}>
              {index > 0 && (
                <Icon name="ChevronRight" size={16} className="text-muted-foreground" />
              )}
              {crumb?.path ? (
                <button
                  onClick={() => navigate(crumb?.path)}
                  className="text-muted-foreground hover:text-primary transition-colors duration-200"
                >
                  {crumb?.label}
                </button>
              ) : (
                <span className="text-foreground font-medium">{crumb?.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-12">
          {/* Left Column - Artwork Display */}
          <div className="space-y-6">
            <ArtworkDisplay 
              artwork={artwork} 
              onImageChange={handleImageChange}
            />
            
            {/* Mobile Social Share */}
            <div className="lg:hidden">
              <SocialShare artwork={artwork} url={window.location.href} />
            </div>
          </div>

          {/* Right Column - Artwork Info */}
          <div className="space-y-8">
            <ArtworkInfo
              artwork={artwork}
              onAddToCart={handleAddToCart}
              onBuyNow={handleBuyNow}
              onToggleWishlist={handleToggleWishlist}
              isInWishlist={isInWishlist}
            />

            {/* Desktop Social Share */}
            <div className="hidden lg:block">
              <SocialShare artwork={artwork} url={window.location.href} />
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="space-y-8">
          {/* Tab Navigation */}
          <div className="border-b border-border">
            <nav className="flex space-x-8 overflow-x-auto">
              {[
                { id: 'overview', label: 'Overview', icon: 'Info' },
                { id: 'specs', label: 'Technical Specs', icon: 'Settings' },
                { id: 'reviews', label: 'Reviews', icon: 'Star' },
                { id: 'artist', label: 'Artist', icon: 'User' }
              ]?.map((tab) => (
                <button
                  key={tab?.id}
                  onClick={() => setActiveTab(tab?.id)}
                  className={`flex items-center space-x-2 px-4 py-3 border-b-2 font-medium transition-colors duration-200 whitespace-nowrap ${
                    activeTab === tab?.id
                      ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground'
                  }`}
                >
                  <Icon name={tab?.icon} size={18} />
                  <span>{tab?.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="min-h-[400px]">
            {activeTab === 'overview' && (
              <div className="space-y-8">
                <div className="prose prose-lg max-w-none">
                  <h2 className="text-2xl font-heading font-semibold mb-4">About This Artwork</h2>
                  <div className="text-muted-foreground leading-relaxed whitespace-pre-line">
                    {artwork?.description}
                  </div>
                </div>
                
                <RelatedArtworks 
                  artworks={mockRelatedArtworks} 
                  currentArtworkId={artwork?.id}
                />
              </div>
            )}

            {activeTab === 'specs' && (
              <TechnicalSpecs artwork={artwork} />
            )}

            {activeTab === 'reviews' && (
              <ReviewsSection 
                reviews={mockReviews}
                rating={artwork?.rating}
                totalReviews={artwork?.reviews}
              />
            )}

            {activeTab === 'artist' && (
              <div className="space-y-8">
                <ArtistProfile artist={artwork?.artist} />
                <RelatedArtworks 
                  artworks={mockRelatedArtworks} 
                  currentArtworkId={artwork?.id}
                />
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default ArtworkDetailPurchase;