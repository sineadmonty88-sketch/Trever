import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const TechnicalSpecs = ({ artwork }) => {
  const [expandedSections, setExpandedSections] = useState(new Set(['basic']));

  const toggleSection = (sectionId) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded?.has(sectionId)) {
      newExpanded?.delete(sectionId);
    } else {
      newExpanded?.add(sectionId);
    }
    setExpandedSections(newExpanded);
  };

  const specifications = [
    {
      id: 'basic',
      title: 'Basic Information',
      icon: 'Info',
      items: [
        { label: 'File Name', value: artwork?.fileName },
        { label: 'File Size', value: artwork?.fileSize },
        { label: 'Dimensions', value: artwork?.dimensions },
        { label: 'Resolution', value: artwork?.resolution },
        { label: 'Color Mode', value: artwork?.colorMode },
        { label: 'Created Date', value: new Date(artwork.createdDate)?.toLocaleDateString() }
      ]
    },
    {
      id: 'technical',
      title: 'Technical Details',
      icon: 'Settings',
      items: [
        { label: 'DPI', value: artwork?.dpi },
        { label: 'Color Profile', value: artwork?.colorProfile },
        { label: 'Bit Depth', value: artwork?.bitDepth },
        { label: 'Compression', value: artwork?.compression },
        { label: 'Transparency', value: artwork?.hasTransparency ? 'Yes' : 'No' },
        { label: 'Layers', value: artwork?.layers }
      ]
    },
    {
      id: 'usage',
      title: 'Usage Rights & License',
      icon: 'Shield',
      items: [
        { label: 'License Type', value: artwork?.license },
        { label: 'Commercial Use', value: artwork?.commercialUse ? 'Allowed' : 'Not Allowed' },
        { label: 'Modification', value: artwork?.modification ? 'Allowed' : 'Not Allowed' },
        { label: 'Attribution Required', value: artwork?.attributionRequired ? 'Yes' : 'No' },
        { label: 'Resale Rights', value: artwork?.resaleRights ? 'Yes' : 'No' },
        { label: 'Print Rights', value: artwork?.printRights ? 'Unlimited' : 'Limited' }
      ]
    },
    {
      id: 'metadata',
      title: 'Metadata & Tags',
      icon: 'Tag',
      items: [
        { label: 'Category', value: artwork?.category },
        { label: 'Style', value: artwork?.style },
        { label: 'Mood', value: artwork?.mood },
        { label: 'Color Palette', value: artwork?.colorPalette?.join(', ') },
        { label: 'Keywords', value: artwork?.tags?.join(', ') },
        { label: 'Software Used', value: artwork?.softwareUsed }
      ]
    }
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-heading font-semibold">Technical Specifications</h2>
      <div className="space-y-3">
        {specifications?.map((section) => (
          <div
            key={section?.id}
            className="bg-card/30 rounded-xl border border-border overflow-hidden"
          >
            {/* Section Header */}
            <button
              onClick={() => toggleSection(section?.id)}
              className="w-full px-6 py-4 flex items-center justify-between hover:bg-muted/30 transition-colors duration-200"
            >
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Icon name={section?.icon} size={18} className="text-primary" />
                </div>
                <h3 className="font-semibold text-left">{section?.title}</h3>
              </div>
              
              <Icon
                name={expandedSections?.has(section?.id) ? 'ChevronUp' : 'ChevronDown'}
                size={20}
                className="text-muted-foreground transition-transform duration-200"
              />
            </button>

            {/* Section Content */}
            {expandedSections?.has(section?.id) && (
              <div className="px-6 pb-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {section?.items?.map((item, index) => (
                    <div
                      key={index}
                      className="flex justify-between items-start py-2 border-b border-border/50 last:border-b-0"
                    >
                      <span className="text-sm text-muted-foreground font-medium">
                        {item?.label}:
                      </span>
                      <span className="text-sm text-foreground text-right max-w-[60%] break-words">
                        {item?.value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Special sections with additional content */}
                {section?.id === 'usage' && (
                  <div className="mt-4 p-4 bg-success/10 rounded-lg border border-success/20">
                    <div className="flex items-start space-x-3">
                      <Icon name="ShieldCheck" size={20} className="text-success mt-0.5" />
                      <div>
                        <h4 className="font-medium text-success mb-1">License Summary</h4>
                        <p className="text-sm text-muted-foreground">
                          This artwork comes with a {artwork?.license} license, allowing you to use it for both personal and commercial projects. You can modify, distribute, and create derivative works without additional permissions.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {section?.id === 'metadata' && artwork?.colorPalette && (
                  <div className="mt-4">
                    <h4 className="font-medium mb-2">Color Palette Preview</h4>
                    <div className="flex space-x-2">
                      {artwork?.colorPalette?.slice(0, 8)?.map((color, index) => (
                        <div
                          key={index}
                          className="w-8 h-8 rounded-lg border border-border shadow-sm"
                          style={{ backgroundColor: color }}
                          title={color}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
      {/* Download Information */}
      <div className="mt-6 p-6 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-xl border border-primary/20">
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
            <Icon name="Download" size={24} className="text-primary" />
          </div>
          
          <div className="flex-1">
            <h3 className="font-semibold mb-2">What You'll Receive</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center space-x-2">
                <Icon name="Check" size={16} className="text-success" />
                <span>High-resolution files in multiple formats ({artwork?.formats?.join(', ')})</span>
              </li>
              <li className="flex items-center space-x-2">
                <Icon name="Check" size={16} className="text-success" />
                <span>Commercial license documentation</span>
              </li>
              <li className="flex items-center space-x-2">
                <Icon name="Check" size={16} className="text-success" />
                <span>Color palette file (.ase format)</span>
              </li>
              <li className="flex items-center space-x-2">
                <Icon name="Check" size={16} className="text-success" />
                <span>Usage guidelines and best practices</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TechnicalSpecs;