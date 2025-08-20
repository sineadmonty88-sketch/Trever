import React from 'react';

const SkeletonCard = ({ viewMode = 'grid' }) => {
  if (viewMode === 'list') {
    return (
      <div className="flex gap-4 p-4 bg-card border border-border rounded-lg animate-pulse">
        <div className="w-24 h-24 bg-muted rounded-lg flex-shrink-0" />
        <div className="flex-1 space-y-3">
          <div className="space-y-2">
            <div className="h-4 bg-muted rounded w-3/4" />
            <div className="h-3 bg-muted rounded w-1/2" />
          </div>
          <div className="flex items-center justify-between">
            <div className="h-4 bg-muted rounded w-16" />
            <div className="h-8 bg-muted rounded w-24" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden animate-pulse">
      <div className="aspect-[4/5] bg-muted" />
      <div className="p-4 space-y-3">
        <div className="space-y-2">
          <div className="h-4 bg-muted rounded w-3/4" />
          <div className="h-3 bg-muted rounded w-1/2" />
        </div>
        <div className="flex items-center justify-between">
          <div className="h-4 bg-muted rounded w-16" />
          <div className="h-3 bg-muted rounded w-12" />
        </div>
      </div>
    </div>
  );
};

export default SkeletonCard;