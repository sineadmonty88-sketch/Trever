import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ArtworkInfo = ({ artwork, onAddToCart, onBuyNow, onToggleWishlist, isInWishlist }) => {
  const [selectedFormat, setSelectedFormat] = useState(artwork?.formats?.[0]);
  const [showFullDescription, setShowFullDescription] = useState(false);
  const navigate = useNavigate();

  const handleArtistClick = () => {
    navigate('/user-account-dashboard');
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    })?.format(price);
  };

  const getFormatIcon = (format) => {
    const icons = {
      'PNG': 'Image',
      'JPG': 'Image',
      'SVG': 'Layers',
      'GIF': 'Play',
      'PSD': 'Layers3'
    };
    return icons?.[format] || 'File';
  };

  return (
    <div className="space-y-6">
      {/* Title and Artist */}
      <div className="space-y-3">
        <h1 className="text-2xl lg:text-3xl font-heading font-semibold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          {artwork?.title}
        </h1>
        
        <div className="flex items-center space-x-3">
          <button
            onClick={handleArtistClick}
            className="flex items-center space-x-3 group hover:bg-muted/50 rounded-lg p-2 -m-2 transition-colors duration-200"
          >
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary/20 group-hover:border-primary/50 transition-colors duration-200">
              <img
                src={artwork?.artist?.avatar}
                alt={artwork?.artist?.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-left">
              <p className="font-medium text-foreground group-hover:text-primary transition-colors duration-200">
                {artwork?.artist?.name}
              </p>
              <p className="text-sm text-muted-foreground">
                {artwork?.artist?.followers} followers
              </p>
            </div>
          </button>
        </div>
      </div>
      {/* Rating and Stats */}
      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1">
            {[...Array(5)]?.map((_, i) => (
              <Icon
                key={i}
                name="Star"
                size={16}
                className={i < Math.floor(artwork?.rating) ? 'text-accent fill-current' : 'text-muted-foreground'}
              />
            ))}
          </div>
          <span className="text-sm font-medium">{artwork?.rating}</span>
          <span className="text-sm text-muted-foreground">({artwork?.reviews} reviews)</span>
        </div>
        
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Icon name="Eye" size={16} />
          <span>{artwork?.views} views</span>
        </div>
        
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Icon name="Download" size={16} />
          <span>{artwork?.downloads} downloads</span>
        </div>
      </div>
      {/* Description */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold">Description</h3>
        <div className="prose prose-sm max-w-none">
          <p className="text-muted-foreground leading-relaxed">
            {showFullDescription ? artwork?.description : `${artwork?.description?.substring(0, 200)}...`}
          </p>
          {artwork?.description?.length > 200 && (
            <button
              onClick={() => setShowFullDescription(!showFullDescription)}
              className="text-primary hover:text-primary/80 text-sm font-medium mt-2 flex items-center space-x-1"
            >
              <span>{showFullDescription ? 'Show less' : 'Read more'}</span>
              <Icon 
                name={showFullDescription ? 'ChevronUp' : 'ChevronDown'} 
                size={16} 
              />
            </button>
          )}
        </div>
      </div>
      {/* Specifications */}
      <div className="grid grid-cols-2 gap-4 p-4 bg-card/50 rounded-lg border border-border">
        <div>
          <p className="text-sm text-muted-foreground">Dimensions</p>
          <p className="font-medium">{artwork?.dimensions}</p>
        </div>
        <div>
          <p className="text-sm text-muted-foreground">File Size</p>
          <p className="font-medium">{artwork?.fileSize}</p>
        </div>
        <div>
          <p className="text-sm text-muted-foreground">Resolution</p>
          <p className="font-medium">{artwork?.resolution}</p>
        </div>
        <div>
          <p className="text-sm text-muted-foreground">License</p>
          <p className="font-medium">{artwork?.license}</p>
        </div>
      </div>
      {/* Format Selection */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold">Available Formats</h3>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
          {artwork?.formats?.map((format) => (
            <button
              key={format}
              onClick={() => setSelectedFormat(format)}
              className={`p-3 rounded-lg border-2 transition-all duration-200 flex items-center space-x-2 ${
                selectedFormat === format
                  ? 'border-primary bg-primary/10 magical-glow' :'border-border hover:border-primary/50 hover:bg-muted/50'
              }`}
            >
              <Icon name={getFormatIcon(format)} size={20} />
              <span className="font-medium">{format}</span>
            </button>
          ))}
        </div>
      </div>
      {/* Pricing */}
      <div className="space-y-4 p-6 bg-gradient-to-r from-card/80 to-card/60 rounded-xl border border-border magical-glow">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Price</p>
            <div className="flex items-center space-x-3">
              <span className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                {formatPrice(artwork?.price)}
              </span>
              {artwork?.originalPrice && artwork?.originalPrice > artwork?.price && (
                <span className="text-lg text-muted-foreground line-through">
                  {formatPrice(artwork?.originalPrice)}
                </span>
              )}
            </div>
          </div>
          
          <button
            onClick={onToggleWishlist}
            className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
              isInWishlist
                ? 'bg-error/20 text-error hover:bg-error/30' :'bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground'
            }`}
          >
            <Icon 
              name="Heart" 
              size={20} 
              className={isInWishlist ? 'fill-current' : ''} 
            />
          </button>
        </div>

        {/* Purchase Buttons */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          <Button
            variant="outline"
            onClick={() => onAddToCart(selectedFormat)}
            iconName="ShoppingBag"
            iconPosition="left"
            className="w-full"
          >
            Add to Cart
          </Button>
          
          <Button
            variant="default"
            onClick={() => onBuyNow(selectedFormat)}
            iconName="Zap"
            iconPosition="left"
            className="w-full magical-glow"
          >
            Buy Now
          </Button>
        </div>

        {/* Usage Rights */}
        <div className="pt-4 border-t border-border">
          <div className="flex items-start space-x-3">
            <Icon name="Shield" size={20} className="text-success mt-0.5" />
            <div>
              <p className="font-medium text-sm">Commercial License Included</p>
              <p className="text-xs text-muted-foreground">
                Use this artwork for personal and commercial projects
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArtworkInfo;