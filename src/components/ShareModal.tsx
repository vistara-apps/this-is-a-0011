import React, { useState } from 'react';
import { X, Copy, Clock, Lock, Globe, Check } from 'lucide-react';
import { FileItem, Share } from '../types';
import { v4 as uuidv4 } from 'uuid';

interface ShareModalProps {
  file: FileItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ShareModal({ file, isOpen, onClose }: ShareModalProps) {
  const [linkGenerated, setLinkGenerated] = useState(false);
  const [shareLink, setShareLink] = useState('');
  const [expiryDays, setExpiryDays] = useState(7);
  const [passwordProtected, setPasswordProtected] = useState(false);
  const [password, setPassword] = useState('');
  const [permissions, setPermissions] = useState<'read' | 'write'>('read');
  const [linkCopied, setLinkCopied] = useState(false);

  if (!isOpen || !file) return null;

  const generateShareLink = () => {
    const shareToken = uuidv4();
    const baseUrl = window.location.origin;
    const link = `${baseUrl}/share/${shareToken}`;
    setShareLink(link);
    setLinkGenerated(true);

    // Create share record (in real app, this would be saved to backend)
    const share: Share = {
      shareId: uuidv4(),
      fileId: file.fileId,
      userId: file.userId,
      shareToken,
      expiryDate: new Date(Date.now() + expiryDays * 24 * 60 * 60 * 1000),
      permissions,
      passwordProtected,
      createdAt: new Date()
    };

    console.log('Share created:', share);
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(shareLink);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy link:', err);
    }
  };

  const handleClose = () => {
    setLinkGenerated(false);
    setShareLink('');
    setLinkCopied(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-surface rounded-lg shadow-modal w-full max-w-md">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-textPrimary">Share File</h2>
          <button
            onClick={handleClose}
            className="text-textSecondary hover:text-textPrimary"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* File Info */}
          <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Globe className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-medium text-textPrimary">{file.fileName}</h3>
              <p className="text-sm text-textSecondary">
                {(file.fileSize / (1024 * 1024)).toFixed(2)} MB
              </p>
            </div>
          </div>

          {!linkGenerated ? (
            <>
              {/* Share Settings */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-textPrimary mb-2">
                    Link Expiry
                  </label>
                  <select
                    value={expiryDays}
                    onChange={(e) => setExpiryDays(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    <option value={1}>1 day</option>
                    <option value={7}>7 days</option>
                    <option value={30}>30 days</option>
                    <option value={365}>1 year</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-textPrimary mb-2">
                    Permissions
                  </label>
                  <select
                    value={permissions}
                    onChange={(e) => setPermissions(e.target.value as 'read' | 'write')}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    <option value="read">View only</option>
                    <option value="write">View and edit</option>
                  </select>
                </div>

                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-textPrimary">
                    Password Protection
                  </label>
                  <button
                    onClick={() => setPasswordProtected(!passwordProtected)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      passwordProtected ? 'bg-primary' : 'bg-gray-200'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        passwordProtected ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                {passwordProtected && (
                  <div>
                    <label className="block text-sm font-medium text-textPrimary mb-2">
                      Password
                    </label>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter password"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                )}
              </div>

              {/* Generate Button */}
              <button
                onClick={generateShareLink}
                className="w-full bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors font-medium"
              >
                Generate Share Link
              </button>
            </>
          ) : (
            <>
              {/* Generated Link */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-textPrimary mb-2">
                    Share Link
                  </label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="text"
                      value={shareLink}
                      readOnly
                      className="flex-1 px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm"
                    />
                    <button
                      onClick={copyToClipboard}
                      className="px-3 py-2 bg-primary text-white rounded-lg hover:bg-blue-600 transition-colors"
                    >
                      {linkCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                  {linkCopied && (
                    <p className="text-sm text-accent mt-1">Link copied to clipboard!</p>
                  )}
                </div>

                {/* Link Details */}
                <div className="bg-gray-50 rounded-lg p-3 space-y-2">
                  <div className="flex items-center space-x-2 text-sm text-textSecondary">
                    <Clock className="w-4 h-4" />
                    <span>Expires in {expiryDays} {expiryDays === 1 ? 'day' : 'days'}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-textSecondary">
                    <Globe className="w-4 h-4" />
                    <span>
                      {permissions === 'read' ? 'View only' : 'View and edit'} permissions
                    </span>
                  </div>
                  {passwordProtected && (
                    <div className="flex items-center space-x-2 text-sm text-textSecondary">
                      <Lock className="w-4 h-4" />
                      <span>Password protected</span>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}