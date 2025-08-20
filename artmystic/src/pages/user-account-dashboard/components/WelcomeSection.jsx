import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const WelcomeSection = () => {
  const [particles, setParticles] = useState([]);

  // Generate magical particles
  useEffect(() => {
    const generateParticles = () => {
      const newParticles = [];
      for (let i = 0; i < 20; i++) {
        newParticles?.push({
          id: i,
          left: Math.random() * 100,
          top: Math.random() * 100,
          delay: Math.random() * 4,
          duration: 3 + Math.random() * 3,
        });
      }
      setParticles(newParticles);
    };

    generateParticles();
  }, []);

  const userProfile = {
    name: "Elena Starweaver",
    email: "elena.starweaver@artmystic.com",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    memberSince: "March 2023",
    accountStatus: "Premium Collector",
    totalPurchases: 47,
    totalSpent: 2847.50
  };

  return (
    <div className="relative overflow-hidden glass-morphism rounded-xl border border-border p-6 lg:p-8 mb-8">
      {/* Magical Particles Background */}
      <div className="absolute inset-0 overflow-hidden">
        {particles?.map((particle) => (
          <div
            key={particle?.id}
            className="particle absolute w-1 h-1 bg-primary/40 rounded-full"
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
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 rounded-xl"></div>
      <div className="relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          {/* User Info Section */}
          <div className="flex items-center space-x-4 mb-6 lg:mb-0">
            {/* Avatar with Magical Glow */}
            <div className="relative">
              <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-full overflow-hidden magical-glow">
                <Image
                  src={userProfile?.avatar}
                  alt={userProfile?.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-full blur opacity-30 animate-pulse"></div>
              
              {/* Status Badge */}
              <div className="absolute -bottom-1 -right-1 bg-accent text-accent-foreground text-xs font-medium px-2 py-1 rounded-full magical-glow">
                <Icon name="Crown" size={12} className="inline mr-1" />
                Premium
              </div>
            </div>

            {/* User Details */}
            <div>
              <h1 className="text-2xl lg:text-3xl font-heading font-semibold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Welcome back, {userProfile?.name}
              </h1>
              <p className="text-muted-foreground text-sm lg:text-base">
                {userProfile?.accountStatus} • Member since {userProfile?.memberSince}
              </p>
              <p className="text-muted-foreground text-xs lg:text-sm">
                {userProfile?.email}
              </p>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="flex space-x-6 lg:space-x-8">
            <div className="text-center">
              <div className="text-2xl lg:text-3xl font-heading font-bold text-primary magical-glow">
                {userProfile?.totalPurchases}
              </div>
              <div className="text-xs lg:text-sm text-muted-foreground">Artworks</div>
            </div>
            <div className="text-center">
              <div className="text-2xl lg:text-3xl font-heading font-bold text-secondary magical-glow">
                ${userProfile?.totalSpent?.toLocaleString()}
              </div>
              <div className="text-xs lg:text-sm text-muted-foreground">Total Spent</div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex flex-wrap gap-3 mt-6 pt-6 border-t border-border/50">
          <button className="flex items-center space-x-2 px-4 py-2 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg transition-all duration-300 hover:scale-105 magical-glow">
            <Icon name="Edit" size={16} />
            <span className="text-sm font-medium">Edit Profile</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 bg-secondary/10 hover:bg-secondary/20 text-secondary rounded-lg transition-all duration-300 hover:scale-105 magical-glow">
            <Icon name="Settings" size={16} />
            <span className="text-sm font-medium">Settings</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 bg-accent/10 hover:bg-accent/20 text-accent rounded-lg transition-all duration-300 hover:scale-105 magical-glow">
            <Icon name="Download" size={16} />
            <span className="text-sm font-medium">Downloads</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default WelcomeSection;