import { useState, useCallback } from 'react';
import axios from 'axios';
import JSZip from 'jszip';

export const useConverter = () => {
  const [files, setFiles] = useState([]);
  const [isZipping, setIsZipping] = useState(false);

  // Add files to the state
  const addFiles = useCallback((newFiles) => {
    const fileObjects = newFiles.map(file => ({
      id: crypto.randomUUID(),
      originalFile: file,
      originalUrl: URL.createObjectURL(file),
      name: file.name,
      size: file.size,
      status: 'idle', // idle, converting, success, error
      targetFormat: 'webp',
      quality: 80,
      convertedBlob: null,
      convertedUrl: null,
      errorMsg: ''
    }));
    setFiles(prev => [...prev, ...fileObjects]);
  }, []);

  // Update specific file property
  const updateFile = useCallback((id, updates) => {
    setFiles(prev => prev.map(f => f.id === id ? { ...f, ...updates } : f));
  }, []);

  // Remove file and cleanup memory
  const removeFile = useCallback((id) => {
    setFiles(prev => {
      const file = prev.find(f => f.id === id);
      if (file) {
        if (file.originalUrl) URL.revokeObjectURL(file.originalUrl);
        if (file.convertedUrl) URL.revokeObjectURL(file.convertedUrl);
      }
      return prev.filter(f => f.id !== id);
    });
  }, []);

  // Convert a single file via the backend
  const convertFile = useCallback(async (id) => {
    const file = files.find(f => f.id === id);
    if (!file) return;

    updateFile(id, { status: 'converting', errorMsg: '' });

    const formData = new FormData();
    formData.append('image', file.originalFile);
    formData.append('format', file.targetFormat);
    formData.append('quality', file.quality);

    try {
      const response = await axios.post('http://localhost:5000/api/convert', formData, {
        responseType: 'blob', // Important: receive as Blob
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      const convertedBlob = response.data;
      const convertedUrl = URL.createObjectURL(convertedBlob);

      updateFile(id, {
        status: 'success',
        convertedBlob,
        convertedUrl
      });
    } catch (err) {
      console.error('Conversion error:', err);
      updateFile(id, { status: 'error', errorMsg: err.response?.data?.error || 'Conversion failed' });
    }
  }, [files, updateFile]);

  // Convert all idle/error files
  const convertAll = useCallback(() => {
    files.forEach(f => {
      if (f.status === 'idle' || f.status === 'error') {
        convertFile(f.id);
      }
    });
  }, [files, convertFile]);

  // Download ZIP of all successfully converted files
  const downloadZip = useCallback(async () => {
    setIsZipping(true);
    try {
      const zip = new JSZip();
      const successFiles = files.filter(f => f.status === 'success' && f.convertedBlob);

      if (successFiles.length === 0) return;

      successFiles.forEach(f => {
        const baseName = f.name.substring(0, f.name.lastIndexOf('.')) || f.name;
        const newName = `${baseName}.${f.targetFormat}`;
        zip.file(newName, f.convertedBlob);
      });

      const zipBlob = await zip.generateAsync({ type: 'blob' });
      const zipUrl = URL.createObjectURL(zipBlob);

      const a = document.createElement('a');
      a.href = zipUrl;
      a.download = 'converted_images.zip';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      
      // Cleanup zip URL
      setTimeout(() => URL.revokeObjectURL(zipUrl), 100);
    } catch (error) {
      console.error('ZIP generation failed:', error);
    } finally {
      setIsZipping(false);
    }
  }, [files]);

  return {
    files,
    addFiles,
    removeFile,
    updateFile,
    convertFile,
    convertAll,
    downloadZip,
    isZipping
  };
};
