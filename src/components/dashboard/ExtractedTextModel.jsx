import React from 'react';
import { useTheme } from '../../context/ThemeContext';

const ExtractedTextModal = ({ isOpen, onClose, text }) => {
  const { theme } = useTheme();
  
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className={`relative w-full max-w-2xl max-h-[80vh] rounded-lg flex flex-col ${theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white'}`}>
        {/* Header - Fixed at top */}
        <div className={`sticky top-0 flex justify-between items-center p-4 border-b ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} z-10`}>
          <h3 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            Extracted Text
          </h3>
          <button
            onClick={onClose}
            className={`p-2 hover:bg-gray-100 rounded-full ${theme === 'dark' ? 'hover:bg-gray-700' : ''}`}
          >
            ✕
          </button>
        </div>
        
        {/* Content - Scrollable area */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-4">
            <pre className={`whitespace-pre-wrap font-sans ${theme === 'dark' ? 'text-gray-200' : 'text-gray-700'}`}>
              {text || 'No text available'}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExtractedTextModal;