import { NextRequest, NextResponse } from "next/server";
import { guestbookEntries } from "@/data/guestbook";

function validatePayload(body: unknown): { name: string; message: string } | null {
    if (typeof body !== "object" || body === null) {
        return null;
    }

    const payload = body as { name?: unknown; message?: unknown };
    if (typeof payload.name !== "string" || typeof payload.message !== "string") {
        return null;
    }

    return {
        name: payload.name.trim(),
        message: payload.message.trim(),
    };
}

export async function GET(request: NextRequest) {
    const limitParam = request.nextUrl.searchParams.get("limit");

    if (limitParam) {
        const limit = Number(limitParam);
        if (Number.isNaN(limit) || limit <= 0) {
            return NextResponse.json({ error: "limit phai la so duong" }, { status: 400 });
        }

        return NextResponse.json(guestbookEntries.slice(0, limit));
    }

    return NextResponse.json(guestbookEntries);
}

export async function POST(request: NextRequest) {
    const body = await request.json();
    const parsed = validatePayload(body);

    if (!parsed) {
        return NextResponse.json(
            { error: "Du lieu khong hop le" },
            { status: 400 }
        );
    }

    if (parsed.name.length < 2 || parsed.name.length > 50) {
        return NextResponse.json(
            { error: "Ten phai tu 2 den 50 ky tu" },
            { status: 400 }
        );
    }

    if (parsed.message.length < 1 || parsed.message.length > 500) {
        return NextResponse.json(
            { error: "Loi nhan phai tu 1 den 500 ky tu" },
            { status: 400 }
        );
    }

    const newEntry = {
        id: Date.now().toString(),
        name: parsed.name,
        message: parsed.message,
        createdAt: new Date().toISOString(),
    };

    guestbookEntries.unshift(newEntry);
    return NextResponse.json(newEntry, { status: 201 });
}
