import React from 'react';
import { Uploader } from './components/Uploader';
import { FileItem } from './components/FileItem';
import { useConverter } from './hooks/useConverter';
import { Image, Play, DownloadCloud, Trash2 } from 'lucide-react';

function App() {
  const { 
    files, 
    addFiles, 
    removeFile, 
    updateFile, 
    convertFile, 
    convertAll, 
    downloadZip,
    isZipping
  } = useConverter();

  const successFilesCount = files.filter(f => f.status === 'success').length;
  const idleFilesCount = files.filter(f => f.status === 'idle' || f.status === 'error').length;

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      {/* Header */}
      <header className="mb-10 text-center">
        <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-2xl mb-4">
          <Image className="w-8 h-8 text-primary" />
        </div>
        <h1 className="text-4xl font-bold text-textPrimary tracking-tight mb-2">
          Image Converter
        </h1>
        <p className="text-textSecondary text-lg max-w-lg mx-auto">
          Fast, private, and stateless. Your files never leave your browser memory.
        </p>
      </header>

      {/* Main Content */}
      <main className="space-y-8">
        
        {/* Upload Area */}
        <section>
          <Uploader onUpload={addFiles} />
        </section>

        {/* File List */}
        {files.length > 0 && (
          <section className="bg-surface/50 rounded-2xl p-6 border border-border">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-textPrimary flex items-center gap-2">
                Files ({files.length})
              </h2>
              <div className="flex gap-3">
                {idleFilesCount > 0 && (
                  <button 
                    onClick={convertAll}
                    className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg text-sm font-medium transition-colors shadow-lg shadow-primary/25"
                  >
                    <Play className="w-4 h-4" /> Convert All
                  </button>
                )}
                {successFilesCount > 0 && (
                  <button 
                    onClick={downloadZip}
                    disabled={isZipping}
                    className="flex items-center gap-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-white rounded-lg text-sm font-medium transition-colors shadow-lg shadow-emerald-500/25 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <DownloadCloud className="w-4 h-4" /> 
                    {isZipping ? 'Zipping...' : 'Download ZIP'}
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-2">
              {files.map(file => (
                <FileItem 
                  key={file.id} 
                  file={file} 
                  updateFile={updateFile} 
                  removeFile={removeFile}
                  convertFile={convertFile}
                />
              ))}
            </div>
          </section>
        )}

      </main>
    </div>
  );
}

export default App;
