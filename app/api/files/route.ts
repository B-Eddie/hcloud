import { NextResponse } from "next/server";
import { fileMetadata } from "@/lib/fileMetadataStore";

export async function GET() {
  const files = Array.from(fileMetadata.values());
  return NextResponse.json(files);
}

export async function POST(request: Request) {
  try {
    const { id, filename, url, size, type, createdAt, content_type } =
      await request.json();

    const created_at = createdAt ?? new Date().toISOString();
    const ct = content_type ?? type ?? "";

    fileMetadata.set(id, {
      id,
      filename,
      url,
      size,
      type: type ?? ct,
      content_type: ct,
      created_at,
    });
    return NextResponse.json({ message: "File uploaded successfully" });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to upload file" },
      { status: 500 },
    );
  }
}
