import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterOverlay = ({ isOpen, onClose, filters, onApplyFilters }) => {
  const [localFilters, setLocalFilters] = useState(filters);

  const filterSections = [
    {
      id: 'category',
      title: 'Category',
      icon: 'Grid3X3',
      options: [
        { value: 'digital-painting', label: 'Digital Painting', count: 234 },
        { value: 'abstract', label: 'Abstract Art', count: 189 },
        { value: 'fantasy', label: 'Fantasy Art', count: 156 },
        { value: 'portrait', label: 'Portrait', count: 98 },
        { value: 'landscape', label: 'Landscape', count: 87 },
        { value: 'concept-art', label: 'Concept Art', count: 76 }
      ]
    },
    {
      id: 'style',
      title: 'Art Style',
      icon: 'Palette',
      options: [
        { value: 'realistic', label: 'Realistic', count: 145 },
        { value: 'cartoon', label: 'Cartoon', count: 123 },
        { value: 'minimalist', label: 'Minimalist', count: 89 },
        { value: 'surreal', label: 'Surreal', count: 67 },
        { value: 'gothic', label: 'Gothic', count: 45 }
      ]
    },
    {
      id: 'price',
      title: 'Price Range',
      icon: 'DollarSign',
      options: [
        { value: '0-25', label: 'Under $25', count: 156 },
        { value: '25-50', label: '$25 - $50', count: 234 },
        { value: '50-100', label: '$50 - $100', count: 189 },
        { value: '100-250', label: '$100 - $250', count: 98 },
        { value: '250+', label: 'Over $250', count: 45 }
      ]
    },
    {
      id: 'resolution',
      title: 'Resolution',
      icon: 'Monitor',
      options: [
        { value: 'hd', label: 'HD (1920x1080)', count: 298 },
        { value: '4k', label: '4K (3840x2160)', count: 187 },
        { value: '8k', label: '8K (7680x4320)', count: 45 },
        { value: 'custom', label: 'Custom Size', count: 123 }
      ]
    }
  ];

  const [expandedSections, setExpandedSections] = useState({
    category: true,
    style: true,
    price: true,
    resolution: false
  });

  const handleSectionToggle = (sectionId) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: !prev?.[sectionId]
    }));
  };

  const handleFilterChange = (sectionId, optionValue, checked) => {
    setLocalFilters(prev => ({
      ...prev,
      [sectionId]: checked 
        ? [...(prev?.[sectionId] || []), optionValue]
        : (prev?.[sectionId] || [])?.filter(v => v !== optionValue)
    }));
  };

  const handleApply = () => {
    onApplyFilters(localFilters);
    onClose();
  };

  const handleReset = () => {
    setLocalFilters({});
  };

  const getActiveFilterCount = () => {
    return Object.values(localFilters)?.reduce((count, arr) => count + (arr?.length || 0), 0);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        onClick={onClose}
      />
      {/* Filter Panel */}
      <div className="absolute inset-x-0 top-0 bottom-0 bg-card border-l border-border animate-slide-in-right">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-heading font-semibold">Filters</h2>
            {getActiveFilterCount() > 0 && (
              <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full magical-glow">
                {getActiveFilterCount()}
              </span>
            )}
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <Icon name="X" size={20} />
          </Button>
        </div>

        {/* Filter Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {filterSections?.map((section) => (
            <div key={section?.id} className="space-y-3">
              <button
                onClick={() => handleSectionToggle(section?.id)}
                className="flex items-center justify-between w-full text-left group"
              >
                <div className="flex items-center gap-2">
                  <Icon 
                    name={section?.icon} 
                    size={18} 
                    className="text-primary group-hover:scale-110 transition-transform duration-200" 
                  />
                  <span className="font-medium">{section?.title}</span>
                </div>
                <Icon 
                  name={expandedSections?.[section?.id] ? "ChevronUp" : "ChevronDown"} 
                  size={16} 
                  className="text-muted-foreground transition-transform duration-200" 
                />
              </button>

              {expandedSections?.[section?.id] && (
                <div className="space-y-2 pl-6 animate-fade-in">
                  {section?.options?.map((option) => (
                    <div key={option?.value} className="flex items-center justify-between">
                      <Checkbox
                        label={option?.label}
                        checked={(localFilters?.[section?.id] || [])?.includes(option?.value)}
                        onChange={(e) => handleFilterChange(section?.id, option?.value, e?.target?.checked)}
                        className="flex-1"
                      />
                      <span className="text-xs text-muted-foreground ml-2">
                        {option?.count}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-border bg-card/50">
          <div className="flex gap-3">
            <Button 
              variant="outline" 
              onClick={handleReset}
              className="flex-1"
            >
              Reset
            </Button>
            <Button 
              onClick={handleApply}
              className="flex-1 magical-glow"
            >
              Apply Filters
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterOverlay;