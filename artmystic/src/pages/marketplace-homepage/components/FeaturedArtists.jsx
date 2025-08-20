import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FeaturedArtists = () => {
  const [followedArtists, setFollowedArtists] = useState(new Set());
  const navigate = useNavigate();

  const featuredArtists = [
    {
      id: 1,
      name: "Luna Starweaver",
      username: "@lunastarweaver",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop&crop=face",
      coverImage: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=200&fit=crop",
      specialty: "Fantasy & Mystical Art",
      artworksCount: 127,
      followersCount: 15420,
      totalSales: 89500,
      isVerified: true,
      badge: "Top Seller",
      recentWorks: [
        "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=100&h=100&fit=crop",
        "https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg?w=100&h=100&fit=crop",
        "https://images.pixabay.com/photo/2017/08/30/01/05/milky-way-2695569_1280.jpg?w=100&h=100&fit=crop"
      ]
    },
    {
      id: 2,
      name: "Pixel Wizard",
      username: "@pixelwizard",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
      coverImage: "https://images.pexels.com/photos/2693208/pexels-photo-2693208.jpeg?w=400&h=200&fit=crop",
      specialty: "Digital Abstract & Cyberpunk",
      artworksCount: 89,
      followersCount: 12300,
      totalSales: 67800,
      isVerified: true,
      badge: "Rising Star",
      recentWorks: [
        "https://images.pexels.com/photos/2693208/pexels-photo-2693208.jpeg?w=100&h=100&fit=crop",
        "https://images.pixabay.com/photo/2016/03/26/13/09/cup-of-coffee-1280537_1280.jpg?w=100&h=100&fit=crop",
        "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=100&h=100&fit=crop"
      ]
    },
    {
      id: 3,
      name: "Mystic Flame",
      username: "@mysticflame",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face",
      coverImage: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=200&fit=crop",
      specialty: "Nature & Elemental Art",
      artworksCount: 156,
      followersCount: 18750,
      totalSales: 124300,
      isVerified: true,
      badge: "Master Artist",
      recentWorks: [
        "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=100&h=100&fit=crop",
        "https://images.pexels.com/photos/2156881/pexels-photo-2156881.jpeg?w=100&h=100&fit=crop",
        "https://images.pixabay.com/photo/2015/12/01/20/28/road-1072823_1280.jpg?w=100&h=100&fit=crop"
      ]
    },
    {
      id: 4,
      name: "Cyber Artist",
      username: "@cyberartist",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
      coverImage: "https://images.pexels.com/photos/2156881/pexels-photo-2156881.jpeg?w=400&h=200&fit=crop",
      specialty: "Futuristic & Sci-Fi",
      artworksCount: 73,
      followersCount: 9800,
      totalSales: 45600,
      isVerified: false,
      badge: "Emerging Talent",
      recentWorks: [
        "https://images.pexels.com/photos/2156881/pexels-photo-2156881.jpeg?w=100&h=100&fit=crop",
        "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=100&h=100&fit=crop",
        "https://images.pexels.com/photos/2693208/pexels-photo-2693208.jpeg?w=100&h=100&fit=crop"
      ]
    }
  ];

  const toggleFollow = (artistId, e) => {
    e?.stopPropagation();
    setFollowedArtists(prev => {
      const newFollowed = new Set(prev);
      if (newFollowed?.has(artistId)) {
        newFollowed?.delete(artistId);
      } else {
        newFollowed?.add(artistId);
      }
      return newFollowed;
    });
  };

  const handleArtistClick = (artistId) => {
    navigate(`/user-account-dashboard?artist=${artistId}`);
  };

  const handleViewAllArtists = () => {
    navigate('/artwork-gallery-browse?view=artists');
  };

  const formatNumber = (num) => {
    if (num >= 1000000) return `${(num / 1000000)?.toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000)?.toFixed(1)}K`;
    return num?.toString();
  };

  return (
    <section className="py-12 lg:py-20 bg-gradient-to-b from-card/20 to-background">
      <div className="container mx-auto px-4 lg:px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-accent/10 px-4 py-2 rounded-full mb-4">
            <Icon name="Users" size={20} className="text-accent" />
            <span className="text-sm font-medium text-accent">Featured Artists</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-heading font-bold mb-4 bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
            Meet Our Creators
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover the talented artists behind the most captivating digital masterpieces in our magical marketplace
          </p>
        </div>

        {/* Artists Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-12">
          {featuredArtists?.map((artist) => (
            <div
              key={artist?.id}
              className="group relative bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-500 cursor-pointer hover:scale-105"
              onClick={() => handleArtistClick(artist?.id)}
            >
              {/* Cover Image */}
              <div className="relative h-24 lg:h-32 overflow-hidden">
                <Image
                  src={artist?.coverImage}
                  alt={`${artist?.name} cover`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                
                {/* Badge */}
                <div className="absolute top-2 right-2">
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                    artist?.badge === 'Master Artist' ? 'bg-accent text-accent-foreground' :
                    artist?.badge === 'Top Seller' ? 'bg-primary text-primary-foreground' :
                    artist?.badge === 'Rising Star' ? 'bg-secondary text-secondary-foreground' :
                    'bg-success text-success-foreground'
                  }`}>
                    {artist?.badge}
                  </span>
                </div>
              </div>

              {/* Avatar */}
              <div className="relative -mt-8 mb-4 text-center">
                <div className="inline-block relative">
                  <div className="w-16 h-16 rounded-full overflow-hidden border-4 border-card magical-glow">
                    <Image
                      src={artist?.avatar}
                      alt={artist?.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {artist?.isVerified && (
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                      <Icon name="Check" size={12} color="white" />
                    </div>
                  )}
                </div>
              </div>

              {/* Artist Info */}
              <div className="px-4 pb-6 text-center">
                <h3 className="font-heading font-bold text-lg mb-1 group-hover:text-primary transition-colors duration-300">
                  {artist?.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-2">
                  {artist?.username}
                </p>
                <p className="text-xs text-muted-foreground mb-4">
                  {artist?.specialty}
                </p>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-2 mb-4 text-center">
                  <div>
                    <div className="text-sm font-bold text-primary">{artist?.artworksCount}</div>
                    <div className="text-xs text-muted-foreground">Works</div>
                  </div>
                  <div>
                    <div className="text-sm font-bold text-secondary">{formatNumber(artist?.followersCount)}</div>
                    <div className="text-xs text-muted-foreground">Followers</div>
                  </div>
                  <div>
                    <div className="text-sm font-bold text-accent">${formatNumber(artist?.totalSales)}</div>
                    <div className="text-xs text-muted-foreground">Sales</div>
                  </div>
                </div>

                {/* Recent Works Preview */}
                <div className="flex justify-center space-x-1 mb-4">
                  {artist?.recentWorks?.map((work, index) => (
                    <div key={index} className="w-8 h-8 rounded-lg overflow-hidden border border-border">
                      <Image
                        src={work}
                        alt={`Recent work ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>

                {/* Follow Button */}
                <Button
                  variant={followedArtists?.has(artist?.id) ? "secondary" : "outline"}
                  size="sm"
                  onClick={(e) => toggleFollow(artist?.id, e)}
                  iconName={followedArtists?.has(artist?.id) ? "UserCheck" : "UserPlus"}
                  iconPosition="left"
                  className="w-full"
                >
                  {followedArtists?.has(artist?.id) ? 'Following' : 'Follow'}
                </Button>
              </div>

              {/* Magical Hover Effect */}
              <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent"></div>
                {[...Array(6)]?.map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-1 h-1 bg-primary rounded-full animate-ping"
                    style={{
                      left: `${20 + (i * 12)}%`,
                      top: `${30 + (i * 10)}%`,
                      animationDelay: `${i * 0.3}s`,
                      animationDuration: '2s'
                    }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* View All Artists */}
        <div className="text-center">
          <Button
            variant="outline"
            size="lg"
            onClick={handleViewAllArtists}
            iconName="Users"
            iconPosition="left"
            className="magical-glow"
          >
            Discover All Artists
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedArtists;