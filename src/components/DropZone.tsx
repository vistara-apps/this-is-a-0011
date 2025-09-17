import React, { useState, useCallback } from 'react';
import { Upload, FileText } from 'lucide-react';

interface DropZoneProps {
  onFileDrop: (files: FileList) => void;
  disabled?: boolean;
}

export default function DropZone({ onFileDrop, disabled = false }: DropZoneProps) {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    if (!disabled) {
      setIsDragOver(true);
    }
  }, [disabled]);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    if (!disabled && e.dataTransfer.files.length > 0) {
      onFileDrop(e.dataTransfer.files);
    }
  }, [disabled, onFileDrop]);

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`file-drop-zone ${isDragOver ? 'drag-over' : ''} ${
        disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
      }`}
    >
      <div className="flex flex-col items-center space-y-4">
        <div className="p-4 bg-gray-100 rounded-full">
          {isDragOver ? (
            <FileText className="w-8 h-8 text-primary" />
          ) : (
            <Upload className="w-8 h-8 text-gray-400" />
          )}
        </div>
        
        <div className="text-center">
          <h3 className="text-lg font-medium text-textPrimary mb-2">
            {isDragOver ? 'Drop files here' : 'Drop files to upload'}
          </h3>
          <p className="text-textSecondary">
            Or click the upload button to browse files
          </p>
        </div>
      </div>
    </div>
  );
}