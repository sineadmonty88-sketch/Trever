import React from 'react';
import Icon from '../../../components/AppIcon';

const ViewToggle = ({ currentView, onViewChange }) => {
  const viewOptions = [
    { value: 'grid', icon: 'Grid3X3', label: 'Grid View' },
    { value: 'list', icon: 'List', label: 'List View' }
  ];

  return (
    <div className="flex items-center bg-card border border-border rounded-lg p-1">
      {viewOptions?.map((option) => (
        <button
          key={option?.value}
          onClick={() => onViewChange(option?.value)}
          className={`
            flex items-center justify-center w-8 h-8 rounded transition-all duration-200
            ${currentView === option?.value 
              ? 'bg-primary text-primary-foreground magical-glow' 
              : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
            }
          `}
          title={option?.label}
        >
          <Icon 
            name={option?.icon} 
            size={16} 
            className={`transition-transform duration-200 ${
              currentView === option?.value ? 'scale-110' : ''
            }`} 
          />
        </button>
      ))}
    </div>
  );
};

export default ViewToggle;