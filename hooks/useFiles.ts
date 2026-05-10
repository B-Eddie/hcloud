import { useState, useEffect, useCallback } from "react";

interface DriveFile {
    id: string;
    filename: string;
    size: number;
    content_type: string;
    url: string;
    created_at: string;
    type: string;
}

async function readErrorMessage(res: Response): Promise<string> {
    const text = await res.text();
    if (!text) return res.statusText;
    try {
        const body = JSON.parse(text) as { error?: string };
        return body.error ?? text;
    } catch {
        return text;
    }
}

export function useFiles() {
    const [files, setFiles] = useState<DriveFile[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const loadFiles = useCallback(async () => {
        try {
            setLoading(true);
            const res = await fetch("/api/files");
            if (!res.ok) {
                throw new Error(await readErrorMessage(res));
            }
            const data = (await res.json()) as DriveFile[];
            setFiles(data);
        } catch (error) {
            setError(error instanceof Error ? error.message : String(error));
        } finally {
            setLoading(false);
        }
    }, []);

    const deleteFile = useCallback(async (id: string) => {
        try {
            const res = await fetch(`/api/files/${id}`, { method: "DELETE" });
            if (!res.ok) {
                throw new Error(await readErrorMessage(res));
            }
            setFiles((prev) => prev.filter((file) => file.id !== id));
        } catch (error) {
            setError(error instanceof Error ? error.message : String(error));
        }
    }, []);

    const uploadFromUrl = useCallback(async (url: string, name: string) => {
        try {
            const res = await fetch("/api/upload-from-url", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ url, name }),
            });
            if (!res.ok) {
                throw new Error(await readErrorMessage(res));
            }
            const data = (await res.json()) as DriveFile;
            setFiles((prev) => [...prev, data]);
            return data;
        } catch (error) {
            setError(error instanceof Error ? error.message : String(error));
        }
    }, []);

    const uploadFile = useCallback(async (file: File) => {
        try {
            const formData = new FormData();
            formData.append("file", file);
            const res = await fetch("/api/upload", {
                method: "POST",
                body: formData,
            });
            if (!res.ok) {
                throw new Error(await readErrorMessage(res));
            }
            const data = (await res.json()) as DriveFile;
            setFiles((prev) => [...prev, data]);
            return data;
        } catch (error) {
            setError(error instanceof Error ? error.message : String(error));
        }
    }, []);

    useEffect(() => {
        loadFiles();
    }, [loadFiles]);

    return { files, loading, error, loadFiles, deleteFile, uploadFromUrl, uploadFile };
}
