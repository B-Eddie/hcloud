import { NextResponse } from "next/server";
import { fileMetadata } from "@/lib/fileMetadataStore";
import { cdnApiKey, cdnOrigin, readCdnErrorMessage } from "@/lib/cdn";

function isPublicHttpUrl(url: string): boolean {
  try {
    const u = new URL(url);
    return u.protocol === "http:" || u.protocol === "https:";
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  const apiKey = cdnApiKey();
  if (!apiKey) {
    return NextResponse.json(
      { error: "CDN_API_KEY is not configured" },
      { status: 500 },
    );
  }

  try {
    const { url, name } = await request.json();

    if (!url || typeof url !== "string") {
      return NextResponse.json({ error: "URL is required" }, { status: 400 });
    }

    if (!isPublicHttpUrl(url)) {
      return NextResponse.json(
        {
          error:
            "Only public http(s) URLs are supported. For local files, use drag-and-drop upload instead.",
        },
        { status: 400 },
      );
    }

    const response = await fetch(`${cdnOrigin()}/api/v4/upload_from_url`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ url }),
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
      filename: name || data.filename,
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
      { error: "Failed to upload from url" },
      { status: 500 },
    );
  }
}
