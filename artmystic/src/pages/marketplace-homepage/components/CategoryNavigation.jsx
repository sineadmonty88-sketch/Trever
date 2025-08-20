import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const CategoryNavigation = () => {
  const [hoveredCategory, setHoveredCategory] = useState(null);
  const navigate = useNavigate();

  const categories = [
    {
      id: 'fantasy',
      name: 'Fantasy',
      icon: 'Sparkles',
      count: 450,
      color: 'from-purple-500 to-pink-500',
      description: 'Magical realms and mythical creatures'
    },
    {
      id: 'abstract',
      name: 'Abstract',
      icon: 'Palette',
      count: 320,
      color: 'from-blue-500 to-cyan-500',
      description: 'Non-representational artistic expressions'
    },
    {
      id: 'nature',
      name: 'Nature',
      icon: 'Leaf',
      count: 280,
      color: 'from-green-500 to-emerald-500',
      description: 'Natural landscapes and wildlife'
    },
    {
      id: 'space',
      name: 'Space',
      icon: 'Rocket',
      count: 195,
      color: 'from-indigo-500 to-purple-500',
      description: 'Cosmic scenes and celestial bodies'
    },
    {
      id: 'cyberpunk',
      name: 'Cyberpunk',
      icon: 'Zap',
      count: 167,
      color: 'from-pink-500 to-red-500',
      description: 'Futuristic neon-lit cityscapes'
    },
    {
      id: 'portraits',
      name: 'Portraits',
      icon: 'User',
      count: 234,
      color: 'from-orange-500 to-yellow-500',
      description: 'Character studies and faces'
    },
    {
      id: 'minimalist',
      name: 'Minimalist',
      icon: 'Circle',
      count: 156,
      color: 'from-gray-500 to-slate-500',
      description: 'Clean and simple compositions'
    },
    {
      id: 'surreal',
      name: 'Surreal',
      icon: 'Eye',
      count: 189,
      color: 'from-violet-500 to-purple-500',
      description: 'Dream-like and impossible scenes'
    }
  ];

  const handleCategoryClick = (categoryId) => {
    navigate(`/artwork-gallery-browse?category=${categoryId}`);
  };

  return (
    <section className="py-12 lg:py-16 bg-gradient-to-r from-card/30 via-background to-card/30">
      <div className="container mx-auto px-4 lg:px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-secondary/10 px-4 py-2 rounded-full mb-4">
            <Icon name="Grid3X3" size={20} className="text-secondary" />
            <span className="text-sm font-medium text-secondary">Explore Categories</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-heading font-bold mb-4 bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
            Discover by Style
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Navigate through diverse artistic styles and find the perfect piece that resonates with your aesthetic vision
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
          {categories?.map((category) => (
            <div
              key={category?.id}
              className="group relative cursor-pointer"
              onMouseEnter={() => setHoveredCategory(category?.id)}
              onMouseLeave={() => setHoveredCategory(null)}
              onClick={() => handleCategoryClick(category?.id)}
            >
              {/* Floating Card */}
              <div className={`
                relative bg-gradient-to-br ${category?.color} p-6 lg:p-8 rounded-2xl 
                transform transition-all duration-500 group-hover:scale-105 group-hover:-translate-y-2
                ${hoveredCategory === category?.id ? 'magical-glow shadow-2xl' : 'shadow-lg'}
              `}>
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-2 right-2 w-16 h-16 border border-white/20 rounded-full"></div>
                  <div className="absolute bottom-2 left-2 w-8 h-8 border border-white/20 rounded-full"></div>
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 border border-white/10 rounded-full"></div>
                </div>

                {/* Content */}
                <div className="relative z-10 text-center text-white">
                  {/* Icon */}
                  <div className={`
                    inline-flex items-center justify-center w-12 h-12 lg:w-16 lg:h-16 
                    bg-white/20 rounded-xl mb-4 transition-transform duration-300
                    ${hoveredCategory === category?.id ? 'scale-110 rotate-12' : ''}
                  `}>
                    <Icon 
                      name={category?.icon} 
                      size={24} 
                      className="lg:w-8 lg:h-8" 
                    />
                  </div>

                  {/* Category Name */}
                  <h3 className="font-heading font-bold text-lg lg:text-xl mb-2">
                    {category?.name}
                  </h3>

                  {/* Count */}
                  <p className="text-sm opacity-90 mb-3">
                    {category?.count} artworks
                  </p>

                  {/* Description - Only visible on hover */}
                  <div className={`
                    transition-all duration-300 overflow-hidden
                    ${hoveredCategory === category?.id ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0'}
                  `}>
                    <p className="text-xs opacity-80 leading-relaxed">
                      {category?.description}
                    </p>
                  </div>

                  {/* Explore Button - Only visible on hover */}
                  <div className={`
                    transition-all duration-300 transform
                    ${hoveredCategory === category?.id ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}
                  `}>
                    <div className="inline-flex items-center space-x-1 bg-white/20 px-3 py-1 rounded-full text-xs font-medium mt-3">
                      <span>Explore</span>
                      <Icon name="ArrowRight" size={12} />
                    </div>
                  </div>
                </div>

                {/* Magical Particles */}
                {hoveredCategory === category?.id && (
                  <div className="absolute inset-0 pointer-events-none">
                    {[...Array(8)]?.map((_, i) => (
                      <div
                        key={i}
                        className="absolute w-1 h-1 bg-white rounded-full animate-ping"
                        style={{
                          left: `${20 + (i * 10)}%`,
                          top: `${15 + (i * 8)}%`,
                          animationDelay: `${i * 0.2}s`,
                          animationDuration: '2s'
                        }}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Shadow Effect */}
              <div className={`
                absolute inset-0 bg-gradient-to-br ${category?.color} rounded-2xl blur-xl opacity-0 
                group-hover:opacity-30 transition-opacity duration-500 -z-10
              `}></div>
            </div>
          ))}
        </div>

        {/* Browse All Categories */}
        <div className="text-center mt-12">
          <button
            onClick={() => navigate('/artwork-gallery-browse')}
            className="group inline-flex items-center space-x-2 bg-gradient-to-r from-primary to-secondary text-white px-8 py-4 rounded-xl font-medium transition-all duration-300 hover:scale-105 magical-glow"
          >
            <Icon name="Grid3X3" size={20} />
            <span>Browse All Categories</span>
            <Icon 
              name="ArrowRight" 
              size={20} 
              className="group-hover:translate-x-1 transition-transform duration-300" 
            />
          </button>
        </div>
      </div>
    </section>
  );
};

export default CategoryNavigation;