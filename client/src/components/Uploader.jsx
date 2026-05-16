import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud } from 'lucide-react';

export const Uploader = ({ onUpload }) => {
  const onDrop = useCallback(acceptedFiles => {
    onUpload(acceptedFiles);
  }, [onUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.webp', '.avif', '.gif', '.tiff', '.heic', '.heif']
    },
    maxSize: 5 * 1024 * 1024, // 5MB limit
  });

  return (
    <div 
      {...getRootProps()} 
      className={`border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-colors duration-200 ease-in-out flex flex-col items-center justify-center min-h-[200px]
        ${isDragActive ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/50 hover:bg-surface/50'}`}
    >
      <input {...getInputProps()} />
      <UploadCloud className={`w-12 h-12 mb-4 ${isDragActive ? 'text-primary' : 'text-secondary'}`} />
      <p className="text-lg font-medium text-textPrimary">
        {isDragActive ? "Drop the files here ..." : "Drag 'n' drop images here, or click to select"}
      </p>
      <p className="text-sm text-textSecondary mt-2">
        Supports JPG, PNG, WEBP, AVIF, GIF, TIFF, HEIC (Max 5MB each)
      </p>
    </div>
  );
};
