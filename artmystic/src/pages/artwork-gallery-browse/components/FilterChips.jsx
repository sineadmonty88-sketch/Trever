import React from 'react';
import Icon from '../../../components/AppIcon';

const FilterChips = ({ activeFilters, onRemoveFilter, onClearAll }) => {
  if (!activeFilters || activeFilters?.length === 0) {
    return null;
  }

  return (
    <div className="flex items-center gap-2 px-4 py-3 overflow-x-auto scrollbar-hide">
      <div className="flex items-center gap-2 min-w-max">
        {activeFilters?.map((filter, index) => (
          <div
            key={index}
            className="flex items-center gap-2 px-3 py-1.5 bg-primary/10 border border-primary/20 rounded-full text-sm text-primary magical-glow"
          >
            <span className="whitespace-nowrap">{filter?.label}</span>
            <button
              onClick={() => onRemoveFilter(filter)}
              className="hover:bg-primary/20 rounded-full p-0.5 transition-colors duration-200"
            >
              <Icon name="X" size={14} />
            </button>
          </div>
        ))}
        
        {activeFilters?.length > 1 && (
          <button
            onClick={onClearAll}
            className="px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground border border-border rounded-full hover:bg-muted/50 transition-colors duration-200"
          >
            Clear All
          </button>
        )}
      </div>
    </div>
  );
};

export default FilterChips;