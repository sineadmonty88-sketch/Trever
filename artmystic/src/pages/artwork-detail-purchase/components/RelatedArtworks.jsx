import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RelatedArtworks = ({ artworks, currentArtworkId }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();
  
  const itemsPerView = {
    mobile: 1,
    tablet: 2,
    desktop: 3
  };

  const filteredArtworks = artworks?.filter(artwork => artwork?.id !== currentArtworkId);

  const handlePrevious = () => {
    setCurrentIndex(prev => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    const maxIndex = Math.max(0, filteredArtworks?.length - itemsPerView?.desktop);
    setCurrentIndex(prev => Math.min(maxIndex, prev + 1));
  };

  const handleArtworkClick = (artworkId) => {
    navigate(`/artwork-detail-purchase?id=${artworkId}`);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    })?.format(price);
  };

  if (filteredArtworks?.length === 0) {
    return null;
  }

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-heading font-semibold">Related Artworks</h2>
        
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={handlePrevious}
            disabled={currentIndex === 0}
            className="w-10 h-10"
          >
            <Icon name="ChevronLeft" size={20} />
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={handleNext}
            disabled={currentIndex >= filteredArtworks?.length - itemsPerView?.desktop}
            className="w-10 h-10"
          >
            <Icon name="ChevronRight" size={20} />
          </Button>
        </div>
      </div>
      {/* Artworks Carousel */}
      <div className="relative overflow-hidden">
        <div 
          className="flex transition-transform duration-500 ease-in-out"
          style={{
            transform: `translateX(-${currentIndex * (100 / itemsPerView?.desktop)}%)`
          }}
        >
          {filteredArtworks?.map((artwork) => (
            <div
              key={artwork?.id}
              className="flex-shrink-0 w-full md:w-1/2 lg:w-1/3 px-3"
            >
              <div className="group cursor-pointer" onClick={() => handleArtworkClick(artwork?.id)}>
                <div className="relative overflow-hidden rounded-xl bg-card border border-border transition-all duration-300 group-hover:border-primary/50 group-hover:magical-glow">
                  {/* Artwork Image */}
                  <div className="relative aspect-square overflow-hidden">
                    <Image
                      src={artwork?.thumbnail}
                      alt={artwork?.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Icon name="Eye" size={16} className="text-white" />
                            <span className="text-white text-sm">{artwork?.views}</span>
                          </div>
                          
                          <div className="flex items-center space-x-2">
                            <Icon name="Heart" size={16} className="text-white" />
                            <span className="text-white text-sm">{artwork?.likes}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <button
                        onClick={(e) => {
                          e?.stopPropagation();
                          // Handle wishlist toggle
                        }}
                        className="w-8 h-8 bg-background/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-background transition-colors duration-200"
                      >
                        <Icon name="Heart" size={16} />
                      </button>
                    </div>
                  </div>

                  {/* Artwork Info */}
                  <div className="p-4 space-y-3">
                    <div>
                      <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors duration-200 line-clamp-1">
                        {artwork?.title}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-1">
                        by {artwork?.artist?.name}
                      </p>
                    </div>

                    {/* Rating and Price */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1">
                        <Icon name="Star" size={14} className="text-accent fill-current" />
                        <span className="text-sm font-medium">{artwork?.rating}</span>
                        <span className="text-sm text-muted-foreground">({artwork?.reviews})</span>
                      </div>
                      
                      <div className="text-right">
                        <p className="font-semibold text-primary">
                          {formatPrice(artwork?.price)}
                        </p>
                        {artwork?.originalPrice && artwork?.originalPrice > artwork?.price && (
                          <p className="text-xs text-muted-foreground line-through">
                            {formatPrice(artwork?.originalPrice)}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1">
                      {artwork?.tags?.slice(0, 2)?.map((tag, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-muted/50 text-muted-foreground text-xs rounded-md"
                        >
                          {tag}
                        </span>
                      ))}
                      {artwork?.tags?.length > 2 && (
                        <span className="px-2 py-1 bg-muted/50 text-muted-foreground text-xs rounded-md">
                          +{artwork?.tags?.length - 2}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Mobile Dots Indicator */}
      <div className="flex justify-center space-x-2 md:hidden">
        {Array.from({ length: Math.ceil(filteredArtworks?.length / itemsPerView?.mobile) })?.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2 h-2 rounded-full transition-colors duration-200 ${
              index === currentIndex ? 'bg-primary' : 'bg-muted-foreground/30'
            }`}
          />
        ))}
      </div>
      {/* View All Button */}
      <div className="text-center pt-4">
        <Button
          variant="outline"
          onClick={() => navigate('/artwork-gallery-browse')}
          iconName="ArrowRight"
          iconPosition="right"
        >
          View All Artworks
        </Button>
      </div>
    </div>
  );
};

export default RelatedArtworks;