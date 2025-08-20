import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Header from '../../components/ui/Header';
import TabNavigation from '../../components/ui/TabNavigation';
import WelcomeSection from './components/WelcomeSection';
import RecentPurchases from './components/RecentPurchases';
import WishlistSection from './components/WishlistSection';
import AccountStats from './components/AccountStats';
import RecentDownloads from './components/RecentDownloads';
import NotificationCenter from './components/NotificationCenter';
import RecommendedArtworks from './components/RecommendedArtworks';
import SettingsPanel from './components/SettingsPanel';
import Icon from '../../components/AppIcon';

const UserAccountDashboard = () => {
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState('overview');
  const [particles, setParticles] = useState([]);

  // Generate magical particles
  useEffect(() => {
    const generateParticles = () => {
      const newParticles = [];
      for (let i = 0; i < 30; i++) {
        newParticles?.push({
          id: i,
          left: Math.random() * 100,
          top: Math.random() * 100,
          delay: Math.random() * 8,
          duration: 6 + Math.random() * 6,
        });
      }
      setParticles(newParticles);
    };

    generateParticles();
  }, []);

  // Handle URL parameters for direct navigation
  useEffect(() => {
    const tab = searchParams?.get('tab');
    if (tab && ['overview', 'purchases', 'wishlist', 'downloads', 'notifications', 'settings']?.includes(tab)) {
      setActiveTab(tab);
    }
  }, [searchParams]);

  const dashboardTabs = [
    { id: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
    { id: 'purchases', label: 'Purchases', icon: 'ShoppingBag' },
    { id: 'wishlist', label: 'Wishlist', icon: 'Heart' },
    { id: 'downloads', label: 'Downloads', icon: 'Download' },
    { id: 'notifications', label: 'Notifications', icon: 'Bell' },
    { id: 'settings', label: 'Settings', icon: 'Settings' }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-8">
            <WelcomeSection />
            <AccountStats />
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
              <RecentPurchases />
              <WishlistSection />
            </div>
            <RecentDownloads />
            <RecommendedArtworks />
          </div>
        );
      case 'purchases':
        return (
          <div className="space-y-8">
            <RecentPurchases />
            <AccountStats />
          </div>
        );
      case 'wishlist':
        return (
          <div className="space-y-8">
            <WishlistSection />
            <RecommendedArtworks />
          </div>
        );
      case 'downloads':
        return (
          <div className="space-y-8">
            <RecentDownloads />
          </div>
        );
      case 'notifications':
        return (
          <div className="space-y-8">
            <NotificationCenter />
          </div>
        );
      case 'settings':
        return (
          <div className="space-y-8">
            <SettingsPanel />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Magical Particles Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        {particles?.map((particle) => (
          <div
            key={particle?.id}
            className="particle absolute w-1 h-1 bg-primary/20 rounded-full"
            style={{
              left: `${particle?.left}%`,
              top: `${particle?.top}%`,
              animationDelay: `${particle?.delay}s`,
              animationDuration: `${particle?.duration}s`,
            }}
          />
        ))}
      </div>
      {/* Ethereal Background Gradient */}
      <div className="fixed inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5 pointer-events-none z-0"></div>
      {/* Header */}
      <Header />
      {/* Tab Navigation */}
      <TabNavigation />
      {/* Main Content */}
      <main className="relative z-10 container mx-auto px-4 lg:px-6 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-8">
          <span>Home</span>
          <Icon name="ChevronRight" size={16} />
          <span>Account</span>
          <Icon name="ChevronRight" size={16} />
          <span className="text-foreground font-medium">Dashboard</span>
        </nav>

        {/* Dashboard Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
          <div>
            <h1 className="text-3xl lg:text-4xl font-heading font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">
              Account Dashboard
            </h1>
            <p className="text-muted-foreground">
              Manage your artworks, preferences, and account settings
            </p>
          </div>
        </div>

        {/* Dashboard Tabs - Desktop */}
        <div className="hidden lg:flex space-x-1 mb-8 p-1 bg-muted/10 rounded-lg">
          {dashboardTabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                activeTab === tab?.id
                  ? 'bg-primary text-primary-foreground magical-glow'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted/20'
              }`}
            >
              <Icon name={tab?.icon} size={18} />
              <span>{tab?.label}</span>
            </button>
          ))}
        </div>

        {/* Dashboard Tabs - Mobile */}
        <div className="lg:hidden mb-8">
          <div className="flex overflow-x-auto space-x-2 pb-2">
            {dashboardTabs?.map((tab) => (
              <button
                key={tab?.id}
                onClick={() => setActiveTab(tab?.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all duration-300 ${
                  activeTab === tab?.id
                    ? 'bg-primary text-primary-foreground magical-glow'
                    : 'text-muted-foreground hover:text-foreground bg-muted/10'
                }`}
              >
                <Icon name={tab?.icon} size={16} />
                <span className="text-sm">{tab?.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="relative">
          {renderTabContent()}
        </div>
      </main>
      {/* Footer Spacer */}
      <div className="h-20"></div>
    </div>
  );
};

export default UserAccountDashboard;