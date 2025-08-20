import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';
import Input from './Input';

const Header = () => {
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [cartCount, setCartCount] = useState(3);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [particles, setParticles] = useState([]);
  const location = useLocation();
  const navigate = useNavigate();

  // Generate magical particles
  useEffect(() => {
    const generateParticles = () => {
      const newParticles = [];
      for (let i = 0; i < 15; i++) {
        newParticles?.push({
          id: i,
          left: Math.random() * 100,
          top: Math.random() * 100,
          delay: Math.random() * 6,
          duration: 4 + Math.random() * 4,
        });
      }
      setParticles(newParticles);
    };

    generateParticles();
  }, []);

  const handleSearch = (e) => {
    e?.preventDefault();
    if (searchQuery?.trim()) {
      navigate(`/artwork-gallery-browse?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleCartClick = () => {
    // Navigate to cart or open cart modal
    console.log('Cart clicked');
  };

  const handleUserMenuToggle = () => {
    setIsUserMenuOpen(!isUserMenuOpen);
  };

  const handleProfileClick = () => {
    navigate('/user-account-dashboard');
    setIsUserMenuOpen(false);
  };

  const handleLogout = () => {
    // Handle logout logic
    console.log('Logout clicked');
    setIsUserMenuOpen(false);
  };

  return (
    <>
      {/* Magical Particles Background */}
      <div className="magical-particles">
        {particles?.map((particle) => (
          <div
            key={particle?.id}
            className="particle"
            style={{
              left: `${particle?.left}%`,
              top: `${particle?.top}%`,
              animationDelay: `${particle?.delay}s`,
              animationDuration: `${particle?.duration}s`,
            }}
          />
        ))}
      </div>
      <header className="fixed top-0 left-0 right-0 z-50 glass-morphism border-b border-border">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div 
              className="flex items-center space-x-2 cursor-pointer group"
              onClick={() => navigate('/marketplace-homepage')}
            >
              <div className="relative">
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center magical-glow group-hover:scale-110 transition-transform duration-300">
                  <Icon name="Sparkles" size={20} color="white" />
                </div>
                <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-lg blur opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
              </div>
              <span className="text-xl font-heading font-semibold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                ArtMystic
              </span>
            </div>

            {/* Search Bar */}
            <div className="hidden md:flex flex-1 max-w-md mx-8">
              <form onSubmit={handleSearch} className="relative w-full">
                <div className={`relative transition-all duration-300 ${isSearchFocused ? 'magical-glow' : ''}`}>
                  <Input
                    type="search"
                    placeholder="Search magical artworks..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e?.target?.value)}
                    onFocus={() => setIsSearchFocused(true)}
                    onBlur={() => setIsSearchFocused(false)}
                    className="w-full pl-10 pr-4 py-2 bg-card/50 border-border rounded-lg focus:border-primary/50 transition-colors duration-300"
                  />
                  <Icon 
                    name="Search" 
                    size={18} 
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
                  />
                </div>
              </form>
            </div>

            {/* Navigation Actions */}
            <div className="flex items-center space-x-4">
              {/* Mobile Search */}
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => navigate('/artwork-gallery-browse')}
              >
                <Icon name="Search" size={20} />
              </Button>

              {/* Cart */}
              <Button
                variant="ghost"
                size="icon"
                className="relative group"
                onClick={handleCartClick}
              >
                <Icon name="ShoppingBag" size={20} />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs font-medium rounded-full w-5 h-5 flex items-center justify-center magical-glow group-hover:scale-110 transition-transform duration-300">
                    {cartCount}
                  </span>
                )}
              </Button>

              {/* User Menu */}
              <div className="relative">
                <Button
                  variant="ghost"
                  size="icon"
                  className="relative group"
                  onClick={handleUserMenuToggle}
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-secondary to-primary rounded-full flex items-center justify-center magical-glow group-hover:scale-110 transition-transform duration-300">
                    <Icon name="User" size={16} color="white" />
                  </div>
                </Button>

                {/* User Dropdown */}
                {isUserMenuOpen && (
                  <div className="absolute right-0 top-12 w-48 glass-morphism rounded-lg shadow-cosmic border border-border animate-fade-in">
                    <div className="py-2">
                      <button
                        onClick={handleProfileClick}
                        className="w-full px-4 py-2 text-left text-sm text-foreground hover:bg-muted/50 transition-colors duration-200 flex items-center space-x-2"
                      >
                        <Icon name="User" size={16} />
                        <span>Profile</span>
                      </button>
                      <button
                        onClick={() => {
                          navigate('/user-account-dashboard');
                          setIsUserMenuOpen(false);
                        }}
                        className="w-full px-4 py-2 text-left text-sm text-foreground hover:bg-muted/50 transition-colors duration-200 flex items-center space-x-2"
                      >
                        <Icon name="Settings" size={16} />
                        <span>Dashboard</span>
                      </button>
                      <div className="border-t border-border my-1"></div>
                      <button
                        onClick={handleLogout}
                        className="w-full px-4 py-2 text-left text-sm text-error hover:bg-muted/50 transition-colors duration-200 flex items-center space-x-2"
                      >
                        <Icon name="LogOut" size={16} />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="md:hidden px-4 pb-4">
          <form onSubmit={handleSearch} className="relative">
            <div className={`relative transition-all duration-300 ${isSearchFocused ? 'magical-glow' : ''}`}>
              <Input
                type="search"
                placeholder="Search magical artworks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e?.target?.value)}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
                className="w-full pl-10 pr-4 py-2 bg-card/50 border-border rounded-lg focus:border-primary/50 transition-colors duration-300"
              />
              <Icon 
                name="Search" 
                size={18} 
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
              />
            </div>
          </form>
        </div>
      </header>
      {/* Click outside to close user menu */}
      {isUserMenuOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsUserMenuOpen(false)}
        />
      )}
    </>
  );
};

export default Header;