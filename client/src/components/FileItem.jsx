import React from 'react';
import { Download, RefreshCw, XCircle, AlertCircle, CheckCircle } from 'lucide-react';

export const FileItem = ({ file, updateFile, removeFile, convertFile }) => {
  const formats = ['webp', 'jpeg', 'png', 'avif', 'gif', 'tiff'];

  return (
    <div className="bg-surface rounded-xl p-4 flex items-center gap-4 border border-border shadow-sm">
      {/* Thumbnail */}
      <div className="w-16 h-16 rounded-lg overflow-hidden bg-background shrink-0">
        <img 
          src={file.originalUrl} 
          alt={file.name} 
          className="w-full h-full object-cover"
        />
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <h4 className="text-textPrimary font-medium truncate" title={file.name}>
          {file.name}
        </h4>
        <p className="text-sm text-textSecondary">
          {(file.size / 1024 / 1024).toFixed(2)} MB
        </p>
        
        {file.status === 'error' && (
          <p className="text-xs text-red-400 mt-1 flex items-center gap-1">
            <AlertCircle className="w-3 h-3" /> {file.errorMsg}
          </p>
        )}
      </div>

      {/* Controls */}
      <div className="flex items-center gap-3">
        <div className="flex flex-col gap-1">
          <label className="text-xs text-textSecondary uppercase tracking-wide">To Format</label>
          <select 
            value={file.targetFormat}
            onChange={(e) => updateFile(file.id, { targetFormat: e.target.value })}
            className="bg-background border border-border rounded px-2 py-1 text-sm focus:outline-none focus:border-primary text-textPrimary"
            disabled={file.status === 'converting'}
          >
            {formats.map(f => <option key={f} value={f}>{f.toUpperCase()}</option>)}
          </select>
        </div>

        {/* Quality Input (Skipping for GIF) */}
        {file.targetFormat !== 'gif' && (
          <div className="flex flex-col gap-1 w-16">
            <label className="text-xs text-textSecondary uppercase tracking-wide">Quality</label>
            <input 
              type="number" 
              min="1" 
              max="100" 
              value={file.quality}
              onChange={(e) => updateFile(file.id, { quality: e.target.value })}
              className="bg-background border border-border rounded px-2 py-1 text-sm focus:outline-none focus:border-primary text-textPrimary text-center"
              disabled={file.status === 'converting'}
            />
          </div>
        )}

        {/* Action Button */}
        <div className="flex items-center justify-center w-10">
          {file.status === 'idle' || file.status === 'error' ? (
            <button 
              onClick={() => convertFile(file.id)}
              className="p-2 bg-primary/10 text-primary hover:bg-primary hover:text-white rounded-lg transition-colors"
              title="Convert"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          ) : file.status === 'converting' ? (
            <RefreshCw className="w-5 h-5 text-primary animate-spin" />
          ) : file.status === 'success' ? (
            <a 
              href={file.convertedUrl}
              download={`converted_${file.name.substring(0, file.name.lastIndexOf('.'))}.${file.targetFormat}`}
              className="p-2 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500 hover:text-white rounded-lg transition-colors flex items-center"
              title="Download"
            >
              <Download className="w-4 h-4" />
            </a>
          ) : null}
        </div>

        {/* Remove */}
        <button 
          onClick={() => removeFile(file.id)}
          className="text-secondary hover:text-red-400 transition-colors ml-2"
          title="Remove"
        >
          <XCircle className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
