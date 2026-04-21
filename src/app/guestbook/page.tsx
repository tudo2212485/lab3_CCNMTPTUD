import GuestbookForm from "@/components/guestbook-form";
import DeleteButton from "@/components/delete-button";
import { guestbookEntries } from "@/data/guestbook";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function GuestbookPage() {
    const entries = guestbookEntries;

    return (
        <div className="mx-auto max-w-3xl space-y-4">
            <h1 className="text-3xl font-bold">So luu but</h1>
            <p className="text-zinc-500">Hay de lai loi nhan cho toi nhe!</p>

            <GuestbookForm />

            <Separator className="my-8" />

            <div className="space-y-4">
                <p className="text-sm text-zinc-400">{entries.length} loi nhan</p>
                {entries.map((entry) => (
                    <Card key={entry.id}>
                        <CardContent className="pt-4">
                            <div className="mb-2 flex items-center justify-between">
                                <span className="font-semibold text-zinc-800">{entry.name}</span>
                                <div className="flex items-center gap-3">
                                    <span className="text-xs text-zinc-400">
                                        {new Date(entry.createdAt).toLocaleDateString("vi-VN")}
                                    </span>
                                    <DeleteButton id={entry.id} />
                                </div>
                            </div>
                            <p className="text-zinc-600">{entry.message}</p>
                        </CardContent>
                    </Card>
                ))}

                {entries.length === 0 && (
                    <p className="py-8 text-center text-zinc-400">
                        Chua co loi nhan nao. Hay la nguoi dau tien!
                    </p>
                )}
            </div>
        </div>
    );
}
