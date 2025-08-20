import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import TabNavigation from '../../components/ui/TabNavigation';
import HeroSection from './components/HeroSection';
import TrendingArtworks from './components/TrendingArtworks';
import CategoryNavigation from './components/CategoryNavigation';
import FeaturedArtists from './components/FeaturedArtists';
import CallToAction from './components/CallToAction';

const MarketplaceHomepage = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [particles, setParticles] = useState([]);

  // Generate background particles
  useEffect(() => {
    const generateParticles = () => {
      const newParticles = [];
      for (let i = 0; i < 20; i++) {
        newParticles?.push({
          id: i,
          left: Math.random() * 100,
          top: Math.random() * 100,
          delay: Math.random() * 12,
          duration: 10 + Math.random() * 10,
          size: 1 + Math.random() * 2,
        });
      }
      setParticles(newParticles);
    };

    generateParticles();
    
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading magical experiences...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>ArtMystic - Discover Magical Digital Art | Digital Art Marketplace</title>
        <meta name="description" content="Explore ArtMystic's enchanted marketplace featuring stunning digital artworks from talented artists worldwide. Discover fantasy, abstract, nature, and cyberpunk art collections." />
        <meta name="keywords" content="digital art, marketplace, fantasy art, abstract art, digital paintings, art collection, artists, magical art" />
        <meta property="og:title" content="ArtMystic - Discover Magical Digital Art" />
        <meta property="og:description" content="Explore an enchanted marketplace where artists weave digital magic into breathtaking masterpieces." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="/marketplace-homepage" />
      </Helmet>
      <div className="min-h-screen bg-background relative overflow-hidden">
        {/* Global Background Particles */}
        <div className="fixed inset-0 pointer-events-none z-0">
          {particles?.map((particle) => (
            <div
              key={particle?.id}
              className="absolute rounded-full bg-gradient-to-r from-primary/20 to-secondary/20 animate-pulse"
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

        {/* Header */}
        <Header />

        {/* Tab Navigation */}
        <TabNavigation />

        {/* Main Content */}
        <main className="relative z-10">
          {/* Hero Section */}
          <HeroSection />

          {/* Trending Artworks */}
          <TrendingArtworks />

          {/* Category Navigation */}
          <CategoryNavigation />

          {/* Featured Artists */}
          <FeaturedArtists />

          {/* Call to Action */}
          <CallToAction />
        </main>

        {/* Footer */}
        <footer className="relative z-10 bg-card/30 border-t border-border mt-16">
          <div className="container mx-auto px-4 lg:px-6 py-12">
            <div className="grid md:grid-cols-4 gap-8">
              {/* Brand */}
              <div className="md:col-span-1">
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-sm">AM</span>
                  </div>
                  <span className="text-xl font-heading font-semibold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    ArtMystic
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Where digital art meets magical experiences. Discover, collect, and create in our enchanted marketplace.
                </p>
                <div className="flex space-x-3">
                  <div className="w-8 h-8 bg-muted rounded-lg flex items-center justify-center hover:bg-primary hover:text-white transition-colors duration-300 cursor-pointer">
                    <span className="text-xs font-bold">f</span>
                  </div>
                  <div className="w-8 h-8 bg-muted rounded-lg flex items-center justify-center hover:bg-primary hover:text-white transition-colors duration-300 cursor-pointer">
                    <span className="text-xs font-bold">t</span>
                  </div>
                  <div className="w-8 h-8 bg-muted rounded-lg flex items-center justify-center hover:bg-primary hover:text-white transition-colors duration-300 cursor-pointer">
                    <span className="text-xs font-bold">in</span>
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div>
                <h4 className="font-heading font-semibold mb-4">Explore</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><a href="/artwork-gallery-browse" className="hover:text-primary transition-colors duration-300">Browse Artworks</a></li>
                  <li><a href="/artwork-gallery-browse?view=artists" className="hover:text-primary transition-colors duration-300">Featured Artists</a></li>
                  <li><a href="/artwork-gallery-browse?filter=trending" className="hover:text-primary transition-colors duration-300">Trending</a></li>
                  <li><a href="/artwork-gallery-browse?category=fantasy" className="hover:text-primary transition-colors duration-300">Categories</a></li>
                </ul>
              </div>

              {/* For Artists */}
              <div>
                <h4 className="font-heading font-semibold mb-4">For Artists</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><a href="/user-account-dashboard?tab=seller" className="hover:text-primary transition-colors duration-300">Start Selling</a></li>
                  <li><a href="/user-account-dashboard" className="hover:text-primary transition-colors duration-300">Artist Dashboard</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors duration-300">Commission Guidelines</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors duration-300">Success Stories</a></li>
                </ul>
              </div>

              {/* Support */}
              <div>
                <h4 className="font-heading font-semibold mb-4">Support</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><a href="#" className="hover:text-primary transition-colors duration-300">Help Center</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors duration-300">Contact Us</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors duration-300">Privacy Policy</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors duration-300">Terms of Service</a></li>
                </ul>
              </div>
            </div>

            <div className="border-t border-border mt-8 pt-8 text-center">
              <p className="text-sm text-muted-foreground">
                © {new Date()?.getFullYear()} ArtMystic. All rights reserved. Made with ✨ for digital art lovers.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default MarketplaceHomepage;