import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [particles, setParticles] = useState([]);
  const navigate = useNavigate();

  const featuredArtworks = [
    {
      id: 1,
      title: "Celestial Dreams",
      artist: "Luna Starweaver",
      price: 299.99,
      image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&h=600&fit=crop",
      description: "A mystical journey through cosmic realms where dreams take flight among the stars."
    },
    {
      id: 2,
      title: "Ethereal Phoenix",
      artist: "Mystic Flame",
      price: 449.99,
      image: "https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg?w=800&h=600&fit=crop",
      description: "Witness the rebirth of magic as the phoenix rises from ethereal flames."
    },
    {
      id: 3,
      title: "Enchanted Forest",
      artist: "Nature\'s Whisper",
      price: 199.99,
      image: "https://images.pixabay.com/photo/2015/12/01/20/28/road-1072823_1280.jpg?w=800&h=600&fit=crop",
      description: "Step into a world where ancient magic flows through every leaf and branch."
    }
  ];

  // Generate magical particles
  useEffect(() => {
    const generateParticles = () => {
      const newParticles = [];
      for (let i = 0; i < 25; i++) {
        newParticles?.push({
          id: i,
          left: Math.random() * 100,
          top: Math.random() * 100,
          delay: Math.random() * 8,
          duration: 6 + Math.random() * 6,
          size: 1 + Math.random() * 3,
        });
      }
      setParticles(newParticles);
    };

    generateParticles();
  }, []);

  // Auto-slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % featuredArtworks?.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [featuredArtworks?.length]);

  const handleSlideChange = (index) => {
    setCurrentSlide(index);
  };

  const handleViewArtwork = (artworkId) => {
    navigate(`/artwork-detail-purchase?id=${artworkId}`);
  };

  const handleExploreAll = () => {
    navigate('/artwork-gallery-browse');
  };

  return (
    <section className="relative min-h-[70vh] lg:min-h-[80vh] overflow-hidden bg-gradient-to-br from-background via-card to-background">
      {/* Magical Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {particles?.map((particle) => (
          <div
            key={particle?.id}
            className="absolute rounded-full bg-gradient-to-r from-primary/40 to-secondary/40 animate-pulse"
            style={{
              left: `${particle?.left}%`,
              top: `${particle?.top}%`,
              width: `${particle?.size}px`,
              height: `${particle?.size}px`,
              animationDelay: `${particle?.delay}s`,
              animationDuration: `${particle?.duration}s`,
            }}
          />
        ))}
      </div>
      <div className="container mx-auto px-4 lg:px-6 py-8 lg:py-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Content Section */}
          <div className="space-y-6 lg:space-y-8 text-center lg:text-left">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-heading font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent leading-tight">
                Discover Magical
                <br />
                Digital Art
              </h1>
              <p className="text-lg lg:text-xl text-muted-foreground max-w-lg mx-auto lg:mx-0">
                Explore an enchanted marketplace where artists weave digital magic into breathtaking masterpieces that captivate the soul.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                variant="default"
                size="lg"
                onClick={handleExploreAll}
                iconName="Sparkles"
                iconPosition="left"
                className="magical-glow"
              >
                Explore Collection
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => handleViewArtwork(featuredArtworks?.[currentSlide]?.id)}
                iconName="Eye"
                iconPosition="left"
              >
                View Featured
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-border/50">
              <div className="text-center">
                <div className="text-2xl lg:text-3xl font-bold text-primary">2.5K+</div>
                <div className="text-sm text-muted-foreground">Artworks</div>
              </div>
              <div className="text-center">
                <div className="text-2xl lg:text-3xl font-bold text-secondary">500+</div>
                <div className="text-sm text-muted-foreground">Artists</div>
              </div>
              <div className="text-center">
                <div className="text-2xl lg:text-3xl font-bold text-accent">10K+</div>
                <div className="text-sm text-muted-foreground">Collectors</div>
              </div>
            </div>
          </div>

          {/* Featured Artwork Carousel */}
          <div className="relative">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden magical-glow">
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10"></div>
              
              {featuredArtworks?.map((artwork, index) => (
                <div
                  key={artwork?.id}
                  className={`absolute inset-0 transition-opacity duration-1000 ${
                    index === currentSlide ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <Image
                    src={artwork?.image}
                    alt={artwork?.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}

              {/* Artwork Info Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6 z-20 text-white">
                <h3 className="text-xl lg:text-2xl font-heading font-semibold mb-2">
                  {featuredArtworks?.[currentSlide]?.title}
                </h3>
                <p className="text-sm opacity-90 mb-2">
                  by {featuredArtworks?.[currentSlide]?.artist}
                </p>
                <p className="text-xs opacity-80 mb-4 line-clamp-2">
                  {featuredArtworks?.[currentSlide]?.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-accent">
                    ${featuredArtworks?.[currentSlide]?.price}
                  </span>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => handleViewArtwork(featuredArtworks?.[currentSlide]?.id)}
                    iconName="ArrowRight"
                    iconPosition="right"
                  >
                    View Details
                  </Button>
                </div>
              </div>
            </div>

            {/* Slide Indicators */}
            <div className="flex justify-center space-x-2 mt-6">
              {featuredArtworks?.map((_, index) => (
                <button
                  key={index}
                  onClick={() => handleSlideChange(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentSlide
                      ? 'bg-primary magical-glow scale-125' :'bg-muted hover:bg-muted-foreground/50'
                  }`}
                />
              ))}
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={() => handleSlideChange((currentSlide - 1 + featuredArtworks?.length) % featuredArtworks?.length)}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-all duration-300 z-30"
            >
              <Icon name="ChevronLeft" size={20} />
            </button>
            <button
              onClick={() => handleSlideChange((currentSlide + 1) % featuredArtworks?.length)}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-all duration-300 z-30"
            >
              <Icon name="ChevronRight" size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;