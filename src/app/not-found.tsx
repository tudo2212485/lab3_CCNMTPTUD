import Link from "next/link";

export default function NotFound() {
    return (
        <div className="py-16 text-center">
            <h2 className="text-2xl font-bold">Khong tim thay trang</h2>
            <p className="mt-2 text-zinc-600">Duong dan ban truy cap khong ton tai.</p>
            <Link href="/" className="mt-5 inline-block text-zinc-900 underline">
                Quay ve trang chu
            </Link>
        </div>
    );
}
