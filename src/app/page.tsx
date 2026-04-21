import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="space-y-8">
      <section className="rounded-2xl bg-white p-8 shadow-sm border border-zinc-200">
        <h1 className="text-3xl font-bold">Portfolio Blog - Lab 3</h1>
        <p className="mt-3 text-zinc-600 max-w-2xl">
          Du an nay hoan thanh cac yeu cau bai thuc hanh Next.js: data fetching,
          API routes, Server Actions, Zod validation, shadcn-style UI va bai tap
          nop diem voi public API.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/blog">Xem Blog</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/guestbook">Mo Guestbook</Link>
          </Button>
          <Button variant="secondary" asChild>
            <Link href="/countries">Bai nop diem</Link>
          </Button>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Data Fetching</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-zinc-600">
            Blog fetch du lieu that tu JSONPlaceholder va co trang chi tiet dong.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>API + Server Actions</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-zinc-600">
            Guestbook co CRUD API routes, form submit bang Server Actions, validate
            bang Zod.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Bai Nop Diem</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-zinc-600">
            Trang Countries danh sach + chi tiet voi dynamic route va responsive UI.
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
