"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { guestbookEntries } from "@/data/guestbook";

const guestbookSchema = z.object({
    name: z.string().min(2, "Ten phai co it nhat 2 ky tu").max(50),
    message: z.string().min(1, "Loi nhan khong duoc de trong").max(500),
});

export interface ActionState {
    success: boolean;
    errors?: {
        name?: string[];
        message?: string[];
    };
}

export async function createGuestbookEntry(
    _prevState: ActionState,
    formData: FormData
): Promise<ActionState> {
    const rawData = {
        name: (formData.get("name") as string | null)?.trim() ?? "",
        message: (formData.get("message") as string | null)?.trim() ?? "",
    };

    const result = guestbookSchema.safeParse(rawData);
    if (!result.success) {
        return {
            success: false,
            errors: result.error.flatten().fieldErrors,
        };
    }

    const duplicate = guestbookEntries.find((entry) => {
        const isSameName = entry.name.toLowerCase() === result.data.name.toLowerCase();
        const isSameMessage =
            entry.message.toLowerCase() === result.data.message.toLowerCase();
        const withinOneMinute =
            Date.now() - new Date(entry.createdAt).getTime() < 60 * 1000;

        return isSameName && isSameMessage && withinOneMinute;
    });

    if (duplicate) {
        return {
            success: false,
            errors: {
                message: ["Loi nhan trung lap trong vong 1 phut. Vui long thu lai sau."],
            },
        };
    }

    guestbookEntries.unshift({
        id: Date.now().toString(),
        name: result.data.name,
        message: result.data.message,
        createdAt: new Date().toISOString(),
    });

    revalidatePath("/guestbook");
    return { success: true };
}

export async function deleteGuestbookEntry(id: string): Promise<ActionState> {
    const index = guestbookEntries.findIndex((entry) => entry.id === id);
    if (index === -1) {
        return {
            success: false,
            errors: { message: ["Khong tim thay loi nhan"] },
        };
    }

    guestbookEntries.splice(index, 1);
    revalidatePath("/guestbook");
    return { success: true };
}
