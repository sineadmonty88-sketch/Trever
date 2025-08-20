import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const AccountStats = () => {
  const [animatedValues, setAnimatedValues] = useState({
    totalPurchases: 0,
    totalSpent: 0,
    totalSavings: 0,
    favoriteArtists: 0
  });

  const targetValues = {
    totalPurchases: 47,
    totalSpent: 2847.50,
    totalSavings: 523.25,
    favoriteArtists: 12
  };

  // Animate numbers on component mount
  useEffect(() => {
    const duration = 2000; // 2 seconds
    const steps = 60; // 60 steps for smooth animation
    const stepDuration = duration / steps;

    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);

      setAnimatedValues({
        totalPurchases: Math.floor(targetValues?.totalPurchases * easeOutQuart),
        totalSpent: targetValues?.totalSpent * easeOutQuart,
        totalSavings: targetValues?.totalSavings * easeOutQuart,
        favoriteArtists: Math.floor(targetValues?.favoriteArtists * easeOutQuart)
      });

      if (currentStep >= steps) {
        clearInterval(timer);
        setAnimatedValues(targetValues);
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, []);

  const stats = [
    {
      id: 'purchases',
      label: 'Total Purchases',
      value: animatedValues?.totalPurchases,
      icon: 'ShoppingBag',
      color: 'primary',
      bgColor: 'bg-primary/10',
      textColor: 'text-primary',
      format: 'number'
    },
    {
      id: 'spent',
      label: 'Total Spent',
      value: animatedValues?.totalSpent,
      icon: 'DollarSign',
      color: 'secondary',
      bgColor: 'bg-secondary/10',
      textColor: 'text-secondary',
      format: 'currency'
    },
    {
      id: 'savings',
      label: 'Total Savings',
      value: animatedValues?.totalSavings,
      icon: 'PiggyBank',
      color: 'success',
      bgColor: 'bg-success/10',
      textColor: 'text-success',
      format: 'currency'
    },
    {
      id: 'artists',
      label: 'Favorite Artists',
      value: animatedValues?.favoriteArtists,
      icon: 'Users',
      color: 'accent',
      bgColor: 'bg-accent/10',
      textColor: 'text-accent',
      format: 'number'
    }
  ];

  const formatValue = (value, format) => {
    switch (format) {
      case 'currency':
        return `$${value?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
      case 'number':
        return value?.toLocaleString();
      default:
        return value;
    }
  };

  return (
    <div className="glass-morphism rounded-xl border border-border p-6 mb-8">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-8 h-8 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center magical-glow">
          <Icon name="BarChart3" size={18} color="white" />
        </div>
        <h2 className="text-xl font-heading font-semibold text-foreground">Account Statistics</h2>
      </div>
      {/* Desktop Grid View */}
      <div className="hidden lg:grid grid-cols-4 gap-6">
        {stats?.map((stat) => (
          <div
            key={stat?.id}
            className={`relative p-6 ${stat?.bgColor} rounded-lg border border-border/30 hover:border-${stat?.color}/30 transition-all duration-300 hover:magical-glow group overflow-hidden`}
          >
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute top-4 right-4">
                <Icon name={stat?.icon} size={48} className={stat?.textColor} />
              </div>
            </div>

            <div className="relative z-10">
              <div className="flex items-center space-x-3 mb-3">
                <div className={`w-10 h-10 ${stat?.bgColor} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <Icon name={stat?.icon} size={20} className={stat?.textColor} />
                </div>
              </div>
              
              <div className={`text-3xl font-heading font-bold ${stat?.textColor} mb-1 magical-glow`}>
                {formatValue(stat?.value, stat?.format)}
              </div>
              
              <div className="text-sm text-muted-foreground font-medium">
                {stat?.label}
              </div>
            </div>

            {/* Magical Shimmer Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
          </div>
        ))}
      </div>
      {/* Mobile Stack View */}
      <div className="lg:hidden space-y-4">
        {stats?.map((stat) => (
          <div
            key={stat?.id}
            className={`flex items-center space-x-4 p-4 ${stat?.bgColor} rounded-lg border border-border/30 hover:border-${stat?.color}/30 transition-all duration-300`}
          >
            <div className={`w-12 h-12 ${stat?.bgColor} rounded-lg flex items-center justify-center flex-shrink-0`}>
              <Icon name={stat?.icon} size={24} className={stat?.textColor} />
            </div>
            
            <div className="flex-1">
              <div className={`text-2xl font-heading font-bold ${stat?.textColor} magical-glow`}>
                {formatValue(stat?.value, stat?.format)}
              </div>
              <div className="text-sm text-muted-foreground font-medium">
                {stat?.label}
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Additional Insights */}
      <div className="mt-6 pt-6 border-t border-border/50">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 text-center">
          <div className="p-3 bg-muted/10 rounded-lg">
            <div className="text-lg font-semibold text-foreground">Premium Member</div>
            <div className="text-sm text-muted-foreground">Since March 2023</div>
          </div>
          <div className="p-3 bg-muted/10 rounded-lg">
            <div className="text-lg font-semibold text-foreground">Next Tier</div>
            <div className="text-sm text-muted-foreground">3 purchases away from Elite</div>
          </div>
          <div className="p-3 bg-muted/10 rounded-lg">
            <div className="text-lg font-semibold text-foreground">Avg. Purchase</div>
            <div className="text-sm text-muted-foreground">$60.59 per artwork</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountStats;