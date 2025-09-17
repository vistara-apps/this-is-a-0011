import React, { useState } from 'react';
import { FileText, Image, Video, Music, Archive, File, MoreHorizontal, Download, Share, Trash2 } from 'lucide-react';
import { FileItem } from '../types';
import SyncStatusIndicator from './SyncStatusIndicator';

interface FileBrowserProps {
  files: FileItem[];
  variant?: 'grid' | 'list';
  onFileShare: (file: FileItem) => void;
  onFileDelete: (fileId: string) => void;
}

export default function FileBrowser({ 
  files, 
  variant = 'grid',
  onFileShare,
  onFileDelete
}: FileBrowserProps) {
  const [selectedFiles, setSelectedFiles] = useState<Set<string>>(new Set());

  const getFileIcon = (fileType: string) => {
    if (fileType.startsWith('image/')) return Image;
    if (fileType.startsWith('video/')) return Video;
    if (fileType.startsWith('audio/')) return Music;
    if (fileType.includes('zip') || fileType.includes('rar')) return Archive;
    if (fileType.includes('text') || fileType.includes('document')) return FileText;
    return File;
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  const toggleFileSelection = (fileId: string) => {
    const newSelection = new Set(selectedFiles);
    if (newSelection.has(fileId)) {
      newSelection.delete(fileId);
    } else {
      newSelection.add(fileId);
    }
    setSelectedFiles(newSelection);
  };

  if (variant === 'list') {
    return (
      <div className="bg-surface rounded-lg shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-textSecondary uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-textSecondary uppercase tracking-wider">
                  Size
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-textSecondary uppercase tracking-wider">
                  Modified
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-textSecondary uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-textSecondary uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-surface divide-y divide-gray-200">
              {files.map((file) => {
                const FileIcon = getFileIcon(file.fileType);
                return (
                  <tr key={file.fileId} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-3">
                        <div className="flex-shrink-0">
                          <FileIcon className="w-8 h-8 text-gray-400" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-textPrimary">
                            {file.fileName}
                          </div>
                          <div className="text-sm text-textSecondary">
                            {file.fileType}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-textSecondary">
                      {formatFileSize(file.fileSize)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-textSecondary">
                      {formatDate(file.updatedAt)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <SyncStatusIndicator status={file.syncStatus} />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex items-center space-x-2 justify-end">
                        <button
                          onClick={() => onFileShare(file)}
                          className="text-textSecondary hover:text-primary"
                        >
                          <Share className="w-4 h-4" />
                        </button>
                        <button className="text-textSecondary hover:text-primary">
                          <Download className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onFileDelete(file.fileId)}
                          className="text-textSecondary hover:text-red-500"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
      {files.map((file) => {
        const FileIcon = getFileIcon(file.fileType);
        const isSelected = selectedFiles.has(file.fileId);
        
        return (
          <div
            key={file.fileId}
            className={`bg-surface rounded-lg shadow-card p-4 hover:shadow-lg transition-all cursor-pointer ${
              isSelected ? 'ring-2 ring-primary' : ''
            }`}
            onClick={() => toggleFileSelection(file.fileId)}
          >
            <div className="flex flex-col items-center space-y-3">
              <div className="relative">
                <FileIcon className="w-12 h-12 text-gray-400" />
                <div className="absolute -top-1 -right-1">
                  <SyncStatusIndicator status={file.syncStatus} size="sm" />
                </div>
              </div>
              
              <div className="text-center w-full">
                <h3 className="text-sm font-medium text-textPrimary truncate" title={file.fileName}>
                  {file.fileName}
                </h3>
                <p className="text-xs text-textSecondary mt-1">
                  {formatFileSize(file.fileSize)}
                </p>
                <p className="text-xs text-textSecondary">
                  {formatDate(file.updatedAt)}
                </p>
              </div>
              
              <div className="flex items-center space-x-1 w-full justify-center">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onFileShare(file);
                  }}
                  className="p-1 text-textSecondary hover:text-primary rounded"
                >
                  <Share className="w-4 h-4" />
                </button>
                <button
                  onClick={(e) => e.stopPropagation()}
                  className="p-1 text-textSecondary hover:text-primary rounded"
                >
                  <Download className="w-4 h-4" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onFileDelete(file.fileId);
                  }}
                  className="p-1 text-textSecondary hover:text-red-500 rounded"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}