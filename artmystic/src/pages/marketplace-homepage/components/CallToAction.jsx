import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CallToAction = () => {
  const [particles, setParticles] = useState([]);
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const navigate = useNavigate();

  // Generate magical particles
  useEffect(() => {
    const generateParticles = () => {
      const newParticles = [];
      for (let i = 0; i < 30; i++) {
        newParticles?.push({
          id: i,
          left: Math.random() * 100,
          top: Math.random() * 100,
          delay: Math.random() * 10,
          duration: 8 + Math.random() * 8,
          size: 1 + Math.random() * 2,
        });
      }
      setParticles(newParticles);
    };

    generateParticles();
  }, []);

  const handleSubscribe = (e) => {
    e?.preventDefault();
    if (email?.trim()) {
      setIsSubscribed(true);
      setTimeout(() => {
        setIsSubscribed(false);
        setEmail('');
      }, 3000);
    }
  };

  const handleStartSelling = () => {
    navigate('/user-account-dashboard?tab=seller');
  };

  const handleBrowseArtworks = () => {
    navigate('/artwork-gallery-browse');
  };

  const stats = [
    { label: 'Active Artists', value: '2,500+', icon: 'Users' },
    { label: 'Artworks Sold', value: '15,000+', icon: 'ShoppingBag' },
    { label: 'Happy Collectors', value: '8,500+', icon: 'Heart' },
    { label: 'Countries Reached', value: '45+', icon: 'Globe' }
  ];

  return (
    <section className="relative py-16 lg:py-24 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10"></div>
      {/* Magical Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {particles?.map((particle) => (
          <div
            key={particle?.id}
            className="absolute rounded-full bg-gradient-to-r from-primary/30 to-secondary/30 animate-pulse"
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
      <div className="container mx-auto px-4 lg:px-6 relative z-10">
        {/* Stats Section */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats?.map((stat, index) => (
            <div
              key={index}
              className="text-center group"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 lg:w-16 lg:h-16 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300">
                <Icon name={stat?.icon} size={24} className="text-primary lg:w-8 lg:h-8" />
              </div>
              <div className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-1">
                {stat?.value}
              </div>
              <div className="text-sm text-muted-foreground">
                {stat?.label}
              </div>
            </div>
          ))}
        </div>

        {/* Main CTA Content */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-5xl font-heading font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent leading-tight">
            Join the Magical
            <br />
            Art Revolution
          </h2>
          <p className="text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Whether you're an artist ready to share your magic with the world or a collector seeking extraordinary digital masterpieces, ArtMystic is your gateway to an enchanted creative universe.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button
              variant="default"
              size="lg"
              onClick={handleStartSelling}
              iconName="Palette"
              iconPosition="left"
              className="magical-glow"
            >
              Start Selling Your Art
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={handleBrowseArtworks}
              iconName="Search"
              iconPosition="left"
            >
              Explore Artworks
            </Button>
          </div>
        </div>

        {/* Newsletter Subscription */}
        <div className="max-w-md mx-auto">
          <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 lg:p-8 border border-border magical-glow">
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-accent/20 to-primary/20 rounded-xl mb-4">
                <Icon name="Mail" size={24} className="text-accent" />
              </div>
              <h3 className="text-xl font-heading font-bold mb-2">
                Stay Enchanted
              </h3>
              <p className="text-sm text-muted-foreground">
                Get notified about new magical artworks, featured artists, and exclusive collections
              </p>
            </div>

            {!isSubscribed ? (
              <form onSubmit={handleSubscribe} className="space-y-4">
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e?.target?.value)}
                    placeholder="Enter your email address"
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:border-primary/50 focus:outline-none transition-colors duration-300"
                    required
                  />
                  <Icon 
                    name="Mail" 
                    size={18} 
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
                  />
                </div>
                <Button
                  type="submit"
                  variant="default"
                  size="lg"
                  iconName="Send"
                  iconPosition="right"
                  className="w-full"
                >
                  Subscribe to Magic
                </Button>
              </form>
            ) : (
              <div className="text-center py-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-success/20 rounded-full mb-4">
                  <Icon name="Check" size={32} className="text-success" />
                </div>
                <h4 className="text-lg font-semibold text-success mb-2">
                  Welcome to the Magic!
                </h4>
                <p className="text-sm text-muted-foreground">
                  You'll receive our enchanted newsletter with the latest artworks and artist features.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="text-center mt-12 pt-8 border-t border-border/50">
          <p className="text-sm text-muted-foreground mb-4">
            Trusted by artists and collectors worldwide
          </p>
          <div className="flex items-center justify-center space-x-6 opacity-60">
            <div className="flex items-center space-x-2">
              <Icon name="Shield" size={16} />
              <span className="text-xs">Secure Payments</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Award" size={16} />
              <span className="text-xs">Verified Artists</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Download" size={16} />
              <span className="text-xs">Instant Downloads</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;