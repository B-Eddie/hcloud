'use client';

import { FileCard } from './FileCard';

interface DriveFile {
  id: string;
  filename: string;
  size: number;
  content_type: string;
  url: string;
  created_at: string;
  type: string;
}

interface FileGridProps {
  files: DriveFile[];
  loading: boolean;
  deleteFile: (id: string) => Promise<void>;
}

export function FileGrid({ files, loading, deleteFile }: FileGridProps) {

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="rounded-lg h-64 animate-pulse border" />
        ))}
      </div>
    );
  }

  if (files.length === 0) {
    return (
      <div className="text-center py-16">
        <p>No files yet. Upload one to get started!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {files.map((file) => (
        <FileCard
          key={file.id}
          {...file}
          onDelete={deleteFile}
        />
      ))}
    </div>
  );
}
