'use client';

import { useFiles } from '@/hooks/useFiles';
import { UploadBox } from '@/components/UploadBox';
import { FileGrid } from '@/components/FileGrid';

export default function Home() {
  const { files, loading, deleteFile, loadFiles, uploadFromUrl, uploadFile } = useFiles();

  return (
    <div className="min-h-screen">
      <div className="max-w-6xl mx-auto">
        <header className="">
          <div className="flex justify-between items-start">
            <h1 className="text-4xl font-bold">Drive</h1>
          </div>
        </header>

        <main className="p-6 space-y-8">
          <section className="rounded-xl border p-8">
            <h2 className="text-2xl font-bold mb-6">Upload Files</h2>
            <UploadBox
              uploadFromUrl={uploadFromUrl}
              uploadFile={uploadFile}
              loadFiles={loadFiles}
            />
          </section>

          <section className="rounded-xl border p-8">
            <h2 className="text-2xl font-bold mb-6">Your Files</h2>
            <FileGrid files={files} loading={loading} deleteFile={deleteFile} />
          </section>
        </main>
      </div>
    </div>
  );
}
