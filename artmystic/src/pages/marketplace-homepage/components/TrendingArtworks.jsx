import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TrendingArtworks = () => {
  const [wishlist, setWishlist] = useState(new Set());
  const [hoveredCard, setHoveredCard] = useState(null);
  const navigate = useNavigate();

  const trendingArtworks = [
    {
      id: 1,
      title: "Mystic Portal",
      artist: "Ethereal Vision",
      price: 189.99,
      originalPrice: 249.99,
      image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=300&fit=crop",
      category: "Fantasy",
      likes: 234,
      isHot: true,
      discount: 24
    },
    {
      id: 2,
      title: "Digital Dreamscape",
      artist: "Pixel Wizard",
      price: 299.99,
      image: "https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg?w=400&h=300&fit=crop",
      category: "Abstract",
      likes: 189,
      isNew: true
    },
    {
      id: 3,
      title: "Cosmic Symphony",
      artist: "Star Painter",
      price: 399.99,
      image: "https://images.pixabay.com/photo/2017/08/30/01/05/milky-way-2695569_1280.jpg?w=400&h=300&fit=crop",
      category: "Space",
      likes: 456,
      isTrending: true
    },
    {
      id: 4,
      title: "Enchanted Garden",
      artist: "Nature\'s Magic",
      price: 159.99,
      originalPrice: 199.99,
      image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=300&fit=crop",
      category: "Nature",
      likes: 167,
      discount: 20
    },
    {
      id: 5,
      title: "Neon Dreams",
      artist: "Cyber Artist",
      price: 249.99,
      image: "https://images.pexels.com/photos/2693208/pexels-photo-2693208.jpeg?w=400&h=300&fit=crop",
      category: "Cyberpunk",
      likes: 298,
      isHot: true
    },
    {
      id: 6,
      title: "Ancient Runes",
      artist: "Mystic Scribe",
      price: 179.99,
      image: "https://images.pixabay.com/photo/2016/03/26/13/09/cup-of-coffee-1280537_1280.jpg?w=400&h=300&fit=crop",
      category: "Mystical",
      likes: 145,
      isNew: true
    },
    {
      id: 7,
      title: "Dragon\'s Lair",
      artist: "Fantasy Master",
      price: 449.99,
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop",
      category: "Fantasy",
      likes: 567,
      isTrending: true
    },
    {
      id: 8,
      title: "Quantum Flux",
      artist: "Science Visualizer",
      price: 329.99,
      originalPrice: 399.99,
      image: "https://images.pexels.com/photos/2156881/pexels-photo-2156881.jpeg?w=400&h=300&fit=crop",
      category: "Sci-Fi",
      likes: 234,
      discount: 18
    }
  ];

  const toggleWishlist = (artworkId, e) => {
    e?.stopPropagation();
    setWishlist(prev => {
      const newWishlist = new Set(prev);
      if (newWishlist?.has(artworkId)) {
        newWishlist?.delete(artworkId);
      } else {
        newWishlist?.add(artworkId);
      }
      return newWishlist;
    });
  };

  const handleArtworkClick = (artworkId) => {
    navigate(`/artwork-detail-purchase?id=${artworkId}`);
  };

  const handleQuickView = (artworkId, e) => {
    e?.stopPropagation();
    // Quick view modal would open here
    console.log('Quick view for artwork:', artworkId);
  };

  const handleViewAll = () => {
    navigate('/artwork-gallery-browse?filter=trending');
  };

  return (
    <section className="py-12 lg:py-20 bg-gradient-to-b from-background to-card/30">
      <div className="container mx-auto px-4 lg:px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-primary/10 px-4 py-2 rounded-full mb-4">
            <Icon name="TrendingUp" size={20} className="text-primary" />
            <span className="text-sm font-medium text-primary">Trending Now</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-heading font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Popular Artworks
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover the most sought-after digital masterpieces that are captivating collectors worldwide
          </p>
        </div>

        {/* Artworks Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-12">
          {trendingArtworks?.map((artwork) => (
            <div
              key={artwork?.id}
              className="group relative bg-card rounded-xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 cursor-pointer"
              onMouseEnter={() => setHoveredCard(artwork?.id)}
              onMouseLeave={() => setHoveredCard(null)}
              onClick={() => handleArtworkClick(artwork?.id)}
            >
              {/* Image Container */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={artwork?.image}
                  alt={artwork?.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                
                {/* Magical Glow Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${hoveredCard === artwork?.id ? 'magical-glow' : ''}`}></div>

                {/* Badges */}
                <div className="absolute top-2 left-2 flex flex-col space-y-1">
                  {artwork?.isHot && (
                    <span className="bg-destructive text-destructive-foreground text-xs px-2 py-1 rounded-full font-medium">
                      🔥 Hot
                    </span>
                  )}
                  {artwork?.isNew && (
                    <span className="bg-success text-success-foreground text-xs px-2 py-1 rounded-full font-medium">
                      ✨ New
                    </span>
                  )}
                  {artwork?.isTrending && (
                    <span className="bg-accent text-accent-foreground text-xs px-2 py-1 rounded-full font-medium">
                      📈 Trending
                    </span>
                  )}
                  {artwork?.discount && (
                    <span className="bg-warning text-warning-foreground text-xs px-2 py-1 rounded-full font-medium">
                      -{artwork?.discount}%
                    </span>
                  )}
                </div>

                {/* Wishlist Button */}
                <button
                  onClick={(e) => toggleWishlist(artwork?.id, e)}
                  className={`absolute top-2 right-2 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                    wishlist?.has(artwork?.id)
                      ? 'bg-destructive text-white magical-glow' :'bg-black/50 text-white hover:bg-destructive hover:text-white'
                  }`}
                >
                  <Icon 
                    name="Heart" 
                    size={16} 
                    className={wishlist?.has(artwork?.id) ? 'fill-current' : ''} 
                  />
                </button>

                {/* Quick Actions */}
                <div className={`absolute bottom-2 left-2 right-2 flex space-x-2 transform transition-all duration-300 ${
                  hoveredCard === artwork?.id ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                }`}>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={(e) => handleQuickView(artwork?.id, e)}
                    iconName="Eye"
                    className="flex-1 text-xs"
                  >
                    Quick View
                  </Button>
                </div>
              </div>

              {/* Content */}
              <div className="p-3 lg:p-4">
                <div className="mb-2">
                  <h3 className="font-heading font-semibold text-sm lg:text-base line-clamp-1 group-hover:text-primary transition-colors duration-300">
                    {artwork?.title}
                  </h3>
                  <p className="text-xs lg:text-sm text-muted-foreground">
                    by {artwork?.artist}
                  </p>
                </div>

                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs bg-muted px-2 py-1 rounded-full">
                    {artwork?.category}
                  </span>
                  <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                    <Icon name="Heart" size={12} />
                    <span>{artwork?.likes}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="font-bold text-sm lg:text-base text-primary">
                      ${artwork?.price}
                    </span>
                    {artwork?.originalPrice && (
                      <span className="text-xs text-muted-foreground line-through">
                        ${artwork?.originalPrice}
                      </span>
                    )}
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="ShoppingCart"
                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Button
            variant="outline"
            size="lg"
            onClick={handleViewAll}
            iconName="ArrowRight"
            iconPosition="right"
            className="magical-glow"
          >
            View All Trending Artworks
          </Button>
        </div>
      </div>
    </section>
  );
};

export default TrendingArtworks;