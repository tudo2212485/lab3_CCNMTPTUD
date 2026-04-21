"use client";

import { useActionState } from "react";
import { sendContactMessage, ContactFormState } from "./actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const initialState: ContactFormState = {
    success: false,
};

export default function ContactPage() {
    const [state, formAction, isPending] = useActionState(
        sendContactMessage,
        initialState
    );

    return (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="space-y-4">
                <h1 className="text-3xl font-bold">Lien he</h1>
                <p className="text-sm text-zinc-600">
                    Ban co cau hoi hoac muon hop tac? Gui tin nhan cho toi.
                </p>
                <Card>
                    <CardHeader>
                        <CardTitle className="text-base">Thong tin</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2 text-sm text-zinc-600">
                        <p>Email: student@example.com</p>
                        <p>GitHub: github.com/student</p>
                        <p>Location: Da Lat</p>
                    </CardContent>
                </Card>
            </div>

            <div className="md:col-span-2">
                {state.success ? (
                    <Card>
                        <CardContent className="pt-6 text-center">
                            <h2 className="text-xl font-semibold text-green-700">Gui thanh cong</h2>
                            <p className="mt-2 text-zinc-600">Cam on ban da lien he.</p>
                        </CardContent>
                    </Card>
                ) : (
                    <Card>
                        <CardHeader>
                            <CardTitle>Form lien he</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form action={formAction} className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Ho va ten</Label>
                                    <Input id="name" name="name" placeholder="Nguyen Van A" required />
                                    {state.errors?.name && (
                                        <p className="text-sm text-red-600">{state.errors.name[0]}</p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="email">Email</Label>
                                    <Input id="email" name="email" type="email" required />
                                    {state.errors?.email && (
                                        <p className="text-sm text-red-600">{state.errors.email[0]}</p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="subject">Tieu de</Label>
                                    <Input id="subject" name="subject" required />
                                    {state.errors?.subject && (
                                        <p className="text-sm text-red-600">{state.errors.subject[0]}</p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="message">Noi dung</Label>
                                    <Textarea id="message" name="message" rows={5} required />
                                    {state.errors?.message && (
                                        <p className="text-sm text-red-600">{state.errors.message[0]}</p>
                                    )}
                                </div>

                                <Button type="submit" disabled={isPending} className="w-full">
                                    {isPending ? "Dang gui..." : "Gui tin nhan"}
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
    );
}
