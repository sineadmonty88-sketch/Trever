import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const RecommendedArtworks = () => {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);

  const recommendedArtworks = [
    {
      id: 1,
      title: "Ethereal Moonbeam Dance",
      artist: "Celeste Nightwhisper",
      thumbnail: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
      price: 134.99,
      originalPrice: 159.99,
      discount: 16,
      isOnSale: true,
      category: "Fantasy",
      tags: ["mystical", "moonlight", "ethereal"],
      rating: 4.9,
      reviewCount: 127,
      reason: "Based on your love for mystical themes"
    },
    {
      id: 2,
      title: "Crystal Cavern Secrets",
      artist: "Gem Stormweaver",
      thumbnail: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=300&fit=crop",
      price: 189.50,
      originalPrice: null,
      discount: 0,
      isOnSale: false,
      category: "Abstract",
      tags: ["crystals", "caves", "mystery"],
      rating: 4.8,
      reviewCount: 89,
      reason: "Similar to your recent purchases"
    },
    {
      id: 3,
      title: "Phoenix Rebirth Symphony",
      artist: "Blaze Skyforge",
      thumbnail: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop",
      price: 98.75,
      originalPrice: 125.00,
      discount: 21,
      isOnSale: true,
      category: "Mythology",
      tags: ["phoenix", "fire", "rebirth"],
      rating: 4.7,
      reviewCount: 156,
      reason: "Trending in your favorite category"
    },
    {
      id: 4,
      title: "Starlight Garden Portal",
      artist: "Flora Moonbeam",
      thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop",
      price: 167.25,
      originalPrice: null,
      discount: 0,
      isOnSale: false,
      category: "Nature",
      tags: ["garden", "portal", "starlight"],
      rating: 4.9,
      reviewCount: 203,
      reason: "From artists you follow"
    },
    {
      id: 5,
      title: "Cosmic Butterfly Migration",
      artist: "Aurora Dreamcatcher",
      thumbnail: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=300&fit=crop",
      price: 145.00,
      originalPrice: 180.00,
      discount: 19,
      isOnSale: true,
      category: "Fantasy",
      tags: ["cosmic", "butterfly", "migration"],
      rating: 4.8,
      reviewCount: 174,
      reason: "Perfect for your collection style"
    },
    {
      id: 6,
      title: "Ancient Rune Mysteries",
      artist: "Sage Moonweaver",
      thumbnail: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=300&fit=crop",
      price: 212.99,
      originalPrice: null,
      discount: 0,
      isOnSale: false,
      category: "Mystical",
      tags: ["runes", "ancient", "mystery"],
      rating: 4.9,
      reviewCount: 98,
      reason: "Highly rated by similar collectors"
    }
  ];

  const itemsPerSlide = {
    mobile: 1,
    tablet: 2,
    desktop: 3
  };

  const maxSlides = Math.ceil(recommendedArtworks?.length / itemsPerSlide?.desktop);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % maxSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + maxSlides) % maxSlides);
  };

  const handleViewArtwork = (artworkId) => {
    navigate(`/artwork-detail-purchase?id=${artworkId}`);
  };

  const handleAddToWishlist = (artwork) => {
    console.log('Adding to wishlist:', artwork?.title);
    // Mock wishlist functionality
  };

  const handleAddToCart = (artwork) => {
    console.log('Adding to cart:', artwork?.title);
    // Mock cart functionality
  };

  const getVisibleArtworks = () => {
    const startIndex = currentSlide * itemsPerSlide?.desktop;
    return recommendedArtworks?.slice(startIndex, startIndex + itemsPerSlide?.desktop);
  };

  return (
    <div className="glass-morphism rounded-xl border border-border p-6 mb-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-accent to-secondary rounded-lg flex items-center justify-center magical-glow">
            <Icon name="Sparkles" size={18} color="white" />
          </div>
          <h2 className="text-xl font-heading font-semibold text-foreground">Recommended for You</h2>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            iconName="ChevronLeft"
            onClick={prevSlide}
            disabled={currentSlide === 0}
          />
          <Button
            variant="ghost"
            size="sm"
            iconName="ChevronRight"
            onClick={nextSlide}
            disabled={currentSlide === maxSlides - 1}
          />
          <Button
            variant="outline"
            size="sm"
            iconName="ArrowRight"
            iconPosition="right"
            onClick={() => navigate('/artwork-gallery-browse?filter=recommended')}
          >
            View All
          </Button>
        </div>
      </div>
      {/* Desktop Carousel */}
      <div className="hidden lg:block">
        <div className="grid grid-cols-3 gap-6">
          {getVisibleArtworks()?.map((artwork) => (
            <div
              key={artwork?.id}
              className="group relative bg-card/30 rounded-lg border border-border/50 overflow-hidden hover:border-primary/30 transition-all duration-300 hover:magical-glow"
            >
              {/* Artwork Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={artwork?.thumbnail}
                  alt={artwork?.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                
                {/* Sale Badge */}
                {artwork?.isOnSale && (
                  <div className="absolute top-3 left-3 bg-accent text-accent-foreground text-xs font-medium px-2 py-1 rounded-full magical-glow">
                    -{artwork?.discount}%
                  </div>
                )}

                {/* Wishlist Button */}
                <button
                  onClick={() => handleAddToWishlist(artwork)}
                  className="absolute top-3 right-3 w-8 h-8 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center transition-all duration-300 hover:bg-black/70 hover:scale-110"
                >
                  <Icon name="Heart" size={16} className="text-white" />
                </button>

                {/* Quick Actions Overlay */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    iconName="Eye"
                    onClick={() => handleViewArtwork(artwork?.id)}
                  >
                    View
                  </Button>
                  <Button
                    variant="default"
                    size="sm"
                    iconName="ShoppingCart"
                    onClick={() => handleAddToCart(artwork)}
                  >
                    Add to Cart
                  </Button>
                </div>

                {/* Rating */}
                <div className="absolute bottom-3 left-3 flex items-center space-x-1 bg-black/50 backdrop-blur-sm rounded-full px-2 py-1">
                  <Icon name="Star" size={12} className="text-yellow-400 fill-current" />
                  <span className="text-white text-xs font-medium">{artwork?.rating}</span>
                  <span className="text-white/70 text-xs">({artwork?.reviewCount})</span>
                </div>
              </div>

              {/* Artwork Details */}
              <div className="p-4">
                <div className="mb-2">
                  <span className="text-xs text-primary bg-primary/10 px-2 py-1 rounded-full">
                    {artwork?.reason}
                  </span>
                </div>
                
                <h3 className="font-medium text-foreground truncate group-hover:text-primary transition-colors duration-300 mb-1">
                  {artwork?.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-2">by {artwork?.artist}</p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-lg font-semibold text-primary">${artwork?.price}</span>
                    {artwork?.originalPrice && (
                      <span className="text-sm text-muted-foreground line-through">
                        ${artwork?.originalPrice}
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-muted-foreground px-2 py-1 bg-muted/20 rounded">
                    {artwork?.category}
                  </span>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1 mt-2">
                  {artwork?.tags?.slice(0, 2)?.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs text-muted-foreground bg-muted/10 px-2 py-1 rounded border"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Mobile/Tablet Carousel */}
      <div className="lg:hidden">
        <div className="relative overflow-hidden">
          <div 
            className="flex transition-transform duration-300 ease-in-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {recommendedArtworks?.map((artwork) => (
              <div
                key={artwork?.id}
                className="w-full flex-shrink-0 px-2"
              >
                <div className="bg-card/30 rounded-lg border border-border/50 overflow-hidden hover:border-primary/30 transition-all duration-300">
                  <div className="flex space-x-3 p-4">
                    {/* Artwork Thumbnail */}
                    <div className="relative w-20 h-16 rounded-lg overflow-hidden flex-shrink-0">
                      <Image
                        src={artwork?.thumbnail}
                        alt={artwork?.title}
                        className="w-full h-full object-cover"
                      />
                      {artwork?.isOnSale && (
                        <div className="absolute top-1 left-1 bg-accent text-accent-foreground text-xs font-medium px-1 py-0.5 rounded">
                          -{artwork?.discount}%
                        </div>
                      )}
                    </div>

                    {/* Artwork Details */}
                    <div className="flex-1 min-w-0">
                      <div className="mb-1">
                        <span className="text-xs text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                          {artwork?.reason}
                        </span>
                      </div>
                      
                      <h3 className="font-medium text-foreground truncate">{artwork?.title}</h3>
                      <p className="text-sm text-muted-foreground">by {artwork?.artist}</p>
                      
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center space-x-2">
                          <span className="text-lg font-semibold text-primary">${artwork?.price}</span>
                          {artwork?.originalPrice && (
                            <span className="text-sm text-muted-foreground line-through">
                              ${artwork?.originalPrice}
                            </span>
                          )}
                        </div>
                        
                        <div className="flex items-center space-x-1">
                          <Icon name="Star" size={12} className="text-yellow-400 fill-current" />
                          <span className="text-xs text-muted-foreground">{artwork?.rating}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <span className="text-xs text-muted-foreground px-2 py-1 bg-muted/20 rounded">
                          {artwork?.category}
                        </span>
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            iconName="Heart"
                            onClick={() => handleAddToWishlist(artwork)}
                          />
                          <Button
                            variant="outline"
                            size="sm"
                            iconName="Eye"
                            onClick={() => handleViewArtwork(artwork?.id)}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Pagination Dots */}
        <div className="flex justify-center space-x-2 mt-4">
          {Array.from({ length: recommendedArtworks?.length })?.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? 'bg-primary magical-glow' :'bg-muted-foreground/30 hover:bg-muted-foreground/50'
              }`}
            />
          ))}
        </div>
      </div>
      {/* Recommendation Insight */}
      <div className="mt-6 p-4 bg-primary/5 border border-primary/20 rounded-lg">
        <div className="flex items-start space-x-3">
          <Icon name="Lightbulb" size={16} className="text-primary mt-0.5 flex-shrink-0" />
          <div>
            <h4 className="font-medium text-primary text-sm mb-1">Why these recommendations?</h4>
            <p className="text-xs text-muted-foreground">
              Based on your purchase history, favorite artists, and trending artworks in your preferred categories.
              Our AI analyzes your taste to suggest pieces you'll love.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecommendedArtworks;