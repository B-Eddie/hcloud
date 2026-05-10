import { NextResponse } from "next/server";
import { fileMetadata } from "@/lib/fileMetadataStore";
import { cdnApiKey, cdnOrigin, readCdnErrorMessage } from "@/lib/cdn";

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const apiKey = cdnApiKey();
  if (!apiKey) {
    return NextResponse.json(
      { error: "CDN_API_KEY is not configured" },
      { status: 500 },
    );
  }

  try {
    const { id } = await context.params;
    if (!id) {
      return NextResponse.json(
        { error: "File ID is required" },
        { status: 400 },
      );
    }

    const response = await fetch(`${cdnOrigin()}/api/v4/upload/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${apiKey}`,
      },
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: await readCdnErrorMessage(response) },
        { status: response.status },
      );
    }

    fileMetadata.delete(id);
    return NextResponse.json({ message: "File deleted successfully" });
  } catch {
    return NextResponse.json(
      { error: "Failed to delete file" },
      { status: 500 },
    );
  }
}
