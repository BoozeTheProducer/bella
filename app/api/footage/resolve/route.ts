import { NextResponse } from "next/server";
import {
  extractStreamUrls,
  isAllowedFootageUrl,
  selectBestStream,
} from "@/lib/abc-footage";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const pageUrl = searchParams.get("url");

  if (!pageUrl || !isAllowedFootageUrl(pageUrl)) {
    return NextResponse.json({ error: "Invalid source URL" }, { status: 400 });
  }

  try {
    const response = await fetch(pageUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (compatible; BellaWebsite/1.0; +https://abcnews.com)",
        Accept: "text/html,application/xhtml+xml",
      },
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: "Source page unavailable" },
        { status: 502 },
      );
    }

    const html = await response.text();
    const streamUrl = selectBestStream(extractStreamUrls(html));

    if (!streamUrl) {
      return NextResponse.json(
        { error: "No official stream found on source page" },
        { status: 404 },
      );
    }

    return NextResponse.json({
      streamUrl,
      sourceUrl: pageUrl,
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to resolve official footage" },
      { status: 500 },
    );
  }
}
