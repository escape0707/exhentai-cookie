import { NextRequest, NextResponse } from "next/server";

// Chrome on Windows User-Agent for bot detection bypass
const USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";

interface ProxyRequest {
  ipb_member_id: string;
  ipb_pass_hash: string;
}

interface ProxyResponse {
  success: boolean;
  igneous?: string;
  error?: string;
}

export async function POST(request: NextRequest): Promise<NextResponse<ProxyResponse>> {
  try {
    const body: ProxyRequest = await request.json();
    const { ipb_member_id, ipb_pass_hash } = body;

    // Validate input
    if (!ipb_member_id || !ipb_pass_hash) {
      return NextResponse.json(
        { success: false, error: "Missing required credentials" },
        { status: 400 }
      );
    }

    // Build cookie string
    const cookieString = `ipb_member_id=${ipb_member_id}; ipb_pass_hash=${ipb_pass_hash}`;

    // Make request to ExHentai
    const response = await fetch("https://exhentai.org/", {
      method: "GET",
      headers: {
        Cookie: cookieString,
        "User-Agent": USER_AGENT,
        Accept:
          "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9",
        "Accept-Encoding": "gzip, deflate, br",
        "Cache-Control": "no-cache",
        Pragma: "no-cache",
        "Sec-Ch-Ua": '"Not_A Brand";v="8", "Chromium";v="120", "Google Chrome";v="120"',
        "Sec-Ch-Ua-Mobile": "?0",
        "Sec-Ch-Ua-Platform": '"Windows"',
        "Sec-Fetch-Dest": "document",
        "Sec-Fetch-Mode": "navigate",
        "Sec-Fetch-Site": "none",
        "Sec-Fetch-User": "?1",
        "Upgrade-Insecure-Requests": "1",
      },
      redirect: "manual",
    });

    // Parse Set-Cookie headers
    const setCookieHeaders = response.headers.getSetCookie();

    if (!setCookieHeaders || setCookieHeaders.length === 0) {
      return NextResponse.json(
        { success: false, error: "No cookies received from ExHentai. Invalid credentials?" },
        { status: 401 }
      );
    }

    // Extract igneous value
    let igneousValue: string | null = null;

    for (const cookie of setCookieHeaders) {
      const match = cookie.match(/igneous=([^;]+)/);
      if (match) {
        igneousValue = match[1];
        break;
      }
    }

    if (!igneousValue) {
      return NextResponse.json(
        { success: false, error: "igneous cookie not found in response" },
        { status: 404 }
      );
    }

    // Check if igneous is "mystery" (IP blocked)
    if (igneousValue === "mystery") {
      return NextResponse.json(
        {
          success: false,
          error:
            'Received "mystery" igneous value. This may indicate a region block or invalid credentials.',
        },
        { status: 403 }
      );
    }

    // Success!
    return NextResponse.json({
      success: true,
      igneous: igneousValue,
    });
  } catch (error) {
    // Don't log sensitive data
    const errorMessage = error instanceof Error ? error.message : "Unknown error occurred";
    return NextResponse.json(
      { success: false, error: `Request failed: ${errorMessage}` },
      { status: 500 }
    );
  }
}

// Configure Vercel to run in US region (default, but explicit for clarity)
export const runtime = "nodejs";
export const preferredRegion = "iad1"; // US East (N. Virginia)

