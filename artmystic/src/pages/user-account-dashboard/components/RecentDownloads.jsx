import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const RecentDownloads = () => {
  const [downloadProgress, setDownloadProgress] = useState({});

  const recentDownloads = [
    {
      id: 1,
      title: "Celestial Dreams",
      artist: "Luna Nightshade",
      thumbnail: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=300&h=200&fit=crop",
      downloadDate: "2025-08-18",
      fileSize: "15.2 MB",
      formats: [
        { type: "PNG", size: "8.4 MB", resolution: "4096x3072" },
        { type: "SVG", size: "2.1 MB", resolution: "Vector" },
        { type: "PSD", size: "24.7 MB", resolution: "4096x3072" }
      ],
      downloadCount: 3,
      lastDownload: "2025-08-18T14:30:00Z"
    },
    {
      id: 2,
      title: "Mystic Forest Portal",
      artist: "Sage Moonweaver",
      thumbnail: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=200&fit=crop",
      downloadDate: "2025-08-15",
      fileSize: "22.8 MB",
      formats: [
        { type: "PNG", size: "12.3 MB", resolution: "5120x3840" },
        { type: "JPG", size: "6.8 MB", resolution: "5120x3840" },
        { type: "AI", size: "18.4 MB", resolution: "Vector" }
      ],
      downloadCount: 5,
      lastDownload: "2025-08-16T09:15:00Z"
    },
    {
      id: 3,
      title: "Dragon\'s Ethereal Flame",
      artist: "Phoenix Stardust",
      thumbnail: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=200&fit=crop",
      downloadDate: "2025-08-12",
      fileSize: "18.9 MB",
      formats: [
        { type: "PNG", size: "14.2 MB", resolution: "4800x3600" },
        { type: "SVG", size: "4.7 MB", resolution: "Vector" }
      ],
      downloadCount: 2,
      lastDownload: "2025-08-13T16:45:00Z"
    }
  ];

  const handleDownload = async (artwork, format) => {
    const downloadId = `${artwork?.id}-${format?.type}`;
    
    // Start download with progress animation
    setDownloadProgress(prev => ({ ...prev, [downloadId]: 0 }));
    
    // Simulate download progress
    for (let progress = 0; progress <= 100; progress += 10) {
      await new Promise(resolve => setTimeout(resolve, 100));
      setDownloadProgress(prev => ({ ...prev, [downloadId]: progress }));
    }
    
    // Complete download
    setTimeout(() => {
      setDownloadProgress(prev => {
        const newProgress = { ...prev };
        delete newProgress?.[downloadId];
        return newProgress;
      });
      console.log(`Downloaded: ${artwork?.title} - ${format?.type}`);
    }, 500);
  };

  const handleDownloadAll = async (artwork) => {
    for (const format of artwork?.formats) {
      await handleDownload(artwork, format);
      await new Promise(resolve => setTimeout(resolve, 200)); // Stagger downloads
    }
  };

  const getFormatIcon = (type) => {
    switch (type?.toLowerCase()) {
      case 'png': case'jpg': case'jpeg':
        return 'Image';
      case 'svg':
        return 'Layers';
      case 'psd':
        return 'FileImage';
      case 'ai':
        return 'Pen';
      default:
        return 'File';
    }
  };

  const getFormatColor = (type) => {
    switch (type?.toLowerCase()) {
      case 'png':
        return 'text-blue-400 bg-blue-400/10';
      case 'jpg': case'jpeg':
        return 'text-green-400 bg-green-400/10';
      case 'svg':
        return 'text-purple-400 bg-purple-400/10';
      case 'psd':
        return 'text-indigo-400 bg-indigo-400/10';
      case 'ai':
        return 'text-orange-400 bg-orange-400/10';
      default:
        return 'text-gray-400 bg-gray-400/10';
    }
  };

  return (
    <div className="glass-morphism rounded-xl border border-border p-6 mb-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-success to-primary rounded-lg flex items-center justify-center magical-glow">
            <Icon name="Download" size={18} color="white" />
          </div>
          <h2 className="text-xl font-heading font-semibold text-foreground">Recent Downloads</h2>
        </div>
        <Button
          variant="outline"
          size="sm"
          iconName="FolderOpen"
          iconPosition="left"
        >
          Open Folder
        </Button>
      </div>
      <div className="space-y-6">
        {recentDownloads?.map((artwork) => (
          <div
            key={artwork?.id}
            className="p-4 bg-card/30 rounded-lg border border-border/50 hover:border-primary/30 transition-all duration-300 hover:magical-glow"
          >
            {/* Artwork Header */}
            <div className="flex items-center space-x-4 mb-4">
              <div className="relative w-16 h-12 rounded-lg overflow-hidden flex-shrink-0">
                <Image
                  src={artwork?.thumbnail}
                  alt={artwork?.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
              
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-foreground truncate">{artwork?.title}</h3>
                <p className="text-sm text-muted-foreground">by {artwork?.artist}</p>
                <div className="flex items-center space-x-3 mt-1">
                  <span className="text-xs text-muted-foreground">
                    Downloaded {artwork?.downloadCount} times
                  </span>
                  <span className="text-xs text-muted-foreground">•</span>
                  <span className="text-xs text-muted-foreground">
                    Total: {artwork?.fileSize}
                  </span>
                </div>
              </div>

              <Button
                variant="outline"
                size="sm"
                iconName="Download"
                iconPosition="left"
                onClick={() => handleDownloadAll(artwork)}
              >
                Download All
              </Button>
            </div>

            {/* Format Options */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
              {artwork?.formats?.map((format) => {
                const downloadId = `${artwork?.id}-${format?.type}`;
                const isDownloading = downloadProgress?.[downloadId] !== undefined;
                let progress = downloadProgress?.[downloadId] || 0;

                return (
                  <div
                    key={format?.type}
                    className="flex items-center justify-between p-3 bg-muted/10 rounded-lg border border-border/30 hover:border-primary/20 transition-all duration-300"
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${getFormatColor(format?.type)}`}>
                        <Icon name={getFormatIcon(format?.type)} size={16} />
                      </div>
                      <div>
                        <div className="font-medium text-foreground text-sm">{format?.type}</div>
                        <div className="text-xs text-muted-foreground">
                          {format?.size} • {format?.resolution}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {isDownloading ? (
                        <div className="flex items-center space-x-2">
                          <div className="w-16 h-2 bg-muted/20 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-300 magical-glow"
                              style={{ width: `${progress}%` }}
                            ></div>
                          </div>
                          <span className="text-xs text-primary font-medium">{progress}%</span>
                        </div>
                      ) : (
                        <Button
                          variant="ghost"
                          size="sm"
                          iconName="Download"
                          onClick={() => handleDownload(artwork, format)}
                        />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Download Info */}
            <div className="flex items-center justify-between mt-4 pt-3 border-t border-border/30">
              <div className="text-xs text-muted-foreground">
                Last downloaded: {new Date(artwork.lastDownload)?.toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="RefreshCw"
                >
                  Re-download
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="Share"
                >
                  Share
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Download Tips */}
      <div className="mt-6 p-4 bg-primary/5 border border-primary/20 rounded-lg">
        <div className="flex items-start space-x-3">
          <Icon name="Info" size={16} className="text-primary mt-0.5 flex-shrink-0" />
          <div>
            <h4 className="font-medium text-primary text-sm mb-1">Download Tips</h4>
            <ul className="text-xs text-muted-foreground space-y-1">
              <li>• Files remain available for unlimited re-downloads</li>
              <li>• Choose the right format for your project needs</li>
              <li>• Vector formats (SVG, AI) are scalable without quality loss</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecentDownloads;