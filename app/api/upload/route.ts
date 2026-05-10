import { NextResponse } from "next/server";
import { fileMetadata } from "@/lib/fileMetadataStore";
import { cdnApiKey, cdnOrigin, readCdnErrorMessage } from "@/lib/cdn";

export async function POST(request: Request) {
  const apiKey = cdnApiKey();
  if (!apiKey) {
    return NextResponse.json(
      { error: "CDN_API_KEY is not configured" },
      { status: 500 },
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!file || typeof file === "string") {
      return NextResponse.json(
        { error: "Missing file parameter" },
        { status: 400 },
      );
    }

    const upstream = new FormData();
    upstream.append("file", file);

    const response = await fetch(`${cdnOrigin()}/api/v4/upload`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
      },
      body: upstream,
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: await readCdnErrorMessage(response) },
        { status: response.status },
      );
    }

    const data = (await response.json()) as {
      id: string;
      filename: string;
      url: string;
      size: number;
      content_type: string;
      created_at: string;
    };

    const record = {
      id: data.id,
      filename: data.filename,
      url: data.url,
      size: data.size,
      content_type: data.content_type,
      created_at: data.created_at,
      type: data.content_type ?? "",
    };
    fileMetadata.set(data.id, record);

    return NextResponse.json(record);
  } catch {
    return NextResponse.json(
      { error: "Failed to upload file" },
      { status: 500 },
    );
  }
}
