import React, { useState } from 'react';
import './FlyPopover.css';

// SVG Icons as React components
const BellIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M8 2C4.68629 2 2 4.68629 2 8C2 11.3137 4.68629 14 8 14C11.3137 14 14 11.3137 14 8C14 4.68629 11.3137 2 8 2ZM8 12C5.79086 12 4 10.2091 4 8C4 5.79086 5.79086 4 8 4C8.55228 4 9 4.44772 9 5C9 5.55228 8.55228 6 8 6C7.44772 6 7 6.44772 7 7C7 7.55228 7.44772 8 8 8C8.55228 8 9 8.44772 9 9C9 9.55228 8.55228 10 8 10C5.79086 10 4 8.20914 4 6C4 3.79086 5.79086 2 8 2C10.2091 2 12 3.79086 12 6C12 8.20914 10.2091 10 8 10Z" fill="#f7f7f7"/>
  </svg>
);

const MixerIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M2 8H14M8 2V14" stroke="#f7f7f7" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const DockerIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M13.5 6.5H12V5.5C12 5.22386 11.7761 5 11.5 5H10.5V3.5C10.5 3.22386 10.2761 3 10 3H9C8.72386 3 8.5 3.22386 8.5 3.5V5H7.5C7.22386 5 7 5.22386 7 5.5V6.5H5.5C5.22386 6.5 5 6.72386 5 7V8C5 8.27614 5.22386 8.5 5.5 8.5H7V9.5C7 9.77614 7.22386 10 7.5 10H8.5V11.5C8.5 11.7761 8.72386 12 9 12H10C10.2761 12 10.5 11.7761 10.5 11.5V10H11.5C11.7761 10 12 9.77614 12 9.5V8.5H13.5C13.7761 8.5 14 8.27614 14 8V7C14 6.72386 13.7761 6.5 13.5 6.5Z" fill="#ffffff"/>
  </svg>
);

const IDEIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M8 2L2 8L8 14L14 8L8 2Z" fill="#ffffff"/>
  </svg>
);

const ExternalLinkIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M12 8V12H4V8M6 6L8 8L10 6M8 8V2" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const FlyLogo = () => (
  <svg width="24" height="14" viewBox="0 0 24 14" fill="none">
    <path d="M12 2L2 12H22L12 2Z" fill="#0763ee"/>
  </svg>
);

const ArrowIcon = () => (
  <svg width="24" height="8" viewBox="0 0 24 8" fill="none">
    <path d="M12 0L24 8H0L12 0Z" fill="#1c1c1c"/>
  </svg>
);

// Switch Component
const Switch = ({ checked = false, onChange }) => {
  return (
    <div className={`switch ${checked ? 'checked' : ''}`} onClick={onChange}>
      <div className="thumb"></div>
    </div>
  );
};

// Avatar Component
const Avatar = ({ initials = "S" }) => {
  return (
    <div className="avatar">
      <span>{initials}</span>
    </div>
  );
};

// Separator Component
const Separator = () => {
  return <div className="separator"></div>;
};

const FlyPopover = () => {
  const [packageManagers, setPackageManagers] = useState([
    { id: 1, name: 'npm', enabled: true },
    { id: 2, name: 'yarn', enabled: true },
    { id: 3, name: 'pnpm', enabled: true },
  ]);

  const [ideConfigs, setIdeConfigs] = useState([
    { id: 1, name: 'VS Code', enabled: true },
    { id: 2, name: 'IntelliJ', enabled: true },
    { id: 3, name: 'Sublime', enabled: true },
  ]);

  const togglePackageManager = (id) => {
    setPackageManagers(prev => 
      prev.map(pm => 
        pm.id === id ? { ...pm, enabled: !pm.enabled } : pm
      )
    );
  };

  const toggleIDE = (id) => {
    setIdeConfigs(prev => 
      prev.map(ide => 
        ide.id === id ? { ...ide, enabled: !ide.enabled } : ide
      )
    );
  };

  return (
    <div className="fly-popover">
      {/* Header Section */}
      <div className="fly-popover-list">
        <div className="fly-popover-slot-list">
          <div className="fly-popover-slot-element">
            <div className="fly-sub-menu-row-element">
              <div className="button-container">
                <div className="flyfrog-logo">
                  <FlyLogo />
                </div>
                <div className="heading">
                  <span>Fly App</span>
                </div>
              </div>
              <div className="action-buttons">
                <div className="icon-button">
                  <div className="content-container">
                    <BellIcon />
                  </div>
                </div>
                <div className="icon-button">
                  <div className="content-container">
                    <MixerIcon />
                  </div>
                </div>
                <Avatar initials="S" />
              </div>
            </div>
          </div>
          <Separator />
        </div>
      </div>

      {/* Package Managers Section */}
      <div className="fly-popover-list">
        <div className="fly-popover-slot-list">
          <div className="fly-popover-slot-element">
            <div className="fly-sub-menu-row-element">
              <div className="button-container">
                <div className="heading">
                  <span>Package Managers</span>
                </div>
              </div>
            </div>
            <div className="fly-sub-menu-row-element subtitle">
              <div className="button-container">
                <div className="text">
                  <span>Configured to work with Fly</span>
                </div>
              </div>
            </div>
          </div>

          {packageManagers.map((pm) => (
            <div key={pm.id} className="fly-popover-slot-element">
              <div className="fly-sub-menu-row-element">
                <div className="button-container">
                  <div className="docker-icon">
                    <DockerIcon />
                  </div>
                  <div className="text">
                    <span>{pm.name}</span>
                  </div>
                </div>
                <div className="switch-container">
                  <Switch 
                    checked={pm.enabled} 
                    onChange={() => togglePackageManager(pm.id)}
                  />
                </div>
              </div>
            </div>
          ))}

          <div className="fly-popover-slot-element">
            <div className="fly-sub-menu-row-element">
              <div className="button-container">
                <div className="link">
                  <span>Show More (4)</span>
                </div>
              </div>
            </div>
            <Separator />
          </div>
        </div>
      </div>

      {/* MCP Config Section */}
      <div className="fly-popover-list">
        <div className="fly-popover-slot-list">
          <div className="fly-popover-slot-element">
            <div className="fly-sub-menu-row-element">
              <div className="button-container">
                <div className="heading">
                  <span>MCP Config</span>
                </div>
              </div>
            </div>
            <div className="fly-sub-menu-row-element subtitle">
              <div className="button-container">
                <div className="text">
                  <span>Fly MCP server added to IDE</span>
                </div>
              </div>
            </div>
          </div>

          {ideConfigs.map((ide) => (
            <div key={ide.id} className="fly-popover-slot-element">
              <div className="fly-sub-menu-row-element">
                <div className="button-container">
                  <div className="ide-icon">
                    <IDEIcon />
                  </div>
                  <div className="text">
                    <span>{ide.name}</span>
                  </div>
                </div>
                <div className="switch-container">
                  <Switch 
                    checked={ide.enabled} 
                    onChange={() => toggleIDE(ide.id)}
                  />
                </div>
              </div>
            </div>
          ))}

          <div className="fly-popover-slot-element">
            <div className="fly-sub-menu-row-element">
              <div className="button-container">
                <div className="link">
                  <span>Show More (1)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Section */}
      <div className="fly-popover-list">
        <div className="fly-popover-slot-list">
          <div className="fly-popover-slot-element">
            <Separator />
            <div className="fly-sub-menu-row-element">
              <div className="button-container">
                <div className="heading">
                  <span>Open in browser</span>
                </div>
              </div>
              <div className="action-buttons">
                <div className="icon-button dark">
                  <div className="content-container">
                    <ExternalLinkIcon />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Arrow */}
      <div className="arrow">
        <ArrowIcon />
      </div>
    </div>
  );
};

export default FlyPopover; 