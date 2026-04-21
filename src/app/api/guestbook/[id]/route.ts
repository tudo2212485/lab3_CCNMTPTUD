import { NextRequest, NextResponse } from "next/server";
import { guestbookEntries } from "@/data/guestbook";

interface RouteParams {
    params: Promise<{ id: string }>;
}

export async function DELETE(_request: NextRequest, { params }: RouteParams) {
    const { id } = await params;

    const index = guestbookEntries.findIndex((entry) => entry.id === id);
    if (index === -1) {
        return NextResponse.json({ error: "Khong tim thay loi nhan" }, { status: 404 });
    }

    const deleted = guestbookEntries.splice(index, 1)[0];
    return NextResponse.json(deleted);
}

export async function PUT(request: NextRequest, { params }: RouteParams) {
    const { id } = await params;
    const index = guestbookEntries.findIndex((entry) => entry.id === id);

    if (index === -1) {
        return NextResponse.json({ error: "Khong tim thay loi nhan" }, { status: 404 });
    }

    const body = (await request.json()) as { name?: string; message?: string };
    const name = body.name?.trim();
    const message = body.message?.trim();

    if (!name || name.length < 2 || name.length > 50) {
        return NextResponse.json(
            { error: "Ten phai tu 2 den 50 ky tu" },
            { status: 400 }
        );
    }

    if (!message || message.length < 1 || message.length > 500) {
        return NextResponse.json(
            { error: "Loi nhan phai tu 1 den 500 ky tu" },
            { status: 400 }
        );
    }

    guestbookEntries[index] = {
        ...guestbookEntries[index],
        name,
        message,
    };

    return NextResponse.json(guestbookEntries[index]);
}
