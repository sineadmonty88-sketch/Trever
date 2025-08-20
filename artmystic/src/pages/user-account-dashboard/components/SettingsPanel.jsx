import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const SettingsPanel = () => {
  const [settings, setSettings] = useState({
    // Profile Settings
    displayName: 'Elena Starweaver',
    email: 'elena.starweaver@artmystic.com',
    bio: 'Passionate collector of mystical and fantasy digital art. Always seeking pieces that transport me to otherworldly realms.',
    
    // Privacy Settings
    profileVisibility: 'public',
    showPurchaseHistory: false,
    showWishlist: true,
    allowArtistContact: true,
    
    // Notification Settings
    emailNotifications: {
      newArtworks: true,
      salesAlerts: true,
      artistUpdates: true,
      orderUpdates: true,
      newsletter: false
    },
    pushNotifications: {
      newArtworks: false,
      salesAlerts: true,
      artistUpdates: false,
      orderUpdates: true
    },
    
    // Theme Settings
    theme: 'dark',
    language: 'en',
    currency: 'USD',
    
    // Download Settings
    defaultFormat: 'PNG',
    autoDownload: false,
    downloadLocation: 'Downloads/ArtMystic'
  });

  const [activeSection, setActiveSection] = useState('profile');
  const [isLoading, setIsLoading] = useState(false);

  const handleSettingChange = (section, key, value) => {
    setSettings(prev => ({
      ...prev,
      [section]: {
        ...prev?.[section],
        [key]: value
      }
    }));
  };

  const handleDirectChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSaveSettings = async () => {
    setIsLoading(true);
    // Mock save functionality
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsLoading(false);
    console.log('Settings saved:', settings);
  };

  const settingSections = [
    { id: 'profile', label: 'Profile', icon: 'User' },
    { id: 'privacy', label: 'Privacy', icon: 'Shield' },
    { id: 'notifications', label: 'Notifications', icon: 'Bell' },
    { id: 'appearance', label: 'Appearance', icon: 'Palette' },
    { id: 'downloads', label: 'Downloads', icon: 'Download' }
  ];

  return (
    <div className="glass-morphism rounded-xl border border-border p-6 mb-8">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-8 h-8 bg-gradient-to-br from-secondary to-accent rounded-lg flex items-center justify-center magical-glow">
          <Icon name="Settings" size={18} color="white" />
        </div>
        <h2 className="text-xl font-heading font-semibold text-foreground">Account Settings</h2>
      </div>
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Settings Navigation */}
        <div className="lg:w-64 flex-shrink-0">
          <div className="space-y-1">
            {settingSections?.map((section) => (
              <button
                key={section?.id}
                onClick={() => setActiveSection(section?.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all duration-300 ${
                  activeSection === section?.id
                    ? 'bg-primary text-primary-foreground magical-glow'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted/20'
                }`}
              >
                <Icon name={section?.icon} size={18} />
                <span className="font-medium">{section?.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Settings Content */}
        <div className="flex-1">
          {/* Profile Settings */}
          {activeSection === 'profile' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-4">Profile Information</h3>
                <div className="space-y-4">
                  <Input
                    label="Display Name"
                    type="text"
                    value={settings?.displayName}
                    onChange={(e) => handleDirectChange('displayName', e?.target?.value)}
                    description="This is how your name will appear to other users"
                  />
                  
                  <Input
                    label="Email Address"
                    type="email"
                    value={settings?.email}
                    onChange={(e) => handleDirectChange('email', e?.target?.value)}
                    description="Used for account notifications and login"
                  />
                  
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Bio</label>
                    <textarea
                      value={settings?.bio}
                      onChange={(e) => handleDirectChange('bio', e?.target?.value)}
                      className="w-full px-3 py-2 bg-input border border-border rounded-lg focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-colors duration-300 text-foreground placeholder-muted-foreground resize-none"
                      rows={3}
                      placeholder="Tell others about your art interests..."
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      Brief description of your art preferences and collecting style
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-border/50">
                <h4 className="text-md font-medium text-foreground mb-3">Profile Actions</h4>
                <div className="flex flex-wrap gap-3">
                  <Button variant="outline" iconName="Camera" iconPosition="left">
                    Change Avatar
                  </Button>
                  <Button variant="outline" iconName="Key" iconPosition="left">
                    Change Password
                  </Button>
                  <Button variant="outline" iconName="Download" iconPosition="left">
                    Export Data
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Privacy Settings */}
          {activeSection === 'privacy' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-4">Privacy Controls</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Profile Visibility</label>
                    <select
                      value={settings?.profileVisibility}
                      onChange={(e) => handleDirectChange('profileVisibility', e?.target?.value)}
                      className="w-full px-3 py-2 bg-input border border-border rounded-lg focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-colors duration-300 text-foreground"
                    >
                      <option value="public">Public - Anyone can view</option>
                      <option value="collectors">Collectors Only - Verified users</option>
                      <option value="private">Private - Only you</option>
                    </select>
                  </div>

                  <div className="space-y-3">
                    <Checkbox
                      label="Show Purchase History"
                      description="Allow others to see artworks you've purchased"
                      checked={settings?.showPurchaseHistory}
                      onChange={(e) => handleDirectChange('showPurchaseHistory', e?.target?.checked)}
                    />
                    
                    <Checkbox
                      label="Show Wishlist"
                      description="Make your wishlist visible to other collectors"
                      checked={settings?.showWishlist}
                      onChange={(e) => handleDirectChange('showWishlist', e?.target?.checked)}
                    />
                    
                    <Checkbox
                      label="Allow Artist Contact"
                      description="Let artists send you messages about their work"
                      checked={settings?.allowArtistContact}
                      onChange={(e) => handleDirectChange('allowArtistContact', e?.target?.checked)}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Notification Settings */}
          {activeSection === 'notifications' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-4">Email Notifications</h3>
                <div className="space-y-3">
                  <Checkbox
                    label="New Artworks"
                    description="Get notified when artists you follow release new work"
                    checked={settings?.emailNotifications?.newArtworks}
                    onChange={(e) => handleSettingChange('emailNotifications', 'newArtworks', e?.target?.checked)}
                  />
                  
                  <Checkbox
                    label="Sales Alerts"
                    description="Receive notifications about sales and special offers"
                    checked={settings?.emailNotifications?.salesAlerts}
                    onChange={(e) => handleSettingChange('emailNotifications', 'salesAlerts', e?.target?.checked)}
                  />
                  
                  <Checkbox
                    label="Artist Updates"
                    description="Updates from artists you follow or have purchased from"
                    checked={settings?.emailNotifications?.artistUpdates}
                    onChange={(e) => handleSettingChange('emailNotifications', 'artistUpdates', e?.target?.checked)}
                  />
                  
                  <Checkbox
                    label="Order Updates"
                    description="Important updates about your purchases and downloads"
                    checked={settings?.emailNotifications?.orderUpdates}
                    onChange={(e) => handleSettingChange('emailNotifications', 'orderUpdates', e?.target?.checked)}
                  />
                  
                  <Checkbox
                    label="Newsletter"
                    description="Monthly newsletter with featured artworks and platform updates"
                    checked={settings?.emailNotifications?.newsletter}
                    onChange={(e) => handleSettingChange('emailNotifications', 'newsletter', e?.target?.checked)}
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-border/50">
                <h4 className="text-md font-medium text-foreground mb-3">Push Notifications</h4>
                <div className="space-y-3">
                  <Checkbox
                    label="New Artworks"
                    description="Browser notifications for new releases"
                    checked={settings?.pushNotifications?.newArtworks}
                    onChange={(e) => handleSettingChange('pushNotifications', 'newArtworks', e?.target?.checked)}
                  />
                  
                  <Checkbox
                    label="Sales Alerts"
                    description="Instant notifications for flash sales"
                    checked={settings?.pushNotifications?.salesAlerts}
                    onChange={(e) => handleSettingChange('pushNotifications', 'salesAlerts', e?.target?.checked)}
                  />
                  
                  <Checkbox
                    label="Order Updates"
                    description="Real-time updates about your orders"
                    checked={settings?.pushNotifications?.orderUpdates}
                    onChange={(e) => handleSettingChange('pushNotifications', 'orderUpdates', e?.target?.checked)}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Appearance Settings */}
          {activeSection === 'appearance' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-4">Display Preferences</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Theme</label>
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { value: 'dark', label: 'Dark', icon: 'Moon' },
                        { value: 'light', label: 'Light', icon: 'Sun' },
                        { value: 'auto', label: 'Auto', icon: 'Monitor' }
                      ]?.map((theme) => (
                        <button
                          key={theme?.value}
                          onClick={() => handleDirectChange('theme', theme?.value)}
                          className={`flex flex-col items-center space-y-2 p-4 rounded-lg border transition-all duration-300 ${
                            settings?.theme === theme?.value
                              ? 'border-primary bg-primary/10 text-primary' :'border-border hover:border-primary/30 text-muted-foreground hover:text-foreground'
                          }`}
                        >
                          <Icon name={theme?.icon} size={24} />
                          <span className="text-sm font-medium">{theme?.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Language</label>
                    <select
                      value={settings?.language}
                      onChange={(e) => handleDirectChange('language', e?.target?.value)}
                      className="w-full px-3 py-2 bg-input border border-border rounded-lg focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-colors duration-300 text-foreground"
                    >
                      <option value="en">English</option>
                      <option value="es">Español</option>
                      <option value="fr">Français</option>
                      <option value="de">Deutsch</option>
                      <option value="ja">日本語</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Currency</label>
                    <select
                      value={settings?.currency}
                      onChange={(e) => handleDirectChange('currency', e?.target?.value)}
                      className="w-full px-3 py-2 bg-input border border-border rounded-lg focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-colors duration-300 text-foreground"
                    >
                      <option value="USD">USD - US Dollar</option>
                      <option value="EUR">EUR - Euro</option>
                      <option value="GBP">GBP - British Pound</option>
                      <option value="JPY">JPY - Japanese Yen</option>
                      <option value="CAD">CAD - Canadian Dollar</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Download Settings */}
          {activeSection === 'downloads' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-4">Download Preferences</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Default Format</label>
                    <select
                      value={settings?.defaultFormat}
                      onChange={(e) => handleDirectChange('defaultFormat', e?.target?.value)}
                      className="w-full px-3 py-2 bg-input border border-border rounded-lg focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-colors duration-300 text-foreground"
                    >
                      <option value="PNG">PNG - High Quality</option>
                      <option value="JPG">JPG - Smaller Size</option>
                      <option value="SVG">SVG - Vector Format</option>
                      <option value="PSD">PSD - Photoshop</option>
                    </select>
                    <p className="text-xs text-muted-foreground mt-1">
                      Default format for quick downloads
                    </p>
                  </div>

                  <Input
                    label="Download Location"
                    type="text"
                    value={settings?.downloadLocation}
                    onChange={(e) => handleDirectChange('downloadLocation', e?.target?.value)}
                    description="Folder path where downloads will be saved"
                  />

                  <Checkbox
                    label="Auto Download After Purchase"
                    description="Automatically start downloading purchased artworks"
                    checked={settings?.autoDownload}
                    onChange={(e) => handleDirectChange('autoDownload', e?.target?.checked)}
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-border/50">
                <h4 className="text-md font-medium text-foreground mb-3">Storage Management</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-muted/10 rounded-lg">
                    <div>
                      <div className="font-medium text-foreground">Total Downloads</div>
                      <div className="text-sm text-muted-foreground">47 artworks, 1.2 GB</div>
                    </div>
                    <Button variant="outline" size="sm" iconName="FolderOpen">
                      Open Folder
                    </Button>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-muted/10 rounded-lg">
                    <div>
                      <div className="font-medium text-foreground">Cache Size</div>
                      <div className="text-sm text-muted-foreground">156 MB of temporary files</div>
                    </div>
                    <Button variant="outline" size="sm" iconName="Trash2">
                      Clear Cache
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Save Button */}
          <div className="flex items-center justify-end space-x-3 pt-6 border-t border-border/50 mt-8">
            <Button
              variant="outline"
              onClick={() => {
                // Reset to default values
                console.log('Settings reset');
              }}
            >
              Reset to Default
            </Button>
            <Button
              variant="default"
              loading={isLoading}
              iconName="Save"
              iconPosition="left"
              onClick={handleSaveSettings}
            >
              Save Changes
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;