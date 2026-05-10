"use client";

import { useState, type DragEvent } from "react";

interface UploadBoxProps {
  uploadFromUrl: (url: string, name: string) => Promise<unknown>;
  uploadFile: (file: File) => Promise<unknown>;
  loadFiles: () => Promise<void>;
}

export function UploadBox({
  uploadFromUrl,
  uploadFile,
  loadFiles,
}: UploadBoxProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [urlInput, setUrlInput] = useState("");
  const [isUploading, setIsUploading] = useState(false);

  const handleDragOver = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files);
    // only allow png for now
    for (const file of files) {
      if (!file.type.startsWith("image/png")) {
        return;
      }
    }
    void (async () => {
      for (const file of files) {
        await uploadFile(file);
      }
      await loadFiles();
    })();
  };

  const handleUrlUpload = async () => {
    if (!urlInput.trim()) return;

    setIsUploading(true);
    try {
      await uploadFromUrl(urlInput, urlInput.split("/").pop() || "untitled");
      setUrlInput("");
      loadFiles();
    } catch (error) {
      console.error("Failed to upload from url:", error);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="space-y-4">
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-[border-style] ${
            isDragging ? "border-solid" : ""
          }`}
        >
          <p className="font-medium">Drag and drop your images here</p>
          <p className="text-sm opacity-80">or click to browse</p>
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Or paste an image URL here..."
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleUrlUpload()}
            className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-1 focus:ring-current"
          />
          <button
            type="button"
            onClick={handleUrlUpload}
            disabled={isUploading}
            className="px-6 py-2 rounded-lg border disabled:opacity-50"
          >
            {isUploading ? "Uploading..." : "Upload"}
          </button>
        </div>
      </div>
    </div>
  );
}
