import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';

const TabNavigation = () => {
  const [activeTab, setActiveTab] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  const navigationItems = [
    {
      id: 'discover',
      label: 'Discover',
      icon: 'Compass',
      path: '/marketplace-homepage',
      tooltip: 'Explore featured artworks and collections',
      magicalEffect: 'glow'
    },
    {
      id: 'browse',
      label: 'Browse',
      icon: 'Grid3X3',
      path: '/artwork-gallery-browse',
      tooltip: 'Browse all artworks with filters',
      magicalEffect: 'shimmer'
    },
    {
      id: 'cart',
      label: 'Cart',
      icon: 'ShoppingBag',
      path: '/cart',
      tooltip: 'View your selected artworks',
      magicalEffect: 'float'
    },
    {
      id: 'account',
      label: 'Account',
      icon: 'User',
      path: '/user-account-dashboard',
      tooltip: 'Manage your profile and purchases',
      magicalEffect: 'pulse'
    }
  ];

  // Update active tab based on current route
  useEffect(() => {
    const currentPath = location?.pathname;
    const activeItem = navigationItems?.find(item => 
      currentPath === item?.path || 
      (item?.id === 'discover' && currentPath === '/') ||
      (item?.id === 'browse' && currentPath?.includes('/artwork-'))
    );
    
    if (activeItem) {
      setActiveTab(activeItem?.id);
    }
  }, [location?.pathname]);

  const handleNavigation = (item) => {
    setActiveTab(item?.id);
    navigate(item?.path);
  };

  return (
    <>
      {/* Desktop Navigation - Top Horizontal */}
      <nav className="hidden lg:block fixed top-20 left-0 right-0 z-40">
        <div className="container mx-auto px-6">
          <div className="glass-morphism rounded-lg border border-border shadow-cosmic">
            <div className="flex items-center justify-center space-x-1 p-2">
              {navigationItems?.map((item) => (
                <button
                  key={item?.id}
                  onClick={() => handleNavigation(item)}
                  className={`
                    relative group flex items-center space-x-2 px-6 py-3 rounded-lg font-body font-medium transition-all duration-300
                    ${activeTab === item?.id 
                      ? 'bg-primary text-primary-foreground magical-glow' 
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                    }
                  `}
                  title={item?.tooltip}
                >
                  <Icon 
                    name={item?.icon} 
                    size={20} 
                    className={`transition-transform duration-300 ${
                      activeTab === item?.id ? 'scale-110' : 'group-hover:scale-105'
                    }`}
                  />
                  <span className="text-sm">{item?.label}</span>
                  
                  {/* Magical effect indicator */}
                  {activeTab === item?.id && (
                    <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-lg blur opacity-30 animate-pulse"></div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>
      {/* Mobile Navigation - Bottom Tabs */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 glass-morphism border-t border-border">
        <div className="flex items-center justify-around py-2 px-4">
          {navigationItems?.map((item) => (
            <button
              key={item?.id}
              onClick={() => handleNavigation(item)}
              className={`
                relative group flex flex-col items-center space-y-1 p-2 rounded-lg transition-all duration-300 min-w-0 flex-1
                ${activeTab === item?.id 
                  ? 'text-primary' :'text-muted-foreground hover:text-foreground'
                }
              `}
              title={item?.tooltip}
            >
              <div className={`
                relative transition-transform duration-300
                ${activeTab === item?.id ? 'scale-110' : 'group-hover:scale-105'}
              `}>
                <Icon 
                  name={item?.icon} 
                  size={22} 
                  className={activeTab === item?.id ? 'magical-glow' : ''}
                />
                
                {/* Active indicator */}
                {activeTab === item?.id && (
                  <div className="absolute -inset-2 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-full blur animate-pulse"></div>
                )}
              </div>
              
              <span className={`
                text-xs font-caption truncate w-full text-center transition-colors duration-300
                ${activeTab === item?.id ? 'text-primary font-medium' : ''}
              `}>
                {item?.label}
              </span>
              
              {/* Bottom indicator line for active tab */}
              {activeTab === item?.id && (
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-gradient-to-r from-primary to-secondary rounded-full"></div>
              )}
            </button>
          ))}
        </div>
      </nav>
      {/* Spacer for mobile navigation */}
      <div className="lg:hidden h-20"></div>
      {/* Spacer for desktop navigation */}
      <div className="hidden lg:block h-24"></div>
    </>
  );
};

export default TabNavigation;