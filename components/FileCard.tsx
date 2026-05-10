'use client';

import Image from 'next/image';

interface FileCardProps {
  id: string;
  filename: string;
  size: number;
  url: string;
  created_at: string;
  onDelete: (id: string) => Promise<void>;
}

function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
}

export function FileCard({
  id,
  filename,
  size,
  url,
  created_at,
  onDelete
}: FileCardProps) {

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this file?')) return;

    try {
      await onDelete(id);
    } catch (error) {
      console.error('Failed to delete file:', error);
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(url);
  };

  return (
    <div className="rounded-lg overflow-hidden border">
      <div className="relative w-full h-40 border-b">
        <Image
          src={url}
          alt={filename}
          fill
          className="object-cover"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.style.display = 'none';
          }}
        />
      </div>

      <div className="p-4">
        <h3 className="font-semibold truncate" title={filename}>
          {filename}
        </h3>
        <p className="text-sm mb-3 opacity-80">
          {formatBytes(size)} - {new Date(created_at).toLocaleDateString()}
        </p>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleCopyLink}
            className="flex-1 px-3 py-2 text-sm rounded border"
          >
            Copy Link
          </button>
          <button
            type="button"
            onClick={handleDelete}
            className="flex-1 px-3 py-2 text-sm rounded border"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
