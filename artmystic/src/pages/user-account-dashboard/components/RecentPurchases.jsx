import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const RecentPurchases = () => {
  const navigate = useNavigate();

  const recentPurchases = [
    {
      id: 1,
      title: "Celestial Dreams",
      artist: "Luna Nightshade",
      thumbnail: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=300&h=200&fit=crop",
      price: 89.99,
      purchaseDate: "2025-08-18",
      status: "completed",
      downloadUrl: "#",
      formats: ["PNG", "SVG", "PSD"]
    },
    {
      id: 2,
      title: "Mystic Forest Portal",
      artist: "Sage Moonweaver",
      thumbnail: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=200&fit=crop",
      price: 124.50,
      purchaseDate: "2025-08-15",
      status: "completed",
      downloadUrl: "#",
      formats: ["PNG", "JPG", "AI"]
    },
    {
      id: 3,
      title: "Dragon\'s Ethereal Flame",
      artist: "Phoenix Stardust",
      thumbnail: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=200&fit=crop",
      price: 199.99,
      purchaseDate: "2025-08-12",
      status: "processing",
      downloadUrl: "#",
      formats: ["PNG", "SVG"]
    },
    {
      id: 4,
      title: "Cosmic Butterfly Dance",
      artist: "Aurora Dreamcatcher",
      thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=200&fit=crop",
      price: 67.75,
      purchaseDate: "2025-08-10",
      status: "completed",
      downloadUrl: "#",
      formats: ["PNG", "JPG"]
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'text-success bg-success/10';
      case 'processing':
        return 'text-warning bg-warning/10';
      default:
        return 'text-muted-foreground bg-muted/10';
    }
  };

  const handleDownload = (purchase) => {
    console.log('Downloading:', purchase?.title);
    // Mock download functionality
  };

  const handleViewArtwork = (purchaseId) => {
    navigate(`/artwork-detail-purchase?id=${purchaseId}`);
  };

  return (
    <div className="glass-morphism rounded-xl border border-border p-6 mb-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center magical-glow">
            <Icon name="ShoppingBag" size={18} color="white" />
          </div>
          <h2 className="text-xl font-heading font-semibold text-foreground">Recent Purchases</h2>
        </div>
        <Button
          variant="outline"
          size="sm"
          iconName="ArrowRight"
          iconPosition="right"
          onClick={() => navigate('/user-account-dashboard?tab=orders')}
        >
          View All
        </Button>
      </div>
      {/* Desktop View */}
      <div className="hidden lg:block">
        <div className="space-y-4">
          {recentPurchases?.map((purchase) => (
            <div
              key={purchase?.id}
              className="flex items-center space-x-4 p-4 bg-card/30 rounded-lg border border-border/50 hover:border-primary/30 transition-all duration-300 hover:magical-glow group"
            >
              {/* Artwork Thumbnail */}
              <div className="relative w-20 h-16 rounded-lg overflow-hidden">
                <Image
                  src={purchase?.thumbnail}
                  alt={purchase?.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>

              {/* Artwork Details */}
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-foreground truncate group-hover:text-primary transition-colors duration-300">
                  {purchase?.title}
                </h3>
                <p className="text-sm text-muted-foreground">by {purchase?.artist}</p>
                <div className="flex items-center space-x-2 mt-1">
                  <span className="text-sm font-medium text-primary">${purchase?.price}</span>
                  <span className="text-xs text-muted-foreground">•</span>
                  <span className="text-xs text-muted-foreground">
                    {new Date(purchase.purchaseDate)?.toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </span>
                </div>
              </div>

              {/* Status */}
              <div className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(purchase?.status)}`}>
                {purchase?.status === 'completed' ? 'Ready' : 'Processing'}
              </div>

              {/* Formats */}
              <div className="flex space-x-1">
                {purchase?.formats?.map((format) => (
                  <span
                    key={format}
                    className="px-2 py-1 bg-muted/20 text-xs text-muted-foreground rounded border"
                  >
                    {format}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="Eye"
                  onClick={() => handleViewArtwork(purchase?.id)}
                >
                  View
                </Button>
                {purchase?.status === 'completed' && (
                  <Button
                    variant="outline"
                    size="sm"
                    iconName="Download"
                    onClick={() => handleDownload(purchase)}
                  >
                    Download
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Mobile View */}
      <div className="lg:hidden space-y-4">
        {recentPurchases?.map((purchase) => (
          <div
            key={purchase?.id}
            className="p-4 bg-card/30 rounded-lg border border-border/50 hover:border-primary/30 transition-all duration-300"
          >
            <div className="flex space-x-3 mb-3">
              <div className="relative w-16 h-12 rounded-lg overflow-hidden flex-shrink-0">
                <Image
                  src={purchase?.thumbnail}
                  alt={purchase?.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-foreground truncate">{purchase?.title}</h3>
                <p className="text-sm text-muted-foreground">by {purchase?.artist}</p>
                <div className="flex items-center space-x-2 mt-1">
                  <span className="text-sm font-medium text-primary">${purchase?.price}</span>
                  <div className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(purchase?.status)}`}>
                    {purchase?.status === 'completed' ? 'Ready' : 'Processing'}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex space-x-1">
                {purchase?.formats?.map((format) => (
                  <span
                    key={format}
                    className="px-2 py-1 bg-muted/20 text-xs text-muted-foreground rounded border"
                  >
                    {format}
                  </span>
                ))}
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="Eye"
                  onClick={() => handleViewArtwork(purchase?.id)}
                />
                {purchase?.status === 'completed' && (
                  <Button
                    variant="outline"
                    size="sm"
                    iconName="Download"
                    onClick={() => handleDownload(purchase)}
                  />
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentPurchases;