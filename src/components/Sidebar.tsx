import React from 'react';
import { Folder, Cloud, Smartphone, Monitor, Settings, HardDrive } from 'lucide-react';

interface SidebarProps {
  collapsed?: boolean;
}

export default function Sidebar({ collapsed = false }: SidebarProps) {
  const menuItems = [
    { icon: Folder, label: 'My Files', active: true },
    { icon: Cloud, label: 'Cloud Storage', active: false },
    { icon: Smartphone, label: 'Mobile Sync', active: false },
    { icon: Monitor, label: 'Desktop Sync', active: false },
    { icon: HardDrive, label: 'Local Network', active: false },
    { icon: Settings, label: 'Settings', active: false },
  ];

  return (
    <div className={`bg-surface shadow-card transition-all duration-300 ${
      collapsed ? 'w-16' : 'w-64'
    } h-full flex flex-col`}>
      {/* Header */}
      <div className="p-4 border-b border-gray-100">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Cloud className="w-5 h-5 text-white" />
          </div>
          {!collapsed && (
            <h1 className="text-lg font-semibold text-textPrimary">SyncSphere</h1>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item, index) => (
            <li key={index}>
              <button className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                item.active 
                  ? 'bg-primary text-white' 
                  : 'text-textSecondary hover:bg-gray-50 hover:text-textPrimary'
              }`}>
                <item.icon className="w-5 h-5 flex-shrink-0" />
                {!collapsed && <span className="text-sm font-medium">{item.label}</span>}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Storage Usage */}
      {!collapsed && (
        <div className="p-4 border-t border-gray-100">
          <div className="bg-gray-50 rounded-lg p-3">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-textSecondary">Storage</span>
              <span className="text-sm font-medium text-textPrimary">2.3GB / 5GB</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-primary h-2 rounded-full" style={{ width: '46%' }}></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}