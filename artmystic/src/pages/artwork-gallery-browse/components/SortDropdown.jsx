import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const SortDropdown = ({ currentSort, onSortChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  const sortOptions = [
    { value: 'relevance', label: 'Most Relevant', icon: 'Target' },
    { value: 'newest', label: 'Newest First', icon: 'Clock' },
    { value: 'price-low', label: 'Price: Low to High', icon: 'TrendingUp' },
    { value: 'price-high', label: 'Price: High to Low', icon: 'TrendingDown' },
    { value: 'popular', label: 'Most Popular', icon: 'Heart' },
    { value: 'rating', label: 'Highest Rated', icon: 'Star' }
  ];

  const currentOption = sortOptions?.find(option => option?.value === currentSort) || sortOptions?.[0];

  const handleSortSelect = (sortValue) => {
    onSortChange(sortValue);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-lg hover:bg-muted/50 transition-colors duration-200 min-w-max"
      >
        <Icon name={currentOption?.icon} size={16} className="text-primary" />
        <span className="text-sm font-medium">{currentOption?.label}</span>
        <Icon 
          name={isOpen ? "ChevronUp" : "ChevronDown"} 
          size={16} 
          className="text-muted-foreground transition-transform duration-200" 
        />
      </button>
      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          
          {/* Dropdown */}
          <div className="absolute top-12 right-0 w-56 glass-morphism rounded-lg border border-border shadow-cosmic z-20 animate-fade-in">
            <div className="py-2">
              {sortOptions?.map((option) => (
                <button
                  key={option?.value}
                  onClick={() => handleSortSelect(option?.value)}
                  className={`
                    w-full flex items-center gap-3 px-4 py-2 text-left text-sm transition-colors duration-200
                    ${currentSort === option?.value 
                      ? 'bg-primary/10 text-primary' :'text-foreground hover:bg-muted/50'
                    }
                  `}
                >
                  <Icon 
                    name={option?.icon} 
                    size={16} 
                    className={currentSort === option?.value ? 'text-primary' : 'text-muted-foreground'} 
                  />
                  <span>{option?.label}</span>
                  {currentSort === option?.value && (
                    <Icon name="Check" size={16} className="ml-auto text-primary" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default SortDropdown;