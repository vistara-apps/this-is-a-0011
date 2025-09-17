import React, { useState } from 'react';
import { Grid, List, Menu, Bell } from 'lucide-react';
import Sidebar from './components/Sidebar';
import FileBrowser from './components/FileBrowser';
import UploadButton from './components/UploadButton';
import ShareModal from './components/ShareModal';
import DeviceList from './components/DeviceList';
import DropZone from './components/DropZone';
import { useFileManager } from './hooks/useFileManager';
import { FileItem, ShareModalData } from './types';

function App() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [shareModal, setShareModal] = useState<ShareModalData>({ file: null, isOpen: false });
  const { files, isUploading, uploadFile, deleteFile } = useFileManager();

  const handleFileUpload = async (fileList: FileList) => {
    const filesArray = Array.from(fileList);
    for (const file of filesArray) {
      await uploadFile(file);
    }
  };

  const handleFileShare = (file: FileItem) => {
    setShareModal({ file, isOpen: true });
  };

  const handleCloseShareModal = () => {
    setShareModal({ file: null, isOpen: false });
  };

  return (
    <div className="h-screen flex bg-bg">
      {/* Sidebar */}
      <Sidebar collapsed={sidebarCollapsed} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-surface border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                className="p-2 text-textSecondary hover:text-textPrimary rounded-lg hover:bg-gray-100"
              >
                <Menu className="w-5 h-5" />
              </button>
              
              <div>
                <h1 className="text-xl font-semibold text-textPrimary">My Files</h1>
                <p className="text-sm text-textSecondary">
                  {files.length} files • {files.filter(f => f.syncStatus === 'synced').length} synced
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <UploadButton 
                onFileSelect={handleFileUpload}
                disabled={isUploading}
              />
              
              <div className="flex items-center bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-md transition-colors ${
                    viewMode === 'grid' ? 'bg-white shadow-sm' : 'text-textSecondary'
                  }`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-md transition-colors ${
                    viewMode === 'list' ? 'bg-white shadow-sm' : 'text-textSecondary'
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>

              <button className="p-2 text-textSecondary hover:text-textPrimary rounded-lg hover:bg-gray-100">
                <Bell className="w-5 h-5" />
              </button>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-auto">
          <div className="p-6 space-y-6">
            {/* Upload Drop Zone */}
            {files.length === 0 && (
              <DropZone 
                onFileDrop={handleFileUpload}
                disabled={isUploading}
              />
            )}

            {/* File Browser */}
            {files.length > 0 && (
              <FileBrowser
                files={files}
                variant={viewMode}
                onFileShare={handleFileShare}
                onFileDelete={deleteFile}
              />
            )}

            {/* Device List */}
            <DeviceList />
          </div>
        </div>
      </div>

      {/* Share Modal */}
      <ShareModal
        file={shareModal.file}
        isOpen={shareModal.isOpen}
        onClose={handleCloseShareModal}
      />

      {/* Upload Progress Indicator */}
      {isUploading && (
        <div className="fixed bottom-4 right-4 bg-surface rounded-lg shadow-modal p-4 border border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            <span className="text-sm font-medium text-textPrimary">Uploading files...</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;