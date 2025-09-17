export interface User {
  userId: string;
  email: string;
  storagePlan: 'free' | 'pro' | 'business';
  createdAt: Date;
}

export interface FileItem {
  fileId: string;
  userId: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  storagePath: string;
  createdAt: Date;
  updatedAt: Date;
  syncStatus: 'synced' | 'syncing' | 'error' | 'offline';
}

export interface Share {
  shareId: string;
  fileId: string;
  userId: string;
  shareToken: string;
  expiryDate: Date;
  permissions: 'read' | 'write';
  passwordProtected: boolean;
  createdAt: Date;
}

export interface Device {
  deviceId: string;
  userId: string;
  deviceName: string;
  deviceType: 'desktop' | 'mobile' | 'web';
  lastSync: Date;
  isOnline: boolean;
  ipAddress?: string;
}

export interface ShareModalData {
  file: FileItem;
  isOpen: boolean;
}