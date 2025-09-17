import { useState, useCallback } from 'react';
import { FileItem } from '../types';
import { v4 as uuidv4 } from 'uuid';

export function useFileManager() {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [isUploading, setIsUploading] = useState(false);

  const uploadFile = useCallback(async (file: File): Promise<FileItem> => {
    setIsUploading(true);
    
    // Simulate upload delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newFile: FileItem = {
      fileId: uuidv4(),
      userId: 'user-1',
      fileName: file.name,
      fileType: file.type || 'application/octet-stream',
      fileSize: file.size,
      storagePath: `/files/${file.name}`,
      createdAt: new Date(),
      updatedAt: new Date(),
      syncStatus: 'syncing'
    };

    setFiles(prev => [...prev, newFile]);
    
    // Simulate sync completion
    setTimeout(() => {
      setFiles(prev => prev.map(f => 
        f.fileId === newFile.fileId ? { ...f, syncStatus: 'synced' } : f
      ));
    }, 2000);
    
    setIsUploading(false);
    return newFile;
  }, []);

  const deleteFile = useCallback((fileId: string) => {
    setFiles(prev => prev.filter(f => f.fileId !== fileId));
  }, []);

  const updateSyncStatus = useCallback((fileId: string, status: FileItem['syncStatus']) => {
    setFiles(prev => prev.map(f => 
      f.fileId === fileId ? { ...f, syncStatus: status } : f
    ));
  }, []);

  return {
    files,
    isUploading,
    uploadFile,
    deleteFile,
    updateSyncStatus
  };
}