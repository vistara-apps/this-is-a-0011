import React, { useState, useEffect } from 'react';
import { Smartphone, Monitor, Globe, Wifi } from 'lucide-react';
import { Device } from '../types';

interface DeviceListProps {
  onDeviceSelect?: (device: Device) => void;
}

export default function DeviceList({ onDeviceSelect }: DeviceListProps) {
  const [devices, setDevices] = useState<Device[]>([]);
  const [scanning, setScanning] = useState(false);

  // Simulate device discovery
  useEffect(() => {
    const mockDevices: Device[] = [
      {
        deviceId: 'device-1',
        userId: 'user-1',
        deviceName: 'MacBook Pro',
        deviceType: 'desktop',
        lastSync: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
        isOnline: true,
        ipAddress: '192.168.1.100'
      },
      {
        deviceId: 'device-2',
        userId: 'user-1',
        deviceName: 'iPhone 13',
        deviceType: 'mobile',
        lastSync: new Date(Date.now() - 15 * 60 * 1000), // 15 minutes ago
        isOnline: true,
        ipAddress: '192.168.1.101'
      },
      {
        deviceId: 'device-3',
        userId: 'user-1',
        deviceName: 'Web Browser',
        deviceType: 'web',
        lastSync: new Date(),
        isOnline: true
      }
    ];

    setDevices(mockDevices);
  }, []);

  const startDeviceDiscovery = async () => {
    setScanning(true);
    // Simulate network scanning
    await new Promise(resolve => setTimeout(resolve, 2000));
    setScanning(false);
  };

  const getDeviceIcon = (deviceType: Device['deviceType']) => {
    switch (deviceType) {
      case 'desktop':
        return Monitor;
      case 'mobile':
        return Smartphone;
      default:
        return Globe;
    }
  };

  const formatLastSync = (date: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} min ago`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours} hr ago`;
    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays} day ago`;
  };

  return (
    <div className="bg-surface rounded-lg shadow-card p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-textPrimary">Connected Devices</h3>
        <button
          onClick={startDeviceDiscovery}
          disabled={scanning}
          className="flex items-center space-x-2 px-3 py-2 text-sm bg-primary text-white rounded-lg hover:bg-blue-600 disabled:opacity-50"
        >
          <Wifi className={`w-4 h-4 ${scanning ? 'animate-pulse' : ''}`} />
          <span>{scanning ? 'Scanning...' : 'Scan Network'}</span>
        </button>
      </div>

      <div className="space-y-3">
        {devices.map((device) => {
          const DeviceIcon = getDeviceIcon(device.deviceType);
          
          return (
            <div
              key={device.deviceId}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
              onClick={() => onDeviceSelect?.(device)}
            >
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${
                  device.isOnline ? 'bg-accent text-white' : 'bg-gray-300 text-gray-600'
                }`}>
                  <DeviceIcon className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-medium text-textPrimary">{device.deviceName}</h4>
                  <p className="text-sm text-textSecondary">
                    {device.ipAddress || 'Web'} • {formatLastSync(device.lastSync)}
                  </p>
                </div>
              </div>
              
              <div className={`w-2 h-2 rounded-full ${
                device.isOnline ? 'bg-accent' : 'bg-gray-400'
              }`} />
            </div>
          );
        })}
      </div>

      {devices.length === 0 && (
        <div className="text-center py-8 text-textSecondary">
          <Wifi className="w-12 h-12 mx-auto mb-4 text-gray-300" />
          <p>No devices found on your network</p>
          <p className="text-sm">Try scanning for available devices</p>
        </div>
      )}
    </div>
  );
}