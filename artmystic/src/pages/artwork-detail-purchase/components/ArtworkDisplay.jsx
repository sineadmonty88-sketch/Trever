import React, { useState, useEffect } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const ArtworkDisplay = ({ artwork, onImageChange }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState([]);

  // Generate magical particles for the frame
  useEffect(() => {
    const generateParticles = () => {
      const newParticles = [];
      for (let i = 0; i < 8; i++) {
        newParticles?.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          delay: Math.random() * 3,
          duration: 2 + Math.random() * 2,
        });
      }
      setParticles(newParticles);
    };

    generateParticles();
    const interval = setInterval(generateParticles, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleImageChange = (index) => {
    setCurrentImageIndex(index);
    onImageChange?.(index);
  };

  const handlePrevImage = () => {
    const newIndex = currentImageIndex > 0 ? currentImageIndex - 1 : artwork?.images?.length - 1;
    handleImageChange(newIndex);
  };

  const handleNextImage = () => {
    const newIndex = currentImageIndex < artwork?.images?.length - 1 ? currentImageIndex + 1 : 0;
    handleImageChange(newIndex);
  };

  const handleMouseMove = (e) => {
    if (!isZoomed) return;
    
    const rect = e?.currentTarget?.getBoundingClientRect();
    const x = ((e?.clientX - rect?.left) / rect?.width) * 100;
    const y = ((e?.clientY - rect?.top) / rect?.height) * 100;
    setZoomPosition({ x, y });
  };

  return (
    <div className="relative">
      {/* Magical Frame Particles */}
      <div className="absolute inset-0 pointer-events-none z-10">
        {particles?.map((particle) => (
          <div
            key={particle?.id}
            className="absolute w-1 h-1 bg-primary rounded-full opacity-60"
            style={{
              left: `${particle?.x}%`,
              top: `${particle?.y}%`,
              animation: `float ${particle?.duration}s ease-in-out infinite ${particle?.delay}s, glow 2s ease-in-out infinite`,
            }}
          />
        ))}
      </div>
      {/* Main Artwork Display */}
      <div className="relative group">
        <div className="relative overflow-hidden rounded-xl bg-card border-2 border-border magical-glow">
          {/* Magical Border Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          
          <div 
            className="relative aspect-square lg:aspect-[4/3] cursor-zoom-in"
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsZoomed(true)}
            onMouseLeave={() => setIsZoomed(false)}
          >
            <Image
              src={artwork?.images?.[currentImageIndex]}
              alt={artwork?.title}
              className={`w-full h-full object-cover transition-transform duration-300 ${
                isZoomed ? 'scale-150' : 'scale-100'
              }`}
              style={isZoomed ? {
                transformOrigin: `${zoomPosition?.x}% ${zoomPosition?.y}%`
              } : {}}
            />
            
            {/* Zoom Indicator */}
            {isZoomed && (
              <div className="absolute top-4 right-4 bg-background/80 backdrop-blur-sm rounded-lg px-3 py-1 flex items-center space-x-2 z-20">
                <Icon name="ZoomIn" size={16} className="text-primary" />
                <span className="text-sm font-medium">Zoomed</span>
              </div>
            )}
          </div>

          {/* Navigation Arrows */}
          {artwork?.images?.length > 1 && (
            <>
              <button
                onClick={handlePrevImage}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-background/80 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-background hover:scale-110 z-20"
              >
                <Icon name="ChevronLeft" size={20} className="text-foreground" />
              </button>
              
              <button
                onClick={handleNextImage}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-background/80 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-background hover:scale-110 z-20"
              >
                <Icon name="ChevronRight" size={20} className="text-foreground" />
              </button>
            </>
          )}
        </div>

        {/* Image Gallery Thumbnails */}
        {artwork?.images?.length > 1 && (
          <div className="flex space-x-3 mt-4 overflow-x-auto pb-2">
            {artwork?.images?.map((image, index) => (
              <button
                key={index}
                onClick={() => handleImageChange(index)}
                className={`flex-shrink-0 w-16 h-16 lg:w-20 lg:h-20 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                  currentImageIndex === index
                    ? 'border-primary magical-glow scale-105' :'border-border hover:border-primary/50 hover:scale-105'
                }`}
              >
                <Image
                  src={image}
                  alt={`${artwork?.title} view ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        )}

        {/* Image Counter */}
        {artwork?.images?.length > 1 && (
          <div className="absolute bottom-4 left-4 bg-background/80 backdrop-blur-sm rounded-lg px-3 py-1 z-20">
            <span className="text-sm font-medium">
              {currentImageIndex + 1} / {artwork?.images?.length}
            </span>
          </div>
        )}
      </div>
      {/* Zoom Instructions */}
      <div className="mt-4 text-center">
        <p className="text-sm text-muted-foreground flex items-center justify-center space-x-2">
          <Icon name="MousePointer2" size={16} />
          <span>Hover to zoom • Click thumbnails to switch views</span>
        </p>
      </div>
    </div>
  );
};

export default ArtworkDisplay;