import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SocialShare = ({ artwork, url }) => {
  const [copied, setCopied] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);

  const shareUrl = url || window.location?.href;
  const shareTitle = `Check out "${artwork?.title}" by ${artwork?.artist?.name}`;
  const shareDescription = artwork?.description?.substring(0, 150) + '...';

  const socialPlatforms = [
    {
      name: 'Twitter',
      icon: 'Twitter',
      color: 'text-blue-400',
      url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareTitle)}&url=${encodeURIComponent(shareUrl)}`,
    },
    {
      name: 'Facebook',
      icon: 'Facebook',
      color: 'text-blue-600',
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
    },
    {
      name: 'Pinterest',
      icon: 'Image',
      color: 'text-red-600',
      url: `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(shareUrl)}&media=${encodeURIComponent(artwork?.images?.[0])}&description=${encodeURIComponent(shareDescription)}`,
    },
    {
      name: 'LinkedIn',
      icon: 'Linkedin',
      color: 'text-blue-700',
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
    },
    {
      name: 'WhatsApp',
      icon: 'MessageCircle',
      color: 'text-green-600',
      url: `https://wa.me/?text=${encodeURIComponent(shareTitle + ' ' + shareUrl)}`,
    },
    {
      name: 'Telegram',
      icon: 'Send',
      color: 'text-blue-500',
      url: `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareTitle)}`,
    }
  ];

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard?.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy link:', err);
    }
  };

  const handleSocialShare = (platform) => {
    window.open(platform?.url, '_blank', 'width=600,height=400');
    setShowShareMenu(false);
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareDescription,
          url: shareUrl,
        });
      } catch (err) {
        console.error('Error sharing:', err);
      }
    } else {
      setShowShareMenu(!showShareMenu);
    }
  };

  return (
    <div className="relative">
      {/* Main Share Button */}
      <Button
        variant="outline"
        onClick={handleNativeShare}
        iconName="Share2"
        iconPosition="left"
        className="w-full lg:w-auto"
      >
        Share Artwork
      </Button>
      {/* Share Menu */}
      {showShareMenu && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setShowShareMenu(false)}
          />
          
          {/* Share Options */}
          <div className="absolute top-full left-0 right-0 lg:left-auto lg:right-0 lg:w-80 mt-2 z-50">
            <div className="glass-morphism rounded-xl border border-border shadow-cosmic p-4">
              <h3 className="font-semibold mb-4 flex items-center space-x-2">
                <Icon name="Share2" size={18} />
                <span>Share this artwork</span>
              </h3>

              {/* Social Platforms Grid */}
              <div className="grid grid-cols-3 gap-3 mb-4">
                {socialPlatforms?.map((platform) => (
                  <button
                    key={platform?.name}
                    onClick={() => handleSocialShare(platform)}
                    className="flex flex-col items-center space-y-2 p-3 rounded-lg hover:bg-muted/50 transition-colors duration-200 group"
                  >
                    <div className={`w-10 h-10 rounded-full bg-muted/50 flex items-center justify-center group-hover:scale-110 transition-transform duration-200 ${platform?.color}`}>
                      <Icon name={platform?.icon} size={20} />
                    </div>
                    <span className="text-xs font-medium">{platform?.name}</span>
                  </button>
                ))}
              </div>

              {/* Copy Link */}
              <div className="border-t border-border pt-4">
                <div className="flex items-center space-x-2">
                  <div className="flex-1 px-3 py-2 bg-muted/50 rounded-lg text-sm text-muted-foreground truncate">
                    {shareUrl}
                  </div>
                  <Button
                    variant={copied ? 'success' : 'outline'}
                    size="sm"
                    onClick={handleCopyLink}
                    iconName={copied ? 'Check' : 'Copy'}
                    className="flex-shrink-0"
                  >
                    {copied ? 'Copied!' : 'Copy'}
                  </Button>
                </div>
              </div>

              {/* QR Code Option */}
              <div className="mt-4 pt-4 border-t border-border">
                <button className="w-full flex items-center justify-center space-x-2 p-3 rounded-lg hover:bg-muted/50 transition-colors duration-200">
                  <Icon name="QrCode" size={18} />
                  <span className="text-sm font-medium">Generate QR Code</span>
                </button>
              </div>
            </div>
          </div>
        </>
      )}
      {/* Success Toast */}
      {copied && (
        <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-50">
          <div className="glass-morphism rounded-lg px-4 py-2 flex items-center space-x-2 magical-glow">
            <Icon name="Check" size={16} className="text-success" />
            <span className="text-sm font-medium">Link copied to clipboard!</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default SocialShare;