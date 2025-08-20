import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ArtistProfile = ({ artist }) => {
  const navigate = useNavigate();

  const handleViewPortfolio = () => {
    navigate('/user-account-dashboard');
  };

  const handleFollowArtist = () => {
    // Handle follow functionality
    console.log('Follow artist:', artist?.name);
  };

  return (
    <div className="bg-card/50 rounded-xl border border-border p-6 magical-glow">
      <div className="flex items-start space-x-4">
        {/* Artist Avatar */}
        <div className="relative">
          <div className="w-16 h-16 rounded-full overflow-hidden border-3 border-primary/20">
            <img
              src={artist?.avatar}
              alt={artist?.name}
              className="w-full h-full object-cover"
            />
          </div>
          {artist?.isVerified && (
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-success rounded-full flex items-center justify-center border-2 border-background">
              <Icon name="Check" size={12} className="text-white" />
            </div>
          )}
        </div>

        {/* Artist Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-lg font-semibold text-foreground">{artist?.name}</h3>
              <p className="text-sm text-muted-foreground">{artist?.title}</p>
            </div>
            
            <Button
              variant="outline"
              size="sm"
              onClick={handleFollowArtist}
              iconName="UserPlus"
              iconPosition="left"
            >
              Follow
            </Button>
          </div>

          {/* Artist Stats */}
          <div className="flex items-center space-x-6 mt-3">
            <div className="flex items-center space-x-2">
              <Icon name="Users" size={16} className="text-muted-foreground" />
              <span className="text-sm font-medium">{artist?.followers}</span>
              <span className="text-sm text-muted-foreground">followers</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <Icon name="Image" size={16} className="text-muted-foreground" />
              <span className="text-sm font-medium">{artist?.artworks}</span>
              <span className="text-sm text-muted-foreground">artworks</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <Icon name="Star" size={16} className="text-accent" />
              <span className="text-sm font-medium">{artist?.rating}</span>
            </div>
          </div>

          {/* Artist Bio */}
          <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
            {artist?.bio}
          </p>

          {/* Specialties */}
          <div className="flex flex-wrap gap-2 mt-4">
            {artist?.specialties?.map((specialty, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full border border-primary/20"
              >
                {specialty}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3 mt-4">
            <Button
              variant="default"
              size="sm"
              onClick={handleViewPortfolio}
              iconName="ExternalLink"
              iconPosition="right"
              className="flex-1"
            >
              View Portfolio
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              iconName="MessageCircle"
              className="px-3"
            >
              Message
            </Button>
          </div>
        </div>
      </div>
      {/* Achievement Badges */}
      {artist?.badges && artist?.badges?.length > 0 && (
        <div className="mt-6 pt-6 border-t border-border">
          <h4 className="text-sm font-semibold mb-3">Achievements</h4>
          <div className="flex flex-wrap gap-2">
            {artist?.badges?.map((badge, index) => (
              <div
                key={index}
                className="flex items-center space-x-2 px-3 py-1 bg-accent/10 text-accent rounded-lg border border-accent/20"
                title={badge?.description}
              >
                <Icon name={badge?.icon} size={14} />
                <span className="text-xs font-medium">{badge?.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ArtistProfile;