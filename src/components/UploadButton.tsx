import React, { useRef } from 'react';
import { Upload, Plus } from 'lucide-react';

interface UploadButtonProps {
  onFileSelect: (files: FileList) => void;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
}

export default function UploadButton({ 
  onFileSelect, 
  variant = 'primary',
  disabled = false 
}: UploadButtonProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      onFileSelect(files);
    }
    // Reset input value to allow same file upload
    event.target.value = '';
  };

  const baseClasses = "flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variantClasses = {
    primary: "bg-primary text-white hover:bg-blue-600",
    secondary: "bg-gray-100 text-textPrimary hover:bg-gray-200"
  };

  return (
    <>
      <button
        onClick={handleClick}
        disabled={disabled}
        className={`${baseClasses} ${variantClasses[variant]}`}
      >
        {variant === 'primary' ? (
          <Upload className="w-4 h-4" />
        ) : (
          <Plus className="w-4 h-4" />
        )}
        <span>Upload Files</span>
      </button>
      
      <input
        ref={fileInputRef}
        type="file"
        multiple
        onChange={handleFileChange}
        className="hidden"
        accept="*/*"
      />
    </>
  );
}