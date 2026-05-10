import { NextResponse } from "next/server";
import { cdnApiKey, cdnOrigin, readCdnErrorMessage } from "@/lib/cdn";

export async function GET() {
    const apiKey = cdnApiKey();
    if (!apiKey) {
        return NextResponse.json({ error: "CDN_API_KEY is not configured" }, { status: 500 });
    }

    try {
        const response = await fetch(`${cdnOrigin()}/api/v4/me`, {
            headers: {
                Authorization: `Bearer ${apiKey}`,
            },
        });
        if (!response.ok) {
            return NextResponse.json(
                { error: await readCdnErrorMessage(response) },
                { status: response.status }
            );
        }
        const data = await response.json();
        return NextResponse.json(data);
    } catch {
        return NextResponse.json({ error: "Failed to get user" }, { status: 500 });
    }
}