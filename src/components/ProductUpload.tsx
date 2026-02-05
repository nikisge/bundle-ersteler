'use client';

import { useState, useCallback } from 'react';
import {
  Upload,
  Image as ImageIcon,
  X,
  FileText,
  CheckCircle2,
  AlertCircle,
  FolderOpen,
} from 'lucide-react';

interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: 'image' | 'csv' | 'other';
  status: 'uploading' | 'success' | 'error';
  progress: number;
}

export default function ProductUpload() {
  const [isDragging, setIsDragging] = useState(false);
  const [files, setFiles] = useState<UploadedFile[]>([]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const simulateUpload = (fileName: string, fileSize: number) => {
    const newFile: UploadedFile = {
      id: Math.random().toString(36).substr(2, 9),
      name: fileName,
      size: fileSize,
      type: fileName.match(/\.(jpg|jpeg|png|gif|webp)$/i)
        ? 'image'
        : fileName.match(/\.csv$/i)
        ? 'csv'
        : 'other',
      status: 'uploading',
      progress: 0,
    };

    setFiles((prev) => [...prev, newFile]);

    // Simulate upload progress
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 30;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setFiles((prev) =>
          prev.map((f) =>
            f.id === newFile.id
              ? { ...f, status: 'success', progress: 100 }
              : f
          )
        );
      } else {
        setFiles((prev) =>
          prev.map((f) => (f.id === newFile.id ? { ...f, progress } : f))
        );
      }
    }, 200);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    // Demo: simulate file upload
    const demoFiles = [
      { name: 'radio_pioneer_front.jpg', size: 245000 },
      { name: 'radio_pioneer_back.jpg', size: 198000 },
      { name: 'blende_vw_golf.jpg', size: 156000 },
    ];

    demoFiles.forEach((file, index) => {
      setTimeout(() => {
        simulateUpload(file.name, file.size);
      }, index * 300);
    });
  }, []);

  const handleFileSelect = () => {
    // Demo: simulate file selection
    const demoFiles = [
      { name: 'kenwood_dmx8021_1.jpg', size: 312000 },
      { name: 'kenwood_dmx8021_2.jpg', size: 287000 },
    ];

    demoFiles.forEach((file, index) => {
      setTimeout(() => {
        simulateUpload(file.name, file.size);
      }, index * 300);
    });
  };

  const removeFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <div className="space-y-6">
      {/* Upload Zone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-200 ${
          isDragging
            ? 'border-blue-500 bg-blue-50'
            : 'border-slate-300 hover:border-slate-400 bg-white'
        }`}
      >
        <div className="flex flex-col items-center">
          <div
            className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 transition-colors ${
              isDragging ? 'bg-blue-100' : 'bg-slate-100'
            }`}
          >
            <Upload
              className={`w-8 h-8 ${isDragging ? 'text-blue-600' : 'text-slate-400'}`}
            />
          </div>
          <h3 className="text-lg font-semibold text-slate-900 mb-2">
            Dateien hier ablegen
          </h3>
          <p className="text-slate-500 mb-4">
            oder klicken Sie um Dateien auszuwählen
          </p>
          <div className="flex gap-3">
            <button
              onClick={handleFileSelect}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition-colors flex items-center gap-2"
            >
              <ImageIcon className="w-4 h-4" />
              Bilder auswählen
            </button>
            <button
              onClick={handleFileSelect}
              className="px-6 py-2.5 bg-white hover:bg-slate-50 text-slate-700 font-medium rounded-xl border border-slate-300 transition-colors flex items-center gap-2"
            >
              <FolderOpen className="w-4 h-4" />
              Ordner öffnen
            </button>
          </div>
          <p className="text-xs text-slate-400 mt-4">
            Unterstützte Formate: JPG, PNG, WebP, CSV (bis zu 50MB pro Datei)
          </p>
        </div>
      </div>

      {/* File List */}
      {files.length > 0 && (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
            <h3 className="font-semibold text-slate-900">
              Hochgeladene Dateien ({files.length})
            </h3>
            <button
              onClick={() => setFiles([])}
              className="text-sm text-slate-500 hover:text-red-600 transition-colors"
            >
              Alle entfernen
            </button>
          </div>
          <div className="divide-y divide-slate-100">
            {files.map((file) => (
              <div
                key={file.id}
                className="px-6 py-4 flex items-center gap-4 hover:bg-slate-50 transition-colors"
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    file.type === 'image'
                      ? 'bg-purple-100'
                      : file.type === 'csv'
                      ? 'bg-green-100'
                      : 'bg-slate-100'
                  }`}
                >
                  {file.type === 'image' ? (
                    <ImageIcon
                      className={`w-5 h-5 ${
                        file.type === 'image' ? 'text-purple-600' : 'text-slate-400'
                      }`}
                    />
                  ) : (
                    <FileText
                      className={`w-5 h-5 ${
                        file.type === 'csv' ? 'text-green-600' : 'text-slate-400'
                      }`}
                    />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-900 truncate">
                    {file.name}
                  </p>
                  <p className="text-xs text-slate-500">{formatSize(file.size)}</p>
                </div>
                <div className="flex items-center gap-3">
                  {file.status === 'uploading' && (
                    <div className="w-24">
                      <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-blue-600 rounded-full transition-all duration-200"
                          style={{ width: `${file.progress}%` }}
                        />
                      </div>
                    </div>
                  )}
                  {file.status === 'success' && (
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                  )}
                  {file.status === 'error' && (
                    <AlertCircle className="w-5 h-5 text-red-500" />
                  )}
                  <button
                    onClick={() => removeFile(file.id)}
                    className="p-1.5 hover:bg-slate-200 rounded-lg transition-colors"
                  >
                    <X className="w-4 h-4 text-slate-400" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick Import */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
              <FileText className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <h4 className="font-semibold text-slate-900">CSV Import</h4>
              <p className="text-xs text-slate-500">Produktdaten importieren</p>
            </div>
          </div>
          <p className="text-sm text-slate-600 mb-4">
            Importieren Sie Ihre Produktdaten aus einer CSV-Datei mit Artikelnummer,
            Name, Preis und Beschreibung.
          </p>
          <button className="w-full py-2.5 bg-amber-50 hover:bg-amber-100 text-amber-700 font-medium rounded-xl transition-colors text-sm">
            CSV-Vorlage herunterladen
          </button>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
              <FolderOpen className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h4 className="font-semibold text-slate-900">Lokaler Ordner</h4>
              <p className="text-xs text-slate-500">Bilder aus Ordner laden</p>
            </div>
          </div>
          <p className="text-sm text-slate-600 mb-4">
            Wählen Sie einen Ordner auf Ihrem Computer aus, um alle Produktbilder
            automatisch zu importieren.
          </p>
          <button className="w-full py-2.5 bg-blue-50 hover:bg-blue-100 text-blue-700 font-medium rounded-xl transition-colors text-sm">
            Ordner auswählen
          </button>
        </div>
      </div>
    </div>
  );
}
