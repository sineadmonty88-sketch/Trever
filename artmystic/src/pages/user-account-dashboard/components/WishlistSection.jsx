import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const WishlistSection = () => {
  const navigate = useNavigate();
  const [wishlistItems, setWishlistItems] = useState([
    {
      id: 1,
      title: "Enchanted Moonlight Serenade",
      artist: "Celeste Nightwhisper",
      thumbnail: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=200&fit=crop",
      price: 156.99,
      originalPrice: 189.99,
      discount: 17,
      isOnSale: true,
      addedDate: "2025-08-15",
      category: "Fantasy"
    },
    {
      id: 2,
      title: "Crystal Cave Mysteries",
      artist: "Gem Stormweaver",
      thumbnail: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=200&fit=crop",
      price: 234.50,
      originalPrice: null,
      discount: 0,
      isOnSale: false,
      addedDate: "2025-08-12",
      category: "Abstract"
    },
    {
      id: 3,
      title: "Phoenix Rising Dawn",
      artist: "Blaze Skyforge",
      thumbnail: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=200&fit=crop",
      price: 89.99,
      originalPrice: 119.99,
      discount: 25,
      isOnSale: true,
      addedDate: "2025-08-10",
      category: "Mythology"
    },
    {
      id: 4,
      title: "Starlight Garden Portal",
      artist: "Flora Moonbeam",
      thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=200&fit=crop",
      price: 178.25,
      originalPrice: null,
      discount: 0,
      isOnSale: false,
      addedDate: "2025-08-08",
      category: "Nature"
    }
  ]);

  const [animatingHearts, setAnimatingHearts] = useState(new Set());

  const handleRemoveFromWishlist = (itemId) => {
    setAnimatingHearts(prev => new Set([...prev, itemId]));
    
    setTimeout(() => {
      setWishlistItems(prev => prev?.filter(item => item?.id !== itemId));
      setAnimatingHearts(prev => {
        const newSet = new Set(prev);
        newSet?.delete(itemId);
        return newSet;
      });
    }, 300);
  };

  const handleViewArtwork = (itemId) => {
    navigate(`/artwork-detail-purchase?id=${itemId}`);
  };

  const handleAddToCart = (item) => {
    console.log('Adding to cart:', item?.title);
    // Mock add to cart functionality
  };

  return (
    <div className="glass-morphism rounded-xl border border-border p-6 mb-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-secondary to-accent rounded-lg flex items-center justify-center magical-glow">
            <Icon name="Heart" size={18} color="white" />
          </div>
          <h2 className="text-xl font-heading font-semibold text-foreground">Wishlist</h2>
          <span className="px-2 py-1 bg-secondary/10 text-secondary text-sm font-medium rounded-full">
            {wishlistItems?.length}
          </span>
        </div>
        <Button
          variant="outline"
          size="sm"
          iconName="ArrowRight"
          iconPosition="right"
          onClick={() => navigate('/artwork-gallery-browse?filter=wishlist')}
        >
          View All
        </Button>
      </div>
      {wishlistItems?.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-muted/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="Heart" size={32} className="text-muted-foreground" />
          </div>
          <h3 className="text-lg font-medium text-foreground mb-2">Your wishlist is empty</h3>
          <p className="text-muted-foreground mb-4">Start adding artworks you love to keep track of them</p>
          <Button
            variant="outline"
            iconName="Plus"
            iconPosition="left"
            onClick={() => navigate('/artwork-gallery-browse')}
          >
            Browse Artworks
          </Button>
        </div>
      ) : (
        <>
          {/* Desktop Grid View */}
          <div className="hidden lg:grid grid-cols-2 xl:grid-cols-4 gap-6">
            {wishlistItems?.map((item) => (
              <div
                key={item?.id}
                className="group relative bg-card/30 rounded-lg border border-border/50 overflow-hidden hover:border-primary/30 transition-all duration-300 hover:magical-glow"
              >
                {/* Artwork Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={item?.thumbnail}
                    alt={item?.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  
                  {/* Sale Badge */}
                  {item?.isOnSale && (
                    <div className="absolute top-2 left-2 bg-accent text-accent-foreground text-xs font-medium px-2 py-1 rounded-full magical-glow">
                      -{item?.discount}%
                    </div>
                  )}

                  {/* Heart Button */}
                  <button
                    onClick={() => handleRemoveFromWishlist(item?.id)}
                    className={`absolute top-2 right-2 w-8 h-8 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center transition-all duration-300 hover:bg-black/70 ${
                      animatingHearts?.has(item?.id) ? 'animate-bounce' : ''
                    }`}
                  >
                    <Icon 
                      name="Heart" 
                      size={16} 
                      className="text-red-400 fill-current magical-glow" 
                    />
                  </button>

                  {/* Quick Actions Overlay */}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-2">
                    <Button
                      variant="secondary"
                      size="sm"
                      iconName="Eye"
                      onClick={() => handleViewArtwork(item?.id)}
                    >
                      View
                    </Button>
                    <Button
                      variant="default"
                      size="sm"
                      iconName="ShoppingCart"
                      onClick={() => handleAddToCart(item)}
                    >
                      Add to Cart
                    </Button>
                  </div>
                </div>

                {/* Artwork Details */}
                <div className="p-4">
                  <h3 className="font-medium text-foreground truncate group-hover:text-primary transition-colors duration-300">
                    {item?.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-2">by {item?.artist}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-lg font-semibold text-primary">${item?.price}</span>
                      {item?.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">
                          ${item?.originalPrice}
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-muted-foreground px-2 py-1 bg-muted/20 rounded">
                      {item?.category}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile List View */}
          <div className="lg:hidden space-y-4">
            {wishlistItems?.map((item) => (
              <div
                key={item?.id}
                className="flex space-x-3 p-4 bg-card/30 rounded-lg border border-border/50 hover:border-primary/30 transition-all duration-300"
              >
                {/* Artwork Thumbnail */}
                <div className="relative w-20 h-16 rounded-lg overflow-hidden flex-shrink-0">
                  <Image
                    src={item?.thumbnail}
                    alt={item?.title}
                    className="w-full h-full object-cover"
                  />
                  {item?.isOnSale && (
                    <div className="absolute top-1 left-1 bg-accent text-accent-foreground text-xs font-medium px-1 py-0.5 rounded">
                      -{item?.discount}%
                    </div>
                  )}
                </div>

                {/* Artwork Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-foreground truncate">{item?.title}</h3>
                      <p className="text-sm text-muted-foreground">by {item?.artist}</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <span className="text-lg font-semibold text-primary">${item?.price}</span>
                        {item?.originalPrice && (
                          <span className="text-sm text-muted-foreground line-through">
                            ${item?.originalPrice}
                          </span>
                        )}
                      </div>
                    </div>
                    
                    {/* Heart Button */}
                    <button
                      onClick={() => handleRemoveFromWishlist(item?.id)}
                      className={`w-8 h-8 flex items-center justify-center transition-all duration-300 ${
                        animatingHearts?.has(item?.id) ? 'animate-bounce' : ''
                      }`}
                    >
                      <Icon 
                        name="Heart" 
                        size={16} 
                        className="text-red-400 fill-current magical-glow" 
                      />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <span className="text-xs text-muted-foreground px-2 py-1 bg-muted/20 rounded">
                      {item?.category}
                    </span>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        iconName="Eye"
                        onClick={() => handleViewArtwork(item?.id)}
                      />
                      <Button
                        variant="outline"
                        size="sm"
                        iconName="ShoppingCart"
                        onClick={() => handleAddToCart(item)}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default WishlistSection;