import React from 'react';
import { Check, RefreshCw, AlertCircle, WifiOff } from 'lucide-react';
import { FileItem } from '../types';

interface SyncStatusIndicatorProps {
  status: FileItem['syncStatus'];
  size?: 'sm' | 'md';
}

export default function SyncStatusIndicator({ status, size = 'sm' }: SyncStatusIndicatorProps) {
  const iconSize = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';
  
  const statusConfig = {
    synced: {
      icon: Check,
      color: 'text-accent',
      bgColor: 'bg-green-50',
      label: 'Synced'
    },
    syncing: {
      icon: RefreshCw,
      color: 'text-blue-500',
      bgColor: 'bg-blue-50',
      label: 'Syncing',
      animate: 'sync-pulse'
    },
    error: {
      icon: AlertCircle,
      color: 'text-red-500',
      bgColor: 'bg-red-50',
      label: 'Error'
    },
    offline: {
      icon: WifiOff,
      color: 'text-gray-500',
      bgColor: 'bg-gray-50',
      label: 'Offline'
    }
  };

  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <div className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full ${config.bgColor}`}>
      <Icon className={`${iconSize} ${config.color} ${config.animate || ''}`} />
      <span className={`text-xs font-medium ${config.color}`}>
        {config.label}
      </span>
    </div>
  );
}