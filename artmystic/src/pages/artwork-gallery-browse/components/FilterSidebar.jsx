import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterSidebar = ({ filters, onFiltersChange }) => {
  const [expandedSections, setExpandedSections] = useState({
    category: true,
    style: true,
    price: true,
    resolution: false,
    artist: false
  });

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
    },
    {
      id: 'artist',
      title: 'Featured Artists',
      icon: 'Users',
      options: [
        { value: 'elena-mystique', label: 'Elena Mystique', count: 23 },
        { value: 'cosmic-dreamer', label: 'Cosmic Dreamer', count: 18 },
        { value: 'shadow-weaver', label: 'Shadow Weaver', count: 15 },
        { value: 'aurora-painter', label: 'Aurora Painter', count: 12 },
        { value: 'digital-sage', label: 'Digital Sage', count: 9 }
      ]
    }
  ];

  const handleSectionToggle = (sectionId) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: !prev?.[sectionId]
    }));
  };

  const handleFilterChange = (sectionId, optionValue, checked) => {
    const newFilters = {
      ...filters,
      [sectionId]: checked 
        ? [...(filters?.[sectionId] || []), optionValue]
        : (filters?.[sectionId] || [])?.filter(v => v !== optionValue)
    };
    onFiltersChange(newFilters);
  };

  const getActiveFilterCount = () => {
    return Object.values(filters)?.reduce((count, arr) => count + (arr?.length || 0), 0);
  };

  return (
    <div className="w-80 bg-card border border-border rounded-lg p-6 h-fit sticky top-28">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Icon name="Filter" size={20} className="text-primary" />
          <h2 className="text-lg font-heading font-semibold">Filters</h2>
          {getActiveFilterCount() > 0 && (
            <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full magical-glow">
              {getActiveFilterCount()}
            </span>
          )}
        </div>
      </div>
      {/* Filter Sections */}
      <div className="space-y-6">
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
                      checked={(filters?.[section?.id] || [])?.includes(option?.value)}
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
    </div>
  );
};

export default FilterSidebar;