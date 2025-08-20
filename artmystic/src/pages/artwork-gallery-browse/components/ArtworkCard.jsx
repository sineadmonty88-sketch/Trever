import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ArtworkCard = ({ artwork, viewMode = 'grid' }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isLiked, setIsLiked] = useState(artwork?.isLiked || false);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/artwork-detail-purchase?id=${artwork?.id}`);
  };

  const handleLikeToggle = (e) => {
    e?.stopPropagation();
    setIsLiked(!isLiked);
  };

  const handleAddToCart = async (e) => {
    e?.stopPropagation();
    setIsAddingToCart(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));
    
    setIsAddingToCart(false);
  };

  if (viewMode === 'list') {
    return (
      <div 
        className="flex gap-4 p-4 bg-card border border-border rounded-lg hover:border-primary/30 transition-all duration-300 cursor-pointer group magical-glow"
        onClick={handleCardClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Image */}
        <div className="relative w-24 h-24 flex-shrink-0 overflow-hidden rounded-lg">
          <Image
            src={artwork?.image}
            alt={artwork?.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-2">
            <div className="min-w-0 flex-1">
              <h3 className="font-heading font-semibold text-foreground truncate group-hover:text-primary transition-colors duration-200">
                {artwork?.title}
              </h3>
              <p className="text-sm text-muted-foreground">by {artwork?.artist}</p>
            </div>
            <button
              onClick={handleLikeToggle}
              className={`p-1 rounded-full transition-colors duration-200 ${
                isLiked ? 'text-red-500' : 'text-muted-foreground hover:text-red-500'
              }`}
            >
              <Icon name={isLiked ? "Heart" : "Heart"} size={16} fill={isLiked ? "currentColor" : "none"} />
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span className="text-lg font-bold text-primary">${artwork?.price}</span>
              <div className="flex items-center gap-1">
                <Icon name="Star" size={14} className="text-yellow-500" fill="currentColor" />
                <span className="text-sm text-muted-foreground">{artwork?.rating}</span>
              </div>
            </div>
            
            <Button
              size="sm"
              onClick={handleAddToCart}
              loading={isAddingToCart}
              iconName="ShoppingCart"
              iconPosition="left"
              className="magical-glow"
            >
              Add to Cart
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="group cursor-pointer"
      onClick={handleCardClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative bg-card border border-border rounded-lg overflow-hidden hover:border-primary/30 transition-all duration-300 magical-glow">
        {/* Image Container */}
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image
            src={artwork?.image}
            alt={artwork?.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          
          {/* Watermark */}
          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/10" />
          <div className="absolute bottom-2 right-2 text-xs text-white/60 font-mono">
            ArtMystic
          </div>

          {/* Hover Overlay */}
          <div className={`
            absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent
            transition-opacity duration-300
            ${isHovered ? 'opacity-100' : 'opacity-0'}
          `}>
            {/* Quick Actions */}
            <div className="absolute top-3 right-3 flex flex-col gap-2">
              <button
                onClick={handleLikeToggle}
                className={`
                  w-8 h-8 rounded-full backdrop-blur-sm border border-white/20 flex items-center justify-center
                  transition-all duration-200 hover:scale-110
                  ${isLiked 
                    ? 'bg-red-500/20 text-red-400 border-red-400/30' :'bg-black/20 text-white hover:bg-white/10'
                  }
                `}
              >
                <Icon name="Heart" size={14} fill={isLiked ? "currentColor" : "none"} />
              </button>
            </div>

            {/* Bottom Actions */}
            <div className="absolute bottom-3 left-3 right-3">
              <Button
                size="sm"
                onClick={handleAddToCart}
                loading={isAddingToCart}
                iconName="ShoppingCart"
                iconPosition="left"
                className="w-full magical-glow"
              >
                Add to Cart
              </Button>
            </div>
          </div>

          {/* Tags */}
          {artwork?.tags && artwork?.tags?.length > 0 && (
            <div className="absolute top-3 left-3">
              <span className="px-2 py-1 bg-primary/90 text-primary-foreground text-xs rounded-full backdrop-blur-sm">
                {artwork?.tags?.[0]}
              </span>
            </div>
          )}
        </div>

        {/* Card Content */}
        <div className="p-4">
          <div className="flex items-start justify-between mb-2">
            <div className="min-w-0 flex-1">
              <h3 className="font-heading font-semibold text-foreground truncate group-hover:text-primary transition-colors duration-200">
                {artwork?.title}
              </h3>
              <p className="text-sm text-muted-foreground">by {artwork?.artist}</p>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-lg font-bold text-primary">${artwork?.price}</span>
            <div className="flex items-center gap-1">
              <Icon name="Star" size={14} className="text-yellow-500" fill="currentColor" />
              <span className="text-sm text-muted-foreground">{artwork?.rating}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArtworkCard;