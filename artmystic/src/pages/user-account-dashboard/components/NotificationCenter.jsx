import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const NotificationCenter = () => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'new_artwork',
      title: 'New artwork from Luna Nightshade',
      message: 'Your favorite artist just released "Starlight Symphony" - a mesmerizing piece that captures the essence of cosmic harmony.',
      timestamp: '2025-08-20T10:30:00Z',
      isRead: false,
      actionUrl: '/artwork-detail-purchase?id=123',
      artist: {
        name: 'Luna Nightshade',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=50&h=50&fit=crop&crop=face'
      }
    },
    {
      id: 2,
      type: 'sale_alert',
      title: 'Flash Sale: 30% off Fantasy Collection',
      message: 'Limited time offer on all fantasy artworks. Your wishlist items are included!',
      timestamp: '2025-08-20T08:15:00Z',
      isRead: false,
      actionUrl: '/artwork-gallery-browse?category=fantasy&sale=true',
      discount: 30
    },
    {
      id: 3,
      type: 'download_ready',
      title: 'Your purchase is ready for download',
      message: 'Dragon\'s Ethereal Flame by Phoenix Stardust is now available in all formats.',
      timestamp: '2025-08-19T16:45:00Z',
      isRead: true,
      actionUrl: '/user-account-dashboard?tab=downloads',
      artwork: {
        title: 'Dragon\'s Ethereal Flame',
        thumbnail: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=50&h=50&fit=crop'
      }
    },
    {
      id: 4,
      type: 'achievement',
      title: 'Achievement Unlocked: Art Collector',
      message: 'Congratulations! You\'ve purchased 50 artworks and earned the Art Collector badge.',
      timestamp: '2025-08-19T14:20:00Z',
      isRead: true,
      badge: 'Art Collector'
    },
    {
      id: 5,
      type: 'artist_follow',
      title: 'Sage Moonweaver is now following you',
      message: 'The artist appreciated your support and decided to follow your collection journey.',
      timestamp: '2025-08-18T11:30:00Z',
      isRead: true,
      artist: {
        name: 'Sage Moonweaver',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face'
      }
    }
  ]);

  const [filter, setFilter] = useState('all');

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'new_artwork':
        return { icon: 'Palette', color: 'text-primary bg-primary/10' };
      case 'sale_alert':
        return { icon: 'Tag', color: 'text-accent bg-accent/10' };
      case 'download_ready':
        return { icon: 'Download', color: 'text-success bg-success/10' };
      case 'achievement':
        return { icon: 'Award', color: 'text-warning bg-warning/10' };
      case 'artist_follow':
        return { icon: 'UserPlus', color: 'text-secondary bg-secondary/10' };
      default:
        return { icon: 'Bell', color: 'text-muted-foreground bg-muted/10' };
    }
  };

  const getTimeAgo = (timestamp) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInHours = Math.floor((now - time) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d ago`;
    
    return time?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const markAsRead = (notificationId) => {
    setNotifications(prev =>
      prev?.map(notification =>
        notification?.id === notificationId
          ? { ...notification, isRead: true }
          : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev?.map(notification => ({ ...notification, isRead: true }))
    );
  };

  const deleteNotification = (notificationId) => {
    setNotifications(prev =>
      prev?.filter(notification => notification?.id !== notificationId)
    );
  };

  const filteredNotifications = notifications?.filter(notification => {
    if (filter === 'unread') return !notification?.isRead;
    if (filter === 'read') return notification?.isRead;
    return true;
  });

  const unreadCount = notifications?.filter(n => !n?.isRead)?.length;

  return (
    <div className="glass-morphism rounded-xl border border-border p-6 mb-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-warning to-secondary rounded-lg flex items-center justify-center magical-glow">
            <Icon name="Bell" size={18} color="white" />
          </div>
          <h2 className="text-xl font-heading font-semibold text-foreground">Notifications</h2>
          {unreadCount > 0 && (
            <span className="px-2 py-1 bg-primary text-primary-foreground text-sm font-medium rounded-full magical-glow">
              {unreadCount}
            </span>
          )}
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            iconName="CheckCheck"
            onClick={markAllAsRead}
            disabled={unreadCount === 0}
          >
            Mark All Read
          </Button>
        </div>
      </div>
      {/* Filter Tabs */}
      <div className="flex space-x-1 mb-6 p-1 bg-muted/10 rounded-lg">
        {[
          { key: 'all', label: 'All', count: notifications?.length },
          { key: 'unread', label: 'Unread', count: unreadCount },
          { key: 'read', label: 'Read', count: notifications?.length - unreadCount }
        ]?.map((tab) => (
          <button
            key={tab?.key}
            onClick={() => setFilter(tab?.key)}
            className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-all duration-300 ${
              filter === tab?.key
                ? 'bg-primary text-primary-foreground magical-glow'
                : 'text-muted-foreground hover:text-foreground hover:bg-muted/20'
            }`}
          >
            {tab?.label} ({tab?.count})
          </button>
        ))}
      </div>
      {/* Notifications List */}
      <div className="space-y-3">
        {filteredNotifications?.length === 0 ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-muted/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="Bell" size={32} className="text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium text-foreground mb-2">No notifications</h3>
            <p className="text-muted-foreground">
              {filter === 'unread' ? 'All caught up! No unread notifications.' : 'You have no notifications yet.'}
            </p>
          </div>
        ) : (
          filteredNotifications?.map((notification) => {
            const iconConfig = getNotificationIcon(notification?.type);
            
            return (
              <div
                key={notification?.id}
                className={`relative p-4 rounded-lg border transition-all duration-300 hover:border-primary/30 hover:magical-glow group ${
                  notification?.isRead
                    ? 'bg-card/20 border-border/30' :'bg-primary/5 border-primary/20'
                }`}
              >
                <div className="flex space-x-3">
                  {/* Notification Icon */}
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${iconConfig?.color}`}>
                    <Icon name={iconConfig?.icon} size={18} />
                  </div>

                  {/* Notification Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <h3 className={`font-medium truncate ${
                          notification?.isRead ? 'text-foreground' : 'text-primary'
                        }`}>
                          {notification?.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                          {notification?.message}
                        </p>
                        
                        {/* Additional Content */}
                        {notification?.artist && (
                          <div className="flex items-center space-x-2 mt-2">
                            <img
                              src={notification?.artist?.avatar}
                              alt={notification?.artist?.name}
                              className="w-6 h-6 rounded-full"
                            />
                            <span className="text-xs text-muted-foreground">
                              {notification?.artist?.name}
                            </span>
                          </div>
                        )}
                        
                        {notification?.artwork && (
                          <div className="flex items-center space-x-2 mt-2">
                            <img
                              src={notification?.artwork?.thumbnail}
                              alt={notification?.artwork?.title}
                              className="w-6 h-6 rounded object-cover"
                            />
                            <span className="text-xs text-muted-foreground">
                              {notification?.artwork?.title}
                            </span>
                          </div>
                        )}
                        
                        {notification?.badge && (
                          <div className="inline-flex items-center space-x-1 mt-2 px-2 py-1 bg-warning/10 text-warning text-xs font-medium rounded-full">
                            <Icon name="Award" size={12} />
                            <span>{notification?.badge}</span>
                          </div>
                        )}
                        
                        {notification?.discount && (
                          <div className="inline-flex items-center space-x-1 mt-2 px-2 py-1 bg-accent/10 text-accent text-xs font-medium rounded-full">
                            <Icon name="Tag" size={12} />
                            <span>{notification?.discount}% OFF</span>
                          </div>
                        )}
                      </div>
                      
                      <div className="flex items-center space-x-2 ml-3">
                        <span className="text-xs text-muted-foreground whitespace-nowrap">
                          {getTimeAgo(notification?.timestamp)}
                        </span>
                        
                        {/* Actions */}
                        <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          {!notification?.isRead && (
                            <Button
                              variant="ghost"
                              size="sm"
                              iconName="Check"
                              onClick={() => markAsRead(notification?.id)}
                              title="Mark as read"
                            />
                          )}
                          <Button
                            variant="ghost"
                            size="sm"
                            iconName="X"
                            onClick={() => deleteNotification(notification?.id)}
                            title="Delete notification"
                          />
                        </div>
                      </div>
                    </div>
                    
                    {/* Action Button */}
                    {notification?.actionUrl && (
                      <div className="mt-3">
                        <Button
                          variant="outline"
                          size="sm"
                          iconName="ArrowRight"
                          iconPosition="right"
                          onClick={() => {
                            markAsRead(notification?.id);
                            // Navigate to action URL
                            console.log('Navigate to:', notification?.actionUrl);
                          }}
                        >
                          {notification?.type === 'new_artwork' && 'View Artwork'}
                          {notification?.type === 'sale_alert' && 'Shop Sale'}
                          {notification?.type === 'download_ready' && 'Download Now'}
                          {notification?.type === 'achievement' && 'View Profile'}
                          {notification?.type === 'artist_follow' && 'View Artist'}
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
                {/* Unread Indicator */}
                {!notification?.isRead && (
                  <div className="absolute top-4 right-4 w-2 h-2 bg-primary rounded-full magical-glow"></div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default NotificationCenter;